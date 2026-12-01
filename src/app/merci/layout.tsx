import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merci — Votre demande est envoyée",
  description:
    "Merci : votre diagnostic hypothécaire est envoyé par e-mail.",
  alternates: { canonical: "/merci" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Merci — Votre demande est envoyée",
    description:
      "Merci : votre diagnostic hypothécaire est envoyé par e-mail.",
    url: "/merci",
    type: "website",
  },
};

export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return children;
}
