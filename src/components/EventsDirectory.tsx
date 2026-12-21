"use client";

import { regionOrder, type NationalEvent } from "../data/events.ts";
import { FilterableList, type FacetConfig } from "./FilterableList.tsx";

const facets: FacetConfig<NationalEvent>[] = [
  {
    key: "region",
    label: "Região do Brasil",
    accessor: (e) => e.region,
    order: regionOrder,
  },
  {
    key: "organizer",
    label: "Organizador",
    accessor: (e) => e.organizer,
    order: ["Dunamis Movement", "JesusCopy", "Bola de Neve Church"],
  },
  {
    key: "format",
    label: "Formato",
    accessor: (e) => e.format,
    order: ["Online e Presencial", "Presencial", "Híbrido"],
  },
];

export function EventsDirectory({ items }: { items: NationalEvent[] }) {
  return (
    <FilterableList
      items={items}
      facets={facets}
      itemLabel={["evento", "eventos"]}
      groupBy={(e) => e.region}
      emptyText="Nenhum evento encontrado com essa combinação de filtros."
      keyOf={(e) => e.id}
      renderItem={(ev) => (
        <article id={ev.id} className="scroll-mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">
              <a
                href={ev.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-baseline gap-1.5 underline decoration-gold/75 underline-offset-4 hover:decoration-2"
              >
                <span>{ev.name}</span>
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
              {ev.city} ({ev.state})
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
            {ev.featured ? (
              <span className="rounded-full border border-gold bg-gold/15 px-2.5 py-0.5 font-semibold text-foreground">
                Destaque nacional
              </span>
            ) : null}
            <span className="rounded-full border border-gold/70 bg-gold/10 px-2.5 py-0.5 font-medium text-foreground">
              {ev.organizer}
            </span>
            <span className="rounded-full bg-foreground/[0.06] px-2.5 py-0.5 text-foreground/80">{ev.region}</span>
            <span className="rounded-full border border-line bg-background px-2.5 py-0.5 text-muted">
              {ev.format}
            </span>
            <span className="rounded-full border border-line px-2.5 py-0.5 text-muted">{ev.period}</span>
          </div>

          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{ev.description}</p>

          <ul className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
            {ev.highlights.map((h) => (
              <li key={h} className="rounded-full border border-line bg-surface px-2.5 py-0.5">
                {h}
              </li>
            ))}
          </ul>
        </article>
      )}
    />
  );
}
