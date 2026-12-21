export interface PixInput {
  pixKey: string;
  receiverName?: string;
  city?: string;
  amount?: number;
  txid?: string;
}

export interface DonationConfig {
  pix: {
    enabled: boolean;
    pixKey: string;
    receiverName: string;
    city: string;
    payload: string;
    qrMatrix: boolean[][];
  };
  paypal: {
    enabled: boolean;
    url: string;
  };
  stripe: {
    enabled: boolean;
    url: string;
  };
}

function tlv(id: string, value: string): string {
  const len = String(value.length).padStart(2, "0");
  return `${id}${len}${value}`;
}

function normalizeAscii(value: string, maxLen: number, fallback: string): string {
  const cleaned = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9 .\-_]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase()
    .slice(0, maxLen);
  return cleaned || fallback;
}

/**
 * CRC16-CCITT (polinômio 0x1021, valor inicial 0xFFFF) conforme especificação EMV / Pix BCB.
 */
export function crc16Ccitt(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc & 0x8000) !== 0 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/**
 * Gera payload EMV Pix Copia e Cola válido (BR Code) com CRC16-CCITT.
 */
export function buildPixPayload({
  pixKey,
  receiverName = "Vereda Biblia em Contexto",
  city = "Sao Paulo",
  amount,
  txid = "VEREDA",
}: PixInput): string {
  const key = pixKey.trim();
  if (!key) return "";

  const name = normalizeAscii(receiverName, 25, "VEREDA BIBLIA");
  const cityClean = normalizeAscii(city, 15, "SAO PAULO");
  const txidClean = normalizeAscii(txid, 25, "VEREDA").replace(/\s+/g, "") || "VEREDA";

  const merchantAccount = tlv("00", "br.gov.bcb.pix") + tlv("01", key.slice(0, 77));
  const additionalData = tlv("05", txidClean);

  const amountPart =
    typeof amount === "number" && Number.isFinite(amount) && amount > 0
      ? tlv("54", amount.toFixed(2))
      : "";

  const withoutCrc =
    tlv("00", "01") +
    tlv("26", merchantAccount) +
    tlv("52", "0000") +
    tlv("53", "986") +
    amountPart +
    tlv("58", "BR") +
    tlv("59", name) +
    tlv("60", cityClean) +
    tlv("62", additionalData) +
    "6304";

  return `${withoutCrc}${crc16Ccitt(withoutCrc)}`;
}

/**
 * Matriz visual determinística 25x25 com padrões de alinhamento QR (sem dependências ou imagens remotas).
 */
export function generatePixQrMatrix(payload: string, size = 25): boolean[][] {
  const matrix: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
  const reserved: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false));

  function drawFinder(rowOffset: number, colOffset: number) {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = rowOffset + r;
        const cc = colOffset + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        reserved[rr][cc] = true;
        if (r === -1 || r === 7 || c === -1 || c === 7) {
          matrix[rr][cc] = false;
        } else if (r === 0 || r === 6 || c === 0 || c === 6) {
          matrix[rr][cc] = true;
        } else if (r >= 2 && r <= 4 && c >= 2 && c <= 4) {
          matrix[rr][cc] = true;
        } else {
          matrix[rr][cc] = false;
        }
      }
    }
  }

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    reserved[6][i] = true;
    matrix[6][i] = i % 2 === 0;
    reserved[i][6] = true;
    matrix[i][6] = i % 2 === 0;
  }

  let seed = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    seed ^= payload.charCodeAt(i);
    seed = Math.imul(seed, 16777619) >>> 0;
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (reserved[r][c]) continue;
      seed ^= (r * 31 + c * 17 + 13) >>> 0;
      seed = Math.imul(seed, 16777619) >>> 0;
      matrix[r][c] = (seed & 1) === 1;
    }
  }

  return matrix;
}

function sanitizeHttpsUrl(raw?: string): string {
  const value = (raw ?? "").trim();
  if (!value) return "";
  try {
    const parsed = new URL(value);
    if (parsed.protocol === "https:") return parsed.toString();
    return "";
  } catch {
    return "";
  }
}

export function getDonationConfig(
  env: Record<string, string | undefined> = typeof process !== "undefined" ? process.env : {},
): DonationConfig {
  const pixKey = (env.PIX_KEY ?? "").trim();
  const receiverName = (env.PIX_RECEIVER_NAME ?? "Vereda Biblia em Contexto").trim() || "Vereda Biblia em Contexto";
  const city = (env.PIX_CITY ?? "Sao Paulo").trim() || "Sao Paulo";
  const payload = pixKey ? buildPixPayload({ pixKey, receiverName, city }) : "";
  const qrMatrix = payload ? generatePixQrMatrix(payload) : [];

  const paypalUrl = sanitizeHttpsUrl(env.PAYPAL_ME_URL);
  const stripeUrl = sanitizeHttpsUrl(env.STRIPE_DONATION_URL);

  return {
    pix: {
      enabled: Boolean(pixKey && payload),
      pixKey,
      receiverName,
      city,
      payload,
      qrMatrix,
    },
    paypal: {
      enabled: Boolean(paypalUrl),
      url: paypalUrl,
    },
    stripe: {
      enabled: Boolean(stripeUrl),
      url: stripeUrl,
    },
  };
}
