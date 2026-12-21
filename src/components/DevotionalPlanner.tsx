"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  chronologicalBlocks,
  DEVOTIONAL_DURATIONS,
  DEVOTIONAL_PACES,
  DEVOTIONAL_THEMES,
  generateCustomDevotional,
  getDayOfYear,
  getDevotionalDay,
  type CustomDevotionalConfig,
  type DevotionalDuration,
  type DevotionalPace,
  type DevotionalTheme,
} from "../data/devotionals.ts";

type DevotionalTab = "365" | "cronologico" | "personalizado";

const STORAGE_365_KEY = "vereda_devotional_365_done";
const STORAGE_CHRONO_KEY = "vereda_devotional_chrono_done";
const STORAGE_CUSTOM_KEY = "vereda_devotional_custom";

const ANCHOR_QUICK_DAYS = [
  { day: 1, label: "Dia 1 · Gn 1" },
  { day: 23, label: "Dia 23 · Sl 23" },
  { day: 53, label: "Dia 53 · Is 53" },
  { day: 119, label: "Dia 119 · Sl 119" },
  { day: 150, label: "Dia 150 · At 2" },
  { day: 200, label: "Dia 200 · 1Co 13" },
  { day: 300, label: "Dia 300 · Fp 4" },
  { day: 365, label: "Dia 365 · Ap 21" },
];

export function DevotionalPlanner() {
  const [activeTab, setActiveTab] = useState<DevotionalTab>("365");

  // Modalidade 1: 365 dias (inicia em 1 para SSR limpo e sincroniza dia do ano no cliente)
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [todayDay, setTodayDay] = useState<number>(1);
  const [done365, setDone365] = useState<number[]>([]);

  // Modalidade 2: Ordem cronológica
  const [doneChrono, setDoneChrono] = useState<string[]>([]);

  // Modalidade 3: Personalizado
  const [customConfig, setCustomConfig] = useState<CustomDevotionalConfig>({
    theme: "Fundamentos da fé",
    duration: 7,
    pace: "Moderado",
  });
  const [doneCustomDays, setDoneCustomDays] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    const doy = getDayOfYear(new Date());
    setTodayDay(doy);
    setSelectedDay(doy);

    if (typeof window !== "undefined") {
      try {
        const raw365 = window.localStorage.getItem(STORAGE_365_KEY);
        if (raw365) {
          const parsed = JSON.parse(raw365) as unknown;
          if (Array.isArray(parsed)) {
            setDone365(parsed.filter((n): n is number => typeof n === "number"));
          }
        }

        const rawChrono = window.localStorage.getItem(STORAGE_CHRONO_KEY);
        if (rawChrono) {
          const parsed = JSON.parse(rawChrono) as unknown;
          if (Array.isArray(parsed)) {
            setDoneChrono(parsed.filter((s): s is string => typeof s === "string"));
          }
        }

        const rawCustom = window.localStorage.getItem(STORAGE_CUSTOM_KEY);
        if (rawCustom) {
          const parsed = JSON.parse(rawCustom) as {
            config?: Partial<CustomDevotionalConfig>;
            doneDays?: unknown;
          };
          if (parsed.config) {
            const theme = DEVOTIONAL_THEMES.includes(parsed.config.theme as DevotionalTheme)
              ? (parsed.config.theme as DevotionalTheme)
              : "Fundamentos da fé";
            const duration = DEVOTIONAL_DURATIONS.includes(parsed.config.duration as DevotionalDuration)
              ? (parsed.config.duration as DevotionalDuration)
              : 7;
            const pace = DEVOTIONAL_PACES.includes(parsed.config.pace as DevotionalPace)
              ? (parsed.config.pace as DevotionalPace)
              : "Moderado";
            setCustomConfig({ theme, duration, pace });
          }
          if (Array.isArray(parsed.doneDays)) {
            setDoneCustomDays(parsed.doneDays.filter((n): n is number => typeof n === "number"));
          }
        }
      } catch {
        // Ignora erro de leitura no localStorage
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_365_KEY, JSON.stringify(done365));
    } catch {
      // Ignora erro de cota
    }
  }, [done365, hydrated]);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_CHRONO_KEY, JSON.stringify(doneChrono));
    } catch {
      // Ignora erro de cota
    }
  }, [doneChrono, hydrated]);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(
        STORAGE_CUSTOM_KEY,
        JSON.stringify({ config: customConfig, doneDays: doneCustomDays }),
      );
    } catch {
      // Ignora erro de cota
    }
  }, [customConfig, doneCustomDays, hydrated]);

  const dayDevotional = useMemo(() => getDevotionalDay(selectedDay), [selectedDay]);
  const isDayDone = done365.includes(dayDevotional.day);

  const customPlan = useMemo(
    () => generateCustomDevotional(customConfig),
    [customConfig],
  );

  const totalChronoReadings = useMemo(
    () => chronologicalBlocks.reduce((acc, b) => acc + b.readings.length, 0),
    [],
  );

  function toggle365Day(day: number) {
    setDone365((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  }

  function toggleChronoReading(readingId: string) {
    setDoneChrono((prev) =>
      prev.includes(readingId)
        ? prev.filter((id) => id !== readingId)
        : [...prev, readingId],
    );
  }

  function toggleCustomDay(day: number) {
    setDoneCustomDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  }

  function updateCustomConfig(patch: Partial<CustomDevotionalConfig>) {
    setCustomConfig((prev) => ({ ...prev, ...patch }));
    if (patch.theme || patch.duration) {
      setDoneCustomDays([]);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
      {/* Navegação das 3 modalidades */}
      <div
        role="tablist"
        aria-label="Modalidades da Devocional Clássica"
        className="flex flex-wrap gap-2.5 border-b border-line pb-5"
      >
        <button
          type="button"
          role="tab"
          id="tab-365"
          aria-selected={activeTab === "365"}
          aria-controls="panel-365"
          onClick={() => setActiveTab("365")}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "365"
              ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
              : "border-line bg-surface text-foreground/85 hover:border-gold"
          }`}
        >
          Devocional de 365 dias
        </button>

        <button
          type="button"
          role="tab"
          id="tab-cronologico"
          aria-selected={activeTab === "cronologico"}
          aria-controls="panel-cronologico"
          onClick={() => setActiveTab("cronologico")}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "cronologico"
              ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
              : "border-line bg-surface text-foreground/85 hover:border-gold"
          }`}
        >
          Devocional em ordem cronológica
        </button>

        <button
          type="button"
          role="tab"
          id="tab-personalizado"
          aria-selected={activeTab === "personalizado"}
          aria-controls="panel-personalizado"
          onClick={() => setActiveTab("personalizado")}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "personalizado"
              ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
              : "border-line bg-surface text-foreground/85 hover:border-gold"
          }`}
        >
          Devocional personalizado
        </button>
      </div>

      {/* Modalidade 1: Devocional de 365 dias */}
      {activeTab === "365" ? (
        <section
          id="panel-365"
          role="tabpanel"
          aria-labelledby="tab-365"
          className="mt-8 space-y-6"
        >
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8">
            <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Jornada anual · {done365.length} de 365 dias concluídos
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
                  Dia {dayDevotional.day}: {dayDevotional.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedDay((d) => Math.max(1, d - 1))}
                  disabled={dayDevotional.day <= 1}
                  className="rounded-xl border border-line bg-background px-3 py-2 text-xs font-medium hover:border-gold disabled:opacity-40"
                >
                  ← Dia anterior
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDay(todayDay)}
                  className="rounded-xl border border-gold/70 bg-gold/12 px-3 py-2 text-xs font-semibold text-foreground hover:bg-gold/20"
                >
                  Hoje (Dia {todayDay})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDay((d) => Math.min(365, d + 1))}
                  disabled={dayDevotional.day >= 365}
                  className="rounded-xl border border-line bg-background px-3 py-2 text-xs font-medium hover:border-gold disabled:opacity-40"
                >
                  Próximo dia →
                </button>
              </div>
            </div>

            {/* Controle direto de dia e marcos */}
            <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <label className="flex items-center gap-3 text-xs font-medium text-muted">
                <span>Ir para o dia (1–365):</span>
                <input
                  type="number"
                  min={1}
                  max={365}
                  value={selectedDay}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (Number.isFinite(val)) {
                      setSelectedDay(Math.max(1, Math.min(365, Math.floor(val))));
                    }
                  }}
                  className="w-24 rounded-xl border border-line bg-background px-3 py-1.5 text-sm font-semibold text-foreground tabular-nums"
                />
              </label>

              <div className="flex flex-wrap gap-1.5">
                {ANCHOR_QUICK_DAYS.map((anchor) => (
                  <button
                    key={anchor.day}
                    type="button"
                    onClick={() => setSelectedDay(anchor.day)}
                    className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
                      dayDevotional.day === anchor.day
                        ? "border-gold bg-gold/20 font-semibold text-foreground"
                        : "border-line bg-background text-muted hover:border-gold"
                    }`}
                  >
                    {anchor.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Conteúdo do devocional do dia */}
            <article className="mt-7 space-y-5 rounded-2xl border border-line bg-background/70 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full border border-sage/80 bg-sage/12 px-3 py-1 font-medium text-foreground/90">
                    Tema: {dayDevotional.theme}
                  </span>
                  <span className="rounded-full border border-line bg-surface px-3 py-1 font-medium text-muted">
                    Leitura: {dayDevotional.verseRange}
                  </span>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={isDayDone}
                    onChange={() => toggle365Day(dayDevotional.day)}
                    className="size-4 accent-[#173b35] dark:accent-[#c39a55]"
                  />
                  <span>{isDayDone ? "Leitura concluída" : "Marcar dia como concluído"}</span>
                </label>
              </div>

              <p className="font-serif text-lg leading-relaxed text-foreground/92">
                {dayDevotional.meditation}
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-surface p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                    Pergunta para reflexão
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                    {dayDevotional.reflectionQuestion}
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-surface p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                    Oração sugerida
                  </p>
                  <p className="mt-2 font-serif text-sm italic leading-relaxed text-foreground/90">
                    &ldquo;{dayDevotional.prayer}&rdquo;
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  href={dayDevotional.readerHref}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-gold dark:text-ink"
                >
                  Ler {dayDevotional.bookName} {dayDevotional.chapter} no leitor Vereda →
                </Link>
              </div>
            </article>
          </div>
        </section>
      ) : null}

      {/* Modalidade 2: Devocional em ordem cronológica */}
      {activeTab === "cronologico" ? (
        <section
          id="panel-cronologico"
          role="tabpanel"
          aria-labelledby="tab-cronologico"
          className="mt-8 space-y-6"
        >
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Linha histórica da revelação
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
                  Devocional em ordem cronológica
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  Leia os textos na sequência histórica em que os fatos aconteceram — conectando contexto histórico, alianças e o cumprimento em Cristo.
                </p>
              </div>
              <span className="rounded-full border border-line bg-background px-3.5 py-1 text-xs font-medium text-muted tabular-nums">
                {doneChrono.length} de {totalChronoReadings} leituras concluídas
              </span>
            </div>
          </div>

          <div className="space-y-5">
            {chronologicalBlocks.map((block) => (
              <article
                key={block.id}
                className="rounded-3xl border border-line bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ink px-3 py-0.5 text-xs font-semibold text-paper tabular-nums dark:bg-gold dark:text-ink">
                      Etapa {block.order}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {block.era}
                    </span>
                  </div>
                  <span className="text-xs text-muted">{block.period}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold tracking-tight">
                  {block.title}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
                  {block.historicalContext}
                </p>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {block.readings.map((reading) => {
                    const checked = doneChrono.includes(reading.id);
                    return (
                      <li
                        key={reading.id}
                        className="flex flex-col justify-between rounded-2xl border border-line bg-background/80 p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-serif text-lg font-semibold">
                              {reading.label}
                            </span>
                            <input
                              type="checkbox"
                              aria-label={`Concluir ${reading.label}`}
                              checked={checked}
                              onChange={() => toggleChronoReading(reading.id)}
                              className="size-4 cursor-pointer accent-[#173b35] dark:accent-[#c39a55]"
                            />
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">
                            {reading.focus}
                          </p>
                        </div>

                        <Link
                          href={reading.readerHref}
                          className="mt-4 inline-flex items-center text-xs font-semibold text-accent underline decoration-gold/70 underline-offset-4 hover:decoration-2"
                        >
                          Abrir {reading.label} no leitor →
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {/* Modalidade 3: Devocional personalizado */}
      {activeTab === "personalizado" ? (
        <section
          id="panel-personalizado"
          role="tabpanel"
          aria-labelledby="tab-personalizado"
          className="mt-8 space-y-6"
        >
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              Plano sob medida
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
              Monte seu devocional personalizado
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Escolha o tema que você precisa aprofundar agora, a duração do plano e o ritmo diário. Seu plano e progresso ficam salvos neste navegador.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Tema
                <select
                  value={customConfig.theme}
                  onChange={(e) =>
                    updateCustomConfig({ theme: e.target.value as DevotionalTheme })
                  }
                  className="mt-2 w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm font-medium normal-case tracking-normal text-foreground"
                >
                  {DEVOTIONAL_THEMES.map((theme) => (
                    <option key={theme} value={theme}>
                      {theme}
                    </option>
                  ))}
                </select>
              </label>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Duração
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {DEVOTIONAL_DURATIONS.map((dur) => {
                    const active = customConfig.duration === dur;
                    return (
                      <button
                        key={dur}
                        type="button"
                        aria-pressed={active}
                        onClick={() => updateCustomConfig({ duration: dur })}
                        className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          active
                            ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                            : "border-line bg-background text-foreground/85 hover:border-gold"
                        }`}
                      >
                        {dur} dias
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Ritmo diário
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {DEVOTIONAL_PACES.map((pace) => {
                    const active = customConfig.pace === pace;
                    return (
                      <button
                        key={pace}
                        type="button"
                        aria-pressed={active}
                        onClick={() => updateCustomConfig({ pace })}
                        className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          active
                            ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                            : "border-line bg-background text-foreground/85 hover:border-gold"
                        }`}
                      >
                        {pace}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="mt-6 rounded-2xl border border-gold/50 bg-gold/10 p-4 text-sm">
              <p className="font-semibold text-foreground">{customPlan.summary}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                <strong className="text-foreground/85">Guia de ritmo:</strong>{" "}
                {customPlan.paceGuide} ·{" "}
                <span className="tabular-nums font-medium text-foreground">
                  {doneCustomDays.length}/{customPlan.entries.length} dias concluídos
                </span>
              </p>
            </div>
          </div>

          <ol className="grid gap-4 md:grid-cols-2">
            {customPlan.entries.map((entry) => {
              const checked = doneCustomDays.includes(entry.day);
              return (
                <li
                  key={entry.day}
                  className="rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                        Dia {entry.day} · {entry.bookName} {entry.chapter}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold">
                        {entry.title}
                      </h3>
                    </div>

                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-muted">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCustomDay(entry.day)}
                        className="size-4 accent-[#173b35] dark:accent-[#c39a55]"
                      />
                      <span>Concluído</span>
                    </label>
                  </div>

                  <p className="mt-2 text-xs font-medium text-foreground/80">
                    Foco: {entry.focus}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {entry.meditation}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-foreground/85">
                    <strong>Prática ({customConfig.pace}):</strong> {entry.practice}
                  </p>
                  <p className="mt-2 font-serif text-xs italic text-muted">
                    Oração: &ldquo;{entry.prayer}&rdquo;
                  </p>

                  <div className="mt-4">
                    <Link
                      href={entry.readerHref}
                      className="inline-flex items-center text-xs font-semibold text-accent underline decoration-gold/70 underline-offset-4 hover:decoration-2"
                    >
                      Ler {entry.bookName} {entry.chapter} no leitor →
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ) : null}
    </div>
  );
}
