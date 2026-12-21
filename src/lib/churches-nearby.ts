import { churches as curatedChurches, type Church, type ChurchAudience, type ChurchModel } from "../data/churches.ts";
import { haversineKm, MAX_NEARBY_KM, type ChurchWithDistance, type Coordinates } from "./churches.ts";

export interface NearbyChurchesResult {
  items: ChurchWithDistance[];
  provider: "google" | "osm" | "curated";
  radiusKm: number;
}

const EXCLUDED_NAME_RE =
  /\b(gruta|placa|via\s+sacra|cruzeiro|vale\s+do\s+amanhecer|centro\s+esp[ií]rita|terreiro|umbanda|candombl[eé]|mesquita|sinagoga|templo\s+budista|sal[aã]o\s+do\s+reino|santos\s+dos\s+[uú]ltimos\s+dias|m[oó]rmon)\b/i;

function normalizeKey(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function inferChurchMeta(name: string, rawDenomination?: string): {
  denomination: string;
  audience: ChurchAudience[];
  model: ChurchModel;
  hasCelula: boolean;
} {
  const hay = `${name} ${rawDenomination ?? ""}`.toLowerCase();

  if (/bola\s+de\s+neve/.test(hay)) {
    return { denomination: "Bola de Neve Church", audience: ["Ênfase em jovens", "Perfil moderno"], model: "Igreja em células", hasCelula: true };
  }
  if (/zion\s+church|dunamis/.test(hay)) {
    return { denomination: "Zion Church", audience: ["Ênfase em jovens", "Perfil moderno"], model: "Igreja contemporânea", hasCelula: true };
  }
  if (/lagoinha/.test(hay)) {
    return { denomination: "Batista", audience: ["Ênfase em jovens", "Perfil moderno", "Famílias"], model: "Campus / multissede", hasCelula: true };
  }
  if (/videira/.test(hay)) {
    return { denomination: "Videira", audience: ["Ênfase em jovens", "Perfil moderno", "Famílias"], model: "Igreja em células", hasCelula: true };
  }
  if (/sara\s+nossa\s+terra/.test(hay)) {
    return { denomination: "Sara Nossa Terra", audience: ["Ênfase em jovens", "Perfil moderno"], model: "Igreja em células", hasCelula: true };
  }
  if (/batista|baptist/.test(hay)) {
    return { denomination: "Batista", audience: ["Famílias", "Perfil moderno"], model: "Igreja em células", hasCelula: true };
  }
  if (/presbiterian|presbyterian/.test(hay)) {
    return { denomination: "Presbiteriana", audience: ["Perfil tradicional", "Famílias"], model: "Igreja tradicional / litúrgica", hasCelula: false };
  }
  if (/assembl[eé]ia\s+de\s+deus|ad\s+/.test(hay)) {
    return { denomination: "Assembleia de Deus", audience: ["Perfil tradicional", "Famílias"], model: "Igreja tradicional / litúrgica", hasCelula: false };
  }
  if (/quadrangular|foursquare/.test(hay)) {
    return { denomination: "Quadrangular", audience: ["Famílias", "Perfil moderno"], model: "Igreja em células", hasCelula: true };
  }
  if (/metodista|methodist/.test(hay)) {
    return { denomination: "Metodista", audience: ["Famílias", "Perfil tradicional"], model: "Igreja tradicional / litúrgica", hasCelula: false };
  }
  if (/congrega[cç][aã]o\s+crist[aã]/.test(hay)) {
    return { denomination: "Congregação Cristã", audience: ["Perfil tradicional", "Famílias"], model: "Igreja tradicional / litúrgica", hasCelula: false };
  }
  if (/renascer|apost[oó]lica|pentecostal|evang[eé]lica|comunidade\s+crist[aã]|minist[eé]rio|casa\s+de\s+ora[cç][aã]o|crist[aã]/.test(hay)) {
    return { denomination: "Evangélica / Pentecostal", audience: ["Perfil moderno", "Famílias"], model: "Igreja contemporânea", hasCelula: true };
  }
  if (/cat[oó]lica|catholic|par[oó]quia|nossa\s+senhora|s[aã]o\s+|santa\s+|matriz|capela|bas[ií]lica|catedral/.test(hay)) {
    return { denomination: "Católica", audience: ["Perfil tradicional", "Famílias"], model: "Igreja tradicional / litúrgica", hasCelula: false };
  }

  return {
    denomination: "Cristã / Evangélica",
    audience: ["Famílias", "Perfil moderno"],
    model: "Igreja contemporânea",
    hasCelula: false,
  };
}

function buildGoogleMapsUrl(name: string, lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${lat},${lng}`)}`;
}

async function fetchFromGooglePlaces(
  coords: Coordinates,
  radiusKm: number,
  apiKey: string,
): Promise<ChurchWithDistance[] | null> {
  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.formattedAddress,places.shortFormattedAddress,places.location,places.googleMapsUri,places.websiteUri,places.regularOpeningHours",
      },
      body: JSON.stringify({
        includedTypes: ["church"],
        maxResultCount: 20,
        rankPreference: "DISTANCE",
        languageCode: "pt-BR",
        locationRestriction: {
          circle: {
            center: { latitude: coords.lat, longitude: coords.lng },
            radius: Math.min(radiusKm, MAX_NEARBY_KM) * 1000,
          },
        },
      }),
      signal: AbortSignal.timeout(7000),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as {
      places?: Array<{
        id?: string;
        displayName?: { text?: string };
        formattedAddress?: string;
        shortFormattedAddress?: string;
        location?: { latitude?: number; longitude?: number };
        googleMapsUri?: string;
        regularOpeningHours?: { weekdayDescriptions?: string[] };
      }>;
    };

    const places = data.places ?? [];
    const results: ChurchWithDistance[] = [];
    for (const p of places) {
      const name = p.displayName?.text?.trim();
      const lat = p.location?.latitude;
      const lng = p.location?.longitude;
      if (!name || typeof lat !== "number" || typeof lng !== "number") continue;
      if (EXCLUDED_NAME_RE.test(name)) continue;

      const distanceKm = Math.round(haversineKm(coords, { lat, lng }) * 10) / 10;
      if (distanceKm >= radiusKm) continue;

      const meta = inferChurchMeta(name);
      const address = p.shortFormattedAddress || p.formattedAddress || "";
      const hours = p.regularOpeningHours?.weekdayDescriptions;
      const services =
        hours && hours.length > 0
          ? hours.slice(0, 3).map((line) => {
              const [day, ...rest] = line.split(":");
              return { day: day?.trim() || "Horário", time: rest.join(":").trim() || "Consulte no Maps" };
            })
          : [{ day: "Cultos e horários", time: "Consulte no Google Maps" }];

      results.push({
        id: `gplaces-${p.id ?? normalizeKey(name).slice(0, 24)}`,
        name,
        denomination: meta.denomination,
        city: "",
        state: "",
        neighborhood: address || "Região próxima",
        address,
        lat,
        lng,
        distanceKm,
        audience: meta.audience,
        model: meta.model,
        hasCelula: meta.hasCelula,
        celulaLabel: meta.hasCelula ? "Com célula" : "Sem célula",
        description: `Igreja localizada via Google Maps${address ? ` (${address})` : ""}. Abra no Google Maps para conferir fotos, rotas e horários atualizados dos cultos.`,
        services,
        mapsUrl: p.googleMapsUri || buildGoogleMapsUrl(name, lat, lng),
        source: "google",
      });
    }
    return results;
  } catch {
    return null;
  }
}

async function fetchFromOverpass(coords: Coordinates, radiusKm: number): Promise<ChurchWithDistance[]> {
  const searchRadiusM = Math.min(radiusKm, 10) * 1000;
  const query = `[out:json][timeout:10];(node["amenity"="place_of_worship"](around:${searchRadiusM},${coords.lat},${coords.lng});way["amenity"="place_of_worship"](around:${searchRadiusM},${coords.lat},${coords.lng}););out center 40;`;
  const mirrors = [
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
    "https://overpass-api.de/api/interpreter",
  ];

  for (const endpoint of mirrors) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
          "User-Agent": "VeredaBiblia/1.0 (https://github.com/HenrySaless/vereda-biblia)",
        },
        body: query,
        signal: AbortSignal.timeout(11000),
      });
      if (!res.ok) continue;
      const text = await res.text();
      if (!text.trim().startsWith("{")) continue;
      const json = JSON.parse(text) as {
        elements?: Array<{
          id: number;
          lat?: number;
          lon?: number;
          center?: { lat: number; lon: number };
          tags?: Record<string, string>;
        }>;
      };

      const out: ChurchWithDistance[] = [];
      for (const el of json.elements ?? []) {
        const tags = el.tags ?? {};
        const name = tags.name?.trim();
        const lat = el.center?.lat ?? el.lat;
        const lng = el.center?.lon ?? el.lon;
        if (!name || typeof lat !== "number" || typeof lng !== "number") continue;
        if (tags.religion && tags.religion !== "christian") continue;
        if (EXCLUDED_NAME_RE.test(name)) continue;

        const distanceKm = Math.round(haversineKm(coords, { lat, lng }) * 10) / 10;
        if (distanceKm >= radiusKm) continue;

        const meta = inferChurchMeta(name, tags.denomination);
        const street = [tags["addr:street"], tags["addr:housenumber"]].filter(Boolean).join(", ");
        const suburb = tags["addr:suburb"] || tags["addr:neighbourhood"] || "";
        const city = tags["addr:city"] || "";
        const state = tags["addr:state"] || "";
        const address = [street, suburb, city].filter(Boolean).join(" · ");

        const rawIg = tags["contact:instagram"] || tags.instagram;
        const instagramUrl = rawIg
          ? rawIg.startsWith("http")
            ? rawIg
            : `https://www.instagram.com/${rawIg.replace(/^@/, "")}/`
          : undefined;

        const rawYt = tags["contact:youtube"] || tags.youtube;
        const youtubeUrl = rawYt && rawYt.startsWith("http") ? rawYt : undefined;

        out.push({
          id: `osm-${el.id}`,
          name,
          denomination: meta.denomination,
          city,
          state,
          neighborhood: suburb || street || "Região próxima",
          address: address || undefined,
          lat,
          lng,
          distanceKm,
          audience: meta.audience,
          model: meta.model,
          hasCelula: meta.hasCelula,
          celulaLabel: meta.hasCelula ? "Com célula" : "Sem célula",
          description: `Igreja encontrada no mapa aberto (OpenStreetMap)${address ? ` em ${address}` : ""}. Clique em "Ver no Google Maps" para rotas, fotos e horários de culto atualizados.`,
          services: tags.opening_hours
            ? [{ day: "Horários no mapa", time: tags.opening_hours }]
            : [{ day: "Cultos", time: "Confira horários no Google Maps" }],
          instagramUrl,
          youtubeUrl,
          mapsUrl: buildGoogleMapsUrl(name, lat, lng),
          source: "osm",
        });
      }

      if (out.length > 0) return out;
    } catch {
      continue;
    }
  }
  return [];
}

async function fetchFromNominatim(coords: Coordinates, radiusKm: number): Promise<ChurchWithDistance[]> {
  const delta = Math.min(radiusKm, MAX_NEARBY_KM) / 111;
  const viewbox = `${coords.lng - delta},${coords.lat + delta},${coords.lng + delta},${coords.lat - delta}`;
  const queries = ["igreja evangelica", "igreja batista", "igreja"];

  const responses = await Promise.all(
    queries.map(async (q) => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(q)}&viewbox=${viewbox}&bounded=1&limit=15&addressdetails=1`;
        const res = await fetch(url, {
          headers: {
            "User-Agent": "VeredaBiblia/1.0 (https://github.com/HenrySaless/vereda-biblia)",
            "Accept-Language": "pt-BR,pt;q=0.9",
          },
          signal: AbortSignal.timeout(6000),
        });
        if (!res.ok) return [];
        return (await res.json()) as Array<{
          place_id: number;
          name?: string;
          lat: string;
          lon: string;
          address?: Record<string, string>;
        }>;
      } catch {
        return [];
      }
    }),
  );

  const out: ChurchWithDistance[] = [];
  for (const list of responses) {
    for (const item of list) {
      const name = item.name?.trim();
      const lat = Number(item.lat);
      const lng = Number(item.lon);
      if (!name || !Number.isFinite(lat) || !Number.isFinite(lng)) continue;
      if (EXCLUDED_NAME_RE.test(name)) continue;

      const distanceKm = Math.round(haversineKm(coords, { lat, lng }) * 10) / 10;
      if (distanceKm >= radiusKm) continue;

      const meta = inferChurchMeta(name);
      const addr = item.address ?? {};
      const suburb = addr.suburb || addr.neighbourhood || addr.road || "Região próxima";
      const city = addr.city || addr.town || addr.municipality || "";
      const state = addr.state || "";

      out.push({
        id: `nom-${item.place_id}`,
        name,
        denomination: meta.denomination,
        city,
        state,
        neighborhood: suburb,
        address: [addr.road, suburb, city].filter(Boolean).join(" · ") || undefined,
        lat,
        lng,
        distanceKm,
        audience: meta.audience,
        model: meta.model,
        hasCelula: meta.hasCelula,
        celulaLabel: meta.hasCelula ? "Com célula" : "Sem célula",
        description: `Igreja localizada na região${city ? ` de ${city}` : ""}. Abra no Google Maps para rotas, avaliações e horários de culto.`,
        services: [{ day: "Cultos", time: "Confira horários no Google Maps" }],
        mapsUrl: buildGoogleMapsUrl(name, lat, lng),
        source: "osm",
      });
    }
  }
  return out;
}

function mergeAndDedupe(
  curated: ChurchWithDistance[],
  live: ChurchWithDistance[],
  radiusKm: number,
): ChurchWithDistance[] {
  const merged: ChurchWithDistance[] = [];
  const seenKeys = new Set<string>();

  for (const item of curated) {
    if (typeof item.distanceKm === "number" && item.distanceKm < radiusKm) {
      seenKeys.add(normalizeKey(item.name));
      merged.push({
        ...item,
        mapsUrl: item.mapsUrl || buildGoogleMapsUrl(item.name, item.lat, item.lng),
        source: "curated",
      });
    }
  }

  for (const item of live) {
    if (typeof item.distanceKm !== "number" || item.distanceKm >= radiusKm) continue;
    const key = normalizeKey(item.name);
    if (!key || seenKeys.has(key)) continue;

    // Evita duplicata espacial muito próxima com nome parecido
    const isNearDuplicate = merged.some(
      (existing) =>
        haversineKm({ lat: existing.lat, lng: existing.lng }, { lat: item.lat, lng: item.lng }) < 0.08 &&
        (normalizeKey(existing.name).includes(key.slice(0, 12)) || key.includes(normalizeKey(existing.name).slice(0, 12))),
    );
    if (isNearDuplicate) continue;

    seenKeys.add(key);
    merged.push(item);
  }

  return merged.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
}

export async function findNearbyChurches(
  coords: Coordinates,
  radiusKm = MAX_NEARBY_KM,
  env: NodeJS.ProcessEnv = process.env,
): Promise<NearbyChurchesResult> {
  const safeRadius = Math.min(Math.max(1, radiusKm), MAX_NEARBY_KM);

  const curatedNearby: ChurchWithDistance[] = curatedChurches
    .map((church) => ({
      ...church,
      distanceKm: Math.round(haversineKm(coords, { lat: church.lat, lng: church.lng }) * 10) / 10,
      source: "curated" as const,
      mapsUrl: buildGoogleMapsUrl(church.name, church.lat, church.lng),
    }))
    .filter((c) => c.distanceKm < safeRadius);

  if (env.NODE_ENV === "test") {
    return {
      items: curatedNearby.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999)),
      provider: "curated",
      radiusKm: safeRadius,
    };
  }

  const googleKey = env.GOOGLE_MAPS_API_KEY?.trim();
  if (googleKey) {
    const googleItems = await fetchFromGooglePlaces(coords, safeRadius, googleKey);
    if (googleItems && googleItems.length > 0) {
      return {
        items: mergeAndDedupe(curatedNearby, googleItems, safeRadius),
        provider: "google",
        radiusKm: safeRadius,
      };
    }
  }

  const [overpassItems, nominatimItems] = await Promise.all([
    fetchFromOverpass(coords, safeRadius),
    fetchFromNominatim(coords, safeRadius),
  ]);

  const live = [...overpassItems, ...nominatimItems];
  if (live.length > 0) {
    return {
      items: mergeAndDedupe(curatedNearby, live, safeRadius),
      provider: "osm",
      radiusKm: safeRadius,
    };
  }

  return {
    items: curatedNearby.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999)),
    provider: "curated",
    radiusKm: safeRadius,
  };
}
