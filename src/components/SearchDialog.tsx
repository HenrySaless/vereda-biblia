"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildIndex, search } from "../lib/search.ts";

const suggestions = ["galo", "C.S. Lewis", "grego", "YouVersion", "samaritanos", "Yale"];

export function SearchDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const index = useMemo(() => buildIndex(), []);
  const results = useMemo(() => search(index, query), [index, query]);

  function open() {
    dialogRef.current?.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }
  function close() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setActive(0), [query]);

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      const r = results[active];
      if (r.external) window.open(r.href, "_blank", "noopener");
      else window.location.href = r.href;
      close();
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface/60 px-3 text-sm text-muted transition-[border-color,color,background-color,transform] duration-200 hover:border-gold/70 hover:bg-surface hover:text-foreground active:scale-[0.97]"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <span className="hidden sm:inline">Buscar</span>
        <kbd className="hidden rounded border border-line bg-background px-1.5 text-[11px] font-medium md:inline">Ctrl K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Buscar no site"
        onClick={(e) => e.target === dialogRef.current && close()}
        className="vereda-dialog mx-auto mt-[10vh] w-[calc(100%-1.5rem)] max-w-2xl rounded-2xl border border-line bg-background p-0 text-foreground shadow-[var(--shadow-elevated)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <label htmlFor="site-search" className="sr-only">
            Buscar no site
          </label>
          <input
            id="site-search"
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Busque por galo, Paulo, grego, C.S. Lewis…"
            autoComplete="off"
            className="w-full bg-transparent font-serif text-xl placeholder:text-muted focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="rounded-md px-2 py-1 text-xs text-muted hover:bg-foreground/10 hover:text-foreground"
            >
              Limpar
            </button>
          ) : null}
          <button
            type="button"
            onClick={close}
            className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {query.trim() === "" ? (
            <div className="px-2 py-4">
              <p className="text-sm text-muted">Busque em Bíblias grátis, curiosidades, épocas históricas, cursos e livros.</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted">Sugestões:</span>
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setQuery(s);
                      inputRef.current?.focus();
                    }}
                    className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-foreground/80 transition-colors hover:border-gold hover:text-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted">
              Nada encontrado para “{query}”. Tente outra palavra, um livro bíblico ou um autor.
            </p>
          ) : (
            <ul role="listbox" aria-label="Resultados" className="space-y-0.5">
              {results.map((r, i) => (
                <li key={r.section + r.href + r.title} role="option" aria-selected={i === active}>
                  <Link
                    href={r.href}
                    onClick={close}
                    target={r.external ? "_blank" : undefined}
                    rel={r.external ? "noopener noreferrer" : undefined}
                    onMouseEnter={() => setActive(i)}
                    className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors ${
                      i === active ? "bg-surface shadow-[inset_0_0_0_1px_var(--line)]" : ""
                    }`}
                  >
                    <div>
                      <span className="block text-[15px] font-medium">{r.title}</span>
                      <span className="text-xs text-muted">
                        {r.section}
                        {r.external ? " · abre fora do site" : ""}
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 16 16"
                      className={`size-4 shrink-0 transition-opacity ${i === active ? "text-gold opacity-100" : "opacity-0"}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="border-t border-line bg-surface/50 px-5 py-2.5 text-xs text-muted">
          ↑ ↓ para escolher · Enter para abrir · Esc para fechar
        </p>
      </dialog>
    </>
  );
}
