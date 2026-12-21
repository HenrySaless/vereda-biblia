import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, referenceUrl } from "../../components/ui.tsx";
import { eras } from "../../data/eras.ts";

export const metadata: Metadata = {
  title: "Contexto histórico",
  description: "Linha do tempo das grandes épocas bíblicas: cenário político e cultural, por que importa e quais livros pertencem a cada período.",
};

export default function ContextoPage() {
  const ordered = [...eras].sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHeader
        title="Contexto histórico"
        lede="A Bíblia não foi escrita num vácuo. Cada livro nasceu dentro de um império, uma crise e costumes próprios. Esta linha do tempo ajuda a situar o que você está lendo."
      >
        <nav aria-label="Navegação rápida pelas épocas" className="mt-7 flex flex-wrap gap-2">
          {ordered.map((era) => (
            <a
              key={era.id}
              href={`#${era.id}`}
              className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground/80 hover:border-gold hover:text-foreground"
            >
              {era.order}. {era.name}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
        <ol className="relative space-y-12 border-l border-line pl-6 sm:pl-10">
          {ordered.map((era) => (
            <li key={era.id} id={era.id} className="relative scroll-mt-10">
              <span
                aria-hidden
                className="absolute -left-[31px] top-1.5 flex size-4 items-center justify-center rounded-full border-2 border-gold bg-background sm:-left-[47px]"
              />
              <div className="grid gap-6 border-b border-line pb-12 lg:grid-cols-[16rem_1fr]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">{era.period}</p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight">{era.name}</h2>
                  <p className="mt-2 text-xs text-muted">Época {era.order} de {ordered.length}</p>
                </div>

                <div className="space-y-4">
                  <p className="max-w-2xl text-base leading-relaxed text-foreground/90">{era.setting}</p>

                  <div className="rounded-xl border border-line bg-surface p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">Por que importa para a leitura</p>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-foreground/90">{era.whyItMatters}</p>
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm">
                    <div>
                      <span className="font-medium text-foreground/80">Livros ligados: </span>
                      <span className="text-muted">{era.books.join(", ")}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-medium text-foreground/80">Referências:</span>
                    {era.references.map((ref) => (
                      <a
                        key={ref}
                        href={referenceUrl(ref)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-line px-2.5 py-0.5 text-muted hover:border-gold hover:text-foreground"
                      >
                        {ref}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <p className="font-serif text-2xl font-semibold">Quer ver detalhes específicos dentro dessas épocas?</p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Na seção Por quê? explicamos costumes, expressões e cenas como os cantos do galo, a manjedoura e a rivalidade com os samaritanos.
          </p>
          <Link
            href="/por-que"
            className="mt-4 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 dark:bg-gold dark:text-ink"
          >
            Explorar curiosidades
          </Link>
        </div>
      </div>
    </>
  );
}
