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
import { churches } from "../data/churches.ts";
import { seedCommunityQuestions } from "../data/community-seed.ts";
import { courses } from "../data/courses.ts";
import { devotionalModalitiesSummary } from "../data/devotionals.ts";
import { eras } from "../data/eras.ts";
import { nationalEvents } from "../data/events.ts";
import { insights } from "../data/insights.ts";
import { talks } from "../data/talks.ts";

const groups = [
  {
    name: "Palavra",
    note: "Ler, meditar e situar o texto.",
    items: [
      {
        href: "/biblias",
        title: "Bíblia e leitura",
        count: `4 versões + ${bibles.length} recursos`,
        text: "Leitor no site em NVI, NAA, NAC e KJA com grifos em versículos e palavras, vídeos do BibleProject Português e diretório de Bíblias grátis.",
      },
      {
        href: "/devocional",
        title: "Devocional Clássica",
        count: `${devotionalModalitiesSummary.length} modalidades`,
        text: "Plano anual de 365 dias, leitura em ordem cronológica pelas eras bíblicas e devocional personalizado por tema e ritmo.",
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
    name: "Entendimento",
    note: "Fé, perguntas e diálogo.",
    items: [
      {
        href: "/por-que",
        title: "Por quê?",
        count: `${insights.length} estudos`,
        text: "Curiosidades bíblicas, teologia pentecostal, ensinamentos da Bola de Neve Church / Ap. Rina e JesusCopy com referências e consenso.",
      },
      {
        href: "/comunidade",
        title: "Comunidade de debates",
        count: `${seedCommunityQuestions.length} debates`,
        text: "Publique perguntas, dê votos up e registre seu posicionamento entre Concordo totalmente, Concordo em partes ou Discordo.",
      },
    ],
  },
  {
    name: "Formação",
    note: "Estudo estruturado e edificação.",
    items: [
      {
        href: "/cursos",
        title: "Cursos de teologia",
        count: `${courses.length} cursos`,
        text: "Trilha sequencial em 6 etapas com pré-requisitos claros, seminários gratuitos, línguas originais e formações do JesusCopy.",
      },
      {
        href: "/pregacoes",
        title: "Grandes pregações",
        count: `${talks.length} mensagens`,
        text: "Curadoria de sermões marcantes nacionais e internacionais, de Douglas Gonçalves (JesusCopy) e Ap. Rina a Billy Graham e Tim Keller.",
      },
      {
        href: "/livros",
        title: "Livros recomendados",
        count: `${books.length} livros`,
        text: "Clássicos de C.S. Lewis, Billy Graham, John Stott e Bonhoeffer ao lado de obras do JesusCopy para aprofundar a caminhada.",
      },
    ],
  },
  {
    name: "Comunhão & Apoio",
    note: "Igreja local, eventos e missão.",
    items: [
      {
        href: "/igrejas",
        title: "Igrejas próximas",
        count: `${churches.length} igrejas`,
        text: "Encontre igrejas por proximidade, denominação, público-alvo, modelo e presença de célula, com horários e redes sociais.",
      },
      {
        href: "/eventos",
        title: "Eventos nacionais",
        count: `${nationalEvents.length} encontros`,
        text: "Conferências e encontros cristãos separados pelas 5 regiões do Brasil, com destaques como Dunamis, JesusCopy e Bola de Neve.",
      },
      {
        href: "/apoie",
        title: "Apoie o projeto",
        count: "Pix · PayPal · Stripe",
        text: "Ajude a manter o Vereda 100% gratuito e sem paywall por meio de contribuição voluntária transparente.",
      },
      {
        href: "/sobre",
        title: "Sobre o Vereda",
        count: "Critérios",
        text: "Como escolhemos cada item, como o site se mantém aberto e os princípios editoriais da curadoria.",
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
              Leitor bíblico com vídeos do BibleProject, devocional clássica, teologia, grandes pregações, comunidade de debates e
              igrejas próximas — gratuito e aberto.
            </p>
          </div>

          <div data-hero-ctas className="mt-10 flex flex-wrap justify-center gap-3.5">
            <MagneticLink
              href="/biblias"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink shadow-[0_14px_30px_-10px_rgba(195,154,85,0.48)] transition-[background-color,box-shadow] duration-200 hover:bg-paper"
            >
              <span>Abrir leitor bíblico</span>
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticLink>
            <MagneticLink
              href="/comunidade"
              className="inline-flex items-center gap-2 rounded-full border border-paper/35 bg-paper/[0.04] px-7 py-3.5 text-sm font-semibold text-paper transition-[border-color,color,background-color] duration-200 hover:border-gold hover:bg-gold/10 hover:text-gold"
            >
              Participar da comunidade
            </MagneticLink>
            <MagneticLink
              href="/por-que"
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 bg-transparent px-6 py-3.5 text-sm font-medium text-paper/90 transition-[border-color,color,background-color] duration-200 hover:border-gold hover:bg-gold/10 hover:text-gold"
            >
              Ver o “Por quê?”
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
