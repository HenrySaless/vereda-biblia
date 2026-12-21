"use client";

import { AFFILIATE_REL } from "../lib/amazon.ts";
import type { Book } from "../lib/types.ts";
import { bookCategories } from "../data/books.ts";
import { FilterableList, type FacetConfig } from "./FilterableList.tsx";

export interface BookWithLink extends Book {
  href: string;
}

const facets: FacetConfig<BookWithLink>[] = [
  { key: "category", label: "Categoria", accessor: (b) => b.category, order: bookCategories },
  {
    key: "author",
    label: "Autor",
    accessor: (b) => b.author,
    order: ["C.S. Lewis", "Billy Graham", "John Stott", "Dietrich Bonhoeffer"],
  },
];

export function BooksDirectory({ items }: { items: BookWithLink[] }) {
  return (
    <FilterableList
      items={items}
      facets={facets}
      itemLabel={["livro", "livros"]}
      groupBy={(b) => b.category}
      emptyText="Nenhum livro encontrado com esses filtros."
      keyOf={(b) => b.id}
      renderItem={(b) => (
        <article id={b.id} className="scroll-mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">{b.title}</h3>
              <p className="mt-0.5 text-sm text-muted">
                {b.author} · {b.year}
                {b.originalTitle ? ` · ${b.originalTitle}` : ""}
              </p>
            </div>
            <a
              href={b.href}
              target="_blank"
              rel={AFFILIATE_REL}
              className="inline-flex shrink-0 items-center rounded-full border border-gold bg-surface px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-gold hover:text-ink"
            >
              Ver na Amazon Brasil
            </a>
          </div>

          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{b.why}</p>
          <p className="mt-2 max-w-2xl text-xs text-muted">
            <strong className="font-medium text-foreground/80">Recepção entre igrejas:</strong> {b.acceptance}
          </p>
        </article>
      )}
    />
  );
}
