import Link from "next/link";
import type { ReactNode } from "react";

export type ToolGuideSection = { h2: string; body: ReactNode };
export type ToolGuideFaq = { q: string; a: string };

/**
 * Texte d'accompagnement des outils : explications, exemple chiffré, sources et FAQ.
 * Les calculateurs faisaient ~300 mots, trop peu pour se classer sur des requêtes
 * comme « capacité d'emprunt hypothécaire » ou « calcul prime SCHL ».
 * La FAQ est aussi publiée en FAQPage (JSON-LD), avec le même texte que la page.
 */
export default function ToolGuide({
  sections,
  faq,
  sources,
  related,
}: {
  sections: ToolGuideSection[];
  faq: ToolGuideFaq[];
  sources: { label: string; href: string }[];
  related: { label: string; href: string }[];
}) {
  return (
    <div className="mb-10">
      {sections.map((s) => (
        <div key={s.h2} className="bg-white rounded-2xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-extrabold text-midnight mb-4">{s.h2}</h2>
          <div className="text-base text-gray-600 space-y-4 leading-relaxed">{s.body}</div>
        </div>
      ))}

      <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
        <h2 className="text-xl font-extrabold text-midnight mb-4">Questions fréquentes</h2>
        <div className="space-y-5">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="text-base font-bold text-midnight mb-1">{f.q}</h3>
              <p className="text-base text-gray-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-sm mb-6">
        <h2 className="text-xl font-extrabold text-midnight mb-4">Pour aller plus loin</h2>
        <ul className="list-disc pl-6 text-base space-y-2 mb-4">
          {related.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="text-gold hover:underline font-semibold">{r.label}</Link>
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-500">
          Sources officielles :{" "}
          {sources.map((s, i) => (
            <span key={s.href}>
              {i > 0 && " · "}
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a>
            </span>
          ))}
          . Estimations indicatives : seul un prêteur ou un courtier confirme votre dossier.
        </p>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </div>
  );
}
