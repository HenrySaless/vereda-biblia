import type { BibleBook, BiblePassage, BibleVerse, BibleVersion } from "./types.ts";
import {
  getBibleBook,
  isValidBibleVersion,
  normalizeBookId,
} from "../data/bible-catalog.ts";
import { getLocalPassage } from "../data/bible-passages.ts";

export type BiblePassageSource = "external" | "local" | "summary";

export interface BiblePassageResult {
  passage: BiblePassage;
  source: BiblePassageSource;
  notice?: string;
}

export interface FetchBiblePassageParams {
  version: string;
  book: string;
  chapter: number;
}

export class BibleApiValidationError extends Error {
  readonly status = 400;

  constructor(message: string) {
    super(message);
    this.name = "BibleApiValidationError";
  }
}

const MAX_CACHE_ENTRIES = 400;
const EXTERNAL_TIMEOUT_MS = 6500;
const passageCache = new Map<string, BiblePassageResult>();

const BOLLS_TRANSLATION_MAP: Record<BibleVersion, string> = {
  NVI: "NVT",
  NAA: "NAA",
  NAC: "ALM21",
  KJA: "KJA",
};

function cleanVerseHtml(raw: string): string {
  return raw
    .replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, "")
    .replace(/<S>[\s\S]*?<\/S>/gi, "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export function clearBibleApiCache(): void {
  passageCache.clear();
}

function setCachedResult(key: string, value: BiblePassageResult): void {
  if (passageCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = passageCache.keys().next().value;
    if (oldestKey !== undefined) {
      passageCache.delete(oldestKey);
    }
  }
  passageCache.set(key, value);
}

export function validatePassageInput(params: FetchBiblePassageParams): {
  version: BibleVersion;
  bookMeta: BibleBook;
  chapter: number;
} {
  const versionClean = String(params.version ?? "").trim().toUpperCase();
  if (!isValidBibleVersion(versionClean)) {
    throw new BibleApiValidationError(
      `Versão bíblica inválida ('${params.version}'). Versões suportadas: NVI, NAA, NAC, KJA.`,
    );
  }

  const bookClean = normalizeBookId(String(params.book ?? ""));
  const bookMeta = getBibleBook(bookClean);
  if (!bookMeta) {
    throw new BibleApiValidationError(
      `Livro bíblico inválido ('${params.book}'). Informe um código válido do cânon (ex.: gn, sl, mt, jo, rm).`,
    );
  }

  const chapterNum = Number(params.chapter);
  if (!Number.isInteger(chapterNum) || chapterNum < 1 || chapterNum > bookMeta.chapters) {
    throw new BibleApiValidationError(
      `Capítulo inválido ('${params.chapter}') para ${bookMeta.name}. Escolha entre 1 e ${bookMeta.chapters}.`,
    );
  }

  return {
    version: versionClean,
    bookMeta,
    chapter: chapterNum,
  };
}

function isExternalNetworkDisabled(env: NodeJS.ProcessEnv): boolean {
  const provider = (env.BIBLE_API_PROVIDER ?? "auto").trim().toLowerCase();
  if (provider === "local") return true;
  if (env.NODE_ENV === "test") return true;
  if (env.NEXT_PHASE === "phase-production-build") return true;
  return false;
}

function normalizeExternalVerses(payload: unknown): BibleVerse[] | null {
  if (!payload || typeof payload !== "object") return null;

  const rawList = Array.isArray(payload)
    ? payload
    : Array.isArray((payload as Record<string, unknown>).verses)
      ? ((payload as Record<string, unknown>).verses as unknown[])
      : (payload as Record<string, unknown>).passage &&
          typeof (payload as Record<string, unknown>).passage === "object" &&
          Array.isArray(((payload as Record<string, unknown>).passage as Record<string, unknown>).verses)
        ? (((payload as Record<string, unknown>).passage as Record<string, unknown>).verses as unknown[])
        : null;

  if (!rawList || rawList.length === 0) return null;

  const verses: BibleVerse[] = [];
  for (const item of rawList) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const num = Number(row.number ?? row.verse);
    const text = typeof row.text === "string" ? cleanVerseHtml(row.text) : "";
    if (Number.isInteger(num) && num > 0 && text.length > 0) {
      verses.push({ number: num, text });
    }
  }

  return verses.length > 0 ? verses : null;
}

async function fetchJsonWithTimeout(
  url: string,
  headers: Record<string, string>,
): Promise<unknown | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), EXTERNAL_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "GET",
      headers,
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return (await res.json()) as unknown;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function tryFetchBollsPassage(
  version: BibleVersion,
  bookMeta: BibleBook,
  chapter: number,
): Promise<BiblePassage | null> {
  const bollsCode = BOLLS_TRANSLATION_MAP[version];
  const headers = {
    Accept: "application/json",
    "User-Agent": "VeredaBiblia/1.0",
  };

  const candidates = bollsCode === "NAA" ? ["NAA"] : [bollsCode, "NAA"];
  for (const code of candidates) {
    const url = `https://bolls.life/get-text/${encodeURIComponent(code)}/${bookMeta.order}/${chapter}/`;
    for (let attempt = 0; attempt < 2; attempt++) {
      const json = await fetchJsonWithTimeout(url, headers);
      const verses = normalizeExternalVerses(json);
      if (verses) {
        return {
          version,
          book: bookMeta.id,
          bookName: bookMeta.name,
          chapter,
          totalChapters: bookMeta.chapters,
          verses,
        };
      }
    }
  }

  return null;
}

async function tryFetchExternalPassage(
  version: BibleVersion,
  bookMeta: BibleBook,
  chapter: number,
  env: NodeJS.ProcessEnv,
): Promise<BiblePassage | null> {
  if (isExternalNetworkDisabled(env)) {
    return null;
  }

  const provider = (env.BIBLE_API_PROVIDER ?? "auto").trim().toLowerCase();
  const configuredUrl = env.BIBLE_API_URL?.trim() || "";
  const token = env.BIBLE_API_TOKEN?.trim() || "";

  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  if (provider === "abibliadigital") {
    if (version === "NVI") {
      const base = (configuredUrl || "https://www.abibliadigital.com.br/api").replace(/\/+$/, "");
      const url = `${base}/verses/nvi/${encodeURIComponent(bookMeta.id)}/${chapter}`;
      const json = await fetchJsonWithTimeout(url, headers);
      const verses = normalizeExternalVerses(json);
      if (verses) {
        return { version, book: bookMeta.id, bookName: bookMeta.name, chapter, totalChapters: bookMeta.chapters, verses };
      }
    }
    return tryFetchBollsPassage(version, bookMeta, chapter);
  }

  if (provider === "custom" || (provider === "auto" && configuredUrl)) {
    if (configuredUrl) {
      const cleanBase = configuredUrl.replace(/\/+$/, "");
      const requestUrl = cleanBase.includes("abibliadigital")
        ? `${cleanBase}/verses/nvi/${encodeURIComponent(bookMeta.id)}/${chapter}`
        : `${cleanBase}/passage?${new URLSearchParams({ version, book: bookMeta.id, chapter: String(chapter) }).toString()}`;
      const json = await fetchJsonWithTimeout(requestUrl, headers);
      const verses = normalizeExternalVerses(json);
      if (verses) {
        return { version, book: bookMeta.id, bookName: bookMeta.name, chapter, totalChapters: bookMeta.chapters, verses };
      }
    }
    if (provider === "custom") return null;
  }

  return tryFetchBollsPassage(version, bookMeta, chapter);
}

function buildSummaryPassage(
  version: BibleVersion,
  bookMeta: BibleBook,
  chapter: number,
): BiblePassageResult {
  const testamentLabel =
    bookMeta.testament === "AT" ? "Antigo Testamento" : "Novo Testamento";

  const guidanceByVersion: Record<BibleVersion, string> = {
    NVI: `Resumo de estudo (${version}): ${bookMeta.name} ${chapter} integra o ${testamentLabel} (${bookMeta.chapters} capítulos no livro). Leia esta passagem em contexto observando quem fala, a quem se dirige e como ela aponta para a fidelidade de Deus.`,
    NAA: `Síntese contextual (${version}): ${bookMeta.name}, capítulo ${chapter}, pertence ao ${testamentLabel} e compõe um livro de ${bookMeta.chapters} capítulos. Ao meditar no texto, relacione a leitura com o conjunto da aliança bíblica.`,
    NAC: `Guia de leitura (${version}): você está em ${bookMeta.name} ${chapter} (${testamentLabel}, total de ${bookMeta.chapters} capítulos). Observe o propósito central do autor, a situação dos primeiros ouvintes e a aplicação prática para hoje.`,
    KJA: `Nota de leitura (${version}): ${bookMeta.name}, capítulo ${chapter} do ${testamentLabel} (${bookMeta.chapters} capítulos). Contemple a soberania de Deus revelada nesta seção das Escrituras e sua ligação com a obra de Cristo.`,
  };

  const passage: BiblePassage = {
    version,
    book: bookMeta.id,
    bookName: bookMeta.name,
    chapter,
    totalChapters: bookMeta.chapters,
    verses: [
      {
        number: 1,
        text: guidanceByVersion[version],
      },
      {
        number: 2,
        text: `Para texto integral de ${bookMeta.name} ${chapter} em ${version}, utilize os recursos gratuitos listados abaixo (YouVersion, Bible Gateway ou Bíblia Online) ou configure BIBLE_API_URL no ambiente.`,
      },
    ],
  };

  return {
    passage,
    source: "summary",
    notice: `O capítulo ${bookMeta.name} ${chapter} (${version}) ainda está em modo de guia resumido na base local offline. Os capítulos-chave de estudo já possuem texto completo versículo por versículo, e você também pode consultar o texto integral nos apps gratuitos abaixo ou conectar BIBLE_API_URL.`,
  };
}

export async function fetchBiblePassage(
  params: FetchBiblePassageParams,
  env: NodeJS.ProcessEnv = process.env,
): Promise<BiblePassageResult> {
  const { version, bookMeta, chapter } = validatePassageInput(params);
  const cacheKey = `${version}:${bookMeta.id}:${chapter}`;

  if (!isExternalNetworkDisabled(env)) {
    const cached = passageCache.get(cacheKey);
    if (cached && cached.source === "external") {
      return cached;
    }

    const externalPassage = await tryFetchExternalPassage(version, bookMeta, chapter, env);
    if (externalPassage) {
      const result: BiblePassageResult = {
        passage: externalPassage,
        source: "external",
      };
      setCachedResult(cacheKey, result);
      return result;
    }
  }

  const localPassage = getLocalPassage(version, bookMeta.id, chapter);
  if (localPassage) {
    return {
      passage: localPassage,
      source: "local",
    };
  }

  return buildSummaryPassage(version, bookMeta, chapter);
}
