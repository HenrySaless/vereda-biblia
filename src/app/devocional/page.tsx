import type { Metadata } from "next";
import { DevotionalPlanner } from "../../components/DevotionalPlanner.tsx";
import { PageHeader } from "../../components/ui.tsx";

export const metadata: Metadata = {
  title: "Devocional Clássica",
  description:
    "Três modalidades de devoção diária nas Escrituras: plano anual de 365 dias, leitura em ordem cronológica e plano personalizado por tema, duração e ritmo.",
};

export default function DevocionalPage() {
  return (
    <>
      <PageHeader
        title="Devocional Clássica"
        lede="Cultive constância na Palavra e na oração com três caminhos práticos: devocional de 365 dias, leitura em ordem cronológica das eras bíblicas e plano personalizado no seu ritmo."
      />
      <DevotionalPlanner />
    </>
  );
}
