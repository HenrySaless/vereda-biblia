import type { Book } from "./types.ts";

export const AMAZON_BASE = "https://www.amazon.com.br/s";

/**
 * Monta um link de busca da Amazon Brasil para o livro.
 * Usamos busca (título + autor) em vez de ASIN porque edições e ASINs mudam;
 * o tag de associado vale para a compra feita a partir dessa visita.
 */
export function amazonLink(book: Pick<Book, "title" | "author">, tag?: string): string {
  const params = new URLSearchParams({ k: `${book.title} ${book.author}`, i: "stripbooks" });
  const cleanTag = (tag ?? "").trim();
  if (cleanTag) params.set("tag", cleanTag);
  return `${AMAZON_BASE}?${params.toString()}`;
}

export const AFFILIATE_REL = "sponsored nofollow noopener noreferrer";

export function amazonTag(): string {
  return (typeof process !== "undefined" && process.env.AMAZON_TAG) || "";
}
