import type { Metadata } from "next";
import { ChurchesDirectory } from "../../components/ChurchesDirectory.tsx";
import { PageHeader } from "../../components/ui.tsx";
import { churches } from "../../data/churches.ts";

export const metadata: Metadata = {
  title: "Igrejas próximas",
  description:
    "Encontre igrejas próximas por geolocalização ou cidade — com filtros por denominação, público-alvo, modelo de igreja e presença de célula.",
};

export default function IgrejasPage() {
  return (
    <>
      <PageHeader
        title="Igrejas próximas"
        lede="Curadoria pensada para novos convertidos, pessoas sem igreja ou viajantes: localize comunidades próximas com horários de culto, presença de célula e canais oficiais."
      />
      <ChurchesDirectory items={churches} />
    </>
  );
}
