export type Platform = "Web" | "Android" | "iOS" | "Desktop";
export type Language = "Português" | "Inglês" | "Espanhol" | "Hebraico" | "Grego" | "Multilíngue";

export interface BibleResource {
  id: string;
  name: string;
  url: string;
  maker: string;
  platforms: Platform[];
  languages: Language[];
  features: string[];
  versions: string;
  description: string;
  free: true;
  tradition: "Ecumênico" | "Evangélico" | "Católico" | "Judaico" | "Acadêmico";
}

export interface Era {
  id: string;
  order: number;
  name: string;
  period: string;
  startYear: number;
  setting: string;
  whyItMatters: string;
  books: string[];
  references: string[];
}

export type Consensus = "Consenso" | "Amplamente aceito" | "Debatido";

export interface Insight {
  slug: string;
  question: string;
  short: string;
  body: string[];
  references: string[];
  consensus: Consensus;
  tags: string[];
  related?: string[];
}

export type CourseArea =
  | "Antigo Testamento"
  | "Novo Testamento"
  | "Teologia sistemática"
  | "História da Igreja"
  | "Línguas originais"
  | "Hermenêutica"
  | "Apologética"
  | "Panorama bíblico";

export type Level = "Iniciante" | "Intermediário" | "Avançado";
export type Format = "Vídeos" | "Áudio" | "Texto" | "Exercícios";
export type Certificate = "Sem certificado" | "Certificado grátis" | "Certificado pago opcional";
export type CourseType = "Acadêmico" | "Ministerial";

export interface Course {
  id: string;
  title: string;
  provider: string;
  url: string;
  area: CourseArea;
  language: "Português" | "Inglês";
  level: Level;
  type: CourseType;
  formats: Format[];
  certificate: Certificate;
  access: string;
  description: string;
}

export type BookCategory =
  | "Clássicos da fé"
  | "Apologética"
  | "Vida cristã"
  | "Estudo bíblico"
  | "Biografias e testemunhos"
  | "Ficção";

export interface Book {
  id: string;
  title: string;
  originalTitle?: string;
  author: string;
  year: number;
  category: BookCategory;
  why: string;
  acceptance: string;
}

export interface SearchEntry {
  title: string;
  section: string;
  href: string;
  external: boolean;
  text: string;
}
