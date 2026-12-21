"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, SITE } from "../lib/site.ts";
import { LogoMark } from "./Logo.tsx";
import { SearchDialog } from "./SearchDialog.tsx";
import { ThemeToggle } from "./ThemeToggle.tsx";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-line bg-background/90 shadow-[0_8px_24px_-16px_rgba(23,59,53,0.22)] backdrop-blur-md"
          : "border-line/70 bg-background/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-3 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-md transition-opacity hover:opacity-90"
          aria-label={`${SITE.name}, página inicial`}
        >
          <LogoMark className="h-7 w-auto text-ink transition-transform duration-300 group-hover:scale-[1.04] dark:text-paper" />
          <span className="font-serif text-xl font-semibold tracking-tight">{SITE.name}</span>
        </Link>

        <nav aria-label="Principal" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? "bg-ink text-paper dark:bg-gold dark:text-ink"
                        : "text-foreground/72 hover:bg-foreground/[0.06] hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <SearchDialog />
          <ThemeToggle />
          <div ref={menuRef} className="relative lg:hidden">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-foreground/[0.05] active:scale-[0.97]"
            >
              <span>{menuOpen ? "Fechar" : "Menu"}</span>
            </button>
            {menuOpen ? (
              <nav
                id="mobile-nav"
                aria-label="Principal (celular)"
                className="animate-swap absolute right-0 mt-2.5 w-64 rounded-2xl border border-line bg-background p-2 shadow-[var(--shadow-elevated)]"
              >
                <ul className="space-y-0.5">
                  {NAV.map((item) => {
                    const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors ${
                            active
                              ? "bg-ink text-paper dark:bg-gold dark:text-ink"
                              : "text-foreground/85 hover:bg-foreground/[0.06]"
                          }`}
                        >
                          <span>{item.label}</span>
                          {active ? <span className="size-1.5 rounded-full bg-current" aria-hidden /> : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
