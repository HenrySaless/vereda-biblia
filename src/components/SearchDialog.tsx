"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildIndex, search } from "../lib/search.ts";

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
        className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-3 text-sm text-muted hover:border-foreground/30 hover:text-foreground"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <span className="hidden sm:inline">Buscar</span>
        <kbd className="hidden rounded border border-line px-1.5 text-[11px] font-medium md:inline">Ctrl K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Buscar no site"
        onClick={(e) => e.target === dialogRef.current && close()}
        className="mx-auto mt-[10vh] w-[calc(100%-1.5rem)] max-w-2xl rounded-2xl border border-line bg-background p-0 text-foreground shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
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
          <button type="button" onClick={close} className="rounded-md px-2 py-1 text-sm text-muted hover:bg-foreground/10">
            Fechar
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {query.trim() === "" ? (
            <p className="px-3 py-6 text-sm text-muted">Digite para buscar em Bíblias, curiosidades, épocas, cursos e livros.</p>
          ) : results.length === 0 ? (
            <p className="px-3 py-6 text-sm text-muted">Nada encontrado para “{query}”. Tente outra palavra ou um nome próprio.</p>
          ) : (
            <ul role="listbox" aria-label="Resultados">
              {results.map((r, i) => (
                <li key={r.section + r.href + r.title} role="option" aria-selected={i === active}>
                  <Link
                    href={r.href}
                    onClick={close}
                    target={r.external ? "_blank" : undefined}
                    rel={r.external ? "noopener noreferrer" : undefined}
                    onMouseEnter={() => setActive(i)}
                    className={`block rounded-lg px-3 py-2.5 ${i === active ? "bg-foreground/[0.07]" : ""}`}
                  >
                    <span className="block text-[15px] font-medium">{r.title}</span>
                    <span className="text-xs text-muted">
                      {r.section}
                      {r.external ? " (site externo)" : ""}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="border-t border-line px-5 py-2.5 text-xs text-muted">↑ ↓ para escolher, Enter para abrir, Esc para fechar.</p>
      </dialog>
    </>
  );
}
