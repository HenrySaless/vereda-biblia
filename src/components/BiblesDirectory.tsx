"use client";

import type { BibleResource } from "../lib/types.ts";
import { FilterableList, type FacetConfig } from "./FilterableList.tsx";

const facets: FacetConfig<BibleResource>[] = [
  { key: "platforms", label: "Plataforma", accessor: (b) => b.platforms, order: ["Web", "Android", "iOS", "Desktop"] },
  { key: "languages", label: "Idioma", accessor: (b) => b.languages, order: ["Português", "Inglês", "Espanhol", "Hebraico", "Grego", "Multilíngue"] },
  { key: "tradition", label: "Tradição / foco", accessor: (b) => b.tradition, order: ["Ecumênico", "Evangélico", "Católico", "Judaico", "Acadêmico"] },
  { key: "features", label: "Recursos", accessor: (b) => b.features },
];

export function BiblesDirectory({ items }: { items: BibleResource[] }) {
  return (
    <FilterableList
      items={items}
      facets={facets}
      itemLabel={["recurso", "recursos"]}
      emptyText="Nenhum app ou site de Bíblia bate com essa combinação de filtros."
      keyOf={(b) => b.id}
      renderItem={(b) => (
        <article>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl font-semibold tracking-tight">
              <a
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-gold/70 underline-offset-4 hover:decoration-2"
              >
                {b.name}
              </a>
            </h2>
            <span className="text-xs text-muted">{b.maker}</span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5 text-xs">
            <span className="rounded-full border border-sage/70 px-2.5 py-0.5 font-medium text-foreground/85">Gratuito</span>
            <span className="rounded-full border border-line px-2.5 py-0.5 text-muted">{b.tradition}</span>
            {b.platforms.map((p) => (
              <span key={p} className="rounded-full bg-foreground/[0.06] px-2.5 py-0.5 text-foreground/80">
                {p}
              </span>
            ))}
            {b.languages.map((l) => (
              <span key={l} className="rounded-full border border-line px-2.5 py-0.5 text-muted">
                {l}
              </span>
            ))}
          </div>

          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{b.description}</p>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            <strong className="font-medium text-foreground/80">Versões:</strong> {b.versions}
          </p>

          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
            {b.features.map((f) => (
              <span key={f}>• {f}</span>
            ))}
          </div>
        </article>
      )}
    />
  );
}
