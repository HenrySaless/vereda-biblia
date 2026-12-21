import type { Metadata } from "next";
import { CommunityBoard } from "../../components/CommunityBoard.tsx";
import { BrandMotifDivider } from "../../components/MotionPrimitives.tsx";
import { PageHeader } from "../../components/ui.tsx";
import { seedCommunityQuestions } from "../../data/community-seed.ts";
import {
  filterAndSortQuestions,
  getPromotionThresholds,
} from "../../lib/community.ts";

export const metadata: Metadata = {
  title: "Comunidade de debates",
  description:
    "Publique perguntas bíblicas, pesquise debates, vote no que tem mais relevância e registre seu posicionamento.",
};

export default function ComunidadePage() {
  const initialQuestions = filterAndSortQuestions(seedCommunityQuestions, {
    filter: "all",
    sort: "top",
  });
  const initialThresholds = getPromotionThresholds();

  return (
    <>
      <PageHeader
        title="Comunidade de debates"
        lede="Espaço aberto para fazer perguntas sobre a Bíblia, votar no que merece aprofundamento e dialogar com respeito através de três posicionamentos claros."
      />
      <CommunityBoard
        initialQuestions={initialQuestions}
        initialThresholds={initialThresholds}
      />
      <div className="mx-auto max-w-4xl px-5 pt-10 sm:px-8">
        <BrandMotifDivider caption="Diálogo · Palavra · Edificação" />
      </div>
    </>
  );
}
