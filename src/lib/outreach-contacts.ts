// Liste de prospection partenaires (courtiers / réseaux / prêteurs / fintechs)
// pertinents pour un site de génération de leads hypothécaires immigrants au Canada.
//
// RÈGLE : on ne met un `email` QUE s'il est réellement vérifié (page officielle).
// Sinon `email: null` + `formUrl` (page « partenariat/affiliation ») à contacter
// manuellement ou à compléter une fois l'adresse trouvée.
// L'outreach de masse n'envoie qu'aux entrées ayant un `email` non nul (allowlist).

export type OutreachContact = {
  id: string;
  partner: string;
  email: string | null;
  formUrl?: string;
  location: string;
  note: string;
  tags: string[];
};

export const outreachContacts: OutreachContact[] = [
  // ── E-mails partenariat VÉRIFIÉS ──
  {
    id: "nesto",
    partner: "nesto",
    email: "partnerships@nesto.ca",
    formUrl: "https://www.nesto.ca/affiliate-program/",
    location: "Montréal, QC · national",
    note: "Fintech hypothécaire, programme d'affiliation (dashboard, EFT Net 30). Programme New to Canada 5%.",
    tags: ["fintech", "affiliation", "newcomer", "quebec"],
  },
  {
    id: "homewise",
    partner: "Homewise",
    email: "hello@thinkhomewise.com",
    formUrl: "https://homewisepartners.com/",
    location: "Toronto, ON · national",
    note: "Plateforme hypothécaire, programme d'affiliation (via Fintel Connect).",
    tags: ["fintech", "affiliation"],
  },

  // ── Spécialistes nouveaux arrivants / francophones (email à confirmer) ──
  {
    id: "multi-prets",
    partner: "Multi-Prêts Hypothèques",
    email: null,
    formUrl: "https://hypotheque-facile.ca/en/services/newcomers/",
    location: "Québec · national",
    note: "Grand réseau de courtiers francophone, programme Nouveaux Arrivants. Très pertinent (site FR).",
    tags: ["reseau", "courtier", "newcomer", "quebec"],
  },
  {
    id: "true-north",
    partner: "True North Mortgage",
    email: null,
    formUrl: "https://www.truenorthmortgage.ca/mortgage-solutions/newcomers-to-canada",
    location: "National",
    note: "Courtier national, programmes newcomer (RP, permis de travail, réfugiés).",
    tags: ["courtier", "newcomer"],
  },
  {
    id: "mortgage-intelligence",
    partner: "Mortgage Intelligence",
    email: null,
    formUrl: "https://www.mortgageintelligence.ca/en/mortgage-options/newcomers-to-canada/",
    location: "National",
    note: "Réseau de courtiers avec offre dédiée nouveaux arrivants.",
    tags: ["reseau", "newcomer"],
  },
  {
    id: "skip-the-bank",
    partner: "Skip the Bank",
    email: null,
    formUrl: "https://skipthebank.ca/mortgages/new-to-canada/",
    location: "National",
    note: "Courtier, programme New to Canada.",
    tags: ["courtier", "newcomer"],
  },
  {
    id: "fortune-funding",
    partner: "Fortune Funding",
    email: null,
    formUrl: "https://www.fortunefunding.ca/newcomers-to-canada-mortgages-broker-agent-in-toronto-ontario-canada/",
    location: "Toronto, ON",
    note: "Agent hypothécaire spécialisé nouveaux arrivants (GTA).",
    tags: ["courtier", "newcomer"],
  },
  {
    id: "homestead-financial",
    partner: "Homestead Financial",
    email: null,
    formUrl: "https://homesteadfinancial.ca/new-to-canada-mortgage-program",
    location: "National",
    note: "Courtier, programme New to Canada.",
    tags: ["courtier", "newcomer"],
  },

  // ── Fintechs / comparateurs (affiliation) ──
  {
    id: "ratehub-canwise",
    partner: "Ratehub / CanWise",
    email: null,
    formUrl: "https://www.ratehub.ca/",
    location: "Toronto, ON · national",
    note: "Comparateur + courtier interne (CanWise). Trafic hypothécaire massif.",
    tags: ["fintech", "affiliation"],
  },
  {
    id: "pine",
    partner: "Pine",
    email: null,
    formUrl: "https://www.pine.ca/",
    location: "National",
    note: "Prêteur/fintech hypothécaire 100% en ligne (partenariat Wealthsimple).",
    tags: ["fintech"],
  },
  {
    id: "perch",
    partner: "Perch",
    email: "support@myperch.io",
    formUrl: "https://myperch.io/realtor/",
    location: "National",
    note: "Plateforme hypothécaire numérique, programmes partenaires (agents/pros).",
    tags: ["fintech", "affiliation"],
  },
  {
    id: "rates-ca",
    partner: "Rates.ca",
    email: null,
    formUrl: "https://rates.ca/sign-up",
    location: "National",
    note: "Comparateur — inscription affilié / courtier / prêteur.",
    tags: ["fintech", "affiliation"],
  },
  {
    id: "butler-mortgage",
    partner: "Butler Mortgage",
    email: null,
    formUrl: "https://www.butlermortgage.ca/referral/",
    location: "Toronto, ON",
    note: "Courtier discount, programme de référencement (10% commission nette).",
    tags: ["courtier", "affiliation"],
  },

  {
    id: "mortgage-squad",
    partner: "Mortgage Squad Advisors",
    email: "info@mortgagesquad.ca",
    formUrl: "https://mortgagesquad.ca/partners/",
    location: "National",
    note: "Courtier avec programme de partenaires de référencement (immobilier, droit, assurance).",
    tags: ["courtier", "affiliation"],
  },

  // ── Grands réseaux de courtiers ──
  {
    id: "dlc",
    partner: "Dominion Lending Centres (DLC)",
    email: null,
    formUrl: "https://dominionlending.ca/",
    location: "National",
    note: "Un des plus grands réseaux de courtiers au Canada.",
    tags: ["reseau"],
  },
  {
    id: "mortgage-alliance",
    partner: "Mortgage Alliance",
    email: null,
    formUrl: "https://mortgagealliance.com/",
    location: "National",
    note: "Réseau national de courtiers.",
    tags: ["reseau"],
  },
  {
    id: "tmg",
    partner: "TMG The Mortgage Group",
    email: null,
    formUrl: "https://www.mortgagegroup.com/",
    location: "National",
    note: "Réseau national (partenariat prime avec Banque Nationale).",
    tags: ["reseau"],
  },
  {
    id: "mortgage-centre-canada",
    partner: "Mortgage Centre Canada",
    email: null,
    formUrl: "https://joinmcc.ca/",
    location: "National",
    note: "Plus ancien réseau de courtiers au pays.",
    tags: ["reseau"],
  },
  {
    id: "pineapple",
    partner: "Pineapple Financial",
    email: null,
    formUrl: "https://gopineapple.com/brokerage-partners",
    location: "National",
    note: "Réseau/fintech de courtage, programme partenaires & franchise.",
    tags: ["reseau", "fintech"],
  },

  // ── Prêteurs / banques (canaux courtier) ──
  {
    id: "wealthone",
    partner: "Wealth One Bank of Canada",
    email: "partner@wealthonebank.ca",
    formUrl: "https://www.wealthonebankofcanada.com/Become+a+partner/Mortgage+Brokers",
    location: "National",
    note: "Banque avec programme newcomer, canal courtier partenaire.",
    tags: ["banque", "newcomer", "preteur"],
  },
  {
    id: "optimum-mortgage",
    partner: "Optimum Mortgage",
    email: null,
    formUrl: "https://www.optimummortgage.ca/en/brokers/broker-partner-program",
    location: "National",
    note: "Prêteur alternatif, programme partenaire courtier.",
    tags: ["preteur"],
  },
  {
    id: "cmls",
    partner: "CMLS Financial",
    email: "info@cmls.ca",
    formUrl: "https://www.cmls.ca/brokers/partnership-program",
    location: "National",
    note: "Prêteur hypothécaire, programme de partenariat courtier 2026.",
    tags: ["preteur"],
  },
];

// Message de démarchage des courtiers (révisé le 12/12/2026).
// Règles : honnête sur le volume (site récent), contrepartie dès la première
// demande (jamais de dossier offert), consentement écrit du demandeur, et
// renvoi aux règles de l'autorité du courtier. Au Québec, la rétribution
// d'une indication de client par un non-inscrit est encadrée par l'AMF : on y
// propose l'encart mis en avant (publicité à prix fixe) plutôt que la
// rémunération par dossier. Jamais d'appel ni de WhatsApp : tout par e-mail.
export const OUTREACH_DEFAULT_SUBJECT =
  "Demandes d'hypothèque de nouveaux arrivants : proposition de partenariat";

export const OUTREACH_DEFAULT_BODY = `Bonjour {{partner}},

Nous publions **guide-hypotheque.ca**, un guide en français consacré à l'hypothèque des nouveaux arrivants au Canada : statut d'immigration, crédit sans historique canadien, mise de fonds venue de l'étranger, programmes SCHL. Le site propose des calculateurs (montant empruntable, prime SCHL, test de résistance) et un questionnaire de préapprobation.

À la fin de ce questionnaire, le demandeur peut accepter, par une case qu'il coche lui-même, d'être mis en relation avec **un seul** courtier. Nous cherchons ce courtier pour les dossiers de votre région.

Ce que vous recevez pour chaque demande, par e-mail : statut d'immigration, province, revenu, mise de fonds, état du crédit, temps passé au Canada, coordonnées et accord écrit du demandeur. Une demande n'est transmise qu'à un seul cabinet.

Deux formules, au choix :

- **Par demande transmise** : 50 $ CA par demande qualifiée, facturés chaque mois. Vous ne payez que ce que vous recevez.
- **Encart mis en avant** : votre cabinet présenté sur les guides de votre province, 99 $ CA par mois, sans engagement de durée.

Le site est récent : nous ne promettons pas de volume. C'est pourquoi la première formule ne vous engage à rien tant qu'aucune demande n'arrive. Nous vous laissons vérifier laquelle convient aux règles de votre autorité (FSRA, BCFSA, AMF…), qui encadrent la rémunération des indications de clients.

Si l'une des deux vous intéresse, répondez simplement à cet e-mail en indiquant la ou les provinces couvertes et la langue de travail de votre équipe.

**L'équipe guide-hypotheque.ca**
contact@guide-hypotheque.ca

---
Vous recevez ce message parce que votre cabinet accompagne des nouveaux arrivants dans leur projet hypothécaire. Pour ne plus être contacté, répondez « STOP ».`;
