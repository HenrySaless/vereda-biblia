"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BIBLE_VERSIONS,
  bibleCatalog,
  getBibleBook,
  isValidBibleVersion,
  normalizeBookId,
} from "../data/bible-catalog.ts";
import { getLocalPassage } from "../data/bible-passages.ts";
import {
  BIBLEPROJECT_CHANNEL_PLAYLISTS_URL,
  getVideosForBook,
} from "../data/bibleproject-videos.ts";
import type {
  BibleHighlight,
  BiblePassage,
  BibleVersion,
  HighlightColor,
  HighlightScope,
} from "../lib/types.ts";

const QUICK_PASSAGES: { label: string; book: string; chapter: number }[] = [
  { label: "Gn 1", book: "gn", chapter: 1 },
  { label: "Sl 23", book: "sl", chapter: 23 },
  { label: "Is 53", book: "is", chapter: 53 },
  { label: "Mt 5", book: "mt", chapter: 5 },
  { label: "Jo 1", book: "jo", chapter: 1 },
  { label: "Jo 3", book: "jo", chapter: 3 },
  { label: "At 2", book: "at", chapter: 2 },
  { label: "Rm 8", book: "rm", chapter: 8 },
  { label: "1Co 13", book: "1co", chapter: 13 },
  { label: "Ap 21", book: "ap", chapter: 21 },
];

const HIGHLIGHT_COLORS: {
  id: HighlightColor;
  label: string;
  hex: string;
  dotClass: string;
  verseBgClass: string;
  wordBgClass: string;
}[] = [
  {
    id: "gold",
    label: "Ouro",
    hex: "#C39A55",
    dotClass: "bg-[#C39A55]",
    verseBgClass: "border-l-[3px] border-l-[#C39A55] bg-[#C39A55]/15 dark:bg-[#C39A55]/20",
    wordBgClass: "bg-[#C39A55]/35 text-foreground ring-1 ring-[#C39A55]/60",
  },
  {
    id: "sage",
    label: "Sálvia",
    hex: "#9AAE9A",
    dotClass: "bg-[#9AAE9A]",
    verseBgClass: "border-l-[3px] border-l-[#9AAE9A] bg-[#9AAE9A]/20 dark:bg-[#9AAE9A]/20",
    wordBgClass: "bg-[#9AAE9A]/40 text-foreground ring-1 ring-[#9AAE9A]/70",
  },
  {
    id: "clay",
    label: "Terracota",
    hex: "#B96F50",
    dotClass: "bg-[#B96F50]",
    verseBgClass: "border-l-[3px] border-l-[#B96F50] bg-[#B96F50]/15 dark:bg-[#B96F50]/20",
    wordBgClass: "bg-[#B96F50]/35 text-foreground ring-1 ring-[#B96F50]/65",
  },
];

const COLOR_MAP = Object.fromEntries(HIGHLIGHT_COLORS.map((c) => [c.id, c])) as Record<
  HighlightColor,
  (typeof HIGHLIGHT_COLORS)[number]
>;

const READER_ID = "shared";

function tokenizeVerse(text: string): { raw: string; isWord: boolean; wordIndex: number }[] {
  const parts = text.split(/(\s+)/);
  let wordCounter = 0;
  return parts
    .filter((p) => p.length > 0)
    .map((part) => {
      if (/^\s+$/.test(part)) {
        return { raw: part, isWord: false, wordIndex: -1 };
      }
      const idx = wordCounter;
      wordCounter += 1;
      return { raw: part, isWord: true, wordIndex: idx };
    });
}

function cleanWordForStorage(raw: string): string {
  return raw.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "") || raw;
}

export function BibleReader() {
  const [version, setVersion] = useState<BibleVersion>("NVI");
  const [bookId, setBookId] = useState<string>("jo");
  const [chapter, setChapter] = useState<number>(3);
  const [passage, setPassage] = useState<BiblePassage>(
    () =>
      getLocalPassage("NVI", "jo", 3) ?? {
        version: "NVI",
        book: "jo",
        bookName: "João",
        chapter: 3,
        totalChapters: 21,
        verses: [],
      },
  );
  const [source, setSource] = useState<"external" | "local" | "summary">("local");
  const [notice, setNotice] = useState<string | null>(null);
  const [loadingPassage, setLoadingPassage] = useState<boolean>(false);

  const [scope, setScope] = useState<HighlightScope>("verse");
  const [color, setColor] = useState<HighlightColor>("gold");
  const [highlights, setHighlights] = useState<BibleHighlight[]>([]);
  const [savingHighlight, setSavingHighlight] = useState<boolean>(false);
  const [highlightFeedback, setHighlightFeedback] = useState<string | null>(null);

  const [selectedVideoIdx, setSelectedVideoIdx] = useState<number>(0);
  const [urlInitialized, setUrlInitialized] = useState<boolean>(false);

  const currentBook = useMemo(
    () => getBibleBook(bookId) ?? bibleCatalog[0],
    [bookId],
  );
  const otBooks = useMemo(
    () => bibleCatalog.filter((b) => b.testament === "AT"),
    [],
  );
  const ntBooks = useMemo(
    () => bibleCatalog.filter((b) => b.testament === "NT"),
    [],
  );
  const videos = useMemo(
    () => getVideosForBook(currentBook.id, chapter),
    [currentBook.id, chapter],
  );
  const activeVideo = videos[selectedVideoIdx] ?? videos[0];

  useEffect(() => {
    setSelectedVideoIdx(0);
  }, [currentBook.id, chapter]);

  // Deep-link inicial via window.location.search (sem useSearchParams para manter SSG em /biblias)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const paramVersion = params.get("version")?.trim().toUpperCase();
    const paramBook = params.get("book")?.trim();
    const paramChapter = params.get("chapter")?.trim();

    let nextBook = "jo";
    let nextChapter = 3;
    let nextVersion: BibleVersion = "NVI";

    if (paramVersion && isValidBibleVersion(paramVersion)) {
      nextVersion = paramVersion;
    }

    if (paramBook) {
      const found = getBibleBook(normalizeBookId(paramBook));
      if (found) {
        nextBook = found.id;
        nextChapter = 1;
      }
    }

    if (paramChapter) {
      const parsed = Number(paramChapter);
      const bookObj = getBibleBook(nextBook);
      if (bookObj && Number.isInteger(parsed) && parsed >= 1 && parsed <= bookObj.chapters) {
        nextChapter = parsed;
      }
    }

    const immediateLocal = getLocalPassage(nextVersion, nextBook, nextChapter);
    if (immediateLocal) {
      setPassage(immediateLocal);
      setSource("local");
      setNotice(null);
    }

    setVersion(nextVersion);
    setBookId(nextBook);
    setChapter(nextChapter);
    setUrlInitialized(true);
  }, []);

  // Atualiza query string compartilhável apenas após deep-link inicial assentado
  useEffect(() => {
    if (!urlInitialized || typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("book", bookId);
    url.searchParams.set("chapter", String(chapter));
    url.searchParams.set("version", version);
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }, [urlInitialized, bookId, chapter, version]);

  useEffect(() => {
    setSelectedVideoIdx(0);
  }, [bookId]);

  const loadChapterAndHighlights = useCallback(
    async (targetVersion: BibleVersion, targetBook: string, targetChapter: number, signal?: AbortSignal) => {
      setLoadingPassage(true);
      try {
        const passageUrl = `/api/bible/passage?version=${encodeURIComponent(targetVersion)}&book=${encodeURIComponent(targetBook)}&chapter=${targetChapter}`;
        const highlightsUrl = `/api/highlights?readerId=${encodeURIComponent(READER_ID)}&version=${encodeURIComponent(targetVersion)}&book=${encodeURIComponent(targetBook)}&chapter=${targetChapter}`;

        const [pRes, hRes] = await Promise.all([
          fetch(passageUrl, { signal }),
          fetch(highlightsUrl, { signal }),
        ]);

        if (pRes.ok) {
          const data = (await pRes.json()) as {
            passage: BiblePassage;
            source: "external" | "local" | "summary";
            notice?: string;
          };
          setPassage(data.passage);
          setSource(data.source);
          setNotice(data.notice ?? null);
        } else {
          const localFallback = getLocalPassage(targetVersion, targetBook, targetChapter);
          if (localFallback) {
            setPassage(localFallback);
            setSource("local");
            setNotice(null);
          }
        }

        if (hRes.ok) {
          const hData = (await hRes.json()) as { items?: BibleHighlight[] };
          setHighlights(Array.isArray(hData.items) ? hData.items : []);
        }
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        const localFallback = getLocalPassage(targetVersion, targetBook, targetChapter);
        if (localFallback) {
          setPassage(localFallback);
          setSource("local");
          setNotice(null);
        }
      } finally {
        setLoadingPassage(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (!urlInitialized) return;
    const controller = new AbortController();
    void loadChapterAndHighlights(version, bookId, chapter, controller.signal);
    return () => controller.abort();
  }, [urlInitialized, version, bookId, chapter, loadChapterAndHighlights]);

  function selectBook(nextBookId: string) {
    const found = getBibleBook(nextBookId);
    if (!found) return;
    setBookId(found.id);
    setChapter(1);
  }

  function stepChapter(delta: number) {
    const next = chapter + delta;
    if (next >= 1 && next <= currentBook.chapters) {
      setChapter(next);
      return;
    }
    const currentIdx = bibleCatalog.findIndex((b) => b.id === currentBook.id);
    if (delta > 0 && currentIdx >= 0 && currentIdx < bibleCatalog.length - 1) {
      const nextBook = bibleCatalog[currentIdx + 1];
      setBookId(nextBook.id);
      setChapter(1);
    } else if (delta < 0 && currentIdx > 0) {
      const prevBook = bibleCatalog[currentIdx - 1];
      setBookId(prevBook.id);
      setChapter(prevBook.chapters);
    }
  }

  async function removeHighlight(id: string) {
    setSavingHighlight(true);
    setHighlightFeedback(null);
    try {
      const res = await fetch(`/api/highlights?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setHighlights((prev) => prev.filter((h) => h.id !== id));
        setHighlightFeedback("Grifo removido.");
      }
    } catch {
      setHighlightFeedback("Não foi possível remover o grifo agora.");
    } finally {
      setSavingHighlight(false);
    }
  }

  async function toggleVerseHighlight(verseNumber: number) {
    const existing = highlights.find(
      (h) => h.verse === verseNumber && h.scope === "verse",
    );
    if (existing && existing.color === color) {
      await removeHighlight(existing.id);
      return;
    }

    setSavingHighlight(true);
    setHighlightFeedback(null);
    try {
      const res = await fetch("/api/highlights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: existing?.id,
          readerId: READER_ID,
          version,
          book: bookId,
          chapter,
          verse: verseNumber,
          scope: "verse",
          color,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { item: BibleHighlight };
        setHighlights((prev) => {
          const rest = prev.filter((h) => h.id !== data.item.id);
          return [data.item, ...rest];
        });
        setHighlightFeedback(
          `${currentBook.name} ${chapter}:${verseNumber} grifado (${COLOR_MAP[color].label}).`,
        );
      }
    } catch {
      setHighlightFeedback("Não foi possível salvar o grifo.");
    } finally {
      setSavingHighlight(false);
    }
  }

  async function toggleWordHighlight(
    verseNumber: number,
    wordIndex: number,
    rawWord: string,
  ) {
    const existing = highlights.find(
      (h) =>
        h.verse === verseNumber &&
        h.scope === "word" &&
        h.wordIndex === wordIndex,
    );
    if (existing && existing.color === color) {
      await removeHighlight(existing.id);
      return;
    }

    const cleanWord = cleanWordForStorage(rawWord);
    setSavingHighlight(true);
    setHighlightFeedback(null);
    try {
      const res = await fetch("/api/highlights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: existing?.id,
          readerId: READER_ID,
          version,
          book: bookId,
          chapter,
          verse: verseNumber,
          scope: "word",
          color,
          wordIndex,
          wordText: cleanWord,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { item: BibleHighlight };
        setHighlights((prev) => {
          const rest = prev.filter((h) => h.id !== data.item.id);
          return [data.item, ...rest];
        });
        setHighlightFeedback(
          `Palavra "${cleanWord}" grifada em ${currentBook.name} ${chapter}:${verseNumber}.`,
        );
      }
    } catch {
      setHighlightFeedback("Não foi possível salvar o grifo da palavra.");
    } finally {
      setSavingHighlight(false);
    }
  }

  function jumpToVerse(verseNumber: number) {
    const el = document.getElementById(`versiculo-${verseNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  const chapterOptions = useMemo(
    () => Array.from({ length: currentBook.chapters }, (_, i) => i + 1),
    [currentBook.chapters],
  );

  const verseHighlightByNum = useMemo(() => {
    const map = new Map<number, BibleHighlight>();
    for (const h of highlights) {
      if (h.scope === "verse") map.set(h.verse, h);
    }
    return map;
  }, [highlights]);

  const wordHighlightMap = useMemo(() => {
    const map = new Map<string, BibleHighlight>();
    for (const h of highlights) {
      if (h.scope === "word" && typeof h.wordIndex === "number") {
        map.set(`${h.verse}:${h.wordIndex}`, h);
      }
    }
    return map;
  }, [highlights]);

  const activeVersionMeta =
    BIBLE_VERSIONS.find((v) => v.id === version) ?? BIBLE_VERSIONS[0];

  return (
    <section aria-labelledby="leitor-biblico-heading" className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
      {/* Barra de controles do leitor */}
      <div className="rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)] sm:p-7">
        <div className="flex flex-col gap-5 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              Leitor bíblico integrado
            </p>
            <h2
              id="leitor-biblico-heading"
              className="mt-1 font-serif text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              {currentBook.name} {chapter}
              <span className="ml-2.5 text-base font-normal text-muted">
                ({activeVersionMeta.label} — {activeVersionMeta.name})
              </span>
            </h2>
          </div>

          {/* Seletor de tradução: NVI, NAA, NAC, KJA */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Versão da Bíblia">
            {BIBLE_VERSIONS.map((v) => {
              const active = version === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={active}
                  title={v.name}
                  onClick={() => setVersion(v.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                    active
                      ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                      : "border-line bg-background text-foreground/85 hover:border-gold"
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Seletores de livro, capítulo e atalhos */}
        <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto_auto] md:items-end">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium text-muted">
              Livro (66 canônicos)
              <select
                value={bookId}
                onChange={(e) => selectBook(e.target.value)}
                aria-label="Selecionar livro bíblico"
                className="mt-1.5 w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm font-medium text-foreground"
              >
                <optgroup label="Antigo Testamento">
                  {otBooks.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.chapters} cap.)
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Novo Testamento">
                  {ntBooks.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.chapters} cap.)
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>

            <label className="block text-xs font-medium text-muted">
              Capítulo
              <select
                value={chapter}
                onChange={(e) => setChapter(Number(e.target.value))}
                aria-label="Selecionar capítulo"
                className="mt-1.5 w-full rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm font-medium text-foreground tabular-nums"
              >
                {chapterOptions.map((num) => (
                  <option key={num} value={num}>
                    Capítulo {num} de {currentBook.chapters}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepChapter(-1)}
              disabled={bookId === "gn" && chapter === 1}
              className="rounded-xl border border-line bg-background px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-gold disabled:opacity-40"
            >
              ← Anterior
            </button>
            <button
              type="button"
              onClick={() => stepChapter(1)}
              disabled={bookId === "ap" && chapter === 22}
              className="rounded-xl border border-line bg-background px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-gold disabled:opacity-40"
            >
              Próximo →
            </button>
          </div>
        </div>

        {/* Capítulos-chave de leitura rápida */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            Leituras-chave:
          </span>
          {QUICK_PASSAGES.map((qp) => {
            const isActive = bookId === qp.book && chapter === qp.chapter;
            return (
              <button
                key={qp.label}
                type="button"
                onClick={() => {
                  setBookId(qp.book);
                  setChapter(qp.chapter);
                }}
                className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
                  isActive
                    ? "border-gold bg-gold/20 font-semibold text-foreground"
                    : "border-line bg-background/80 text-muted hover:border-gold/70 hover:text-foreground"
                }`}
              >
                {qp.label}
              </button>
            );
          })}
        </div>

        {/* Controles de grifo: versículo vs palavra + cor */}
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-line bg-background/75 p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Modo de grifo">
            <span className="text-xs font-semibold text-muted">Modo:</span>
            <button
              type="button"
              aria-pressed={scope === "verse"}
              onClick={() => setScope("verse")}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                scope === "verse"
                  ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                  : "border-line bg-surface text-foreground/85 hover:border-gold"
              }`}
            >
              Grifar versículo
            </button>
            <button
              type="button"
              aria-pressed={scope === "word"}
              onClick={() => setScope("word")}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                scope === "word"
                  ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                  : "border-line bg-surface text-foreground/85 hover:border-gold"
              }`}
            >
              Grifar palavra
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Cor do grifo">
            <span className="text-xs font-semibold text-muted">Cor:</span>
            {HIGHLIGHT_COLORS.map((c) => {
              const active = color === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setColor(c.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-foreground bg-surface-raised text-foreground shadow-xs"
                      : "border-line bg-surface text-muted hover:border-gold"
                  }`}
                >
                  <span className={`size-2.5 rounded-full ${c.dotClass}`} aria-hidden />
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Layout principal lado a lado: Texto bíblico + BibleProject Português */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
        {/* Coluna esquerda: texto bíblico e grifos salvos */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <p className="text-xs text-muted">
                {scope === "verse"
                  ? "Clique em qualquer versículo para grifar ou remover o grifo."
                  : "Modo palavra ativo: clique em qualquer palavra dentro do versículo para grifar."}
              </p>
              <span className="rounded-full border border-line bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted">
                {source === "external"
                  ? "API externa"
                  : source === "local"
                    ? "Texto curado local"
                    : "Síntese de leitura"}
              </span>
            </div>

            {notice ? (
              <div
                role="status"
                className="mt-4 rounded-2xl border border-gold/50 bg-gold/10 px-4 py-3 text-sm leading-relaxed text-foreground/90"
              >
                {notice}
              </div>
            ) : null}

            {highlightFeedback ? (
              <p aria-live="polite" className="mt-3 text-xs font-medium text-accent">
                {highlightFeedback}
              </p>
            ) : null}

            {loadingPassage ? (
              <p className="py-10 text-sm text-muted">Carregando passagem...</p>
            ) : (
              <ol className="mt-6 space-y-3">
                {passage.verses.map((v) => {
                  const verseHl = verseHighlightByNum.get(v.number);
                  const verseStyle = verseHl ? COLOR_MAP[verseHl.color].verseBgClass : "";
                  const tokens = tokenizeVerse(v.text);

                  return (
                    <li
                      key={v.number}
                      id={`versiculo-${v.number}`}
                      className={`rounded-2xl px-3.5 py-3 transition-colors ${verseStyle}`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => void toggleVerseHighlight(v.number)}
                          disabled={savingHighlight}
                          aria-pressed={Boolean(verseHl)}
                          title={`Grifar versículo ${v.number}`}
                          className={`mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums transition-colors ${
                            verseHl
                              ? "border-gold bg-gold/25 text-foreground"
                              : "border-line bg-background text-muted hover:border-gold hover:text-foreground"
                          }`}
                        >
                          {v.number}
                        </button>

                        {scope === "word" ? (
                          <p className="font-serif text-lg leading-[1.85] text-foreground sm:text-[1.2rem]">
                            {tokens.map((tok, i) => {
                              if (!tok.isWord) {
                                return <span key={`ws-${i}`}>{tok.raw}</span>;
                              }
                              const wordHl = wordHighlightMap.get(`${v.number}:${tok.wordIndex}`);
                              const wordClass = wordHl
                                ? `${COLOR_MAP[wordHl.color].wordBgClass} rounded px-1 py-0.5 font-medium`
                                : "rounded px-0.5 hover:bg-gold/15";
                              return (
                                <button
                                  key={`w-${tok.wordIndex}`}
                                  type="button"
                                  data-word-index={tok.wordIndex}
                                  disabled={savingHighlight}
                                  onClick={() =>
                                    void toggleWordHighlight(v.number, tok.wordIndex, tok.raw)
                                  }
                                  className={`inline cursor-pointer text-left transition-colors ${wordClass}`}
                                >
                                  {tok.raw}
                                </button>
                              );
                            })}
                          </p>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void toggleVerseHighlight(v.number)}
                            disabled={savingHighlight}
                            className="flex-1 cursor-pointer text-left font-serif text-lg leading-[1.85] text-foreground sm:text-[1.2rem]"
                          >
                            {tokens.map((tok, i) => {
                              if (!tok.isWord) {
                                return <span key={`ws-${i}`}>{tok.raw}</span>;
                              }
                              const wordHl = wordHighlightMap.get(`${v.number}:${tok.wordIndex}`);
                              if (!wordHl) {
                                return <span key={`w-${tok.wordIndex}`}>{tok.raw}</span>;
                              }
                              return (
                                <mark
                                  key={`w-${tok.wordIndex}`}
                                  className={`${COLOR_MAP[wordHl.color].wordBgClass} rounded px-1 py-0.5`}
                                >
                                  {tok.raw}
                                </mark>
                              );
                            })}
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          {/* Lista de grifos salvos do capítulo */}
          <div className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-serif text-xl font-semibold">
                Grifos salvos neste capítulo
              </h3>
              <span className="tabular-nums text-xs text-muted">
                {highlights.length} {highlights.length === 1 ? "grifo" : "grifos"}
              </span>
            </div>

            {highlights.length === 0 ? (
              <p className="mt-3 text-sm text-muted">
                Nenhum grifo salvo em {currentBook.name} {chapter} ({version}) ainda. Escolha a cor acima e clique em um versículo ou ative &ldquo;Grifar palavra&rdquo;.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-line">
                {highlights.map((h) => {
                  const colorMeta = COLOR_MAP[h.color];
                  return (
                    <li
                      key={h.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`size-2.5 shrink-0 rounded-full ${colorMeta.dotClass}`}
                          aria-hidden
                        />
                        <div>
                          <button
                            type="button"
                            onClick={() => jumpToVerse(h.verse)}
                            className="font-medium text-foreground underline decoration-gold/60 underline-offset-4 hover:decoration-2"
                          >
                            {currentBook.name} {h.chapter}:{h.verse}
                          </button>
                          <span className="ml-2 text-xs text-muted">
                            {h.scope === "word"
                              ? `Palavra: "${h.wordText ?? ""}"`
                              : "Versículo inteiro"}{" "}
                            · {colorMeta.label}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => void removeHighlight(h.id)}
                        disabled={savingHighlight}
                        className="rounded-lg border border-line bg-background px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:border-clay hover:text-clay"
                      >
                        Remover
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Coluna direita: Vídeos explicativos em português do BibleProject */}
        <aside
          aria-label="Vídeos do BibleProject Português"
          className="space-y-4 lg:sticky lg:top-20"
        >
          <div className="rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              BibleProject Português
            </p>
            <h3 className="mt-1 font-serif text-xl font-semibold tracking-tight">
              Panorama de {currentBook.name}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Vídeos animados em português explicando a estrutura literária e os temas de cada livro das Escrituras.
            </p>

            {videos.length > 1 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {videos.map((vid, idx) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setSelectedVideoIdx(idx)}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      idx === selectedVideoIdx
                        ? "border-ink bg-ink text-paper dark:border-gold dark:bg-gold dark:text-ink"
                        : "border-line bg-background text-muted hover:border-gold"
                    }`}
                  >
                    {vid.chapterStart && vid.chapterEnd
                      ? `Cap. ${vid.chapterStart}–${vid.chapterEnd}`
                      : `Parte ${idx + 1}`}
                  </button>
                ))}
              </div>
            ) : null}

            {activeVideo ? (
              <div className="mt-4">
                {activeVideo.isSearchFallback || !activeVideo.embedUrl ? (
                  <div className="rounded-2xl border border-line bg-background p-5 text-center">
                    <p className="font-serif text-base font-semibold">
                      Vídeo específico não encontrado na playlist
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Clique abaixo para abrir o YouTube já pesquisando por {currentBook.name}.
                    </p>
                    <a
                      href={activeVideo.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-gold dark:text-ink"
                    >
                      Pesquisar {currentBook.name} no YouTube ↗
                    </a>
                  </div>
                ) : (
                  <div className="aspect-video overflow-hidden rounded-2xl border border-line bg-ink">
                    <iframe
                      key={activeVideo.id}
                      src={activeVideo.embedUrl}
                      title={activeVideo.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="h-full w-full border-0"
                    />
                  </div>
                )}

                <div className="mt-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="rounded-full border border-sage/75 bg-sage/12 px-2.5 py-0.5 font-medium text-foreground/85">
                      {activeVideo.topic}
                    </span>
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-muted">
                      {activeVideo.duration}
                    </span>
                  </div>

                  <h4 className="font-serif text-lg font-semibold leading-snug">
                    {activeVideo.title}
                  </h4>

                  {activeVideo.description ? (
                    <p className="text-xs leading-relaxed text-muted">
                      {activeVideo.description}
                    </p>
                  ) : null}

                  <div className="flex flex-wrap gap-3 pt-2 text-xs font-medium">
                    <a
                      href={activeVideo.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-gold/75 underline-offset-4 hover:decoration-2"
                    >
                      Assistir no YouTube ↗
                    </a>
                    <a
                      href={activeVideo.playlistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted underline decoration-line underline-offset-4 hover:text-foreground"
                    >
                      Ver playlist completa ↗
                    </a>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="mt-5 border-t border-line pt-3.5 text-xs">
              <a
                href={BIBLEPROJECT_CHANNEL_PLAYLISTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline decoration-gold/65 underline-offset-4 hover:decoration-2"
              >
                Todas as playlists do BibleProject Português ↗
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
