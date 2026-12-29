// ============================================
// BLOG POSTS METADATA — 64 articles
// Data-driven: each post has metadata + markdown-like content sections
// ============================================

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  readTime: string;
  wizardVariant?: string; // query param for contextual CTA
  relatedSlugs?: string[];
}

export const blogPosts: BlogPost[] = [
  // ====== ARTICLE #1 — PILIER PRINCIPAL ======
  {
    slug: "hypotheque-travailleur-temporaire-5pourcent",
    title: "Guide Complet : Hypothèque pour Travailleur Temporaire au Canada - 5% Apport",
    subtitle: "Obtenez une hypothèque avec permis de travail temporaire, même avec peu de crédit. Guide étape par étape.",
    description: "Guide complet pour obtenir une hypothèque avec un permis de travail temporaire au Canada. Mise de fonds 5%, programme SCHL, banques acceptant les travailleurs temporaires.",
    category: "Guide Principal",
    readTime: "15 min",
    wizardVariant: "travailleur-temporaire",
    relatedSlugs: ["hypotheque-permis-travail-ouvert", "hypotheque-sans-historique-credit", "preapprobation-hypotheque-immigrant"],
  },
  // ====== ARTICLE #2 ======
  {
    slug: "hypotheque-sans-historique-credit",
    title: "Hypothèque Sans Historique Crédit Canada : Comment Obtenir l'Approbation",
    subtitle: "Nouveau au Canada ? Découvrez comment obtenir une hypothèque sans crédit canadien établi.",
    description: "Comment obtenir une hypothèque au Canada sans historique de crédit canadien. Crédit alternatif SCHL, preuves acceptées, banques sans exigence de crédit.",
    category: "Crédit",
    readTime: "10 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-credit-international-alternative-data", "hypotheque-score-credit-minimum-immigrant", "hypotheque-travailleur-temporaire-5pourcent"],
  },
  // ====== ARTICLE #3 ======
  {
    slug: "hypotheque-permis-travail-ouvert",
    title: "Hypothèque avec Permis de Travail Ouvert : Guide Complet pour Immigrants",
    subtitle: "Différences entre permis fermé et ouvert. Exigences bancaires et stratégies d'approbation.",
    description: "Guide hypothèque pour détenteurs de permis de travail ouvert au Canada. Différences avec permis fermé, exigences bancaires, stratégies d'approbation.",
    category: "Statut Immigration",
    readTime: "9 min",
    wizardVariant: "travailleur-temporaire",
    relatedSlugs: ["hypotheque-travailleur-temporaire-5pourcent", "hypotheque-etudiant-permis-postdiplome", "preapprobation-hypotheque-immigrant"],
  },
  // ====== ARTICLE #4 ======
  {
    slug: "hypotheque-etudiant-permis-postdiplome",
    title: "Hypothèque Étudiant International : Comment Acheter Après le Permis Postdiplôme",
    subtitle: "Guide pour étudiants PGWP cherchant à acheter une propriété. Exigences et options de financement.",
    description: "Guide hypothèque pour étudiants internationaux avec permis postdiplôme (PGWP) au Canada. Exigences, options de financement, programmes bancaires.",
    category: "Statut Immigration",
    readTime: "9 min",
    wizardVariant: "etudiant",
    relatedSlugs: ["hypotheque-permis-travail-ouvert", "hypotheque-sans-historique-credit", "hypotheque-travailleur-temporaire-5pourcent"],
  },
  // ====== ARTICLE #5 ======
  {
    slug: "hypotheque-francophone-quebec",
    title: "Hypothèque au Québec : notaire, taxe de bienvenue et crédit premier acheteur",
    subtitle: "Qualification, mise de fonds, rôle du notaire, barème des droits de mutation 2027 et crédit d'impôt pour accès à la propriété, avec un exemple chiffré.",
    description: "Hypothèque au Québec : règles de qualification, notaire obligatoire, calcul de la taxe de bienvenue 2027, crédit premier acheteur jusqu'à 5 875 $, exemple chiffré à Laval et Montréal.",
    category: "Province",
    readTime: "11 min",
    wizardVariant: "quebec",
    relatedSlugs: ["hypotheque-alberta-immigrants-calgary-edmonton", "hypotheque-ontario-immigrants-toronto", "hypotheque-bc-immigrants-vancouver-victoria"],
  },
  // ====== ARTICLE #6 ======
  {
    slug: "preapprobation-hypotheque-immigrant",
    title: "Préapprobation hypothécaire : durée, calcul du montant et documents",
    subtitle: "Préapprobation, préautorisation ou préqualification : ce que le prêteur vérifie, comment il fixe votre plafond, et ce qui change pour un nouvel arrivant.",
    description: "Préapprobation hypothécaire au Canada : taux réservé 60 à 130 jours, calcul ABD/ATD et test de résistance, documents, exemple chiffré et cas des nouveaux arrivants.",
    category: "Processus",
    readTime: "10 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-timeline-fermeture-immigrant", "hypotheque-travailleur-temporaire-5pourcent", "hypotheque-sans-historique-credit"],
  },
  // ====== ARTICLE #7 ======
  {
    slug: "hypotheque-conjoint-chomeur-revenu",
    title: "Hypothèque Conjoint Chômeur : Comment Acheter avec Un Seul Revenu Immigrant",
    subtitle: "Stratégies quand un conjoint n'a pas d'emploi. Ratios d'endettement et solutions bancaires.",
    description: "Comment obtenir une hypothèque quand un conjoint est sans emploi. Stratégies avec un seul revenu, ratios d'endettement, solutions pour immigrants.",
    category: "Situation Spéciale",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-cosignataire-parent-immigrant", "hypotheque-travailleur-autonome-freelance", "preapprobation-hypotheque-immigrant"],
  },
  // ====== ARTICLE #8 ======
  {
    slug: "hypotheque-revenu-etranger-convert",
    title: "Hypothèque Revenu Étranger : Comment Convertir et l'Inclure dans la Demande",
    subtitle: "Gagnez encore de l'étranger ? Découvrez comment les banques acceptent ce revenu.",
    description: "Comment inclure un revenu étranger dans une demande d'hypothèque au Canada. Conversion, règles SCHL, ce que les banques acceptent.",
    category: "Situation Spéciale",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-travailleur-autonome-freelance", "hypotheque-conjoint-chomeur-revenu", "preapprobation-hypotheque-immigrant"],
  },
  // ====== ARTICLE #9A ======
  {
    slug: "hypotheque-alberta-immigrants-calgary-edmonton",
    title: "Hypothèque Alberta Immigrants : Guide Calgary, Edmonton et Autres Villes",
    subtitle: "Particularités marché Alberta. Banques acceptant immigrants et délais d'approbation.",
    description: "Guide hypothèque pour immigrants en Alberta. Marché Calgary et Edmonton, banques, taux, programmes provinciaux pour nouveaux arrivants.",
    category: "Province",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-francophone-quebec", "hypotheque-bc-immigrants-vancouver-victoria", "hypotheque-ontario-immigrants-toronto"],
  },
  // ====== ARTICLE #9B ======
  {
    slug: "hypotheque-bc-immigrants-vancouver-victoria",
    title: "Hypothèque Colombie-Britannique Immigrants : Vancouver, Victoria et BC",
    subtitle: "Marché immobilier BC pour immigrants. Taux, exigences et processus accélérés.",
    description: "Guide hypothèque pour immigrants en Colombie-Britannique. Marché Vancouver et Victoria, taux, exigences spécifiques BC.",
    category: "Province",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-alberta-immigrants-calgary-edmonton", "hypotheque-ontario-immigrants-toronto", "hypotheque-francophone-quebec"],
  },
  // ====== ARTICLE #9C ======
  {
    slug: "hypotheque-manitoba-immigrants-winnipeg",
    title: "Hypothèque Manitoba Immigrants : Guide Winnipeg et Autres Provinces",
    subtitle: "Opportunités Manitoba pour immigrants. Exigences réduites et programmes provinciaux.",
    description: "Guide hypothèque pour immigrants au Manitoba. Marché Winnipeg, programmes provinciaux, exigences et opportunités pour nouveaux arrivants.",
    category: "Province",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-alberta-immigrants-calgary-edmonton", "hypotheque-saskatchewan-immigrants-regina-saskatoon", "hypotheque-francophone-quebec"],
  },
  // ====== ARTICLE #10 ======
  {
    slug: "hypotheque-maison-vs-condo-immigrant",
    title: "Maison ou Condo Immigrant : Quel Type de Propriété Choisir et Financer",
    subtitle: "Différences financement maison vs condo. Avantages/inconvénients pour immigrants.",
    description: "Maison ou condo pour un immigrant au Canada ? Comparaison financement, avantages, inconvénients, frais de copropriété et assurances.",
    category: "Achat",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-amortissement-duree-choix", "hypotheque-taux-fixe-variable-immigrant", "preapprobation-hypotheque-immigrant"],
  },
  // ====== ARTICLE #11 ======
  {
    slug: "hypotheque-travailleur-autonome-freelance",
    title: "Hypothèque Travailleur Autonome Immigrant : Freelance et Entrepreneur",
    subtitle: "Exigences spéciales pour travailleurs autonomes. Documents bancaires et critères d'approbation.",
    description: "Guide hypothèque pour travailleurs autonomes et freelancers immigrants au Canada. Documents spécifiques, critères bancaires, stratégies d'approbation.",
    category: "Situation Spéciale",
    readTime: "9 min",
    wizardVariant: "travailleur-autonome",
    relatedSlugs: ["hypotheque-revenu-etranger-convert", "hypotheque-conjoint-chomeur-revenu", "preapprobation-hypotheque-immigrant"],
  },
  // ====== ARTICLE #12 ======
  {
    slug: "hypotheque-credit-international-alternative-data",
    title: "Hypothèque Crédit International Alternative : Solution pour Nouveaux Arrivants",
    subtitle: "Alternative credit data expliqué. Comment les banques acceptent crédit étranger.",
    description: "Comment utiliser votre crédit international et les données alternatives pour obtenir une hypothèque au Canada. Preuves acceptées par la SCHL.",
    category: "Crédit",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-sans-historique-credit", "hypotheque-score-credit-minimum-immigrant", "hypotheque-travailleur-temporaire-5pourcent"],
  },
  // ====== ARTICLE #13 ======
  {
    slug: "hypotheque-cosignataire-parent-immigrant",
    title: "Hypothèque Co-Signataire Parent : Comment Faire Signer Vos Parents",
    subtitle: "Étapes pour co-signataire parent. Risques, responsabilités et alternatives.",
    description: "Guide co-signataire hypothèque pour immigrants. Comment faire signer un parent, risques, responsabilités légales et alternatives.",
    category: "Situation Spéciale",
    readTime: "7 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-conjoint-chomeur-revenu", "hypotheque-sans-historique-credit", "preapprobation-hypotheque-immigrant"],
  },
  // ====== ARTICLE #14 ======
  {
    slug: "hypotheque-reer-rap-immigrant-premier-achat",
    title: "Hypothèque REER et RAP Immigrant : Utiliser Votre REER pour Mise de Fonds",
    subtitle: "Comment retirer REER sans pénalités. Maximiser RAP en tant qu'immigrant.",
    description: "Comment utiliser le Régime d'accession à la propriété (RAP) et votre REER pour la mise de fonds hypothécaire en tant qu'immigrant au Canada.",
    category: "Financement",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-assurance-schl-sagen-cmhc", "hypotheque-maison-vs-condo-immigrant", "preapprobation-hypotheque-immigrant"],
  },
  // ====== ARTICLE #15 ======
  {
    slug: "hypotheque-assurance-schl-sagen-cmhc",
    title: "Assurance Prêt Hypothécaire SCHL Sagen : Tout Ce Que Vous Devez Savoir",
    subtitle: "Comprendre assurance hypothécaire. Coûts, couverture et alternatives.",
    description: "Guide assurance prêt hypothécaire SCHL, Sagen et Canada Guaranty. Primes, couverture, quand c'est obligatoire et alternatives pour immigrants.",
    category: "Financement",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-reer-rap-immigrant-premier-achat", "hypotheque-amortissement-duree-choix", "hypotheque-travailleur-temporaire-5pourcent"],
  },
  // ====== ARTICLE #16 ======
  {
    slug: "hypotheque-refinancement-renouvellement-immigrant",
    title: "Hypothèque Refinancement Renouvellement : Comment Changer de Taux et Lender",
    subtitle: "Quand refinancer votre hypothèque. Économies possibles et processus.",
    description: "Guide refinancement et renouvellement hypothécaire pour immigrants. Quand changer de prêteur, économies possibles, processus étape par étape.",
    category: "Gestion",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-taux-fixe-variable-immigrant", "hypotheque-amortissement-duree-choix", "hypotheque-assurance-schl-sagen-cmhc"],
  },
  // ====== ARTICLE #17 ======
  {
    slug: "hypotheque-taux-fixe-variable-immigrant",
    title: "Hypothèque Taux Fixe ou Variable : Quel Taux Choisir pour un Immigrant",
    subtitle: "Avantages/risques taux fixe vs variable. Comparaison pour immigrants au Canada.",
    description: "Taux fixe ou variable pour votre hypothèque immigrant ? Avantages, risques, comparaison et stratégie optimale pour nouveaux arrivants au Canada.",
    category: "Taux",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-refinancement-renouvellement-immigrant", "hypotheque-amortissement-duree-choix", "hypotheque-assurance-schl-sagen-cmhc"],
  },
  // ====== ARTICLE #18 ======
  {
    slug: "hypotheque-timeline-fermeture-immigrant",
    title: "Hypothèque Timeline Fermeture : Combien de Temps du Début à la Fin",
    subtitle: "Processus complet expliqué. Chaque étape du préapprobation à fermeture.",
    description: "Timeline complète du processus hypothécaire pour immigrants. De la préapprobation à la fermeture, chaque étape expliquée avec délais.",
    category: "Processus",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["preapprobation-hypotheque-immigrant", "hypotheque-travailleur-temporaire-5pourcent", "hypotheque-maison-vs-condo-immigrant"],
  },
  // ====== ARTICLE #19 ======
  {
    slug: "hypotheque-score-credit-minimum-immigrant",
    title: "Score Crédit Minimum 600 650 700 : Puis-Je Être Approuvé Immigrant",
    subtitle: "Scores crédit requis par banque. Stratégies d'approbation avec crédit faible.",
    description: "Scores de crédit minimums par banque pour immigrants au Canada. Stratégies avec score 600, 650 ou 700. Comment améliorer rapidement.",
    category: "Crédit",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-sans-historique-credit", "hypotheque-credit-international-alternative-data", "hypotheque-travailleur-temporaire-5pourcent"],
  },
  // ====== ARTICLE #20 ======
  {
    slug: "hypotheque-amortissement-duree-choix",
    title: "Hypothèque Amortissement 25 ou 30 Ans : Quel Est le Meilleur Choix",
    subtitle: "Comparaison paiements mensuels vs intérêt total. Impact sur votre budget immigrant.",
    description: "Amortissement 25 ou 30 ans pour votre hypothèque ? Comparaison paiements mensuels, intérêt total, nouvelles règles 2024 pour premiers acheteurs.",
    category: "Financement",
    readTime: "7 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-taux-fixe-variable-immigrant", "hypotheque-assurance-schl-sagen-cmhc", "hypotheque-refinancement-renouvellement-immigrant"],
  },
  // ====== ARTICLE BONUS #21 — Ontario (suggestion) ======
  {
    slug: "hypotheque-ontario-immigrants-toronto",
    title: "Hypothèque Ontario Immigrants : Guide Toronto, Ottawa et GTA",
    subtitle: "Le plus gros marché immigrant du Canada. Taux, exigences et programmes spécifiques Ontario.",
    description: "Guide hypothèque pour immigrants en Ontario. Marché Toronto et GTA, taux, programmes bancaires et exigences pour nouveaux arrivants.",
    category: "Province",
    readTime: "10 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-francophone-quebec", "hypotheque-bc-immigrants-vancouver-victoria", "hypotheque-alberta-immigrants-calgary-edmonton"],
  },
  // ====== ARTICLE BONUS #22 — Taxe acheteur étranger (suggestion) ======
  {
    slug: "hypotheque-taxe-acheteur-etranger-exemption",
    title: "Taxe Acheteur Étranger Canada : Exemptions et Règles pour Immigrants",
    subtitle: "Qui est exempté ? RP, travailleurs temporaires, étudiants. Tout sur la loi et ses exceptions.",
    description: "Guide complet sur la taxe sur les acheteurs étrangers au Canada. Exemptions pour résidents permanents, travailleurs temporaires et étudiants.",
    category: "Légal",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-travailleur-temporaire-5pourcent", "hypotheque-permis-travail-ouvert", "hypotheque-etudiant-permis-postdiplome"],
  },
  // ====== ARTICLE #23 — CELIAPP ======
  {
    slug: "celiapp-rap-immigrant-premier-acheteur-2026",
    title: "CELIAPP et RAP pour Immigrants : Guide Complet Premiers Acheteurs 2026",
    subtitle: "8 000$/an déductibles d'impôt. Mais attention : posséder un bien à l'étranger peut vous disqualifier.",
    description: "Guide CELIAPP et RAP pour immigrants premiers acheteurs au Canada. Admissibilité, piège du bien à l'étranger, stratégie combinée CELIAPP + RAP + REER.",
    category: "Financement",
    readTime: "10 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-reer-rap-immigrant-premier-achat", "hypotheque-amortissement-duree-choix", "hypotheque-travailleur-temporaire-5pourcent"],
  },
  // ====== ARTICLE #24 — INTERDICTION ACHAT NON-CANADIENS ======
  {
    slug: "interdiction-achat-non-canadien-exemptions-2027",
    title: "Interdiction d'Achat pour Non-Canadiens : Exemptions et Fin Prévue 2027",
    subtitle: "La loi expire le 1er janvier 2027. RP, permis de travail 183+ jours et réfugiés sont exemptés.",
    description: "Guide sur la Loi sur l'interdiction d'achat de propriété par les non-Canadiens. Exemptions pour RP, travailleurs temporaires, réfugiés. Fin prévue janvier 2027.",
    category: "Légal",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-taxe-acheteur-etranger-exemption", "hypotheque-permis-travail-ouvert", "hypotheque-etudiant-permis-postdiplome", "hypotheque-nouveau-resident-permanent-guide-complet"],
  },
  // ====== ARTICLE #25 — FRAIS CACHÉS ======
  {
    slug: "frais-caches-achat-maison-immigrant-checklist",
    title: "Tous les Frais Cachés de l'Achat Immobilier pour Immigrants (Checklist)",
    subtitle: "Taxe de bienvenue, notaire, inspection, assurance titre : 2 à 3% du prix en frais souvent oubliés.",
    description: "Checklist complète des frais cachés lors de l'achat d'une maison au Canada pour immigrants. Taxe de bienvenue, notaire, inspection, assurance titre et plus.",
    category: "Achat",
    readTime: "10 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-timeline-fermeture-immigrant", "hypotheque-maison-vs-condo-immigrant", "preapprobation-hypotheque-immigrant"],
  },
  // ====== ARTICLE #26 — DUPLEX / TRIPLEX ======
  {
    slug: "acheter-duplex-triplex-immigrant-mise-de-fonds",
    title: "Acheter un Duplex ou Triplex comme Immigrant : Mise de Fonds et Financement",
    subtitle: "Duplex occupé = 5% de mise de fonds. Triplex = 10%. Revenus locatifs comptés à 80%.",
    description: "Guide achat duplex et triplex pour immigrants au Canada. Mise de fonds minimale, revenus locatifs, financement SCHL et restrictions pour non-RP.",
    category: "Achat",
    readTime: "10 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-maison-vs-condo-immigrant", "hypotheque-travailleur-temporaire-5pourcent", "interdiction-achat-non-canadien-exemptions-2027"],
  },
  // ====== ARTICLE #27 — CONSTRUIRE SON CRÉDIT ======
  {
    slug: "construire-credit-canadien-6-mois-immigrant",
    title: "Construire son Crédit Canadien en 6 Mois : Plan d'Action pour Immigrants",
    subtitle: "De 0 à 680+ en 6 mois. Plan mois par mois avec carte sécurisée, factures et stratégies.",
    description: "Plan d'action mois par mois pour construire votre crédit canadien en tant qu'immigrant. De la carte sécurisée au score 680+ en 6 mois.",
    category: "Crédit",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-sans-historique-credit", "hypotheque-score-credit-minimum-immigrant", "hypotheque-credit-international-alternative-data"],
  },
  // ====== ARTICLE #28 — TRANSFÉRER MISE DE FONDS ======
  {
    slug: "transferer-mise-de-fonds-etranger-canada",
    title: "Transférer sa Mise de Fonds de l'Étranger : Guide Anti-Blanchiment et Preuves",
    subtitle: "90 jours d'historique, preuve d'origine des fonds, conversion de devises. Tout ce qu'il faut savoir.",
    description: "Comment transférer votre mise de fonds de l'étranger vers le Canada. Règles anti-blanchiment, preuves exigées par les banques, conversion de devises.",
    category: "Financement",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-revenu-etranger-convert", "preapprobation-hypotheque-immigrant", "hypotheque-travailleur-temporaire-5pourcent"],
  },
  // ====== ARTICLE #29 — COURTIER VS BANQUE ======
  {
    slug: "courtier-hypothecaire-vs-banque-immigrant",
    title: "Courtier Hypothécaire vs Banque : Quel Choix pour un Immigrant au Canada",
    subtitle: "Qui paie le courtier, ce qu'il doit vous divulguer, ce que vaut une deuxième offre et comment vérifier son permis.",
    description: "Courtier hypothécaire ou banque : rémunération, obligations (AMF, ARSF), exemple chiffré de deux offres, cas des nouveaux arrivants et vérification du permis.",
    category: "Processus",
    readTime: "12 min",
    wizardVariant: undefined,
    relatedSlugs: ["preapprobation-hypotheque-immigrant", "hypotheque-taux-fixe-variable-immigrant", "penalite-remboursement-anticipe-hypotheque-ird-immigrant"],
  },
  // ====== ARTICLE #30 — APRÈS FAILLITE ======
  {
    slug: "hypotheque-apres-faillite-mauvais-credit-immigrant",
    title: "Hypothèque Après Faillite ou Mauvais Crédit : Options pour Immigrants",
    subtitle: "2 ans après libération de faillite, vous pouvez obtenir une hypothèque. Voici comment.",
    description: "Guide hypothèque après faillite ou mauvais crédit pour immigrants au Canada. Délais, prêteurs B, prêteurs privés et stratégie de reconstruction.",
    category: "Crédit",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-score-credit-minimum-immigrant", "construire-credit-canadien-6-mois-immigrant", "hypotheque-sans-historique-credit"],
  },
  // ====== ARTICLE #31 — ASSURANCE HABITATION ======
  {
    slug: "assurance-habitation-immigrant-guide",
    title: "Assurance Habitation pour Immigrants : Ce Que Vous Devez Savoir Avant la Fermeture",
    subtitle: "Obligatoire pour la fermeture hypothécaire. Sans historique canadien, les primes sont plus élevées.",
    description: "Guide assurance habitation pour immigrants au Canada. Obligatoire pour la fermeture, comment réduire les primes sans historique canadien.",
    category: "Achat",
    readTime: "7 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-timeline-fermeture-immigrant", "frais-caches-achat-maison-immigrant-checklist", "hypotheque-maison-vs-condo-immigrant"],
  },
  // ====== ARTICLE #32 — RÉFUGIÉS ======
  {
    slug: "hypotheque-refugie-personne-protegee-canada",
    title: "Hypothèque pour Réfugiés et Personnes Protégées au Canada : Guide Complet",
    subtitle: "Exemptés de la loi sur les acheteurs étrangers et éligibles au programme SCHL Nouveaux Arrivants.",
    description: "Guide hypothèque pour réfugiés et personnes protégées au Canada. Admissibilité SCHL, exemptions légales, programmes bancaires et aide gouvernementale.",
    category: "Statut Immigration",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["interdiction-achat-non-canadien-exemptions-2027", "hypotheque-sans-historique-credit", "hypotheque-travailleur-temporaire-5pourcent"],
  },
  // ====== ARTICLE #35 — ASSURANCE SCHL ======
  {
    slug: "assurance-hypothecaire-schl-primes-guide-2026",
    title: "Prime SCHL 2026 : barème officiel, calcul et taxe au Québec",
    subtitle: "Le taux selon votre mise de fonds, la surprime de 30 ans, la taxe à payer comptant et un exemple chiffré complet.",
    description: "Prime SCHL 2026 : barème officiel par mise de fonds (4,00 %, 3,10 %, 2,80 %), calcul pas à pas, surprime 30 ans, taxe sur la prime au Québec et cas des nouveaux arrivants.",
    category: "Financement",
    readTime: "12 min",
    wizardVariant: "resident-permanent",
    relatedSlugs: ["hypotheque-travailleur-temporaire-5pourcent", "acheter-duplex-triplex-immigrant-mise-de-fonds", "frais-caches-achat-maison-immigrant-checklist"],
  },
  // ====== ARTICLE #36 — STRESS TEST ======
  {
    slug: "stress-test-hypothecaire-canada-immigrant-guide",
    title: "Test de résistance hypothécaire (stress test) : comment le réussir en tant qu'immigrant",
    subtitle: "Comprendre le taux de qualification, les ratios ABD/ATD et maximiser votre capacité d'emprunt.",
    description: "Guide complet du stress test hypothécaire au Canada pour immigrants. Taux de qualification 2026, ratios ABD/ATD, stratégies pour maximiser votre capacité d'emprunt.",
    category: "Processus",
    readTime: "9 min",
    wizardVariant: "express",
    relatedSlugs: ["preapprobation-hypotheque-immigrant", "assurance-hypothecaire-schl-primes-guide-2026", "hypotheque-taux-fixe-vs-variable"],
  },
  // ====== ARTICLE #37 — DROITS DE MUTATION ======
  {
    slug: "droits-mutation-immobiliere-province-rabais-premier-acheteur",
    title: "Droits de mutation immobilière par province : rabais pour premier acheteur immigrant",
    subtitle: "Taxe de bienvenue Québec, land transfer tax Ontario, C-B : combien payer et comment économiser.",
    description: "Guide des droits de mutation immobilière (taxe de bienvenue) par province au Canada. Rabais premier acheteur pour immigrants en Ontario, Québec, C-B et plus.",
    category: "Achat",
    readTime: "8 min",
    relatedSlugs: ["frais-caches-achat-maison-immigrant-checklist", "hypotheque-francophone-quebec", "hypotheque-ontario-immigrant"],
  },
  // ====== ARTICLE #38 — PROGRAMME SCHL NOUVEAUX ARRIVANTS ======
  {
    slug: "programme-schl-nouveaux-arrivants-guide-complet",
    title: "Programme SCHL pour nouveaux arrivants : tout ce que les banques ne vous disent pas",
    subtitle: "Mise de fonds 5%, sans historique de crédit, conditions réelles et pièges à éviter.",
    description: "Guide complet du programme SCHL Nouveaux Arrivants. Mise de fonds 5%, critères d'éligibilité réels, documents requis et ce que les banques ne vous expliquent pas.",
    category: "Financement",
    readTime: "11 min",
    wizardVariant: "travailleur-temporaire",
    relatedSlugs: ["assurance-hypothecaire-schl-primes-guide-2026", "hypotheque-travailleur-temporaire-5pourcent", "hypotheque-sans-historique-credit", "hypotheque-nouveau-resident-permanent-guide-complet"],
  },
  // ====== ARTICLE #39 — RAPPORT DE CRÉDIT ======
  {
    slug: "rapport-credit-equifax-transunion-immigrant-canada",
    title: "Rapport de crédit Equifax et TransUnion : guide pour immigrant au Canada",
    subtitle: "Comment obtenir, lire et améliorer votre rapport de crédit quand vous arrivez au Canada.",
    description: "Guide complet du rapport de crédit Equifax et TransUnion pour immigrants au Canada. Comment obtenir votre rapport, comprendre votre cote et l'améliorer rapidement.",
    category: "Crédit",
    readTime: "9 min",
    relatedSlugs: ["construire-credit-canadien-6-mois-immigrant", "hypotheque-sans-historique-credit", "hypotheque-apres-faillite-mauvais-credit-immigrant"],
  },
  // ====== ARTICLE #40 — IMMEUBLE LOCATIF ======
  {
    slug: "immeuble-locatif-2-4-logements-schl-income-property-immigrant",
    title: "Acheter un immeuble locatif (2-4 logements) comme immigrant : programme SCHL Income Property",
    subtitle: "Duplex, triplex, quadruplex : comment la SCHL finance votre investissement locatif.",
    description: "Guide du programme SCHL Income Property pour immigrants. Acheter un duplex, triplex ou quadruplex locatif au Canada : mise de fonds, revenus locatifs et qualification.",
    category: "Achat",
    readTime: "10 min",
    wizardVariant: "resident-permanent",
    relatedSlugs: ["acheter-duplex-triplex-immigrant-mise-de-fonds", "assurance-hypothecaire-schl-primes-guide-2026", "hypotheque-travailleur-autonome-freelance"],
  },
  // ====== ARTICLE #41 — PREMIER CHEZ-SOI ======
  {
    slug: "premier-chez-soi-schl-amortissement-30-ans-guide",
    title: "Premier Chez-Soi SCHL : guide complet du programme d'amortissement 30 ans",
    subtitle: "Tout savoir sur le programme Premier Chez-Soi de la SCHL pour les premiers acheteurs.",
    description: "Guide complet du programme Premier Chez-Soi de la SCHL : amortissement 30 ans, critères d'admissibilité, économies mensuelles et comparaison 25 vs 30 ans pour les premiers acheteurs au Canada.",
    category: "Financement",
    readTime: "10 min",
    relatedSlugs: ["programme-schl-nouveaux-arrivants-guide-complet", "assurance-hypothecaire-schl-primes-guide-2026", "celiapp-rap-immigrant-premier-acheteur-2026"],
  },
  // ====== ARTICLE #42 — ACCESSIBILITÉ / PUIS-JE ME PERMETTRE ======
  {
    slug: "puis-je-me-permettre-maison-canada-guide-realiste",
    title: "Combien puis-je emprunter pour une maison ? Le calcul réaliste",
    subtitle: "Ratios ABD et ATD, test de résistance, revenu nécessaire selon le prix et argent comptant à prévoir, avec un exemple chiffré complet.",
    description: "Combien puis-je emprunter pour une maison au Canada ? Le calcul des prêteurs (ABD 39 %, ATD 44 %, taux majoré de 2 % ou 5,25 %), un exemple à 100 000 $ de revenu, le salaire requis selon le prix et le cas des nouveaux arrivants.",
    category: "Processus",
    readTime: "13 min",
    relatedSlugs: ["stress-test-hypothecaire-canada-immigrant-guide", "preapprobation-hypotheque-immigrant", "hypotheque-conjoint-chomeur-revenu"],
  },
  // ====== ARTICLE #43 — RENOUVELLEMENT ======
  {
    slug: "renouvellement-hypothecaire-guide-eviter-choc-paiement",
    title: "Renouvellement hypothécaire : guide pour éviter le choc de paiement",
    subtitle: "Préparez votre renouvellement et minimisez l'impact sur votre budget.",
    description: "Guide complet du renouvellement hypothécaire au Canada. Comment se préparer, négocier un meilleur taux, éviter le choc de paiement et les options si vous ne pouvez plus payer.",
    category: "Gestion",
    readTime: "12 min",
    relatedSlugs: ["hypotheque-refinancement-renouvellement-immigrant", "hypotheque-taux-fixe-variable-immigrant", "courtier-hypothecaire-vs-banque-immigrant"],
  },
  // ====== ARTICLE #44 — TAUX HYPOTHÉCAIRES COMPRENDRE ET CHOISIR ======
  {
    slug: "taux-hypothecaires-comprendre-choisir-guide",
    title: "Taux hypothécaires au Canada : comprendre et choisir le bon taux",
    subtitle: "Fixe, variable, court terme : comment choisir le meilleur taux pour votre situation.",
    description: "Guide complet des taux hypothécaires au Canada. Différences entre taux fixe et variable, impact du taux directeur de la Banque du Canada, et stratégies pour obtenir le meilleur taux comme immigrant.",
    category: "Taux",
    readTime: "10 min",
    relatedSlugs: ["hypotheque-taux-fixe-variable-immigrant", "stress-test-hypothecaire-canada-immigrant-guide", "hypotheque-refinancement-renouvellement-immigrant"],
  },
  // ====== ARTICLE #45 — ACTUALITÉ : TAUX DIRECTEUR BANQUE DU CANADA 2026 ======
  {
    slug: "taux-directeur-banque-canada-juin-2026-impact-immigrant",
    title: "Taux directeur à 2,25 % : ce que la décision de juin 2026 change pour les immigrants",
    subtitle: "La Banque du Canada maintient son taux pour la 5e fois. Ce que cela signifie pour votre hypothèque de nouvel arrivant.",
    description: "Analyse de la décision de la Banque du Canada de juin 2026 (taux directeur maintenu à 2,25 %) et de son impact sur les hypothèques des immigrants : taux variables, fixes, capacité d'emprunt et stratégie 2026.",
    category: "Actualités",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["taux-hypothecaires-comprendre-choisir-guide", "hypotheque-taux-fixe-variable-immigrant", "renouvellement-hypothecaire-guide-eviter-choc-paiement"],
  },
  // ====== ARTICLE #46 — ACTUALITÉ : PLAN IMMIGRATION 2026-2028 ======
  {
    slug: "plan-immigration-2026-2028-impact-hypotheque-nouveaux-arrivants",
    title: "Plan d'immigration 2026-2028 : quel impact sur votre projet d'hypothèque ?",
    subtitle: "Forte baisse des résidents temporaires, RP stabilisée à 380 000. Ce que les nouvelles cibles changent pour les acheteurs immigrants.",
    description: "Analyse du Plan des niveaux d'immigration 2026-2028 du Canada et de son impact sur l'accès à l'hypothèque pour les nouveaux arrivants : baisse des permis temporaires, stabilité des RP, transition vers la résidence permanente.",
    category: "Actualités",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-travailleur-temporaire-5pourcent", "programme-schl-nouveaux-arrivants-guide-complet", "hypotheque-etudiant-permis-postdiplome"],
  },
  // ====== ARTICLE #47 — ACTUALITÉ : ONDE DE RENOUVELLEMENTS 2026 ======
  {
    slug: "onde-renouvellement-hypothecaire-2026-choc-paiement-immigrant",
    title: "Onde de renouvellements 2026 : comment éviter le choc de paiement quand on est immigrant",
    subtitle: "60 % des hypothèques renouvellent en 2025-2026. Les fixes 5 ans peuvent grimper de 20 %. Préparez votre renouvellement.",
    description: "Tout sur l'onde de renouvellements hypothécaires de 2026 au Canada : ampleur du choc de paiement, hausses moyennes par type de prêt, régions à risque et stratégies concrètes pour les immigrants qui renouvellent.",
    category: "Actualités",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["renouvellement-hypothecaire-guide-eviter-choc-paiement", "hypotheque-refinancement-renouvellement-immigrant", "taux-directeur-banque-canada-juin-2026-impact-immigrant"],
  },
  // ====== ARTICLE #48 — ACTUALITÉ : RABAIS TPS PREMIER ACHETEUR MAISON NEUVE ======
  {
    slug: "rabais-tps-premier-acheteur-maison-neuve-2026-immigrant",
    title: "Rabais de TPS pour premiers acheteurs (maisons neuves) : jusqu'à 50 000 $ d'économies en 2026",
    subtitle: "Le projet de loi C-4 élimine la TPS sur les maisons neuves jusqu'à 1 M$. Combiné à l'Ontario, jusqu'à 130 000 $ d'économies.",
    description: "Guide du nouveau rabais de TPS pour premiers acheteurs de maisons neuves au Canada (projet de loi C-4, 2026). Admissibilité des immigrants, plafonds de prix, cumul avec la TVH de l'Ontario et impact sur la mise de fonds.",
    category: "Actualités",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["celiapp-rap-immigrant-premier-acheteur-2026", "frais-caches-achat-maison-immigrant-checklist", "programme-schl-nouveaux-arrivants-guide-complet"],
  },
  // ====== ARTICLE #49 — ACTUALITÉ : RÉVISION INTERDICTION ACHAT NON-CANADIENS ======
  {
    slug: "revision-interdiction-achat-non-canadien-2027-nouvelles-regles",
    title: "Vers la fin de l'interdiction d'achat pour non-Canadiens ? La révision de 2026 expliquée",
    subtitle: "Ottawa étudie un modèle « à l'australienne » pour l'après-2027 : neuf et terrains permis, revente toujours interdite.",
    description: "Le gouvernement révise la Loi sur l'interdiction d'achat de propriétés par des non-Canadiens avant son expiration le 1er janvier 2027. Modèle australien envisagé, calendrier, et ce que cela change pour les acheteurs immigrants non-RP.",
    category: "Actualités",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["interdiction-achat-non-canadien-exemptions-2027", "hypotheque-taxe-acheteur-etranger-exemption", "hypotheque-refugie-personne-protegee-canada"],
  },
  // ====== ARTICLE #50 — NAS ET HYPOTHÈQUE ======
  {
    slug: "numero-assurance-sociale-nas-hypotheque-immigrant",
    title: "Numéro d'Assurance Sociale (NAS) et Hypothèque : Ce Qu'un Immigrant Doit Savoir",
    subtitle: "NAS temporaire commençant par 9, date d'expiration liée à votre permis : comment cela influence votre dossier hypothécaire.",
    description: "Guide du numéro d'assurance sociale (NAS) pour immigrants au Canada. Différence entre NAS temporaire et permanent, comment l'obtenir rapidement et son impact sur votre demande d'hypothèque.",
    category: "Processus",
    readTime: "8 min",
    wizardVariant: "travailleur-temporaire",
    relatedSlugs: ["hypotheque-sans-historique-credit", "preapprobation-hypotheque-immigrant", "construire-credit-canadien-6-mois-immigrant"],
  },
  // ====== ARTICLE #51 — HYPOTHÈQUE NOUVEAU RÉSIDENT PERMANENT ======
  {
    slug: "hypotheque-nouveau-resident-permanent-guide-complet",
    title: "Hypothèque pour Nouveau Résident Permanent : Ce Qui Change Vraiment",
    subtitle: "Vous venez d'obtenir votre RP ? Voici les vraies différences avec le statut temporaire, et ce qui ne change pas.",
    description: "Guide complet de l'hypothèque pour les résidents permanents récents au Canada. Différences avec le permis de travail temporaire, programme SCHL Nouveaux Arrivants, documents requis et fenêtre de 5 ans à connaître.",
    category: "Statut Immigration",
    readTime: "9 min",
    wizardVariant: "resident-permanent",
    relatedSlugs: ["programme-schl-nouveaux-arrivants-guide-complet", "interdiction-achat-non-canadien-exemptions-2027", "hypotheque-travailleur-temporaire-5pourcent"],
  },
  // ====== ARTICLE #52 — MARGE DE CRÉDIT HYPOTHÉCAIRE (HELOC) ======
  {
    slug: "marge-credit-hypothecaire-heloc-immigrant-guide",
    title: "Marge de Crédit Hypothécaire (HELOC) pour Immigrants : Guide Complet",
    subtitle: "Accédez à la valeur nette de votre maison sans la revendre : plafonds de 65 % et 80 %, coûts réels, admissibilité et pièges à éviter.",
    description: "Marge de crédit hypothécaire (HELOC) au Canada : jusqu'à 65 % de la valeur, valeur nette de 20 % ou 35 %, test de résistance, frais, exemple chiffré et comparaison avec le refinancement.",
    category: "Financement",
    readTime: "10 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-refinancement-renouvellement-immigrant", "hypotheque-taux-fixe-variable-immigrant", "hypotheque-reer-rap-immigrant-premier-achat"],
  },
  // ====== ARTICLE #53 — SASKATCHEWAN ======
  {
    slug: "hypotheque-saskatchewan-immigrants-regina-saskatoon",
    title: "Hypothèque Saskatchewan Immigrants : Guide Regina, Saskatoon et le SINP",
    subtitle: "Le marché le plus abordable du pays et l'un des programmes provinciaux les plus actifs. Ce qu'il faut savoir avant d'acheter.",
    description: "Guide hypothèque pour immigrants en Saskatchewan. Marché Regina et Saskatoon, Programme des candidats de la Saskatchewan (SINP), frais de transfert de titre et PST sur l'assurance SCHL.",
    category: "Province",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-manitoba-immigrants-winnipeg", "hypotheque-alberta-immigrants-calgary-edmonton", "programme-schl-nouveaux-arrivants-guide-complet"],
  },
  // ====== ARTICLE #54 — NOUVELLE-ÉCOSSE / CANADA ATLANTIQUE ======
  {
    slug: "hypotheque-nouvelle-ecosse-immigrants-halifax-atlantique",
    title: "Hypothèque Nouvelle-Écosse Immigrants : Guide Halifax et le Canada Atlantique",
    subtitle: "Marchés parmi les plus abordables de l'Est, PICA actif et nouvelle taxe pour non-résidents : ce qu'il faut savoir avant d'acheter.",
    description: "Guide hypothèque pour immigrants en Nouvelle-Écosse et au Canada atlantique. Marché Halifax, Programme d'immigration au Canada atlantique (PICA), taxe de transfert pour non-résidents et programmes fédéraux pour nouveaux arrivants.",
    category: "Province",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-saskatchewan-immigrants-regina-saskatoon", "hypotheque-nouveau-resident-permanent-guide-complet", "hypotheque-taxe-acheteur-etranger-exemption"],
  },
  // ====== ARTICLE #55 — OFFRE D'ACHAT ET INSPECTION ======
  {
    slug: "offre-achat-conditions-inspection-preachat-immigrant",
    title: "Offre d'Achat au Canada : Conditions, Inspection et Financement pour Immigrants",
    subtitle: "Conditions de financement, inspection préachat, dépôt : comment rédiger une offre qui vous protège quand vous découvrez le marché.",
    description: "Guide de l'offre d'achat immobilière au Canada pour immigrants : conditions de financement et d'inspection, dépôt, délais, promesse d'achat au Québec et erreurs à éviter avant la signature.",
    category: "Processus",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["preapprobation-hypotheque-immigrant", "hypotheque-timeline-fermeture-immigrant", "frais-caches-achat-maison-immigrant-checklist"],
  },
  // ====== ARTICLE #56 — PRÊTEURS ALTERNATIFS ======
  {
    slug: "preteurs-alternatifs-b-lenders-prives-immigrant-guide",
    title: "Prêteurs Alternatifs et Prêteurs Privés au Canada : Guide pour Immigrants",
    subtitle: "Votre dossier est refusé par les banques ? Prêteurs B, prêteurs privés, coûts réels et stratégie de sortie : ce qu'il faut savoir avant de signer.",
    description: "Guide des prêteurs alternatifs (B-lenders) et privés au Canada pour immigrants : quand y recourir, taux et frais typiques, mise de fonds exigée, risques et stratégie pour revenir vers une banque.",
    category: "Financement",
    readTime: "9 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-apres-faillite-mauvais-credit-immigrant", "courtier-hypothecaire-vs-banque-immigrant", "hypotheque-travailleur-autonome-freelance"],
  },
  // ====== ARTICLE #57 — NOTAIRE VS AVOCAT ======
  {
    slug: "notaire-vs-avocat-cloture-immobiliere-immigrant-guide",
    title: "Notaire ou Avocat pour Votre Achat Immobilier au Canada : Guide pour Immigrants",
    subtitle: "Rôle, coût, preuve d'origine des fonds et pièges de fraude : tout ce qu'il faut savoir sur le professionnel qui conclut votre achat.",
    description: "Notaire ou avocat pour conclure votre achat immobilier au Canada ? Rôles selon la province, honoraires, preuve d'origine des fonds, assurance titres et pièges à éviter pour les immigrants.",
    category: "Processus",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-timeline-fermeture-immigrant", "offre-achat-conditions-inspection-preachat-immigrant", "transferer-mise-de-fonds-etranger-canada"],
  },
  // ====== ARTICLE #58 — ASSURANCE VIE HYPOTHÉCAIRE ======
  {
    slug: "assurance-vie-hypothecaire-vs-individuelle-immigrant-guide",
    title: "Assurance Vie Hypothécaire ou Assurance Vie Individuelle : Que Choisir en Tant qu'Immigrant ?",
    subtitle: "Offerte au moment de signer votre prêt, l'assurance de la banque est-elle la meilleure option ? Comparatif, coûts et questions à poser.",
    description: "Assurance vie hypothécaire de la banque ou assurance vie individuelle ? Comparatif pour immigrants au Canada : bénéficiaire, prime, souscription, portabilité et erreurs à éviter à la signature.",
    category: "Financement",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["courtier-hypothecaire-vs-banque-immigrant", "notaire-vs-avocat-cloture-immobiliere-immigrant-guide", "assurance-habitation-immigrant-guide", "assurance-hypothecaire-schl-primes-guide-2026"],
  },
  // ====== ARTICLE #59 — NOUVEAU-BRUNSWICK ======
  {
    slug: "hypotheque-nouveau-brunswick-immigrants-moncton-fredericton",
    title: "Hypothèque Nouveau-Brunswick pour Immigrants : Guide Moncton, Fredericton et Région",
    subtitle: "Province bilingue, prix accessibles et PICA : ce qu'il faut savoir pour acheter votre première propriété au Nouveau-Brunswick.",
    description: "Guide hypothèque pour immigrants au Nouveau-Brunswick. Marché Moncton et Fredericton, Programme d'immigration au Canada atlantique, taxe de transfert, avocat à la clôture et services en français.",
    category: "Province",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-nouvelle-ecosse-immigrants-halifax-atlantique", "hypotheque-nouveau-resident-permanent-guide-complet", "hypotheque-francophone-quebec", "notaire-vs-avocat-cloture-immobiliere-immigrant-guide"],
  },
  // ====== ARTICLE #60 — PÉNALITÉ DE REMBOURSEMENT ANTICIPÉ ======
  {
    slug: "penalite-remboursement-anticipe-hypotheque-ird-immigrant",
    title: "Pénalité de Remboursement Anticipé : IRD, 3 Mois d'Intérêts et Portabilité Expliqués aux Immigrants",
    subtitle: "Vendre, refinancer ou déménager avant la fin du terme : comment la pénalité est calculée et comment la réduire.",
    description: "Pénalité hypothécaire au Canada : calcul des 3 mois d'intérêts et de l'IRD, différence entre banques et prêteurs monolignes, portabilité, privilèges de remboursement et conseils pour immigrants qui déménagent ou vendent.",
    category: "Gestion",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-taux-fixe-variable-immigrant", "hypotheque-refinancement-renouvellement-immigrant", "renouvellement-hypothecaire-guide-eviter-choc-paiement", "courtier-hypothecaire-vs-banque-immigrant"],
  },
  // ====== ARTICLE #61 — LOUER OU ACHETER ======
  {
    slug: "louer-ou-acheter-maison-nouvel-arrivant-canada",
    title: "Louer ou Acheter au Canada : Le Bon Moment pour un Nouvel Arrivant",
    subtitle: "Coûts réels, horizon de séjour, crédit et mise de fonds : une méthode simple pour décider si vous devez acheter maintenant ou louer encore un peu.",
    description: "Louer ou acheter une maison quand on est nouvel arrivant au Canada : comparaison des coûts réels, règle des 5 ans, crédit, mise de fonds, CELIAPP et étapes pour préparer un achat pendant que vous louez.",
    category: "Processus",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["puis-je-me-permettre-maison-canada-guide-realiste", "frais-caches-achat-maison-immigrant-checklist", "construire-credit-canadien-6-mois-immigrant", "celiapp-rap-immigrant-premier-acheteur-2026"],
  },
  // ====== ARTICLE #62 — FRÉQUENCE DE PAIEMENT ======
  {
    slug: "frequence-paiement-hypothecaire-accelere-immigrant",
    title: "Paiements Hypothécaires Accélérés : Mensuel, aux 2 Semaines ou Hebdomadaire ?",
    subtitle: "Comment la fréquence de vos paiements change la durée de votre prêt et les intérêts payés, avec un exemple chiffré sur 400 000 $.",
    description: "Fréquence de paiement hypothécaire au Canada : mensuel, aux deux semaines, hebdomadaire ou accéléré. Exemple chiffré, économies d'intérêts, paiements anticipés et conseils pour nouveaux arrivants.",
    category: "Gestion",
    readTime: "8 min",
    wizardVariant: undefined,
    relatedSlugs: ["hypotheque-amortissement-duree-choix", "penalite-remboursement-anticipe-hypotheque-ird-immigrant", "renouvellement-hypothecaire-guide-eviter-choc-paiement", "taux-hypothecaires-comprendre-choisir-guide"],
  },
  // ====== ARTICLE #63 — ACHAT SUR PLAN / PRÉCONSTRUCTION ======
  {
    slug: "acheter-maison-neuve-sur-plan-preconstruction-immigrant",
    title: "Acheter une Maison Neuve sur Plan (Préconstruction) : Guide pour Immigrants",
    subtitle: "Dépôts échelonnés, garantie de taux, requalification à la livraison et garanties des maisons neuves : ce qu'il faut savoir avant de signer.",
    description: "Guide de l'achat sur plan au Canada pour nouveaux arrivants : calendrier des dépôts, financement d'une préconstruction, requalification à la prise de possession, permis de travail, garanties provinciales (GCR, Tarion, 2-5-10) et frais d'ajustement.",
    category: "Achat",
    readTime: "10 min",
    wizardVariant: undefined,
    relatedSlugs: ["rabais-tps-premier-acheteur-maison-neuve-2026-immigrant", "offre-achat-conditions-inspection-preachat-immigrant", "premier-chez-soi-schl-amortissement-30-ans-guide", "frais-caches-achat-maison-immigrant-checklist"],
  },
  // ====== ARTICLE #64 — PROFESSIONNELS RÉGLEMENTÉS ======
  {
    slug: "hypotheque-professionnel-reglemente-medecin-infirmiere-ingenieur-immigrant",
    title: "Hypothèque pour Professionnel Réglementé Immigrant : Médecin, Infirmière, Ingénieur",
    subtitle: "Programmes professionnels des banques, permis restrictif ou conditionnel, revenu de résidence ou de stage : comment faire reconnaître votre potentiel de revenu par un prêteur.",
    description: "Guide hypothécaire pour les professionnels formés à l'étranger au Canada : programmes pour médecins, dentistes, pharmaciens, infirmières et ingénieurs, impact du permis d'exercice (ordre professionnel), revenu en période de probation, de stage ou de pratique supervisée, et préparation du dossier.",
    category: "Situation Spéciale",
    readTime: "10 min",
    wizardVariant: "professionnel-reglemente",
    relatedSlugs: ["hypotheque-permis-travail-ouvert", "preapprobation-hypotheque-immigrant", "hypotheque-revenu-etranger-convert", "programme-schl-nouveaux-arrivants-guide-complet"],
  },
  // ====== ARTICLE #65 — TRANSFÉRER SON HYPOTHÈQUE ======
  {
    slug: "transferer-hypotheque-portabilite",
    title: "Transférer son Hypothèque : Portabilité, Prise en Charge et Changement de Prêteur",
    subtitle: "Emporter son taux sur la nouvelle maison, transférer la prime SCHL avec remise, laisser l'acheteur reprendre le prêt ou changer de prêteur au renouvellement.",
    description: "Transférer une hypothèque au Canada : portabilité, taux combiné, transfert de la prime SCHL (remise jusqu'à 100 %), prise en charge, changement de prêteur, exemple chiffré et FAQ.",
    category: "Gestion",
    readTime: "11 min",
    wizardVariant: undefined,
    relatedSlugs: ["penalite-remboursement-anticipe-hypotheque-ird-immigrant", "renouvellement-hypothecaire-guide-eviter-choc-paiement", "assurance-hypothecaire-schl-primes-guide-2026", "hypotheque-refinancement-renouvellement-immigrant"],
  },
];

// Helper: get post by slug
export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

// Helper: get related posts
export function getRelatedPosts(slug: string, limit = 4): BlogPost[] {
  const post = getPostBySlug(slug);
  if (!post?.relatedSlugs) {
    return blogPosts.filter((p) => p.slug !== slug).slice(0, limit);
  }
  const related = post.relatedSlugs
    .map((s) => getPostBySlug(s))
    .filter((p): p is BlogPost => !!p);
  // Fill with other posts if not enough
  if (related.length < limit) {
    const slugs = new Set([slug, ...post.relatedSlugs]);
    for (const p of blogPosts) {
      if (related.length >= limit) break;
      if (!slugs.has(p.slug)) related.push(p);
    }
  }
  return related.slice(0, limit);
}
