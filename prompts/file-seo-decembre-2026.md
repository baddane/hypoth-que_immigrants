# File SEO — guide-hypotheque.ca (décembre 2026)

Source : audit OpenSEO + Search Console du 02/12/2026 (fil « Remonter le SEO de guide-hypotheque.ca »).

## Constat qui guide la file

- Les requêtes « immigrant » ont un volume quasi nul au Canada francophone. La demande réelle porte sur des
  requêtes générales du Québec (« capacité d'emprunt hypothécaire », « préapprobation hypothécaire », « prime SCHL »),
  où le site apparaît déjà en positions 40 à 70 avec ses outils.
- Les articles font 550 à 850 mots (LCF : 1 600 à 4 000). Google ne les classe pas.
- Donc : **étoffer et recentrer les pages qui ont déjà des impressions** avant d'en créer de nouvelles.
  L'angle « nouvel arrivant » reste la différence, en section dédiée, pas dans le titre.

## Règles pour chaque passage

1. Une seule ligne par passage : la première au statut `à faire`.
2. « Étoffer » = réécrire `blogContentMap[slug]` dans `src/data/blogContent.tsx` à 1 500 mots ou plus, sans changer le slug,
   avec : réponse directe en 2-3 phrases sous le premier H2, un exemple chiffré, un tableau si utile, 4 à 6 questions
   en FAQ, 5 liens internes (`InternalLink` ou outils), 2 sources officielles (SCHL, BSIF, ACFC, ARC, Revenu Québec,
   IRCC, Légis Québec). Mettre `updated: "AAAA-MM-JJ"` dans `src/data/blogSeo.ts` et ajuster `seoTitle` sur la requête cible.
3. « Créer » = nouvel article au format existant (`blogPosts.ts` + `blogContent.tsx` + `blogSeo.ts`), mêmes exigences.
4. **Aucun taux, seuil, date ou règle de mémoire** : chaque chiffre vient d'une page officielle lue pendant le passage,
   citée dans l'article. Ce qui est estimé est dit estimé. Chiffres déjà vérifiés le 02/12/2026 : voir l'en-tête de
   `src/data/toolGuides.tsx` (barème SCHL, surprime 0,20 %, taxe provinciale QC/ON/SK, taux admissible du BSIF).
5. Jamais de téléphone ni de WhatsApp. Aucune promesse de « courtier qui vous rappelle ».
6. `npm run build` vert avant de pousser. Passer la ligne en `fait AAAA-MM-JJ`.

## File

| # | Action | Page | Requête cible (volume mensuel Canada FR, difficulté) | Statut |
|---|---|---|---|---|
| 1 | Étoffer | preapprobation-hypotheque-immigrant | préapprobation hypothécaire (720, KD 8) ; préautorisation (480) ; préqualification (320) | fait 2026-12-05 |
| 2 | Étoffer | renouvellement-hypothecaire-guide-eviter-choc-paiement | renouvellement hypothécaire (154 impr. en 3 mois, pos. 61) | fait 2026-12-08 |
| 3 | Étoffer | marge-credit-hypothecaire-heloc-immigrant-guide | marge hypothécaire (480, KD 0) | fait 2026-12-12 |
| 4 | Étoffer | courtier-hypothecaire-vs-banque-immigrant | courtier hypothécaire ou banque ; agent hypothécaire (210) | fait 2026-12-15 |
| 5 | Créer | transferer-hypotheque-portabilite | transférer une hypothèque (110, KD 0) ; transfert prime SCHL | fait 2026-12-19 |
| 6 | Étoffer | hypotheque-francophone-quebec | hypothèque Québec, notaire, taxe de bienvenue | fait 2026-12-22 |
| 7 | Étoffer | assurance-hypothecaire-schl-primes-guide-2026 | prime SCHL (590, KD 13) — renvoyer vers le calculateur | fait 2026-12-26 |
| 8 | Étoffer | puis-je-me-permettre-maison-canada-guide-realiste | combien puis-je emprunter maison (156 impr., pos. 54) | fait 2026-12-29 |
| 9 | Étoffer | programme-schl-nouveaux-arrivants-guide-complet | prêt hypothécaire nouveaux arrivants (73 impr., pos. 43) | à faire |
| 10 | Étoffer | hypotheque-taux-fixe-variable-immigrant | hypothèque variable ou fixe | à faire |

## Mesure

Vers le 22/12/2026 puis le 05/01/2027, dans OpenSEO (projet 7759a9cb-66bb-4a8e-992f-c210696610e4, Search Console) :
impressions/jour, position moyenne, clics, et position des requêtes ci-dessus. Point de départ (28 jours au 29/11) :
1 313 impressions, 5 clics, position ~40.
