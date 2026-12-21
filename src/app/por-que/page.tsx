import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal, SpotlightCard } from "../../components/MotionPrimitives.tsx";
import { ConsensusBadge, PageHeader } from "../../components/ui.tsx";
import { insights } from "../../data/insights.ts";

export const metadata: Metadata = {
  title: "Por quê?",
  description: "Curiosidades, costumes e insights sobre detalhes da Bíblia — como os cantos do galo, a manjedoura e o véu rasgado.",
};

export default function PorQuePage() {
  return (
    <>
      <PageHeader
        title="Por quê?"
        lede="Detalhes que passam batido numa leitura rápida — e mudam tudo quando você conhece o costume, a língua ou a ligação com o resto da Bíblia. Cada texto indica o grau de consenso entre estudiosos."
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

      <ScrollReveal staggerSelector="[data-insight-card]" className="mx-auto max-w-7xl px-5 pt-11 sm:px-8">
        <ul className="grid gap-5 md:grid-cols-2">
          {insights.map((item) => (
            <li key={item.slug} data-insight-card>
              <SpotlightCard className="h-full rounded-2xl border border-line bg-surface hover:border-gold/70">
                <Link href={`/por-que/${item.slug}`} className="group block h-full p-6 sm:p-7">
                  <div className="card-lift flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <ConsensusBadge level={item.consensus} />
                        <span className="text-xs text-muted">{item.tags.join(" · ")}</span>
                      </div>
                      <h2 className="mt-4 font-serif text-2xl font-semibold leading-snug tracking-tight">
                        <span className="editorial-link">{item.question}</span>
                      </h2>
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
          ))}
        </ul>
      </ScrollReveal>
    </>
  );
}
