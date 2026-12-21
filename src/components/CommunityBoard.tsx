"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { DebateQuestion, DebateStanceType } from "../lib/types.ts";
import { SpotlightCard } from "./MotionPrimitives.tsx";
import { referenceUrl } from "./ui.tsx";

interface PromotionThresholds {
  minUpvotes: number;
  minFrequency: number;
}

interface CommunityBoardProps {
  initialQuestions: DebateQuestion[];
  initialThresholds: PromotionThresholds;
}

const STANCE_META: Record<
  DebateStanceType,
  {
    label: string;
    activeClass: string;
    badgeClass: string;
    dotClass: string;
  }
> = {
  agree: {
    label: "Concordo totalmente",
    activeClass:
      "border-sage bg-sage/20 text-foreground ring-1 ring-sage/60",
    badgeClass: "border-sage/75 bg-sage/12 text-foreground/90",
    dotClass: "bg-sage",
  },
  partial: {
    label: "Concordo em partes",
    activeClass:
      "border-gold bg-gold/20 text-foreground ring-1 ring-gold/60",
    badgeClass: "border-gold/75 bg-gold/12 text-foreground/90",
    dotClass: "bg-gold",
  },
  disagree: {
    label: "Discordo",
    activeClass:
      "border-clay bg-clay/20 text-foreground ring-1 ring-clay/60",
    badgeClass: "border-clay/75 bg-clay/12 text-clay",
    dotClass: "bg-clay",
  },
};

function normalizeClientText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function formatDatePt(iso: string): string {
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function CommunityBoard({
  initialQuestions,
  initialThresholds,
}: CommunityBoardProps) {
  const [questions, setQuestions] = useState<DebateQuestion[]>(initialQuestions);
  const [thresholds, setThresholds] =
    useState<PromotionThresholds>(initialThresholds);
  const [voterId, setVoterId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  // Filters & search
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterMode, setFilterMode] = useState<"all" | "active" | "promoted">(
    "all",
  );
  const [sortMode, setSortMode] = useState<"top" | "recent" | "debated">("top");

  // New question form
  const [questionText, setQuestionText] = useState<string>("");
  const [contextText, setContextText] = useState<string>("");
  const [referencesText, setReferencesText] = useState<string>("");
  const [tagsText, setTagsText] = useState<string>("");
  const [authorText, setAuthorText] = useState<string>("");
  const [submittingQuestion, setSubmittingQuestion] = useState<boolean>(false);
  const [questionError, setQuestionError] = useState<string | null>(null);
  const [questionSuccess, setQuestionSuccess] = useState<string | null>(null);

  // Active stance composer per card
  const [draftStance, setDraftStance] = useState<{
    questionId: string;
    stance: DebateStanceType;
  } | null>(null);
  const [stanceExplanation, setStanceExplanation] = useState<string>("");
  const [stanceAuthor, setStanceAuthor] = useState<string>("");
  const [stanceError, setStanceError] = useState<string | null>(null);
  const [submittingStance, setSubmittingStance] = useState<boolean>(false);
  const [votingId, setVotingId] = useState<string | null>(null);
  const [expandedStances, setExpandedStances] = useState<Record<string, boolean>>({});
  const [liveNotice, setLiveNotice] = useState<string>("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("vereda_voter_id");
      if (stored) {
        setVoterId(stored);
      } else {
        const generated =
          typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
            ? `v-${crypto.randomUUID()}`
            : `v-${Math.random().toString(36).slice(2)}-${Date.now()}`;
        window.localStorage.setItem("vereda_voter_id", generated);
        setVoterId(generated);
      }
    } catch {
      setVoterId(`v-session-${Date.now()}`);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function syncFromApi() {
      setLoading(true);
      try {
        const res = await fetch("/api/community", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as {
          items?: DebateQuestion[];
          thresholds?: PromotionThresholds;
        };
        if (!cancelled && Array.isArray(data.items)) {
          setQuestions(data.items);
          if (data.thresholds) {
            setThresholds(data.thresholds);
          }
        }
      } catch {
        // Mantém seed inicial em caso de indisponibilidade transitória
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void syncFromApi();
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleQuestions = useMemo(() => {
    const q = normalizeClientText(searchQuery);
    const filtered = questions.filter((item) => {
      if (filterMode === "promoted" && !item.promoted) return false;
      if (filterMode === "active" && item.promoted) return false;
      if (!q) return true;
      const haystack = normalizeClientText(
        [
          item.question,
          item.context,
          item.authorName,
          ...item.tags,
          ...item.references,
        ].join(" "),
      );
      return haystack.includes(q);
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sortMode === "recent") {
        return b.createdAt.localeCompare(a.createdAt);
      }
      if (sortMode === "debated") {
        const diffStances = b.stances.length - a.stances.length;
        if (diffStances !== 0) return diffStances;
        const diffVotes = b.upvotes - a.upvotes;
        if (diffVotes !== 0) return diffVotes;
        return b.createdAt.localeCompare(a.createdAt);
      }
      const diffVotes = b.upvotes - a.upvotes;
      if (diffVotes !== 0) return diffVotes;
      const diffStances = b.stances.length - a.stances.length;
      if (diffStances !== 0) return diffStances;
      return b.createdAt.localeCompare(a.createdAt);
    });

    return sorted;
  }, [questions, searchQuery, filterMode, sortMode]);

  const promotedCount = useMemo(
    () => questions.filter((q) => q.promoted).length,
    [questions],
  );

  async function handlePublishQuestion(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setQuestionError(null);
    setQuestionSuccess(null);

    const trimmedQ = questionText.trim();
    if (trimmedQ.length < 10) {
      setQuestionError("A pergunta precisa ter pelo menos 10 caracteres.");
      return;
    }

    setSubmittingQuestion(true);
    try {
      const res = await fetch("/api/community", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: trimmedQ,
          context: contextText.trim(),
          references: referencesText,
          tags: tagsText,
          authorName: authorText.trim() || "Anônimo",
        }),
      });
      const data = (await res.json()) as {
        item?: DebateQuestion;
        error?: string;
      };
      if (!res.ok || !data.item) {
        setQuestionError(
          data.error ?? "Não foi possível publicar sua pergunta.",
        );
        return;
      }

      setQuestions((prev) => [data.item!, ...prev]);
      setQuestionText("");
      setContextText("");
      setReferencesText("");
      setTagsText("");
      setAuthorText("");
      setQuestionSuccess("Pergunta publicada na comunidade com sucesso.");
      setLiveNotice(`Nova pergunta publicada: ${data.item.question}`);
    } catch {
      setQuestionError("Erro de conexão ao publicar a pergunta.");
    } finally {
      setSubmittingQuestion(false);
    }
  }

  async function handleUpvote(questionId: string) {
    if (votingId) return;
    setVotingId(questionId);
    try {
      const res = await fetch(`/api/community/${encodeURIComponent(questionId)}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voterId: voterId || undefined }),
      });
      const data = (await res.json()) as { item?: DebateQuestion };
      if (!res.ok || !data.item) return;

      setQuestions((prev) =>
        prev.map((q) => (q.id === questionId ? data.item! : q)),
      );
      setLiveNotice(
        data.item.promoted
          ? `Voto registrado. Debate promovido para Por quê?!`
          : `Voto registrado. Total: ${data.item.upvotes}.`,
      );
    } finally {
      setVotingId(null);
    }
  }

  function openStanceComposer(questionId: string, stance: DebateStanceType) {
    if (
      draftStance?.questionId === questionId &&
      draftStance.stance === stance
    ) {
      setDraftStance(null);
      setStanceError(null);
      return;
    }
    setDraftStance({ questionId, stance });
    setStanceExplanation("");
    setStanceError(null);
  }

  async function handleSubmitStance(
    e: React.FormEvent<HTMLFormElement>,
    questionId: string,
  ) {
    e.preventDefault();
    if (!draftStance || draftStance.questionId !== questionId) return;

    const cleanExplanation = stanceExplanation.trim();
    if (draftStance.stance === "partial" && cleanExplanation.length < 5) {
      setStanceError(
        "Em 'Concordo em partes', explique brevemente (mínimo 5 caracteres) onde sua opinião difere.",
      );
      return;
    }

    setSubmittingStance(true);
    setStanceError(null);
    try {
      const res = await fetch(
        `/api/community/${encodeURIComponent(questionId)}/stance`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            stance: draftStance.stance,
            ...(cleanExplanation ? { explanation: cleanExplanation } : {}),
            authorName: stanceAuthor.trim() || "Anônimo",
          }),
        },
      );
      const data = (await res.json()) as {
        item?: DebateQuestion;
        error?: string;
      };
      if (!res.ok || !data.item) {
        setStanceError(
          data.error ?? "Não foi possível registrar seu posicionamento.",
        );
        return;
      }

      setQuestions((prev) =>
        prev.map((q) => (q.id === questionId ? data.item! : q)),
      );
      setExpandedStances((prev) => ({ ...prev, [questionId]: true }));
      setDraftStance(null);
      setStanceExplanation("");
      setStanceAuthor("");
      setLiveNotice(
        data.item.promoted
          ? "Posicionamento registrado e debate promovido para Por quê?!"
          : "Posicionamento registrado com sucesso.",
      );
    } catch {
      setStanceError("Erro de conexão ao registrar seu posicionamento.");
    } finally {
      setSubmittingStance(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
      <div className="sr-only" aria-live="polite">
        {liveNotice}
      </div>

      {/* Critério editorial + resumo */}
      <div className="mb-8 grid gap-4 rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)] sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Critério de promoção para &ldquo;Por quê?&rdquo;
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            Perguntas que atingem pelo menos{" "}
            <strong className="font-semibold text-foreground">
              {thresholds.minUpvotes} votos &ldquo;up&rdquo;
            </strong>{" "}
            e{" "}
            <strong className="font-semibold text-foreground">
              {thresholds.minFrequency} interações/debates relacionados
            </strong>{" "}
            são promovidas automaticamente para a curadoria{" "}
            <Link
              href="/por-que"
              className="underline decoration-gold underline-offset-4 hover:text-foreground"
            >
              Por quê?
            </Link>
            . Todas as demais permanecem pesquisáveis aqui.
          </p>
        </div>
        <div className="flex gap-4 border-t border-line pt-3 text-xs sm:border-t-0 sm:border-l sm:pl-6 sm:pt-0">
          <div>
            <p className="tabular-nums font-serif text-2xl font-semibold">
              {questions.length}
            </p>
            <p className="text-muted">debates</p>
          </div>
          <div>
            <p className="tabular-nums font-serif text-2xl font-semibold text-accent">
              {promotedCount}
            </p>
            <p className="text-muted">promovidos</p>
          </div>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[22rem_1fr] lg:items-start">
        {/* Coluna lateral: Publicar nova pergunta */}
        <aside className="lg:sticky lg:top-20">
          <details
            open
            className="rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)] sm:p-6"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between font-serif text-xl font-semibold [&::-webkit-details-marker]:hidden">
              <span>Publicar nova pergunta</span>
              <span className="text-xs font-sans font-medium text-accent">
                + Novo debate
              </span>
            </summary>

            <form onSubmit={handlePublishQuestion} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="community-question"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  Sua pergunta *
                </label>
                <input
                  id="community-question"
                  name="question"
                  type="text"
                  required
                  minLength={10}
                  maxLength={240}
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Ex.: Como conciliar dons espirituais e ordem em 1 Coríntios 14?"
                  className="mt-1.5 w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/65 focus:border-gold focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-muted">
                  Entre 10 e 240 caracteres.
                </p>
              </div>

              <div>
                <label
                  htmlFor="community-context"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  Contexto ou ponto de dúvida
                </label>
                <textarea
                  id="community-context"
                  name="context"
                  rows={3}
                  maxLength={1500}
                  value={contextText}
                  onChange={(e) => setContextText(e.target.value)}
                  placeholder="Descreva a passagem, o contexto histórico ou o que motivou a dúvida..."
                  className="mt-1.5 w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/65 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="community-references"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  Referências bíblicas
                </label>
                <input
                  id="community-references"
                  name="references"
                  type="text"
                  value={referencesText}
                  onChange={(e) => setReferencesText(e.target.value)}
                  placeholder="Ex.: Atos 2:1-4; 1 Coríntios 14:26"
                  className="mt-1.5 w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/65 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="community-tags"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  Temas (separados por vírgula)
                </label>
                <input
                  id="community-tags"
                  name="tags"
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="Ex.: Pentecostalismo, Discipulado"
                  className="mt-1.5 w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/65 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="community-author"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  Seu nome (opcional)
                </label>
                <input
                  id="community-author"
                  name="authorName"
                  type="text"
                  maxLength={60}
                  value={authorText}
                  onChange={(e) => setAuthorText(e.target.value)}
                  placeholder="Anônimo"
                  className="mt-1.5 w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/65 focus:border-gold focus:outline-none"
                />
              </div>

              {questionError ? (
                <p
                  role="alert"
                  className="rounded-xl border border-clay/60 bg-clay/10 px-3 py-2 text-xs font-medium text-clay"
                >
                  {questionError}
                </p>
              ) : null}

              {questionSuccess ? (
                <p
                  role="status"
                  className="rounded-xl border border-sage/75 bg-sage/15 px-3 py-2 text-xs font-medium text-foreground"
                >
                  {questionSuccess}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submittingQuestion}
                className="w-full rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-[opacity,transform] hover:opacity-90 active:scale-[0.98] disabled:opacity-60 dark:bg-gold dark:text-ink"
              >
                {submittingQuestion ? "Publicando..." : "Publicar pergunta"}
              </button>
            </form>
          </details>
        </aside>

        {/* Coluna principal: Pesquisa, filtros e lista de debates */}
        <div>
          <div className="mb-6 space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <label htmlFor="community-search" className="sr-only">
                  Pesquisar debates
                </label>
                <input
                  id="community-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Pesquisar debates por tema, versículo ou palavra..."
                  className="w-full rounded-xl border border-line bg-background py-2.5 pl-4 pr-4 text-sm text-foreground placeholder:text-muted/65 focus:border-gold focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="community-sort"
                  className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  Ordenar
                </label>
                <select
                  id="community-sort"
                  value={sortMode}
                  onChange={(e) =>
                    setSortMode(
                      e.target.value as "top" | "recent" | "debated",
                    )
                  }
                  className="rounded-xl border border-line bg-background px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-none"
                >
                  <option value="top">Mais votadas</option>
                  <option value="recent">Mais recentes</option>
                  <option value="debated">Mais debatidas</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar status dos debates">
                {(
                  [
                    { key: "all", label: "Todos" },
                    { key: "active", label: "Em debate" },
                    { key: "promoted", label: "Promovidas para Por quê?" },
                  ] as const
                ).map((opt) => {
                  const pressed = filterMode === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setFilterMode(opt.key)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        pressed
                          ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                          : "border-line bg-background text-foreground/80 hover:border-gold/70"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <p className="tabular-nums text-xs text-muted">
                {loading
                  ? "Sincronizando..."
                  : `${visibleQuestions.length} ${
                      visibleQuestions.length === 1 ? "debate" : "debates"
                    }`}
              </p>
            </div>
          </div>

          {visibleQuestions.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-10 text-center">
              <p className="font-serif text-xl">
                Nenhum debate encontrado para este filtro.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setFilterMode("all");
                }}
                className="mt-4 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper dark:bg-gold dark:text-ink"
              >
                Limpar busca e filtros
              </button>
            </div>
          ) : (
            <ul className="space-y-5">
              {visibleQuestions.map((item) => {
                const hasVoted = Boolean(
                  voterId && item.voterIds.includes(voterId),
                );
                const totalStances =
                  item.stanceCounts.agree +
                  item.stanceCounts.partial +
                  item.stanceCounts.disagree;
                const isDraftingHere = draftStance?.questionId === item.id;
                const showStances =
                  Boolean(expandedStances[item.id]) || item.stances.length <= 2;

                return (
                  <li key={item.id} id={item.id}>
                    <SpotlightCard className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                      <div className="flex gap-4 sm:gap-5">
                        {/* Botão Up estilo Reddit */}
                        <div className="flex shrink-0 flex-col items-center">
                          <button
                            type="button"
                            aria-pressed={hasVoted}
                            aria-label={`Dar voto up para: ${item.question}`}
                            disabled={votingId === item.id}
                            onClick={() => void handleUpvote(item.id)}
                            className={`flex min-w-[3.25rem] flex-col items-center rounded-xl border px-2.5 py-2 transition-[background-color,border-color,transform] active:scale-[0.96] ${
                              hasVoted
                                ? "border-gold bg-gold/18 text-foreground"
                                : "border-line bg-background text-foreground/80 hover:border-gold/70 hover:text-foreground"
                            }`}
                          >
                            <svg
                              viewBox="0 0 16 16"
                              className={`size-4 ${hasVoted ? "text-accent" : ""}`}
                              fill="currentColor"
                              aria-hidden
                            >
                              <path d="M8 2.5 2.5 9.5h3.75V14h3.5V9.5h3.75L8 2.5Z" />
                            </svg>
                            <span className="mt-0.5 tabular-nums text-sm font-semibold">
                              {item.upvotes}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-muted">
                              up
                            </span>
                          </button>
                        </div>

                        {/* Conteúdo do debate */}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            {item.promoted ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/80 bg-gold/15 px-2.5 py-0.5 font-semibold text-foreground">
                                <span
                                  className="size-1.5 rounded-full bg-gold"
                                  aria-hidden
                                />
                                Promovida para Por quê?
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/75 bg-sage/10 px-2.5 py-0.5 font-medium text-foreground/85">
                                <span
                                  className="size-1.5 rounded-full bg-sage"
                                  aria-hidden
                                />
                                Em debate
                              </span>
                            )}
                            <span className="text-muted">
                              por <strong className="font-medium text-foreground">{item.authorName}</strong> ·{" "}
                              {formatDatePt(item.createdAt)}
                            </span>
                          </div>

                          <h2 className="mt-3 font-serif text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                            {item.question}
                          </h2>

                          {item.context ? (
                            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                              {item.context}
                            </p>
                          ) : null}

                          {/* Tags & Referências */}
                          {(item.tags.length > 0 || item.references.length > 0) ? (
                            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-line bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted"
                                >
                                  #{tag}
                                </span>
                              ))}
                              {item.references.map((ref) => (
                                <a
                                  key={ref}
                                  href={referenceUrl(ref)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="rounded-full border border-gold/45 bg-gold/10 px-2.5 py-0.5 text-[11px] font-medium text-foreground/90 transition-colors hover:border-gold"
                                >
                                  {ref}
                                </a>
                              ))}
                            </div>
                          ) : null}

                          {item.promoted ? (
                            <div className="mt-4">
                              <Link
                                href={`/por-que/${item.slug}`}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent underline decoration-gold underline-offset-4 hover:text-foreground"
                              >
                                Abrir síntese em Por quê?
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
                            </div>
                          ) : null}

                          {/* 3 Botões de Posicionamento */}
                          <div className="mt-5 border-t border-line pt-4">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                              Seu posicionamento ({totalStances}{" "}
                              {totalStances === 1 ? "resposta" : "respostas"})
                            </p>

                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {(
                                ["agree", "partial", "disagree"] as const
                              ).map((stanceKey) => {
                                const meta = STANCE_META[stanceKey];
                                const active =
                                  isDraftingHere &&
                                  draftStance?.stance === stanceKey;
                                const count = item.stanceCounts[stanceKey];
                                return (
                                  <button
                                    key={stanceKey}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() =>
                                      openStanceComposer(item.id, stanceKey)
                                    }
                                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.97] ${
                                      active
                                        ? meta.activeClass
                                        : "border-line bg-background text-foreground/85 hover:border-gold/70"
                                    }`}
                                  >
                                    <span
                                      className={`size-1.5 rounded-full ${meta.dotClass}`}
                                      aria-hidden
                                    />
                                    <span>{meta.label}</span>
                                    <span className="tabular-nums rounded-full bg-surface px-1.5 py-0.5 text-[11px] text-muted">
                                      {count}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>

                            {totalStances > 0 ? (
                              <div
                                className="mt-3 flex h-1.5 overflow-hidden rounded-full bg-line"
                                aria-hidden
                              >
                                {item.stanceCounts.agree > 0 ? (
                                  <div
                                    className="bg-sage"
                                    style={{
                                      width: `${(item.stanceCounts.agree / totalStances) * 100}%`,
                                    }}
                                  />
                                ) : null}
                                {item.stanceCounts.partial > 0 ? (
                                  <div
                                    className="bg-gold"
                                    style={{
                                      width: `${(item.stanceCounts.partial / totalStances) * 100}%`,
                                    }}
                                  />
                                ) : null}
                                {item.stanceCounts.disagree > 0 ? (
                                  <div
                                    className="bg-clay"
                                    style={{
                                      width: `${(item.stanceCounts.disagree / totalStances) * 100}%`,
                                    }}
                                  />
                                ) : null}
                              </div>
                            ) : null}

                            {/* Formulário de posicionamento aberto */}
                            {isDraftingHere && draftStance ? (
                              <form
                                onSubmit={(e) =>
                                  void handleSubmitStance(e, item.id)
                                }
                                className="mt-4 space-y-3 rounded-xl border border-gold/50 bg-background p-4"
                              >
                                <div className="flex items-center justify-between">
                                  <p className="text-xs font-semibold text-foreground">
                                    Posicionamento:{" "}
                                    <span className="text-accent">
                                      {STANCE_META[draftStance.stance].label}
                                    </span>
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => setDraftStance(null)}
                                    className="text-xs text-muted hover:text-foreground"
                                  >
                                    Cancelar
                                  </button>
                                </div>

                                <div>
                                  <label
                                    htmlFor={`stance-exp-${item.id}`}
                                    className="block text-xs font-medium text-muted"
                                  >
                                    {draftStance.stance === "partial"
                                      ? "Onde sua opinião difere? (obrigatório) *"
                                      : draftStance.stance === "disagree"
                                        ? "Justificativa da discordância (opcional)"
                                        : "Comentário adicional (opcional)"}
                                  </label>
                                  <textarea
                                    id={`stance-exp-${item.id}`}
                                    rows={3}
                                    required={draftStance.stance === "partial"}
                                    minLength={
                                      draftStance.stance === "partial"
                                        ? 5
                                        : undefined
                                    }
                                    maxLength={1200}
                                    value={stanceExplanation}
                                    onChange={(e) =>
                                      setStanceExplanation(e.target.value)
                                    }
                                    placeholder={
                                      draftStance.stance === "partial"
                                        ? "Explique com clareza em que ponto você concorda e onde sua leitura difere..."
                                        : draftStance.stance === "disagree"
                                          ? "Se desejar, compartilhe os motivos bíblicos ou contextuais da sua discordância..."
                                          : "Se desejar, adicione uma referência ou observação..."
                                    }
                                    className="mt-1.5 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted/65 focus:border-gold focus:outline-none"
                                  />
                                </div>

                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                                  <input
                                    type="text"
                                    maxLength={60}
                                    value={stanceAuthor}
                                    onChange={(e) =>
                                      setStanceAuthor(e.target.value)
                                    }
                                    placeholder="Seu nome (opcional, padrão Anônimo)"
                                    aria-label="Seu nome"
                                    className="flex-1 rounded-xl border border-line bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted/65 focus:border-gold focus:outline-none"
                                  />
                                  <button
                                    type="submit"
                                    disabled={submittingStance}
                                    className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper transition-opacity hover:opacity-90 disabled:opacity-60 dark:bg-gold dark:text-ink"
                                  >
                                    {submittingStance
                                      ? "Enviando..."
                                      : "Registrar posicionamento"}
                                  </button>
                                </div>

                                {stanceError ? (
                                  <p
                                    role="alert"
                                    className="text-xs font-medium text-clay"
                                  >
                                    {stanceError}
                                  </p>
                                ) : null}
                              </form>
                            ) : null}

                            {/* Lista de posicionamentos registrados */}
                            {item.stances.length > 0 ? (
                              <div className="mt-4">
                                {item.stances.length > 2 ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setExpandedStances((prev) => ({
                                        ...prev,
                                        [item.id]: !prev[item.id],
                                      }))
                                    }
                                    className="text-xs font-medium text-accent underline decoration-gold/60 underline-offset-4 hover:text-foreground"
                                  >
                                    {showStances
                                      ? "Ocultar posicionamentos"
                                      : `Ver todos os ${item.stances.length} posicionamentos`}
                                  </button>
                                ) : null}

                                {showStances ? (
                                  <ul className="mt-3 space-y-2.5">
                                    {item.stances.map((st) => {
                                      const meta = STANCE_META[st.stance];
                                      return (
                                        <li
                                          key={st.id}
                                          className="rounded-xl border border-line bg-background/80 px-3.5 py-2.5 text-xs"
                                        >
                                          <div className="flex flex-wrap items-center gap-2">
                                            <span
                                              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                                            >
                                              <span
                                                className={`size-1.5 rounded-full ${meta.dotClass}`}
                                                aria-hidden
                                              />
                                              {meta.label}
                                            </span>
                                            <span className="font-medium text-foreground">
                                              {st.authorName}
                                            </span>
                                            <span className="text-muted">
                                              · {formatDatePt(st.createdAt)}
                                            </span>
                                          </div>
                                          {st.explanation ? (
                                            <p className="mt-1.5 leading-relaxed text-foreground/88">
                                              {st.explanation}
                                            </p>
                                          ) : null}
                                        </li>
                                      );
                                    })}
                                  </ul>
                                ) : null}
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
