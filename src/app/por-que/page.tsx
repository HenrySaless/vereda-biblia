import type { Metadata } from "next";
import Link from "next/link";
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

      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        <ul className="grid gap-5 md:grid-cols-2">
          {insights.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/por-que/${item.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-gold/70"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <ConsensusBadge level={item.consensus} />
                    <span className="text-xs text-muted">{item.tags.join(" · ")}</span>
                  </div>
                  <h2 className="mt-4 font-serif text-2xl font-semibold leading-snug tracking-tight group-hover:underline group-hover:decoration-gold group-hover:underline-offset-4">
                    {item.question}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted">{item.short}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
                  <span className="truncate pr-3">{item.references.slice(0, 3).join(", ")}</span>
                  <span className="shrink-0 font-medium text-foreground underline decoration-gold underline-offset-4">
                    Ler explicação
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
