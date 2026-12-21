"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Era } from "../lib/types.ts";
import { SpotlightCard } from "./MotionPrimitives.tsx";
import { referenceUrl } from "./ui.tsx";

let registered = false;
function ensureGsap() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export function TimelineStory({ eras }: { eras: Era[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(eras[0]?.id ?? "");

  useEffect(() => {
    ensureGsap();
    const container = containerRef.current;
    const progressLine = progressLineRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    // Scrollspy de época ativa (funciona mesmo em movimento reduzido, pois é feedback de estado)
    const ctx = gsap.context(() => {
      eras.forEach((era) => {
        const el = container.querySelector<HTMLElement>(`#${era.id}`);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveId(era.id),
          onEnterBack: () => setActiveId(era.id),
        });
      });

      if (progressLine) {
        gsap.fromTo(
          progressLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top 35%",
              end: "bottom 70%",
              scrub: 0.25,
            },
          },
        );
      }
    }, container);

    // Entrada suave dos blocos somente quando não há preferência de movimento reduzido
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = container.querySelectorAll<HTMLElement>("[data-era-item]");
      items.forEach((item) => {
        gsap.from(item, {
          y: 22,
          opacity: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: item,
            start: "top 86%",
            once: true,
          },
        });
      });
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [eras]);

  return (
    <>
      <div className="sticky top-[61px] z-20 border-b border-line bg-background/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
          <nav
            aria-label="Navegação rápida pelas épocas"
            className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {eras.map((era) => {
              const isActive = activeId === era.id;
              return (
                <a
                  key={era.id}
                  href={`#${era.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                      : "border-line bg-surface text-foreground/78 hover:border-gold hover:text-foreground"
                  }`}
                >
                  <span className="tabular-nums opacity-75">{era.order}.</span> {era.name}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      <div ref={containerRef} className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
        <div className="relative pl-7 sm:pl-12">
          {/* Trilho base + espinha dourada desenhada conforme o scroll */}
          <div aria-hidden="true" className="absolute bottom-6 left-2 top-2 w-[2px] rounded-full bg-line sm:left-3">
            <div
              ref={progressLineRef}
              className="h-full w-full origin-top rounded-full bg-gold"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          <ol className="space-y-12">
            {eras.map((era) => {
              const isActive = activeId === era.id;
              return (
                <li key={era.id} id={era.id} data-era-item className="relative scroll-mt-36">
                  <span
                    aria-hidden
                    className={`absolute -left-[27px] top-2 flex size-4 items-center justify-center rounded-full border-2 transition-[background-color,border-color,transform,box-shadow] duration-300 sm:-left-[43px] ${
                      isActive
                        ? "scale-125 border-gold bg-gold shadow-[0_0_0_5px_rgba(195,154,85,0.22)]"
                        : "border-gold/75 bg-background"
                    }`}
                  />

                  <div className="grid gap-6 border-b border-line pb-12 lg:grid-cols-[17rem_1fr]">
                    <div>
                      <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-accent">{era.period}</p>
                      <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight">{era.name}</h2>
                      <p className="tabular-nums mt-2 text-xs text-muted">
                        Época {era.order} de {eras.length}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <p className="max-w-2xl text-base leading-relaxed text-foreground/90">{era.setting}</p>

                      <SpotlightCard className="rounded-2xl border border-line bg-surface p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">Por que importa para a leitura</p>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/90">{era.whyItMatters}</p>
                      </SpotlightCard>

                      <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm">
                        <div>
                          <span className="font-medium text-foreground/85">Livros ligados: </span>
                          <span className="text-muted">{era.books.join(", ")}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-medium text-foreground/85">Referências:</span>
                        {era.references.map((ref) => (
                          <a
                            key={ref}
                            href={referenceUrl(ref)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-line bg-background px-3 py-1 text-muted transition-colors hover:border-gold hover:text-foreground"
                          >
                            {ref}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <SpotlightCard className="mt-14 rounded-2xl border border-line bg-surface p-7 sm:p-9">
          <div className="card-lift flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-serif text-2xl font-semibold sm:text-3xl">Quer ver detalhes específicos dentro dessas épocas?</p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Na seção Por quê? explicamos costumes, expressões e cenas como os cantos do galo, a manjedoura e a rivalidade com os samaritanos.
              </p>
            </div>
            <Link
              href="/por-que"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-gold dark:text-ink"
            >
              Explorar curiosidades
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </SpotlightCard>
      </div>
    </>
  );
}
