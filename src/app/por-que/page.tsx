import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal, SpotlightCard } from "../../components/MotionPrimitives.tsx";
import { PromotedInsightsSection } from "../../components/PromotedInsightsSection.tsx";
import { ConsensusBadge, PageHeader } from "../../components/ui.tsx";
import { seedCommunityQuestions } from "../../data/community-seed.ts";
import { insights, pentecostalSlugs } from "../../data/insights.ts";
import type { Insight } from "../../lib/types.ts";

export const metadata: Metadata = {
  title: "Por quê?",
  description:
    "Curiosidades bíblicas, teologia pentecostal alinhada à Bola de Neve Church / Ap. Rina e JesusCopy, além de perguntas promovidas pela comunidade.",
};

function InsightCard({ item }: { item: Insight }) {
  return (
    <li data-insight-card>
      <SpotlightCard className="h-full rounded-2xl border border-line bg-surface hover:border-gold/70">
        <Link href={`/por-que/${item.slug}`} className="group block h-full p-6 sm:p-7">
          <div className="card-lift flex h-full flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <ConsensusBadge level={item.consensus} />
                <span className="text-xs text-muted">{item.tags.join(" · ")}</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug tracking-tight">
                <span className="editorial-link">{item.question}</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{item.short}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
              <span className="truncate pr-3">{item.references.slice(0, 3).join(", ")}</span>
              <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-foreground underline decoration-gold underline-offset-4">
                Ler explicação
                <svg
                  viewBox="0 0 16 16"
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>
        </Link>
      </SpotlightCard>
    </li>
  );
}

export default function PorQuePage() {
  const classicInsights = insights.filter((i) => !pentecostalSlugs.has(i.slug));
  const pentecostalInsights = insights.filter((i) => pentecostalSlugs.has(i.slug));
  const initialPromoted = seedCommunityQuestions.filter((q) => q.promoted);

  return (
    <>
      <PageHeader
        title="Por quê?"
        lede="Detalhes que passam batido numa leitura rápida, fundamentos da teologia pentecostal e do discipulado prático (Bola de Neve Church / Ap. Rina e JesusCopy), e perguntas promovidas pela comunidade."
      >
        <div className="mt-6 flex flex-wrap gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <ConsensusBadge level="Consenso" /> amplo acordo histórico ou textual
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ConsensusBadge level="Amplamente aceito" /> leitura majoritária, com nuances
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ConsensusBadge level="Debatido" /> mais de uma interpretação séria
          </span>
        </div>
      </PageHeader>

      <section aria-labelledby="pentecostal-heading" className="mx-auto max-w-7xl px-5 pt-11 sm:px-8">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Bola de Neve Church · Ap. Rina · JesusCopy
            </p>
            <h2 id="pentecostal-heading" className="mt-1.5 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Teologia Pentecostal &amp; Discipulado Prático
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Ensinamentos bíblicos sobre Espírito Santo, dons espirituais, cultura e missão, vida no altar e imitação prática de Cristo.
            </p>
          </div>
          <Link
            href="/comunidade"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-gold"
          >
            Debater na Comunidade
          </Link>
        </div>

        <ScrollReveal staggerSelector="[data-insight-card]">
          <ul className="grid gap-5 md:grid-cols-2">
            {pentecostalInsights.map((item) => (
              <InsightCard key={item.slug} item={item} />
            ))}
          </ul>
        </ScrollReveal>
      </section>

      <section aria-labelledby="classic-insights-heading" className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
        <div className="mb-6 border-t border-line pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            História, línguas e costumes
          </p>
          <h2 id="classic-insights-heading" className="mt-1.5 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Curiosidades de contexto bíblico
          </h2>
        </div>

        <ScrollReveal staggerSelector="[data-insight-card]">
          <ul className="grid gap-5 md:grid-cols-2">
            {classicInsights.map((item) => (
              <InsightCard key={item.slug} item={item} />
            ))}
          </ul>
        </ScrollReveal>
      </section>

      <PromotedInsightsSection initialPromoted={initialPromoted} />
    </>
  );
}
