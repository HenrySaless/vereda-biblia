"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { DebateQuestion } from "../lib/types.ts";
import { SpotlightCard } from "./MotionPrimitives.tsx";

export function PromotedInsightsSection({
  initialPromoted,
}: {
  initialPromoted: DebateQuestion[];
}) {
  const [promoted, setPromoted] = useState<DebateQuestion[]>(initialPromoted);

  useEffect(() => {
    let cancelled = false;
    async function loadPromoted() {
      try {
        const res = await fetch("/api/community?filter=promoted&sort=top", {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as { items?: DebateQuestion[] };
        if (!cancelled && Array.isArray(data.items)) {
          setPromoted(data.items);
        }
      } catch {
        // Mantém seed inicial em caso de falha transitória
      }
    }
    void loadPromoted();
    return () => {
      cancelled = true;
    };
  }, []);

  if (promoted.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="promoted-community-heading"
      className="mx-auto max-w-7xl px-5 pt-14 sm:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-t border-line pt-10 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Da comunidade para a curadoria
          </p>
          <h2
            id="promoted-community-heading"
            className="mt-1.5 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Perguntas promovidas pelos leitores
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Debates que alcançaram alta relevância em votos e participação na{" "}
            <Link
              href="/comunidade"
              className="underline decoration-gold underline-offset-4 hover:text-foreground"
            >
              Comunidade Vereda
            </Link>{" "}
            passam a integrar esta página.
          </p>
        </div>
        <Link
          href="/comunidade"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-gold"
        >
          Participar dos debates
        </Link>
      </div>

      <ul className="mt-7 grid gap-5 md:grid-cols-2">
        {promoted.map((item) => {
          const totalStances =
            item.stanceCounts.agree +
            item.stanceCounts.partial +
            item.stanceCounts.disagree;

          return (
            <li key={item.id}>
              <SpotlightCard className="h-full rounded-2xl border border-gold/45 bg-surface p-6 hover:border-gold">
                <div className="card-lift flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/75 bg-gold/12 px-2.5 py-0.5 font-semibold text-foreground">
                        <span
                          className="size-1.5 rounded-full bg-gold"
                          aria-hidden
                        />
                        Promovida da comunidade
                      </span>
                      <span className="tabular-nums text-muted">
                        ▲ {item.upvotes} votos · {totalStances} posicionamentos
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug tracking-tight">
                      <Link
                        href={`/por-que/${item.slug}`}
                        className="editorial-link"
                      >
                        {item.question}
                      </Link>
                    </h3>

                    {item.context ? (
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {item.context}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
                    <Link
                      href={`/por-que/${item.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-foreground underline decoration-gold underline-offset-4"
                    >
                      Ler síntese completa
                      <svg
                        viewBox="0 0 16 16"
                        className="size-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden
                      >
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>

                    <Link
                      href={`/comunidade#${item.id}`}
                      className="text-muted underline decoration-line underline-offset-4 hover:text-foreground"
                    >
                      Ver debate original
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
