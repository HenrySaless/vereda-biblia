import Link from "next/link";
import { NAV, SITE } from "../lib/site.ts";
import { LogoMark } from "./Logo.tsx";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper grain">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="h-9 w-auto text-paper" road="var(--color-ink)" />
            <div>
              <p className="font-serif text-2xl font-semibold leading-none">{SITE.name}</p>
              <p className="mt-1 text-sm text-paper/70">{SITE.tagline}</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/70">
            Curadoria aberta e gratuita para ler e entender a Bíblia, pensada para cristãos de todas as tradições.
          </p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="grid gap-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/80 hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3 text-sm leading-relaxed text-paper/70">
          <p>
            Alguns links da página de Livros são de afiliado da Amazon: se você comprar por eles, o Vereda recebe uma pequena
            comissão, sem custo extra para você.
          </p>
          <p>Sem cookies de rastreamento. O código é aberto.</p>
          <a href={SITE.repo} className="inline-block text-paper/80 underline decoration-gold/60 underline-offset-4 hover:text-gold">
            Código no GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
