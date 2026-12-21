"use client";

import { useState } from "react";
import { getStageCourses, type CurriculumStage } from "../data/curriculum.ts";
import type { Course } from "../lib/types.ts";

interface Props {
  stages: CurriculumStage[];
  courses: Course[];
}

export function CurriculumRoadmap({ stages, courses }: Props) {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleStages =
    selectedId === "all" ? stages : stages.filter((stage) => stage.id === selectedId);

  return (
    <section
      aria-labelledby="trilha-teologia-titulo"
      className="mx-auto max-w-7xl px-5 pt-10 sm:px-8"
    >
      <div className="rounded-3xl border border-line bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              Trilha sequencial · Inspirada no facul.dev/pt/cs-curriculum
            </p>
            <h2
              id="trilha-teologia-titulo"
              className="mt-1.5 font-serif text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              O que estudar do início ao fim (e em qual ordem)
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
              Um mapa claro em {stages.length} etapas progressivas: veja o que se aprende em cada fase, os pré-requisitos
              para compreensão profunda e os cursos gratuitos — incluindo formações e ensinamentos do JesusCopy.
            </p>
          </div>
          <a
            href="#catalogo-cursos"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-gold"
          >
            Ir para o catálogo completo ({courses.length})
          </a>
        </div>

        {/* Barra de seleção rápida por etapa */}
        <div
          role="group"
          aria-label="Filtrar etapas da trilha de teologia"
          className="mt-6 flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedId === "all"
                ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                : "border-line bg-background text-foreground/80 hover:border-gold/70"
            }`}
          >
            Trilha completa ({stages.length} etapas)
          </button>
          {stages.map((stage) => {
            const active = stage.id === selectedId;
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(stage.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                    : "border-line bg-background text-foreground/80 hover:border-gold/70"
                }`}
              >
                Etapa {stage.order}
              </button>
            );
          })}
        </div>

        {/* Etapas em sequência */}
        <ol className="mt-6 space-y-5">
          {visibleStages.map((stage) => {
            const stageCourses = getStageCourses(stage, courses);
            return (
              <li
                key={stage.id}
                id={stage.id}
                className="rounded-2xl border border-line bg-background p-5 transition-colors hover:border-gold/55 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="tabular-nums inline-flex h-6 items-center rounded-full bg-ink px-2.5 text-[11px] font-semibold text-paper dark:bg-gold dark:text-ink">
                      Etapa {stage.order} de {stages.length}
                    </span>
                    <h3 className="font-serif text-xl font-semibold sm:text-2xl">{stage.title}</h3>
                  </div>
                  <span className="text-xs text-muted">{stage.subtitle}</span>
                </div>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/90">{stage.summary}</p>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-line bg-surface p-4">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      O que você aprende nesta etapa
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-foreground/90">
                      {stage.whatYouLearn.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sage" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-line bg-surface p-4">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Pré-requisitos para compreensão profunda
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-foreground/90">
                      {stage.prerequisites.map((req) => (
                        <li key={req} className="flex items-start gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-clay" aria-hidden />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>

                    {stage.jesusCopyFocus ? (
                      <div className="mt-3.5 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-xs leading-relaxed text-foreground/90">
                        <strong className="font-semibold text-foreground">Enfoque JesusCopy:</strong>{" "}
                        {stage.jesusCopyFocus}
                      </div>
                    ) : null}
                  </div>
                </div>

                {stageCourses.length > 0 ? (
                  <div className="mt-4">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Cursos recomendados para esta etapa
                    </h4>
                    <div className="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {stageCourses.map((course) => (
                        <a
                          key={course.id}
                          href={course.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="spotlight-card group rounded-xl border border-line bg-surface p-3.5 transition-colors hover:border-gold"
                        >
                          <div className="card-lift">
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-serif text-sm font-semibold leading-snug text-foreground group-hover:underline">
                                {course.title}
                              </span>
                              <span className="shrink-0 rounded-full border border-gold/60 bg-gold/10 px-2 py-0.5 text-[10px] font-medium">
                                {course.language}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-muted">{course.provider}</p>
                            <p className="mt-1.5 text-[11px] text-muted">
                              {course.area} · {course.level}
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
