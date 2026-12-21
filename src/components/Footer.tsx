import Link from "next/link";
import { NAV_GROUPS, SITE } from "../lib/site.ts";
import { BrandArcSvg, LogoMark } from "./Logo.tsx";

export function Footer() {
  return (
    <footer className="hero-atmosphere grain mt-28 border-t border-gold/20 text-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1.75fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-9 w-auto text-paper" road="var(--color-ink)" />
              <div>
                <p className="font-serif text-2xl font-semibold leading-none">{SITE.name}</p>
                <p className="mt-1 text-sm text-paper/70">{SITE.tagline}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/75">
              Curadoria aberta e gratuita para ler e entender a Bíblia, pensada para cristãos de todas as tradições.
            </p>
          </div>

          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {NAV_GROUPS.map((group) => (
              <div key={group.id}>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-gold/90 uppercase">{group.label}</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="editorial-link inline-block text-paper/82 hover:text-gold">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="space-y-3 text-sm leading-relaxed text-paper/75">
            <p>
              Alguns links da página de Livros são de afiliado da Amazon: se você comprar por eles, o Vereda recebe uma pequena
              comissão, sem custo extra para você.
            </p>
            <p>
              Todo o conteúdo permanece gratuito e sem paywall; doações voluntárias via Pix, PayPal ou Stripe em{" "}
              <Link href="/apoie" className="editorial-link text-paper/90 decoration-gold hover:text-gold">
                Apoie o projeto
              </Link>
              .
            </p>
            <p>Sem cookies de rastreamento. O código é aberto.</p>
            <a
              href={SITE.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-block text-paper/90 decoration-gold hover:text-gold"
            >
              Código no GitHub
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-paper/15 pt-8 sm:flex-row">
          <BrandArcSvg className="h-auto w-32 opacity-70" />
          <p className="text-xs tracking-[0.18em] text-paper/55 uppercase">Conhecimento · Fé · Aprendizado</p>
        </div>
      </div>
    </footer>
  );
}
