import type { Metadata } from "next";
import { TalksDirectory } from "../../components/TalksDirectory.tsx";
import { PageHeader } from "../../components/ui.tsx";
import { talks } from "../../data/talks.ts";

export const metadata: Metadata = {
  title: "Grandes pregações",
  description:
    "Curadoria inspirada no facul.dev/pt/talks com mensagens marcantes de pregadores nacionais, internacionais e do JesusCopy.",
};

export default function PregacoesPage() {
  return (
    <>
      <PageHeader
        title="Grandes pregações"
        lede="Inspirado no facul.dev/pt/talks: sermões e mensagens marcantes de pregadores nacionais e internacionais amplamente respeitados — incluindo ensinos do JesusCopy e da Bola de Neve."
      />
      <TalksDirectory items={talks} />
    </>
  );
}
