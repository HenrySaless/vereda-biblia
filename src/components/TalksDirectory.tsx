"use client";

import type { Talk } from "../data/talks.ts";
import { FilterableList, type FacetConfig } from "./FilterableList.tsx";
import { referenceUrl } from "./ui.tsx";

const facets: FacetConfig<Talk>[] = [
  {
    key: "origin",
    label: "Origem",
    accessor: (t) => t.origin,
    order: ["Nacional", "Internacional"],
  },
  {
    key: "theme",
    label: "Tema",
    accessor: (t) => t.theme,
    order: [
      "Discipulado e Vida Cristã",
      "Evangelho e Graça",
      "Oração e Espírito Santo",
      "Missão e Cultura",
      "Palavra e Teologia",
      "Consolo e Esperança",
      "Família e Relacionamentos",
    ],
  },
  {
    key: "language",
    label: "Idioma",
    accessor: (t) => t.language,
    order: ["Português", "Inglês"],
  },
  {
    key: "speaker",
    label: "Pregador",
    accessor: (t) => t.speaker,
  },
];

export function TalksDirectory({ items }: { items: Talk[] }) {
  return (
    <FilterableList
      items={items}
      facets={facets}
      itemLabel={["pregação", "pregações"]}
      groupBy={(t) => t.origin}
      emptyText="Nenhuma pregação encontrada com essa combinação de filtros."
      keyOf={(t) => t.id}
      renderItem={(t) => (
        <article id={t.id} className="scroll-mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">
              <a
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-baseline gap-1.5 underline decoration-gold/75 underline-offset-4 hover:decoration-2"
              >
                <span>{t.title}</span>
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
            <span className="text-xs font-medium text-muted">
              {t.speaker} · {t.ministry}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
            {t.featured ? (
              <span className="rounded-full border border-gold bg-gold/15 px-2.5 py-0.5 font-semibold text-foreground">
                Destaque
              </span>
            ) : null}
            <span className="rounded-full border border-gold/70 bg-gold/10 px-2.5 py-0.5 font-medium text-foreground/85">
              {t.origin}
            </span>
            <span className="rounded-full bg-foreground/[0.06] px-2.5 py-0.5 text-foreground/80">{t.theme}</span>
            <span className="rounded-full border border-line bg-background px-2.5 py-0.5 text-muted">
              {t.language}
            </span>
            <span className="tabular-nums rounded-full border border-line px-2.5 py-0.5 text-muted">
              {t.duration}
              {t.year ? ` · ${t.year}` : ""}
            </span>
          </div>

          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{t.summary}</p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-muted">Textos-base:</span>
            {t.scriptureRefs.map((ref) => (
              <a
                key={ref}
                href={referenceUrl(ref)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-foreground/85 transition-colors hover:border-gold"
              >
                {ref}
              </a>
            ))}
          </div>
        </article>
      )}
    />
  );
}
