import type { Metadata } from "next";
import { EventsDirectory } from "../../components/EventsDirectory.tsx";
import { PageHeader } from "../../components/ui.tsx";
import { nationalEvents } from "../../data/events.ts";

export const metadata: Metadata = {
  title: "Eventos nacionais",
  description:
    "Calendário curado de conferências e encontros cristãos por região do Brasil — com destaques do Dunamis, Bola de Neve, JesusCopy e igrejas em todo o país.",
};

export default function EventosPage() {
  return (
    <>
      <PageHeader
        title="Eventos nacionais"
        lede="Conferências, escolas e encontros cristãos separados por região do Brasil — incluindo eventos do Dunamis, JesusCopy, Bola de Neve e congressos históricos de Norte a Sul."
      />
      <EventsDirectory items={nationalEvents} />
    </>
  );
}
