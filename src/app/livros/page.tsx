import type { Metadata } from "next";
import { BooksDirectory, type BookWithLink } from "../../components/BooksDirectory.tsx";
import { PageHeader } from "../../components/ui.tsx";
import { books } from "../../data/books.ts";
import { amazonLink, amazonTag } from "../../lib/amazon.ts";

export const metadata: Metadata = {
  title: "Livros recomendados",
  description: "Livros cristãos clássicos e amplamente respeitados — C.S. Lewis, Billy Graham, John Stott, Bonhoeffer e outros — com links para a Amazon Brasil.",
};

export default function LivrosPage() {
  const tag = amazonTag();
  const items: BookWithLink[] = books.map((b) => ({ ...b, href: amazonLink(b, tag) }));

  return (
    <>
      <PageHeader
        title="Livros recomendados"
        lede="Obras respeitadas e lidas pela maioria das denominações cristãs — de C.S. Lewis e Billy Graham a Agostinho, John Stott e Dietrich Bonhoeffer."
      >
        <p className="mt-6 max-w-2xl rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-muted">
          <strong className="font-semibold text-foreground">Aviso de transparência:</strong> os links para a Amazon nesta página são
          links de afiliado. Se você comprar um livro por eles, o Vereda recebe uma pequena comissão que ajuda a manter o projeto no ar,
          sem custo adicional para você.
        </p>
      </PageHeader>
      <BooksDirectory items={items} />
    </>
  );
}
