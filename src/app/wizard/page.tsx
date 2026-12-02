import type { Metadata } from "next";
import WizardCore from "@/components/WizardCore";

export const metadata: Metadata = {
  title: "Questionnaire hypothécaire gratuit pour immigrants",
  alternates: { canonical: "/wizard" },
  description:
    "Répondez à quelques questions sur votre statut, votre province et votre budget : vous recevez par e-mail les programmes et guides qui correspondent à votre situation.",
};

export default function WizardPage() {
  return (
    <>
      <h1 className="sr-only">Questionnaire hypothécaire gratuit pour immigrants au Canada</h1>
      <WizardCore />
    </>
  );
}
