import Link from "next/link";
import { DailyInsight } from "../components/DailyInsight.tsx";
import { LogoMark } from "../components/Logo.tsx";
import {
  BrandMotifDivider,
  HeroChoreography,
  MagneticLink,
  ScrollReveal,
  SpotlightCard,
} from "../components/MotionPrimitives.tsx";
import { bibles } from "../data/bibles.ts";
import { books } from "../data/books.ts";
import { courses } from "../data/courses.ts";
import { eras } from "../data/eras.ts";
import { insights } from "../data/insights.ts";

const groups = [
  {
    name: "Ler",
    note: "Comece pelo texto.",
    items: [
      {
        href: "/biblias",
        title: "Bíblias grátis",
        count: `${bibles.length} apps e sites`,
        text: "Apps e sites que oferecem a Bíblia de graça, em várias versões, com áudio, leitura offline e textos originais.",
      },
      {
        href: "/contexto",
        title: "Contexto histórico",
        count: `${eras.length} épocas`,
        text: "Uma linha do tempo dos patriarcas à igreja primitiva: quem governava, o que estava em jogo e quais livros nasceram ali.",
      },
    ],
  },
  {
    name: "Entender",
    note: "O porquê dos detalhes.",
    items: [
      {
        href: "/por-que",
        title: "Por quê?",
        count: `${insights.length} curiosidades`,
        text: "Os dois cantos do galo, a manjedoura, o véu rasgado: explicações com referências e o grau de consenso entre estudiosos.",
      },
    ],
  },
  {
    name: "Estudar",
    note: "Teologia sem mensalidade.",
    items: [
      {
        href: "/cursos",
        title: "Cursos de teologia grátis",
        count: `${courses.length} cursos`,
        text: "Cursos de seminários e universidades, agrupados por área, idioma, nível e certificado.",
      },
    ],
  },
  {
    name: "Recursos",
    note: "Para a estante.",
    items: [
      {
        href: "/livros",
        title: "Livros recomendados",
        count: `${books.length} livros`,
        text: "Clássicos aceitos pela maioria das igrejas: C.S. Lewis, Billy Graham, John Stott, Bonhoeffer e outros.",
      },
      {
        href: "/sobre",
        title: "Sobre o Vereda",
        count: "Critérios",
        text: "Como escolhemos cada item, como o site se mantém e como sugerir uma indicação.",
      },
    ],
  },
];

export default function Home() {
  return (
    <>
      <HeroChoreography className="hero-atmosphere grain relative overflow-hidden border-b border-gold/20 text-paper">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <p
            data-hero-meta
            className="text-center text-xs font-medium tracking-[0.24em] text-gold/95 uppercase sm:text-sm"
          >
            Bíblia em contexto
          </p>

          <div className="relative mt-4 select-none py-2 sm:py-4">
            <h1
              data-hero-word
              aria-label="Vereda"
              className="text-center font-serif font-semibold leading-[0.8] tracking-[-0.038em] text-gold"
              style={{ fontSize: "clamp(5.2rem, 22vw, 20.5rem)" }}
            >
              Vereda
            </h1>
            <div
              data-hero-emblem
              className="pointer-events-none absolute left-1/2 top-[56%] w-[21%] max-w-52 -translate-x-1/2 -translate-y-1/2"
            >
              <LogoMark
                className="h-auto w-full text-paper drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
                road="var(--color-ink)"
                star="var(--color-paper)"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 border-t border-paper/15 pt-7 text-sm sm:grid-cols-2 sm:items-end">
            <p data-hero-meta className="max-w-xs leading-relaxed text-paper/78">
              <span className="font-serif text-lg italic text-paper">vereda</span>, s.f. caminho estreito, senda. “Lâmpada para os
              meus pés é a tua palavra.” <span className="text-gold/90">(Salmo 119:105)</span>
            </p>
            <p data-hero-meta className="max-w-md leading-relaxed text-paper/85 sm:justify-self-end sm:text-right">
              Onde ler a Bíblia de graça, o mundo em que ela foi escrita e o porquê dos detalhes. Curadoria aberta para cristãos de
              todas as tradições.
            </p>
          </div>

          <div data-hero-ctas className="mt-10 flex flex-wrap justify-center gap-3.5">
            <MagneticLink
              href="/biblias"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink shadow-[0_14px_30px_-10px_rgba(195,154,85,0.48)] transition-[background-color,box-shadow] duration-200 hover:bg-paper"
            >
              <span>Encontrar uma Bíblia grátis</span>
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticLink>
            <MagneticLink
              href="/por-que"
              className="inline-flex items-center gap-2 rounded-full border border-paper/35 bg-paper/[0.04] px-7 py-3.5 text-sm font-semibold text-paper transition-[border-color,color,background-color] duration-200 hover:border-gold hover:bg-gold/10 hover:text-gold"
            >
              Ver as curiosidades
            </MagneticLink>
          </div>
        </div>
      </HeroChoreography>

      <ScrollReveal className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
        <DailyInsight />
      </ScrollReveal>

      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        <BrandMotifDivider caption="Conhecimento · Fé · Aprendizado" />
      </div>

      <section aria-label="Áreas do site" className="mx-auto max-w-7xl px-5 pt-4 sm:px-8">
        {groups.map((group) => (
          <ScrollReveal
            key={group.name}
            staggerSelector="[data-hub-card]"
            className="grid gap-5 border-t border-line py-11 md:grid-cols-[14rem_1fr] md:gap-10"
          >
            <div>
              <h2 className="font-serif text-3xl font-semibold tracking-tight">{group.name}</h2>
              <p className="mt-1.5 text-sm text-muted">{group.note}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.href} data-hub-card>
                  <SpotlightCard className="h-full rounded-2xl border border-line bg-surface hover:border-gold/65">
                    <Link href={item.href} className="group block h-full p-5 sm:p-6">
                      <div className="card-lift flex h-full flex-col justify-between">
                        <div>
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="font-serif text-xl font-semibold tracking-tight group-hover:text-ink dark:group-hover:text-gold">
                              <span className="editorial-link">{item.title}</span>
                            </h3>
                            <span className="tabular-nums shrink-0 rounded-full border border-line bg-background px-2.5 py-0.5 text-xs text-muted">
                              {item.count}
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.text}</p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                          Acessar seção
                          <svg
                            viewBox="0 0 16 16"
                            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden
                          >
                            <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </div>
                    </Link>
                  </SpotlightCard>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        ))}
      </section>
    </>
  );
}
