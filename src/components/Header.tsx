"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_GROUPS, SITE, type NavGroupId } from "../lib/site.ts";
import { LogoMark } from "./Logo.tsx";
import { SearchDialog } from "./SearchDialog.tsx";
import { ThemeToggle } from "./ThemeToggle.tsx";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<NavGroupId | null>(null);
  const [pinnedGroup, setPinnedGroup] = useState<NavGroupId | null>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelCloseTimer() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function openByHover(id: NavGroupId) {
    cancelCloseTimer();
    setOpenGroup(id);
  }

  function closeWithDelay(id: NavGroupId) {
    cancelCloseTimer();
    if (pinnedGroup === id) return;
    closeTimerRef.current = setTimeout(() => {
      setOpenGroup((cur) => (cur === id && pinnedGroup !== id ? null : cur));
    }, 180);
  }

  function toggleByClick(id: NavGroupId) {
    cancelCloseTimer();
    if (pinnedGroup === id && openGroup === id) {
      setPinnedGroup(null);
      setOpenGroup(null);
    } else {
      setPinnedGroup(id);
      setOpenGroup(id);
    }
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    cancelCloseTimer();
    setMenuOpen(false);
    setOpenGroup(null);
    setPinnedGroup(null);
  }, [pathname]);

  useEffect(() => {
    return () => cancelCloseTimer();
  }, []);

  useEffect(() => {
    if (!menuOpen && !openGroup) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        cancelCloseTimer();
        setMenuOpen(false);
        setOpenGroup(null);
        setPinnedGroup(null);
      }
    }

    function onClick(e: MouseEvent) {
      const target = e.target as Node;
      if (menuOpen && mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
        setMenuOpen(false);
      }
      if (openGroup && desktopNavRef.current && !desktopNavRef.current.contains(target)) {
        cancelCloseTimer();
        setOpenGroup(null);
        setPinnedGroup(null);
      }
    }

    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen, openGroup]);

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

        <nav ref={desktopNavRef} aria-label="Principal" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-1.5">
            {NAV_GROUPS.map((group) => {
              const isOpen = openGroup === group.id;
              const groupActive = group.items.some(
                (item) => pathname === item.href || pathname?.startsWith(`${item.href}/`),
              );
              const panelId = `desktop-nav-${group.id}`;

              return (
                <li
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => openByHover(group.id)}
                  onMouseLeave={() => closeWithDelay(group.id)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleByClick(group.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      groupActive
                        ? "bg-ink text-paper dark:bg-gold dark:text-ink"
                        : isOpen
                          ? "bg-foreground/[0.08] text-foreground"
                          : "text-foreground/78 hover:bg-foreground/[0.06] hover:text-foreground"
                    }`}
                  >
                    <span>{group.label}</span>
                    <svg
                      viewBox="0 0 16 16"
                      className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden
                    >
                      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  {/* Wrapper com pt-2 mantém área contínua sob o cursor sem vão morto entre botão e painel */}
                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className={isOpen ? "absolute left-0 top-full z-40 w-64 pt-2" : "hidden"}
                  >
                    <div className="animate-swap rounded-2xl border border-line bg-background p-2 shadow-[var(--shadow-elevated)]">
                      <p className="px-3 pb-1.5 pt-1 text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                        {group.subtitle}
                      </p>
                      <ul className="space-y-0.5">
                        {group.items.map((item) => {
                          const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                          return (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                onClick={() => {
                                  cancelCloseTimer();
                                  setOpenGroup(null);
                                  setPinnedGroup(null);
                                }}
                                className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                                  active
                                    ? "bg-ink text-paper dark:bg-gold dark:text-ink"
                                    : "text-foreground/85 hover:bg-foreground/[0.06] hover:text-foreground"
                                }`}
                              >
                                <span>{item.label}</span>
                                {active ? <span className="size-1.5 rounded-full bg-current" aria-hidden /> : null}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <SearchDialog />
          <ThemeToggle />
          <div ref={mobileMenuRef} className="relative lg:hidden">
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
                className="animate-swap absolute right-0 mt-2.5 max-h-[75vh] w-72 overflow-y-auto rounded-2xl border border-line bg-background p-3 shadow-[var(--shadow-elevated)]"
              >
                <div className="space-y-4">
                  {NAV_GROUPS.map((group) => (
                    <div key={group.id}>
                      <p className="px-3 pb-1 text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                        {group.label} · {group.subtitle}
                      </p>
                      <ul className="space-y-0.5">
                        {group.items.map((item) => {
                          const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                          return (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                onClick={() => setMenuOpen(false)}
                                className={`flex items-center justify-between rounded-xl px-3 py-2 text-[15px] font-medium transition-colors ${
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
                    </div>
                  ))}
                </div>
              </nav>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
