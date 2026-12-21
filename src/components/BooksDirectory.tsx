"use client";

import { bookCategories } from "../data/books.ts";
import { AFFILIATE_REL } from "../lib/amazon.ts";
import type { Book } from "../lib/types.ts";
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
        <article id={b.id} className="scroll-mt-24">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">{b.title}</h3>
              <p className="tabular-nums mt-0.5 text-sm text-muted">
                {b.author} · {b.year}
                {b.originalTitle ? ` · ${b.originalTitle}` : ""}
              </p>
            </div>
            <a
              href={b.href}
              target="_blank"
              rel={AFFILIATE_REL}
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-[background-color,color,transform,box-shadow] duration-200 hover:bg-gold hover:text-ink hover:shadow-[0_8px_20px_-10px_rgba(195,154,85,0.65)] active:scale-[0.97]"
            >
              <span>Ver na Amazon Brasil</span>
              <svg
                viewBox="0 0 16 16"
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{b.why}</p>
          <p className="mt-2 max-w-2xl text-xs text-muted">
            <strong className="font-medium text-foreground/85">Recepção entre igrejas:</strong> {b.acceptance}
          </p>
        </article>
      )}
    />
  );
}
