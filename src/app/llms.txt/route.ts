// /llms.txt : résumé du site pour les assistants IA (format llmstxt.org),
// généré depuis les métadonnées des articles — rien à maintenir à la main.
import { blogPosts } from "@/data/blogPosts";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

const OUTILS: [string, string][] = [
  ["calculateur-montant-empruntable", "Calculateur du montant empruntable"],
  ["calculateur-prime-schl", "Calculateur de la prime d'assurance SCHL"],
  ["simulateur-stress-test", "Simulateur du stress test hypothécaire"],
  ["calculateur-abd-atd", "Calculateur des ratios ABD / ATD"],
  ["comparateur-25-vs-30-ans", "Comparateur d'amortissement 25 vs 30 ans"],
  ["eligibilite-achat-non-canadien", "Quiz d'éligibilité : interdiction d'achat par les non-Canadiens"],
  ["checklist-documents", "Checklist des documents hypothécaires"],
];

export function GET() {
  const byCat = new Map<string, typeof blogPosts>();
  for (const p of blogPosts) byCat.set(p.category, [...(byCat.get(p.category) ?? []), p]);

  const body = `# guide-hypotheque.ca

> Guides en français sur l'hypothèque pour les immigrants et nouveaux arrivants au Canada : statut d'immigration (résident permanent, permis de travail, étudiant), mise de fonds, assurance SCHL, crédit sans historique canadien, provinces. Calculateurs gratuits et diagnostic par e-mail. Le site n'est pas un prêteur ni un courtier ; il met en relation avec un courtier partenaire seulement sur accord écrit de l'utilisateur.

## Outils

${OUTILS.map(([s, t]) => `- [${t}](${SITE_URL}/outils/${s})`).join("\n")}
- [Questionnaire de diagnostic hypothécaire](${SITE_URL}/wizard)
- [Glossaire hypothécaire](${SITE_URL}/glossaire)
- [FAQ](${SITE_URL}/faq)

${[...byCat.entries()]
  .map(
    ([cat, posts]) =>
      `## ${cat}\n\n${posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join("\n")}`
  )
  .join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
