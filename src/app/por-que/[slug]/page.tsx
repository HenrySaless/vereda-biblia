import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMotifDivider, ReadingProgress, SpotlightCard } from "../../../components/MotionPrimitives.tsx";
import { ConsensusBadge, referenceUrl } from "../../../components/ui.tsx";
import { getInsight, insights } from "../../../data/insights.ts";
import { getPromotedQuestionBySlug, STANCE_LABELS } from "../../../lib/community.ts";

export const dynamicParams = true;

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getInsight(slug);
  if (item) {
    return { title: item.question, description: item.short };
  }

  const promoted = await getPromotedQuestionBySlug(slug);
  if (promoted) {
    return {
      title: promoted.question,
      description: promoted.context || "Debate promovido pela comunidade Vereda.",
    };
  }

  return { title: "Não encontrado" };
}

export default async function PorQueDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getInsight(slug);

  if (item) {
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

  const promoted = await getPromotedQuestionBySlug(slug);
  if (!promoted) notFound();

  const totalStances =
    promoted.stanceCounts.agree +
    promoted.stanceCounts.partial +
    promoted.stanceCounts.disagree;

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-5 pt-12 sm:px-8 sm:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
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
            <span className="underline decoration-gold/70 underline-offset-4">Voltar para Por quê?</span>
          </Link>

          <Link
            href={`/comunidade#${promoted.id}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-gold"
          >
            Participar do debate na Comunidade
          </Link>
        </div>

        <header className="mt-8 border-b border-line pb-9">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/80 bg-gold/15 px-3 py-0.5 font-semibold text-foreground">
              <span className="size-1.5 rounded-full bg-gold" aria-hidden />
              Promovida da comunidade
            </span>
            <span className="tabular-nums text-muted">
              ▲ {promoted.upvotes} votos · {totalStances} posicionamentos
            </span>
            {promoted.tags.length > 0 ? (
              <span className="text-muted">{promoted.tags.join(" · ")}</span>
            ) : null}
          </div>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            {promoted.question}
          </h1>

          {promoted.context ? (
            <div className="mt-6 rounded-2xl border border-gold/45 bg-surface px-5 py-5 shadow-[var(--shadow-soft)] sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                Contexto levantado por {promoted.authorName}
              </p>
              <p className="mt-2 text-base leading-relaxed text-foreground/92">{promoted.context}</p>
            </div>
          ) : null}
        </header>

        <section aria-label="Síntese dos posicionamentos" className="mt-10">
          <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
            Posicionamentos da comunidade
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-sage/60 bg-sage/10 p-4">
              <p className="text-xs font-medium text-muted">Concordo totalmente</p>
              <p className="mt-1 tabular-nums font-serif text-3xl font-semibold">
                {promoted.stanceCounts.agree}
              </p>
            </div>
            <div className="rounded-xl border border-gold/60 bg-gold/10 p-4">
              <p className="text-xs font-medium text-muted">Concordo em partes</p>
              <p className="mt-1 tabular-nums font-serif text-3xl font-semibold">
                {promoted.stanceCounts.partial}
              </p>
            </div>
            <div className="rounded-xl border border-clay/60 bg-clay/10 p-4">
              <p className="text-xs font-medium text-muted">Discordo</p>
              <p className="mt-1 tabular-nums font-serif text-3xl font-semibold">
                {promoted.stanceCounts.disagree}
              </p>
            </div>
          </div>

          {promoted.stances.length > 0 ? (
            <ul className="mt-6 space-y-3">
              {promoted.stances.map((st) => (
                <li
                  key={st.id}
                  className="rounded-2xl border border-line bg-surface p-5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-accent">
                      {STANCE_LABELS[st.stance]}
                    </span>
                    <span className="text-muted">· {st.authorName}</span>
                  </div>
                  {st.explanation ? (
                    <p className="mt-2 font-serif text-base leading-relaxed text-foreground/92">
                      {st.explanation}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : null}
        </section>

        <div className="mt-10">
          <BrandMotifDivider />
        </div>

        {promoted.references.length > 0 ? (
          <section aria-label="Referências bíblicas" className="mt-4 border-t border-line pt-8">
            <h2 className="font-serif text-2xl font-semibold">Passagens citadas</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {promoted.references.map((ref) => (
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
        ) : null}
      </article>
    </>
  );
}
