import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Capacité d'emprunt hypothécaire : calculateur 2026" },
  description:
    "Combien puis-je emprunter pour une maison ? Calculez votre capacité d'emprunt hypothécaire avec le test de résistance, les ratios ABD/ATD et un exemple chiffré.",
  alternates: { canonical: "/outils/calculateur-montant-empruntable" },
  openGraph: {
    title: "Capacité d'emprunt hypothécaire : calculateur 2026",
    description:
      "Estimez gratuitement le montant que vous pouvez emprunter selon vos revenus, vos dettes et votre mise de fonds : prix de propriété maximal et prime SCHL.",
    url: "/outils/calculateur-montant-empruntable",
    type: "website",
  },
};

export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return children;
}
