"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { BrandArcSvg } from "./Logo.tsx";

let registered = false;
function ensureGsap() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

/**
 * SpotlightCard (inspirado em React Bits):
 * Rastreia suavemente o ponteiro para projetar luz cálida dourada sobre superfícies arquivais.
 * Mantém o hitbox estável e eleva apenas o conteúdo interno (.card-lift).
 */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <div ref={ref} onPointerMove={onPointerMove} className={`spotlight-card ${className}`}>
      {children}
    </div>
  );
}

/**
 * MagneticLink (Motion Primitive):
 * Atração magnética discreta (máximo 4px) em apontadores de desktop para CTAs principais.
 * Respeita prefers-reduced-motion e não interfere em touch/teclado.
 */
export function MagneticLink({
  children,
  className = "",
  ...props
}: ComponentProps<typeof Link>) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    function onMove(e: MouseEvent) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      xTo(Math.max(-4, Math.min(4, dx * 4)));
      yTo(Math.max(-3, Math.min(3, dy * 3)));
    }
    function onLeave() {
      xTo(0);
      yTo(0);
    }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      gsap.set(el, { clearProps: "x,y" });
    };
  }, []);

  return (
    <Link ref={ref} className={className} {...props}>
      {children}
    </Link>
  );
}

/**
 * ScrollReveal (GSAP + ScrollTrigger):
 * Conteúdo nasce visível no SSR (sem esconder a página caso JS falhe) e recebe entrada sutil via gsap.from
 * somente quando o usuário não pede movimento reduzido.
 */
export function ScrollReveal({
  children,
  className = "",
  staggerSelector,
  y = 18,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  staggerSelector?: string;
  y?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsap();
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = staggerSelector ? el.querySelectorAll(staggerSelector) : el;
      if (!targets || (targets instanceof NodeList && targets.length === 0)) return;
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 0.72,
        delay,
        stagger: staggerSelector ? 0.06 : 0,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, [staggerSelector, y, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * BrandMotifDivider:
 * Desenha os 4 arcos do elemento gráfico oficial da marca Vereda conforme entram na viewport.
 */
export function BrandMotifDivider({ caption }: { caption?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsap();
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lines = el.querySelectorAll<SVGPathElement>("[data-motif-line]");
      const star = el.querySelector<SVGPathElement>("[data-motif-star]");

      lines.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });

      tl.to(lines, {
        strokeDashoffset: 0,
        duration: 1.05,
        stagger: 0.09,
        ease: "power2.out",
        clearProps: "strokeDasharray,strokeDashoffset",
      });

      if (star) {
        tl.from(
          star,
          {
            scale: 0.4,
            opacity: 0,
            transformOrigin: "50% 50%",
            duration: 0.55,
            ease: "back.out(1.7)",
            clearProps: "transform,opacity",
          },
          "-=0.65",
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="mx-auto flex max-w-md flex-col items-center py-6 text-center">
      <BrandArcSvg className="h-auto w-64 sm:w-80" />
      {caption ? (
        <p className="mt-2 text-[11px] font-medium tracking-[0.26em] text-muted uppercase">{caption}</p>
      ) : null}
    </div>
  );
}

/**
 * HeroChoreography:
 * Sequência autoral de entrada do Hero Vereda + parallax sutil ligado ao scroll entre
 * o wordmark serifado gigante e o emblema do livro aberto.
 */
export function HeroChoreography({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    ensureGsap();
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const word = el.querySelector("[data-hero-word]");
      const emblem = el.querySelector("[data-hero-emblem]");
      const meta = el.querySelectorAll("[data-hero-meta]");
      const ctas = el.querySelector("[data-hero-ctas]");

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (word) {
        tl.from(word, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          clearProps: "transform,opacity",
        });
      }
      if (emblem) {
        tl.from(
          emblem,
          {
            y: 18,
            scale: 0.92,
            opacity: 0,
            duration: 0.85,
            clearProps: "opacity,scale",
          },
          "-=0.62",
        );
      }
      if (meta.length > 0) {
        tl.from(
          meta,
          {
            y: 14,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.48",
        );
      }
      if (ctas) {
        tl.from(
          ctas,
          {
            y: 12,
            opacity: 0,
            duration: 0.6,
            clearProps: "transform,opacity",
          },
          "-=0.42",
        );
      }

      // Parallax sutil por profundidade ao rolar o Hero (apenas em desktop/tablets)
      if (word && emblem && window.innerWidth >= 768) {
        gsap.to(word, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        gsap.to(emblem, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}

/**
 * ReadingProgress:
 * Filete dourado de progresso de leitura no topo da janela em artigos longos (/por-que/[slug]).
 */
export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsap();
    const bar = barRef.current;
    if (!bar) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        },
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent">
      <div ref={barRef} className="h-full origin-left bg-gold" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
