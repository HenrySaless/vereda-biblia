import type { SearchEntry } from "./types.ts";
import { bibles } from "../data/bibles.ts";
import { eras } from "../data/eras.ts";
import { insights } from "../data/insights.ts";
import { courses } from "../data/courses.ts";
import { books } from "../data/books.ts";

export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function buildIndex(): SearchEntry[] {
  return [
    ...insights.map((i) => ({
      title: i.question,
      section: "Por quê?",
      href: `/por-que/${i.slug}`,
      external: false,
      text: [i.short, i.tags.join(" "), i.references.join(" ")].join(" "),
    })),
    ...bibles.map((b) => ({
      title: b.name,
      section: "Bíblias grátis",
      href: b.url,
      external: true,
      text: [b.description, b.versions, b.features.join(" "), b.platforms.join(" ")].join(" "),
    })),
    ...eras.map((e) => ({
      title: e.name,
      section: "Contexto histórico",
      href: `/contexto#${e.id}`,
      external: false,
      text: [e.period, e.setting, e.books.join(" ")].join(" "),
    })),
    ...courses.map((c) => ({
      title: c.title,
      section: "Cursos",
      href: c.url,
      external: true,
      text: [c.provider, c.area, c.description].join(" "),
    })),
    ...books.map((b) => ({
      title: b.title,
      section: "Livros",
      href: `/livros#${b.id}`,
      external: false,
      text: [b.author, b.originalTitle ?? "", b.category, b.why].join(" "),
    })),
  ];
}

export function search(index: SearchEntry[], query: string, limit = 12): SearchEntry[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const scored: { entry: SearchEntry; score: number }[] = [];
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
