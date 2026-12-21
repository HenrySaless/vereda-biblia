import type { SearchEntry } from "./types.ts";
import { bibles } from "../data/bibles.ts";
import { books } from "../data/books.ts";
import { churches } from "../data/churches.ts";
import { seedCommunityQuestions } from "../data/community-seed.ts";
import { courses } from "../data/courses.ts";
import { chronologicalBlocks, devotionalModalitiesSummary } from "../data/devotionals.ts";
import { eras } from "../data/eras.ts";
import { nationalEvents } from "../data/events.ts";
import { insights } from "../data/insights.ts";
import { talks } from "../data/talks.ts";

export type SearchKind =
  | "Curiosidade"
  | "Bíblia"
  | "Época"
  | "Curso"
  | "Livro"
  | "Pregação"
  | "Devocional"
  | "Igreja"
  | "Evento"
  | "Comunidade"
  | "Página";

export interface IndexedSearchEntry extends SearchEntry {
  kind: SearchKind;
}

export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

const STRUCTURAL_PAGES: IndexedSearchEntry[] = [
  {
    kind: "Página",
    title: "Leitor bíblico Vereda (NVI, NAA, NAC, KJA) e BibleProject",
    section: "Bíblias e leitura",
    href: "/biblias",
    external: false,
    text: "Leitor bíblico no site NVI NAA NAC KJA grifar versículo palavra BibleProject Português vídeos",
  },
  {
    kind: "Página",
    title: "Comunidade de debates",
    section: "Comunidade",
    href: "/comunidade",
    external: false,
    text: "Publicar perguntas debates votos up concordo totalmente concordo em partes discordo teologia pentecostal",
  },
  {
    kind: "Página",
    title: "Devocional Clássica",
    section: "Devocional",
    href: "/devocional",
    external: false,
    text: "Devocional 365 dias ordem cronológica plano personalizado leitura diária oração",
  },
  {
    kind: "Página",
    title: "Grandes pregações",
    section: "Grandes pregações",
    href: "/pregacoes",
    external: false,
    text: "Pregações sermões nacionais internacionais JesusCopy Douglas Gonçalves Ap. Rina Billy Graham Tim Keller",
  },
  {
    kind: "Página",
    title: "Igrejas próximas",
    section: "Igrejas próximas",
    href: "/igrejas",
    external: false,
    text: "Encontrar igrejas perto geolocalização denominação jovens moderna tradicional célula horários cultos Instagram YouTube",
  },
  {
    kind: "Página",
    title: "Eventos nacionais cristãos",
    section: "Eventos nacionais",
    href: "/eventos",
    external: false,
    text: "Conferências eventos Brasil regiões Sudeste Nordeste Sul Centro-Oeste Norte Dunamis JesusCopy Bola de Neve",
  },
  {
    kind: "Página",
    title: "Apoie o projeto (Pix, PayPal e Stripe)",
    section: "Apoie o projeto",
    href: "/apoie",
    external: false,
    text: "Doações apoio voluntário Pix QR Code PayPal Stripe projeto gratuito",
  },
];

export function buildIndex(): IndexedSearchEntry[] {
  return [
    ...STRUCTURAL_PAGES,
    ...insights.map((i) => ({
      kind: "Curiosidade" as const,
      title: i.question,
      section: "Por quê?",
      href: `/por-que/${i.slug}`,
      external: false,
      text: [i.short, i.tags.join(" "), i.references.join(" ")].join(" "),
    })),
    ...bibles.map((b) => ({
      kind: "Bíblia" as const,
      title: b.name,
      section: "Bíblias grátis",
      href: b.url,
      external: true,
      text: [b.description, b.versions, b.features.join(" "), b.platforms.join(" ")].join(" "),
    })),
    ...eras.map((e) => ({
      kind: "Época" as const,
      title: e.name,
      section: "Contexto histórico",
      href: `/contexto#${e.id}`,
      external: false,
      text: [e.period, e.setting, e.books.join(" ")].join(" "),
    })),
    ...courses.map((c) => ({
      kind: "Curso" as const,
      title: c.title,
      section: "Cursos",
      href: c.url,
      external: true,
      text: [c.provider, c.area, c.description, (c.prerequisites ?? []).join(" ")].join(" "),
    })),
    ...books.map((b) => ({
      kind: "Livro" as const,
      title: b.title,
      section: "Livros",
      href: `/livros#${b.id}`,
      external: false,
      text: [b.author, b.originalTitle ?? "", b.category, b.why].join(" "),
    })),
    ...talks.map((t) => ({
      kind: "Pregação" as const,
      title: t.title,
      section: "Grandes pregações",
      href: `/pregacoes#${t.id}`,
      external: false,
      text: [t.speaker, t.ministry, t.origin, t.theme, t.summary, t.scriptureRefs.join(" ")].join(" "),
    })),
    ...devotionalModalitiesSummary.map((d) => ({
      kind: "Devocional" as const,
      title: d.title,
      section: "Devocional Clássica",
      href: `/devocional#${d.id}`,
      external: false,
      text: [d.description, "devocional 365 dias cronológica personalizado"].join(" "),
    })),
    ...chronologicalBlocks.map((block) => ({
      kind: "Devocional" as const,
      title: `${block.era}: ${block.title}`,
      section: "Devocional cronológica",
      href: `/devocional#panel-cronologico`,
      external: false,
      text: [
        block.period,
        block.historicalContext,
        block.readings.map((r) => `${r.label} ${r.focus}`).join(" "),
      ].join(" "),
    })),
    ...churches.map((c) => ({
      kind: "Igreja" as const,
      title: c.name,
      section: "Igrejas próximas",
      href: `/igrejas#${c.id}`,
      external: false,
      text: [
        c.denomination,
        c.city,
        c.state,
        c.neighborhood,
        c.model,
        c.celulaLabel,
        c.audience.join(" "),
        c.description,
      ].join(" "),
    })),
    ...nationalEvents.map((ev) => ({
      kind: "Evento" as const,
      title: ev.name,
      section: "Eventos nacionais",
      href: `/eventos#${ev.id}`,
      external: false,
      text: [
        ev.organizer,
        ev.region,
        ev.city,
        ev.state,
        ev.period,
        ev.format,
        ev.description,
        ev.highlights.join(" "),
      ].join(" "),
    })),
    ...seedCommunityQuestions.map((q) => ({
      kind: "Comunidade" as const,
      title: q.question,
      section: "Comunidade",
      href: `/comunidade#${q.id}`,
      external: false,
      text: [q.context, q.authorName, q.tags.join(" "), q.references.join(" ")].join(" "),
    })),
  ];
}

export function search<T extends SearchEntry>(index: T[], query: string, limit = 12): T[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const scored: { entry: T; score: number }[] = [];
  for (const entry of index) {
    const title = normalize(entry.title);
    const body = normalize(entry.text);
    let score = 0;
    let all = true;
    for (const t of terms) {
      if (title.includes(t)) score += 3;
      else if (body.includes(t)) score += 1;
      else all = false;
    }
    if (all) scored.push({ entry, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.entry);
}
