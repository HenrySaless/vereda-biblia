import type { Metadata } from "next";
import { BibleReader } from "../../components/BibleReader.tsx";
import { BiblesDirectory } from "../../components/BiblesDirectory.tsx";
import { PageHeader } from "../../components/ui.tsx";
import { bibles } from "../../data/bibles.ts";

export const metadata: Metadata = {
  title: "Bíblia e leitura",
  description:
    "Leia a Bíblia diretamente no site em NVI, NAA, NAC e King James Atualizada (KJA), grife versículos ou palavras e assista aos panoramas em português do BibleProject.",
};

export default function BibliasPage() {
  return (
    <>
      <PageHeader
        title="Bíblia e leitura"
        lede="Leia as Escrituras diretamente no site em NVI, NAA, NAC e King James Atualizada (KJA), grife versículos ou palavras específicas e acompanhe os vídeos panorâmicos do BibleProject Português."
      />
      <BibleReader />
      <section aria-labelledby="diretorio-biblias-heading" className="mt-20 border-t border-line pt-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            Recursos externos gratuitos
          </p>
          <h2 id="diretorio-biblias-heading" className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Apps e sites gratuitos para aprofundamento
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Plataformas confiáveis e gratuitas para ler o texto completo offline, ouvir em áudio dramatizado ou comparar com o hebraico e o grego originais.
          </p>
        </div>
        <BiblesDirectory items={bibles} />
      </section>
    </>
  );
}
