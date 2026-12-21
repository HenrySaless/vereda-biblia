"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { insights } from "../data/insights.ts";

/** "Curiosidade do dia": escolhida no navegador pela data, como o "conceito do dia" do facul.dev. */
export function DailyInsight() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const now = new Date();
    const day = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000);
    setIdx(day % insights.length);
  }, []);
  const item = insights[idx];

  return (
    <Link
      href={`/por-que/${item.slug}`}
      className="group block rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-gold/70 sm:p-8"
    >
      <p className="text-sm font-medium text-accent">Curiosidade do dia</p>
      <p className="mt-3 font-serif text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{item.question}</p>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">{item.short}</p>
      <span className="mt-5 inline-block text-sm font-medium underline decoration-gold underline-offset-4 group-hover:decoration-2">
        Ler a explicação completa
      </span>
    </Link>
  );
}
