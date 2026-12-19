// Partenaires utiles aux nouveaux arrivants, affichés en encart sous les
// articles et les outils (composant PartnerBox).
//
// RÈGLES
// - `affiliateUrl` reste null tant que le programme n'a pas ACCEPTÉ le site.
//   Sans lui, l'encart pointe vers le site officiel, sans commission et sans
//   mention « lien partenaire ». Dès qu'un programme accepte, coller le lien
//   suivi ici : la mention de commission s'affiche alors toute seule.
// - Aucune promesse chiffrée (frais, taux, bonus) : elles changent sans
//   préavis et les programmes d'affiliation l'interdisent (Wealthsimple,
//   Bureau de la concurrence, Normes de la publicité).
// - `provinces` : à renseigner quand le produit n'est pas offert partout.

export type Partenaire = {
  id: string;
  nom: string;
  categorie: string;
  pitch: string;
  officialUrl: string;
  affiliateUrl: string | null;
  cta: string;
  provinces?: string;
};

export const partenaires: Record<string, Partenaire> = {
  wise: {
    id: "wise",
    nom: "Wise",
    categorie: "Transfert de la mise de fonds",
    pitch:
      "Transfert international au taux de change réel, frais affichés avant l'envoi et relevés téléchargeables : pratiques pour prouver l'origine des fonds au prêteur.",
    officialUrl: "https://wise.com/",
    affiliateUrl: null,
    cta: "Comparer le coût d'un transfert",
  },
  borrowell: {
    id: "borrowell",
    nom: "Borrowell",
    categorie: "Suivre son crédit",
    pitch:
      "Cote de crédit Equifax et rapport consultables en ligne, sans incidence sur la cote : utile pour suivre la construction de son crédit avant la demande d'hypothèque.",
    officialUrl: "https://borrowell.com/",
    affiliateUrl: null,
    cta: "Consulter sa cote",
  },
  koho: {
    id: "koho",
    nom: "KOHO",
    categorie: "Construire son crédit",
    pitch:
      "Service de construction de crédit déclaré aux agences de crédit, accessible sans historique canadien. Service payant : comparez avec une carte sécurisée.",
    officialUrl: "https://www.koho.ca/credit-building",
    affiliateUrl: null,
    cta: "Voir le service",
  },
  neo: {
    id: "neo",
    nom: "Neo Financial",
    categorie: "Carte de crédit sécurisée",
    pitch:
      "Carte Mastercard sécurisée par un dépôt, déclarée aux agences de crédit : l'une des façons de commencer un historique canadien dès l'arrivée.",
    officialUrl: "https://www.neofinancial.com/fr-CA",
    affiliateUrl: null,
    cta: "Voir la carte sécurisée",
  },
  wealthsimple: {
    id: "wealthsimple",
    nom: "Wealthsimple",
    categorie: "Ouvrir un CELIAPP",
    pitch:
      "CELIAPP et REER ouverts en ligne, en français. Vérifiez d'abord votre admissibilité (résident du Canada, premier acheteur) dans notre guide.",
    officialUrl: "https://www.wealthsimple.com/fr-ca",
    affiliateUrl: null,
    cta: "Voir le CELIAPP",
  },
  squareone: {
    id: "squareone",
    nom: "Square One",
    categorie: "Assurance habitation",
    pitch:
      "Soumission d'assurance habitation, condo ou locataire en ligne, en quelques minutes. Exigée par le prêteur avant la signature chez le notaire ou l'avocat.",
    officialUrl: "https://www.squareone.ca/",
    affiliateUrl: null,
    cta: "Obtenir une soumission",
    provinces: "certaines provinces seulement, pas au Québec : vérifiez la vôtre sur leur site",
  },
  nesto: {
    id: "nesto",
    nom: "nesto",
    categorie: "Taux et préapprobation en ligne",
    pitch:
      "Courtier hypothécaire en ligne, actif partout au Canada et en français, avec un programme pour les nouveaux arrivants. Comparez sa proposition avec celle de votre banque.",
    officialUrl: "https://www.nesto.ca/fr/",
    affiliateUrl: null,
    cta: "Comparer les taux",
  },
};

// Quels partenaires montrer, selon l'article ou l'outil (3 au maximum).
const CREDIT = ["borrowell", "neo", "koho"];
const FINANCEMENT = ["nesto"];

export const partenairesParPage: Record<string, string[]> = {
  // Articles
  "transferer-mise-de-fonds-etranger-canada": ["wise", "nesto"],
  "hypotheque-revenu-etranger-convert": ["wise", "nesto"],
  "programme-schl-nouveaux-arrivants-guide-complet": ["wise", "nesto"],
  "hypotheque-nouveau-resident-permanent-guide-complet": ["wise", "borrowell", "nesto"],
  "revision-interdiction-achat-non-canadien-2027-nouvelles-regles": ["wise", "nesto"],
  "interdiction-achat-non-canadien-exemptions-2027": ["wise", "nesto"],
  "hypotheque-travailleur-temporaire-5pourcent": ["wise", "borrowell", "nesto"],
  "construire-credit-canadien-6-mois-immigrant": CREDIT,
  "hypotheque-sans-historique-credit": CREDIT,
  "rapport-credit-equifax-transunion-immigrant-canada": CREDIT,
  "hypotheque-score-credit-minimum-immigrant": CREDIT,
  "hypotheque-credit-international-alternative-data": CREDIT,
  "hypotheque-apres-faillite-mauvais-credit-immigrant": ["borrowell", "neo"],
  "celiapp-rap-immigrant-premier-acheteur-2026": ["wealthsimple"],
  "hypotheque-reer-rap-immigrant-premier-achat": ["wealthsimple"],
  "assurance-habitation-immigrant-guide": ["squareone"],
  "frais-caches-achat-maison-immigrant-checklist": ["squareone", "nesto"],
  "preapprobation-hypotheque-immigrant": ["nesto", "borrowell"],
  "courtier-hypothecaire-vs-banque-immigrant": FINANCEMENT,
  "transferer-hypotheque-portabilite": FINANCEMENT,
  "taux-hypothecaires-comprendre-choisir-guide": FINANCEMENT,
  "hypotheque-taux-fixe-variable-immigrant": FINANCEMENT,
  "renouvellement-hypothecaire-guide-eviter-choc-paiement": FINANCEMENT,
  "onde-renouvellement-hypothecaire-2026-choc-paiement-immigrant": FINANCEMENT,
  "hypotheque-refinancement-renouvellement-immigrant": FINANCEMENT,
  "stress-test-hypothecaire-canada-immigrant-guide": FINANCEMENT,
  "puis-je-me-permettre-maison-canada-guide-realiste": FINANCEMENT,
  "taux-directeur-banque-canada-juin-2026-impact-immigrant": FINANCEMENT,
  // Outils
  "/outils/calculateur-montant-empruntable": FINANCEMENT,
  "/outils/simulateur-stress-test": FINANCEMENT,
  "/outils/calculateur-prime-schl": FINANCEMENT,
  "/outils/comparateur-25-vs-30-ans": FINANCEMENT,
  "/outils/calculateur-abd-atd": FINANCEMENT,
  "/outils/checklist-documents": ["wise", "borrowell"],
  "/outils/eligibilite-achat-non-canadien": ["wise"],
};

export function partenairesPour(cle: string): Partenaire[] {
  return (partenairesParPage[cle] ?? [])
    .map((id) => partenaires[id])
    .filter((p): p is Partenaire => Boolean(p))
    .slice(0, 3);
}
