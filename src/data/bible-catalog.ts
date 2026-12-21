import type { BibleBook, BibleVersion } from "../lib/types.ts";

export interface BibleVersionMeta {
  id: BibleVersion;
  label: string;
  name: string;
  description: string;
}

export const SUPPORTED_VERSIONS: readonly BibleVersion[] = ["NVI", "NAA", "NAC", "KJA"] as const;

export const BIBLE_VERSIONS: BibleVersionMeta[] = [
  {
    id: "NVI",
    label: "NVI",
    name: "Nova Versão Internacional",
    description: "Equilíbrio entre fidelidade aos originais e português contemporâneo claro.",
  },
  {
    id: "NAA",
    label: "NAA",
    name: "Nova Almeida Atualizada",
    description: "Revisão clássica da tradição Almeida com vocabulário e sintaxe renovados.",
  },
  {
    id: "NAC",
    label: "NAC",
    name: "Nova Almeida Contemporânea",
    description: "Leitura direta e fluente preservando a precisão exegética da família Almeida.",
  },
  {
    id: "KJA",
    label: "KJA",
    name: "King James Atualizada",
    description: "Estilo solene e reverente em português inspirado na tradição da King James.",
  },
];

export const bibleCatalog: BibleBook[] = [
  // Antigo Testamento (39 livros)
  { id: "gn", name: "Gênesis", testament: "AT", chapters: 50, order: 1 },
  { id: "ex", name: "Êxodo", testament: "AT", chapters: 40, order: 2 },
  { id: "lv", name: "Levítico", testament: "AT", chapters: 27, order: 3 },
  { id: "nm", name: "Números", testament: "AT", chapters: 36, order: 4 },
  { id: "dt", name: "Deuteronômio", testament: "AT", chapters: 34, order: 5 },
  { id: "js", name: "Josué", testament: "AT", chapters: 24, order: 6 },
  { id: "jz", name: "Juízes", testament: "AT", chapters: 21, order: 7 },
  { id: "rt", name: "Rute", testament: "AT", chapters: 4, order: 8 },
  { id: "1sm", name: "1 Samuel", testament: "AT", chapters: 31, order: 9 },
  { id: "2sm", name: "2 Samuel", testament: "AT", chapters: 24, order: 10 },
  { id: "1rs", name: "1 Reis", testament: "AT", chapters: 22, order: 11 },
  { id: "2rs", name: "2 Reis", testament: "AT", chapters: 25, order: 12 },
  { id: "1cr", name: "1 Crônicas", testament: "AT", chapters: 29, order: 13 },
  { id: "2cr", name: "2 Crônicas", testament: "AT", chapters: 36, order: 14 },
  { id: "ed", name: "Esdras", testament: "AT", chapters: 10, order: 15 },
  { id: "ne", name: "Neemias", testament: "AT", chapters: 13, order: 16 },
  { id: "et", name: "Ester", testament: "AT", chapters: 10, order: 17 },
  { id: "job", name: "Jó", testament: "AT", chapters: 42, order: 18 },
  { id: "sl", name: "Salmos", testament: "AT", chapters: 150, order: 19 },
  { id: "pv", name: "Provérbios", testament: "AT", chapters: 31, order: 20 },
  { id: "ec", name: "Eclesiastes", testament: "AT", chapters: 12, order: 21 },
  { id: "ct", name: "Cântico dos Cânticos", testament: "AT", chapters: 8, order: 22 },
  { id: "is", name: "Isaías", testament: "AT", chapters: 66, order: 23 },
  { id: "jr", name: "Jeremias", testament: "AT", chapters: 52, order: 24 },
  { id: "lm", name: "Lamentações", testament: "AT", chapters: 5, order: 25 },
  { id: "ez", name: "Ezequiel", testament: "AT", chapters: 48, order: 26 },
  { id: "dn", name: "Daniel", testament: "AT", chapters: 12, order: 27 },
  { id: "os", name: "Oseias", testament: "AT", chapters: 14, order: 28 },
  { id: "jl", name: "Joel", testament: "AT", chapters: 3, order: 29 },
  { id: "am", name: "Amós", testament: "AT", chapters: 9, order: 30 },
  { id: "ob", name: "Obadias", testament: "AT", chapters: 1, order: 31 },
  { id: "jn", name: "Jonas", testament: "AT", chapters: 4, order: 32 },
  { id: "mq", name: "Miqueias", testament: "AT", chapters: 7, order: 33 },
  { id: "na", name: "Naum", testament: "AT", chapters: 3, order: 34 },
  { id: "hc", name: "Habacuque", testament: "AT", chapters: 3, order: 35 },
  { id: "sf", name: "Sofonias", testament: "AT", chapters: 3, order: 36 },
  { id: "ag", name: "Ageu", testament: "AT", chapters: 2, order: 37 },
  { id: "zc", name: "Zacarias", testament: "AT", chapters: 14, order: 38 },
  { id: "ml", name: "Malaquias", testament: "AT", chapters: 4, order: 39 },

  // Novo Testamento (27 livros)
  { id: "mt", name: "Mateus", testament: "NT", chapters: 28, order: 40 },
  { id: "mc", name: "Marcos", testament: "NT", chapters: 16, order: 41 },
  { id: "lc", name: "Lucas", testament: "NT", chapters: 24, order: 42 },
  { id: "jo", name: "João", testament: "NT", chapters: 21, order: 43 },
  { id: "at", name: "Atos", testament: "NT", chapters: 28, order: 44 },
  { id: "rm", name: "Romanos", testament: "NT", chapters: 16, order: 45 },
  { id: "1co", name: "1 Coríntios", testament: "NT", chapters: 16, order: 46 },
  { id: "2co", name: "2 Coríntios", testament: "NT", chapters: 13, order: 47 },
  { id: "gl", name: "Gálatas", testament: "NT", chapters: 6, order: 48 },
  { id: "ef", name: "Efésios", testament: "NT", chapters: 6, order: 49 },
  { id: "fp", name: "Filipenses", testament: "NT", chapters: 4, order: 50 },
  { id: "cl", name: "Colossenses", testament: "NT", chapters: 4, order: 51 },
  { id: "1ts", name: "1 Tessalonicenses", testament: "NT", chapters: 5, order: 52 },
  { id: "2ts", name: "2 Tessalonicenses", testament: "NT", chapters: 3, order: 53 },
  { id: "1tm", name: "1 Timóteo", testament: "NT", chapters: 6, order: 54 },
  { id: "2tm", name: "2 Timóteo", testament: "NT", chapters: 4, order: 55 },
  { id: "tt", name: "Tito", testament: "NT", chapters: 3, order: 56 },
  { id: "fm", name: "Filemom", testament: "NT", chapters: 1, order: 57 },
  { id: "hb", name: "Hebreus", testament: "NT", chapters: 13, order: 58 },
  { id: "tg", name: "Tiago", testament: "NT", chapters: 5, order: 59 },
  { id: "1pe", name: "1 Pedro", testament: "NT", chapters: 5, order: 60 },
  { id: "2pe", name: "2 Pedro", testament: "NT", chapters: 3, order: 61 },
  { id: "1jo", name: "1 João", testament: "NT", chapters: 5, order: 62 },
  { id: "2jo", name: "2 João", testament: "NT", chapters: 1, order: 63 },
  { id: "3jo", name: "3 João", testament: "NT", chapters: 1, order: 64 },
  { id: "jd", name: "Judas", testament: "NT", chapters: 1, order: 65 },
  { id: "ap", name: "Apocalipse", testament: "NT", chapters: 22, order: 66 },
];

const catalogById = new Map<string, BibleBook>(bibleCatalog.map((b) => [b.id, b]));

export function normalizeBookId(raw: string): string {
  const clean = raw.trim().toLowerCase();
  if (clean === "jó") return "job";
  if (clean === "joão") return "jo";
  if (clean === "salmos") return "sl";
  if (clean === "gênesis" || clean === "genesis") return "gn";
  return clean;
}

export function getBibleBook(bookId: string): BibleBook | undefined {
  return catalogById.get(normalizeBookId(bookId));
}

export function isValidBibleVersion(value: string): value is BibleVersion {
  return (SUPPORTED_VERSIONS as readonly string[]).includes(value);
}
