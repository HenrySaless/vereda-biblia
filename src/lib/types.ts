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
  stageOrder?: number;
  prerequisites?: string[];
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

export type DebateStanceType = "agree" | "partial" | "disagree";

export interface DebateStance {
  id: string;
  questionId: string;
  stance: DebateStanceType;
  explanation?: string;
  authorName: string;
  createdAt: string;
}

export interface DebateQuestion {
  id: string;
  slug: string;
  question: string;
  context: string;
  authorName: string;
  tags: string[];
  references: string[];
  upvotes: number;
  voterIds: string[];
  stanceCounts: {
    agree: number;
    partial: number;
    disagree: number;
  };
  stances: DebateStance[];
  promoted: boolean;
  promotedAt?: string;
  createdAt: string;
}

export interface CreateQuestionRecord {
  id?: string;
  slug?: string;
  question: string;
  context?: string;
  authorName?: string;
  tags?: string[];
  references?: string[];
  upvotes?: number;
  voterIds?: string[];
  stanceCounts?: {
    agree: number;
    partial: number;
    disagree: number;
  };
  stances?: DebateStance[];
  promoted?: boolean;
  promotedAt?: string;
  createdAt?: string;
}

export type BibleVersion = "NVI" | "NAA" | "NAC" | "KJA";
export type HighlightScope = "verse" | "word";
export type HighlightColor = "gold" | "sage" | "clay";

export interface BibleHighlight {
  id: string;
  readerId: string;
  version: BibleVersion;
  book: string;
  chapter: number;
  verse: number;
  scope: HighlightScope;
  color: HighlightColor;
  wordIndex?: number;
  wordText?: string;
  createdAt: string;
}

export interface HighlightFilter {
  readerId?: string;
  version?: BibleVersion;
  book?: string;
  chapter?: number;
}

export interface BibleBook {
  id: string;
  name: string;
  testament: "AT" | "NT";
  chapters: number;
  order?: number;
}

export interface BibleVerse {
  number: number;
  text: string;
}

export interface BiblePassage {
  version: BibleVersion;
  book: string;
  bookName: string;
  chapter: number;
  totalChapters: number;
  verses: BibleVerse[];
}

export interface BibleProjectVideo {
  id: string;
  title: string;
  bookIds: string[];
  chapterStart?: number;
  chapterEnd?: number;
  topic: string;
  duration: string;
  youtubeUrl: string;
  embedUrl: string;
  playlistUrl: string;
  description?: string;
  isSearchFallback?: boolean;
}
