import type { Metadata } from "next";
import { BiblesDirectory } from "../../components/BiblesDirectory.tsx";
import { PageHeader } from "../../components/ui.tsx";
import { bibles } from "../../data/bibles.ts";

export const metadata: Metadata = {
  title: "Bíblias grátis",
  description: "Apps e sites confiáveis que disponibilizam gratuitamente a leitura da Bíblia em várias versões, áudio e línguas originais.",
};

export default function BibliasPage() {
  return (
    <>
      <PageHeader
        title="Bíblias grátis"
        lede="Apps e sites confiáveis onde você lê a Bíblia de graça — em várias traduções em português, em áudio, offline ou lado a lado com o hebraico e o grego."
      />
      <BiblesDirectory items={bibles} />
    </>
  );
}
