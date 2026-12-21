import type { Metadata } from "next";
import { TimelineStory } from "../../components/TimelineStory.tsx";
import { PageHeader } from "../../components/ui.tsx";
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
        lede="A Bíblia não foi escrita num vácuo. Cada livro nasceu dentro de um império, uma crise e costumes próprios. Role pela linha do tempo para situar o que você está lendo."
      />
      <TimelineStory eras={ordered} />
    </>
  );
}
