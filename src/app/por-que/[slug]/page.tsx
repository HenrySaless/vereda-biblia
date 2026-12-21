import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsensusBadge, referenceUrl } from "../../../components/ui.tsx";
import { getInsight, insights } from "../../../data/insights.ts";

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getInsight(slug);
  if (!item) return { title: "Não encontrado" };
  return { title: item.question, description: item.short };
}

export default async function PorQueDetalhePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getInsight(slug);
  if (!item) notFound();

  const relatedItems = (item.related ?? [])
    .map((s) => getInsight(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <article className="mx-auto max-w-4xl px-5 pt-12 sm:px-8 sm:pt-16">
      <Link href="/por-que" className="text-sm text-muted underline decoration-gold/70 underline-offset-4 hover:text-foreground">
        ← Voltar para todas as curiosidades
      </Link>

      <header className="mt-8 border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <ConsensusBadge level={item.consensus} />
          <span className="text-xs text-muted">{item.tags.join(" · ")}</span>
        </div>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">{item.question}</h1>
        <p className="mt-5 rounded-xl border-l-2 border-gold bg-surface px-5 py-4 text-base leading-relaxed text-foreground/90">
          <strong className="font-semibold">Em resumo:</strong> {item.short}
        </p>
      </header>

      <div className="prose-vereda mt-10">
        {item.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <section aria-label="Referências bíblicas" className="mt-12 border-t border-line pt-8">
        <h2 className="font-serif text-2xl font-semibold">Passagens citadas</h2>
        <p className="mt-1 text-sm text-muted">Cada link abre a passagem na tradução NVI (Bible Gateway).</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {item.references.map((ref) => (
            <li key={ref}>
              <a
                href={referenceUrl(ref)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm hover:border-gold"
              >
                {ref}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {relatedItems.length > 0 ? (
        <section aria-label="Leituras relacionadas" className="mt-12 border-t border-line pt-8">
          <h2 className="font-serif text-2xl font-semibold">Continue lendo</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {relatedItems.map((rel) => (
              <li key={rel.slug}>
                <Link
                  href={`/por-que/${rel.slug}`}
                  className="block rounded-xl border border-line bg-surface p-5 hover:border-gold/70"
                >
                  <p className="font-serif text-xl font-semibold leading-snug">{rel.question}</p>
                  <p className="mt-2 text-sm text-muted">{rel.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
