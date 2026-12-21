import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMotifDivider, ReadingProgress, SpotlightCard } from "../../../components/MotionPrimitives.tsx";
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
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-5 pt-12 sm:px-8 sm:pt-16">
        <Link
          href="/por-que"
          className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <svg
            viewBox="0 0 16 16"
            className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden
          >
            <path d="M13 8H3M7 4 3 8l4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="underline decoration-gold/70 underline-offset-4">Voltar para todas as curiosidades</span>
        </Link>

        <header className="mt-8 border-b border-line pb-9">
          <div className="flex flex-wrap items-center gap-3">
            <ConsensusBadge level={item.consensus} />
            <span className="text-xs text-muted">{item.tags.join(" · ")}</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            {item.question}
          </h1>
          <div className="mt-6 rounded-2xl border border-gold/45 bg-surface px-5 py-5 shadow-[var(--shadow-soft)] sm:px-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              <svg viewBox="0 0 16 16" className="size-3 text-gold" fill="currentColor" aria-hidden>
                <path d="M8 0 9.6 5.4 15 7l-5.4 1.6L8 14 6.4 8.6 1 7l5.4-1.6Z" />
              </svg>
              Em resumo
            </p>
            <p className="mt-2 text-base leading-relaxed text-foreground/92">{item.short}</p>
          </div>
        </header>

        <div className="prose-vereda prose-vereda-dropcap mt-10">
          {item.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-10">
          <BrandMotifDivider />
        </div>

        <section aria-label="Referências bíblicas" className="mt-4 border-t border-line pt-8">
          <h2 className="font-serif text-2xl font-semibold">Passagens citadas</h2>
          <p className="mt-1 text-sm text-muted">Cada link abre a passagem na tradução NVI (Bible Gateway).</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.references.map((ref) => (
              <li key={ref}>
                <a
                  href={referenceUrl(ref)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm transition-colors hover:border-gold hover:bg-surface-raised"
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
                  <SpotlightCard className="h-full rounded-2xl border border-line bg-surface hover:border-gold/70">
                    <Link href={`/por-que/${rel.slug}`} className="group block h-full p-5">
                      <div className="card-lift">
                        <p className="font-serif text-xl font-semibold leading-snug">
                          <span className="editorial-link">{rel.question}</span>
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{rel.short}</p>
                      </div>
                    </Link>
                  </SpotlightCard>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </>
  );
}
