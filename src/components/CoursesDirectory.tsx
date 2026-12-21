"use client";

import type { Course } from "../lib/types.ts";
import { FilterableList, type FacetConfig } from "./FilterableList.tsx";

const areaOrder = [
  "Panorama bíblico",
  "Antigo Testamento",
  "Novo Testamento",
  "Teologia sistemática",
  "Hermenêutica",
  "História da Igreja",
  "Línguas originais",
  "Apologética",
] as const;

const facets: FacetConfig<Course>[] = [
  { key: "area", label: "Área", accessor: (c) => c.area, order: areaOrder },
  { key: "language", label: "Idioma", accessor: (c) => c.language, order: ["Português", "Inglês"] },
  { key: "level", label: "Nível", accessor: (c) => c.level, order: ["Iniciante", "Intermediário", "Avançado"] },
  { key: "type", label: "Tipo", accessor: (c) => c.type, order: ["Acadêmico", "Ministerial"] },
  { key: "formats", label: "Formato", accessor: (c) => c.formats, order: ["Vídeos", "Áudio", "Texto", "Exercícios"] },
  {
    key: "certificate",
    label: "Certificado",
    accessor: (c) => c.certificate,
    order: ["Certificado grátis", "Certificado pago opcional", "Sem certificado"],
  },
];

export function CoursesDirectory({ items }: { items: Course[] }) {
  return (
    <FilterableList
      items={items}
      facets={facets}
      itemLabel={["curso", "cursos"]}
      groupBy={(c) => c.area}
      emptyText="Nenhum curso gratuito encontrado com essa combinação de filtros."
      keyOf={(c) => c.id}
      renderItem={(c) => (
        <article>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-baseline gap-1.5 underline decoration-gold/75 underline-offset-4 hover:decoration-2"
              >
                <span>{c.title}</span>
                <svg
                  viewBox="0 0 16 16"
                  className="size-3.5 shrink-0 text-gold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </h3>
            <span className="text-xs text-muted">{c.provider}</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
            <span className="rounded-full border border-gold/70 bg-gold/10 px-2.5 py-0.5 font-medium text-foreground/85">{c.language}</span>
            <span className="rounded-full bg-foreground/[0.06] px-2.5 py-0.5 text-foreground/80">{c.type}</span>
            <span className="rounded-full bg-foreground/[0.06] px-2.5 py-0.5 text-foreground/80">{c.level}</span>
            <span className="rounded-full border border-line bg-background px-2.5 py-0.5 text-muted">{c.certificate}</span>
            {c.formats.map((f) => (
              <span key={f} className="rounded-full border border-line px-2.5 py-0.5 text-muted">
                {f}
              </span>
            ))}
          </div>

          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{c.description}</p>
          <p className="mt-2 text-xs text-muted">
            <strong className="font-medium text-foreground/85">Acesso:</strong> {c.access}
          </p>
        </article>
      )}
    />
  );
}
