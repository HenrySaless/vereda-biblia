"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { insights } from "../data/insights.ts";
import { SpotlightCard } from "./MotionPrimitives.tsx";
import { ConsensusBadge } from "./ui.tsx";

/** "Curiosidade do dia": escolhida no navegador pela data, com opção de sortear outra sem sair da home. */
export function DailyInsight() {
  const [idx, setIdx] = useState(0);
  const [shuffled, setShuffled] = useState(false);

  useEffect(() => {
    const now = new Date();
    const day = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000);
    setIdx(day % insights.length);
  }, []);

  function nextInsight() {
    setIdx((current) => (current + 1) % insights.length);
    setShuffled(true);
  }

  const item = insights[idx];

  return (
    <SpotlightCard className="rounded-2xl border border-line bg-surface p-6 sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
            <svg viewBox="0 0 16 16" className="size-3.5 text-gold" fill="currentColor" aria-hidden>
              <path d="M8 0 9.6 5.4 15 7l-5.4 1.6L8 14 6.4 8.6 1 7l5.4-1.6Z" />
            </svg>
            {shuffled ? "Curiosidade em destaque" : "Curiosidade do dia"}
          </span>
          <ConsensusBadge level={item.consensus} />
        </div>

        <button
          type="button"
          onClick={nextInsight}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-3.5 py-1.5 text-xs font-medium text-muted transition-[border-color,color,transform] duration-200 hover:border-gold hover:text-foreground active:scale-[0.97]"
        >
          <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M16 10a6 6 0 1 1-1.76-4.24M16 4v3.5h-3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Ver outra
        </button>
      </div>

      <div key={item.slug} className="animate-swap mt-4">
        <Link href={`/por-que/${item.slug}`} className="group block">
          <div className="card-lift">
            <p className="font-serif text-2xl font-semibold leading-snug tracking-tight sm:text-3xl lg:text-[2.1rem]">
              {item.question}
            </p>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">{item.short}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line/80 pt-4">
              <span className="text-xs text-muted">{item.references.slice(0, 3).join(" · ")}</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-gold underline-offset-4 group-hover:decoration-2">
                Ler a explicação completa
                <svg
                  viewBox="0 0 16 16"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden
                >
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>
        </Link>
      </div>
    </SpotlightCard>
  );
}
