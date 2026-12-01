// Diagnostic envoyé par e-mail après le wizard (équivalent de la « réponse type »
// de leconseillerfiscal.com) : on reprend la situation déclarée et on renvoie
// vers les guides du site qui la traitent. AUCUNE affirmation chiffrée nouvelle
// ici : les règles sont dans les articles, qui citent leurs sources.
import { blogPosts } from "@/data/blogPosts";
import { SITE_URL } from "./constants";

const exists = (slug: string) => blogPosts.some((p) => p.slug === slug);

const STATUT_ARTICLES: [RegExp, string[]][] = [
  [/permis ferm/i, ["hypotheque-travailleur-temporaire-5pourcent", "interdiction-achat-non-canadien-exemptions-2027"]],
  [/permis ouvert/i, ["hypotheque-permis-travail-ouvert", "interdiction-achat-non-canadien-exemptions-2027"]],
  [/résident permanent/i, ["hypotheque-nouveau-resident-permanent-guide-complet", "programme-schl-nouveaux-arrivants-guide-complet"]],
  [/préparation|attente/i, ["interdiction-achat-non-canadien-exemptions-2027", "transferer-mise-de-fonds-etranger-canada"]],
];

const PROVINCE_ARTICLES: Record<string, string> = {
  "Ontario": "hypotheque-ontario-immigrants-toronto",
  "Québec": "hypotheque-francophone-quebec",
  "Colombie-Britannique": "hypotheque-bc-immigrants-vancouver-victoria",
  "Alberta": "hypotheque-alberta-immigrants-calgary-edmonton",
  "Manitoba": "hypotheque-manitoba-immigrants-winnipeg",
  "Saskatchewan": "hypotheque-saskatchewan-immigrants-regina-saskatoon",
  "Nouvelle-Écosse": "hypotheque-nouvelle-ecosse-immigrants-halifax-atlantique",
  "Nouveau-Brunswick": "hypotheque-nouveau-brunswick-immigrants-moncton-fredericton",
};

export type DiagnosticInput = {
  prenom: string;
  statut?: string;
  duree?: string;
  credit?: string;
  apport?: string;
  province?: string;
  revenu?: number;
  accordCourtier: boolean;
};

export function articlesPourProfil(d: DiagnosticInput): string[] {
  const out: string[] = [];
  const add = (s?: string) => {
    if (s && exists(s) && !out.includes(s)) out.push(s);
  };
  for (const [re, slugs] of STATUT_ARTICLES) if (d.statut && re.test(d.statut)) slugs.forEach(add);
  if (d.province) add(PROVINCE_ARTICLES[d.province]);
  if (d.credit && /^Non/.test(d.credit)) add("construire-credit-canadien-6-mois-immigrant");
  if (d.credit && /faible/.test(d.credit)) add("hypotheque-apres-faillite-mauvais-credit-immigrant");
  if (d.apport && /Aucun|5%/.test(d.apport)) add("assurance-hypothecaire-schl-primes-guide-2026");
  add("preapprobation-hypotheque-immigrant");
  add("stress-test-hypothecaire-canada-immigrant-guide");
  add("frais-caches-achat-maison-immigrant-checklist");
  return out.slice(0, 6);
}

const link = (slug: string, utm: string) => {
  const p = blogPosts.find((x) => x.slug === slug)!;
  return `- [${p.title}](${SITE_URL}/blog/${slug}?utm_source=email&utm_medium=email&utm_campaign=${utm})`;
};

// Corps Markdown (rendu par renderEmailBody + wrapHtml).
export function diagnosticMarkdown(d: DiagnosticInput): string {
  const profil = [
    d.statut && `Statut : ${d.statut}`,
    d.duree && `Au Canada depuis : ${d.duree.toLowerCase()}`,
    d.province && `Province visée : ${d.province}`,
    d.credit && `Crédit canadien : ${d.credit}`,
    d.apport && `Mise de fonds prévue : ${d.apport}`,
  ].filter(Boolean);

  const suite = d.accordCourtier
    ? "Vous avez accepté qu'un courtier partenaire étudie votre dossier. Si l'un d'eux peut le prendre, **un seul** vous écrira par e-mail. Si aucun ne correspond à votre situation, nous vous le dirons aussi : vos réponses ne partiront nulle part ailleurs."
    : "Vous n'avez pas demandé de mise en relation : vos réponses ne sont transmises à personne. Si vous changez d'avis, répondez simplement **COURTIER** à cet e-mail.";

  return `Bonjour ${d.prenom},

Merci d'avoir répondu au questionnaire. Voici ce que nous avons noté :

${profil.map((l) => `- ${l}`).join("\n")}

## Les guides à lire pour votre situation

Chacun cite ses sources officielles (SCHL, BSIF, gouvernement du Canada) :

${articlesPourProfil(d).map((s) => link(s, "diagnostic-wizard")).join("\n")}

## La suite

${suite}

Pour préparer votre rendez-vous avec une banque ou un courtier, la [checklist des documents à réunir](${SITE_URL}/ressources/checklist-documents?utm_source=email&utm_medium=email&utm_campaign=diagnostic-wizard) est gratuite.

Ce message est une orientation générale, pas un conseil financier : seul un prêteur ou un courtier autorisé peut confirmer votre admissibilité.

**L'équipe guide-hypotheque.ca**
contact@guide-hypotheque.ca`;
}

// E-mail de bienvenue après téléchargement de la checklist.
export function bienvenueChecklistMarkdown(prenom: string | null, pdfUrl: string): string {
  const guides = [
    "preapprobation-hypotheque-immigrant",
    "programme-schl-nouveaux-arrivants-guide-complet",
    "construire-credit-canadien-6-mois-immigrant",
    "transferer-mise-de-fonds-etranger-canada",
  ].filter(exists);
  return `Bonjour${prenom ? ` ${prenom}` : ""},

Voici votre checklist des documents hypothécaires pour nouvel arrivant :

**[Télécharger la checklist PDF](${pdfUrl})**

## Les 4 guides les plus utiles pour commencer

${guides.map((s) => link(s, "bienvenue-checklist")).join("\n")}

Vous voulez savoir quels programmes correspondent à votre statut ? Le [questionnaire gratuit](${SITE_URL}/wizard?utm_source=email&utm_medium=email&utm_campaign=bienvenue-checklist) vous envoie un diagnostic par e-mail en 5 minutes.

**L'équipe guide-hypotheque.ca**
contact@guide-hypotheque.ca`;
}
