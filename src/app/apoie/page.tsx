import type { Metadata } from "next";
import { SupportClient } from "../../components/SupportClient.tsx";
import { PageHeader } from "../../components/ui.tsx";
import { getDonationConfig } from "../../lib/donations.ts";

export const metadata: Metadata = {
  title: "Apoie o projeto",
  description:
    "Contribua voluntariamente com o Vereda via Pix, PayPal ou Stripe para manter o acesso gratuito às Escrituras e curadoria bíblica.",
};

export default function ApoiePage() {
  const config = getDonationConfig();

  return (
    <>
      <PageHeader
        title="Apoie o projeto"
        lede="O Vereda é 100% gratuito, sem anúncios intrusivos e sem paywall. Se este conteúdo edifica sua caminhada, você pode contribuir voluntariamente via Pix, PayPal ou Stripe."
      />
      <SupportClient config={config} />
    </>
  );
}
