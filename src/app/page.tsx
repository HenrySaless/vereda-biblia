import Link from "next/link";
import { DailyInsight } from "../components/DailyInsight.tsx";
import { LogoMark } from "../components/Logo.tsx";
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
      <section className="grain relative overflow-hidden bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pt-24">
          <p className="text-center text-sm font-medium tracking-[0.14em] text-gold">Bíblia em contexto</p>

          <div className="relative mt-4 select-none">
            <h1
              aria-label="Vereda"
              className="hero-word text-center font-serif font-semibold leading-[0.8] tracking-[-0.045em] text-gold"
              style={{ fontSize: "clamp(5.5rem, 23vw, 22rem)" }}
            >
              Vereda
            </h1>
            <LogoMark
              className="pointer-events-none absolute left-1/2 top-[56%] w-[22%] max-w-56 -translate-x-1/2 -translate-y-1/2 text-paper drop-shadow-[0_12px_30px_rgba(0,0,0,.35)]"
              road="var(--color-ink)"
              star="var(--color-paper)"
            />
          </div>

          <div className="mt-8 grid gap-6 text-sm sm:grid-cols-2 sm:items-end">
            <p className="max-w-xs text-paper/75">
              <span className="font-serif text-lg italic text-paper">vereda</span>, s.f. caminho estreito, senda. “Lâmpada para os
              meus pés é a tua palavra.” (Salmo 119:105)
            </p>
            <p className="max-w-md text-paper/85 sm:justify-self-end sm:text-right">
              Onde ler a Bíblia de graça, o mundo em que ela foi escrita e o porquê dos detalhes. Curadoria aberta para cristãos de
              todas as tradições.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/biblias" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink hover:bg-paper">
              Encontrar uma Bíblia grátis
            </Link>
            <Link href="/por-que" className="rounded-full border border-paper/35 px-6 py-3 text-sm font-semibold text-paper hover:border-gold hover:text-gold">
              Ver as curiosidades
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
        <DailyInsight />
      </section>

      <section aria-label="Áreas do site" className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        {groups.map((group) => (
          <div key={group.name} className="grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-10">
            <div>
              <h2 className="font-serif text-3xl font-semibold tracking-tight">{group.name}</h2>
              <p className="mt-1 text-sm text-muted">{group.note}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group block h-full rounded-xl p-4 -m-4 hover:bg-foreground/[0.04] sm:m-0 sm:p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg font-semibold underline decoration-transparent decoration-gold underline-offset-4 group-hover:decoration-current">
                        {item.title}
                      </h3>
                      <span className="shrink-0 text-xs text-muted">{item.count}</span>
                    </div>
                    <p className="mt-1.5 leading-relaxed text-muted">{item.text}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
