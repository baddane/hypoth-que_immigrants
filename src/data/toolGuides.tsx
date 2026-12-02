import Link from "next/link";
import type { ToolGuideFaq, ToolGuideSection } from "@/components/ToolGuide";

// Textes d'accompagnement des calculateurs.
// Chiffres officiels vérifiés le 02/12/2026 :
// - SCHL, coûts de l'assurance prêt hypothécaire (tableau des primes, taxe de vente QC/ON/SK)
// - SCHL, primes pour propriétaires-occupants et petits immeubles locatifs (surprime 0,20 % > 25 ans, 2 à 4 logements)
// - BSIF, taux admissible minimal (plus élevé de : taux contractuel + 2 %, ou 5,25 %), page modifiée le 2026-01-29
// Les exemples chiffrés appliquent les formules et hypothèses du calculateur lui-même : ce sont des estimations.

const L = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-gold hover:underline font-semibold">{children}</Link>
);

export const SOURCES = {
  schlCouts: {
    label: "SCHL : coûts de l'assurance prêt hypothécaire",
    href: "https://www.cmhc-schl.gc.ca/consommateurs/acheter-une-maison/assurance-pret-hypothecaire-pour-les-consommateurs/couts-de-lassurance-pret-hypothecaire-schl",
  },
  schlPrimesPro: {
    label: "SCHL : primes propriétaires-occupants et petits immeubles locatifs",
    href: "https://cmhc-schl.gc.ca/professionnels/financement-de-projets-et-financement-hypothecaire/assurance-pret-hypothecaire/aph-po-et-petits-immeubles-locatifs/primes-dassurance-pret-hypothecaire",
  },
  bsif: {
    label: "BSIF : taux admissible minimal",
    href: "https://www.osfi-bsif.gc.ca/fr/surveillance/institutions-financieres/banques/taux-admissible-minimal-pour-prets-hypothecaires-non-assures",
  },
};

/* ------------------------------------------------------------------ */
/* Capacité d'emprunt                                                  */
/* ------------------------------------------------------------------ */

export const capaciteSections: ToolGuideSection[] = [
  {
    h2: "Capacité d'emprunt hypothécaire : comment les prêteurs la calculent",
    body: (
      <>
        <p>
          Votre capacité d&apos;emprunt hypothécaire ne dépend pas du prix des maisons que vous visitez, mais de trois éléments que tout prêteur canadien examine :
          votre revenu brut, vos dettes actuelles et le taux auquel on vous « qualifie ».
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Le ratio ABD</strong> (amortissement brut de la dette) : paiement hypothécaire, taxes foncières et chauffage, rapportés à votre revenu brut.
            Le calculateur retient la limite de 39 %.
          </li>
          <li>
            <strong>Le ratio ATD</strong> (amortissement total de la dette) : les mêmes frais de logement plus vos autres dettes (prêt auto, cartes, prêt étudiant).
            Le calculateur retient la limite de 44 %.
          </li>
          <li>
            <strong>Le taux de qualification</strong> : le paiement n&apos;est pas calculé à votre taux réel, mais au plus élevé entre votre taux contractuel majoré de 2 % et 5,25 %
            (règle du BSIF). C&apos;est le <L href="/outils/simulateur-stress-test">test de résistance</L>.
          </li>
        </ul>
        <p>
          Le montant que vous pouvez emprunter est donc celui dont le paiement, au taux de qualification, fait tenir vos deux ratios sous ces limites.
          Le prix maximal de la propriété correspond à ce montant plus votre mise de fonds.
        </p>
      </>
    ),
  },
  {
    h2: "Exemple : combien puis-je emprunter avec 90 000 $ de revenu ?",
    body: (
      <>
        <p>
          Prenons un ménage qui gagne 90 000 $ bruts par an (7 500 $ par mois), rembourse 300 $ par mois de prêt auto, et se voit proposer un taux de 4,5 % sur 25 ans.
          Le calculateur ajoute 400 $ par mois de taxes et de chauffage, une hypothèse à remplacer par les vrais montants de la propriété visée.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Taux de qualification : 4,5 % + 2 % = 6,5 % (plus élevé que 5,25 %).</li>
          <li>Plafond ABD : 39 % × 7 500 $ − 400 $ = 2 525 $ de paiement hypothécaire par mois.</li>
          <li>Plafond ATD : 44 % × 7 500 $ − 400 $ − 300 $ = 2 600 $. C&apos;est donc l&apos;ABD qui limite ici.</li>
          <li>Un paiement de 2 525 $ à 6,5 % sur 25 ans correspond à un prêt d&apos;environ 374 000 $.</li>
        </ul>
        <p>
          Avec 40 000 $ de mise de fonds, le prix maximal estimé est donc d&apos;environ 414 000 $, avant la prime d&apos;assurance SCHL.
          Ces chiffres sont des ordres de grandeur : chaque prêteur applique ses propres règles de calcul des revenus et des frais.
        </p>
      </>
    ),
  },
  {
    h2: "Ce qui change quand on vient d'arriver au Canada",
    body: (
      <>
        <p>
          Les ratios sont les mêmes pour tout le monde. Ce qui diffère pour un nouvel arrivant, c&apos;est ce que le prêteur accepte de compter dans le calcul :
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Le revenu retenu</strong> : un emploi récent, une période d&apos;essai ou un revenu gagné à l&apos;étranger ne sont pas toujours pris en compte.
            Voir <L href="/blog/hypotheque-revenu-etranger-convert">revenu étranger et hypothèque</L>.
          </li>
          <li>
            <strong>Le crédit</strong> : sans historique canadien, certains prêteurs demandent des preuves alternatives.
            Voir <L href="/blog/hypotheque-sans-historique-credit">hypothèque sans historique de crédit</L>.
          </li>
          <li>
            <strong>La mise de fonds</strong> : son origine doit être documentée, surtout si elle vient de l&apos;étranger.
            Voir <L href="/blog/transferer-mise-de-fonds-etranger-canada">transférer sa mise de fonds</L>.
          </li>
          <li>
            <strong>Le statut</strong> : permis de travail, résidence permanente ou études n&apos;ouvrent pas les mêmes programmes.
            Voir <L href="/blog/hypotheque-travailleur-temporaire-5pourcent">permis de travail temporaire</L> et{" "}
            <L href="/blog/hypotheque-nouveau-resident-permanent-guide-complet">nouveau résident permanent</L>.
          </li>
        </ul>
      </>
    ),
  },
  {
    h2: "Comment augmenter sa capacité d'emprunt",
    body: (
      <ul className="list-disc pl-6 space-y-2">
        <li>Rembourser une dette mensuelle avant la demande : chaque dollar de paiement retiré libère de la marge dans le ratio ATD.</li>
        <li>Emprunter à deux : le revenu du conjoint ou d&apos;un cosignataire s&apos;ajoute (<L href="/blog/hypotheque-cosignataire-parent-immigrant">cosignataire</L>).</li>
        <li>Allonger l&apos;amortissement quand on y a droit, ce qui baisse le paiement mais augmente les intérêts (<L href="/outils/comparateur-25-vs-30-ans">comparateur 25 ou 30 ans</L>).</li>
        <li>Augmenter la mise de fonds, ce qui réduit aussi la prime SCHL (<L href="/outils/calculateur-prime-schl">calculateur de prime SCHL</L>).</li>
      </ul>
    ),
  },
];

export const capaciteFaq: ToolGuideFaq[] = [
  {
    q: "Le calculateur de capacité d'emprunt tient-il compte du test de résistance ?",
    a: "Oui. Le paiement maximal est calculé au taux de qualification, c'est-à-dire au plus élevé entre votre taux contractuel majoré de 2 % et 5,25 %, selon la règle du Bureau du surintendant des institutions financières (BSIF).",
  },
  {
    q: "Quelle différence entre préqualification et préapprobation hypothécaire ?",
    a: "La préqualification est une estimation à partir de ce que vous déclarez, comme ce calculateur. La préapprobation est donnée par un prêteur après vérification de vos documents et de votre dossier de crédit, avec un taux réservé pour une durée limitée.",
  },
  {
    q: "Mes revenus gagnés à l'étranger comptent-ils dans ma capacité d'emprunt ?",
    a: "Cela dépend du prêteur et de la situation : la plupart retiennent surtout un revenu canadien vérifiable. Indiquez dans le calculateur le revenu que vous pouvez prouver au Canada pour obtenir une estimation prudente.",
  },
  {
    q: "Pourquoi ma banque arrive-t-elle à un montant différent ?",
    a: "Le calculateur utilise des hypothèses simples (400 $ par mois de taxes et de chauffage, limites de 39 % et 44 %). Le prêteur, lui, utilise les taxes réelles de la propriété, d'éventuels frais de copropriété, sa propre politique de calcul des revenus et votre dossier de crédit.",
  },
  {
    q: "La prime SCHL réduit-elle le montant que je peux emprunter ?",
    a: "La prime est ajoutée au prêt et augmente donc le paiement mensuel. Avec une mise de fonds inférieure à 20 %, prévoyez cette prime dans votre budget : le calculateur l'estime à partir du ratio prêt-valeur.",
  },
];

/* ------------------------------------------------------------------ */
/* Prime SCHL                                                          */
/* ------------------------------------------------------------------ */

export const primeSections: ToolGuideSection[] = [
  {
    h2: "Tableau des primes SCHL selon la mise de fonds",
    body: (
      <>
        <p>
          La prime d&apos;assurance prêt hypothécaire est un pourcentage du montant emprunté. Ce pourcentage dépend du ratio prêt-valeur,
          c&apos;est-à-dire de la part du prix financée par le prêt. Barème publié par la SCHL pour les propriétaires-occupants :
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-base">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 bg-cream font-semibold text-midnight">Ratio prêt-valeur</th>
                <th className="text-left py-2 px-3 bg-cream font-semibold text-midnight">Mise de fonds</th>
                <th className="text-left py-2 px-3 bg-cream font-semibold text-midnight">Prime</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="py-2 px-3 border-b border-gray-100">65 % ou moins</td><td className="py-2 px-3 border-b border-gray-100">35 % ou plus</td><td className="py-2 px-3 border-b border-gray-100">0,60 %</td></tr>
              <tr><td className="py-2 px-3 border-b border-gray-100">65,01 à 75 %</td><td className="py-2 px-3 border-b border-gray-100">25 % à 34,99 %</td><td className="py-2 px-3 border-b border-gray-100">1,70 %</td></tr>
              <tr><td className="py-2 px-3 border-b border-gray-100">75,01 à 80 %</td><td className="py-2 px-3 border-b border-gray-100">20 % à 24,99 %</td><td className="py-2 px-3 border-b border-gray-100">2,40 %</td></tr>
              <tr><td className="py-2 px-3 border-b border-gray-100">80,01 à 85 %</td><td className="py-2 px-3 border-b border-gray-100">15 % à 19,99 %</td><td className="py-2 px-3 border-b border-gray-100">2,80 %</td></tr>
              <tr><td className="py-2 px-3 border-b border-gray-100">85,01 à 90 %</td><td className="py-2 px-3 border-b border-gray-100">10 % à 14,99 %</td><td className="py-2 px-3 border-b border-gray-100">3,10 %</td></tr>
              <tr><td className="py-2 px-3 border-b border-gray-100">90,01 à 95 %</td><td className="py-2 px-3 border-b border-gray-100">5 % à 9,99 %</td><td className="py-2 px-3 border-b border-gray-100">4,00 %</td></tr>
              <tr><td className="py-2 px-3">90,01 à 95 %, mise de fonds non traditionnelle</td><td className="py-2 px-3">5 % à 9,99 % (empruntée, par exemple)</td><td className="py-2 px-3">4,50 %</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Avec une mise de fonds de 20 % ou plus, l&apos;assurance n&apos;est généralement pas exigée : les lignes à 0,60 %, 1,70 % et 2,40 % concernent
          surtout les prêts qu&apos;un prêteur choisit de faire assurer. Le calculateur ci-dessus couvre les mises de fonds de 5 % à 19,99 %.
        </p>
      </>
    ),
  },
  {
    h2: "Surprime de 0,20 % et taxe de vente : les deux oublis fréquents",
    body: (
      <>
        <p>
          <strong>Amortissement de plus de 25 ans.</strong> Selon la SCHL, une période d&apos;amortissement de plus de 25 ans est assujettie à une surprime de 0,20 %.
          Une prime de 4,00 % passe ainsi à 4,20 %. Voir le <L href="/blog/premier-chez-soi-schl-amortissement-30-ans-guide">guide de l&apos;amortissement sur 30 ans</L>.
        </p>
        <p>
          <strong>Taxe de vente provinciale.</strong> Au Québec, en Ontario et en Saskatchewan, la prime est assujettie à la taxe de vente provinciale.
          Cette taxe ne peut pas être ajoutée au prêt : elle se paie comptant, en général chez le notaire ou l&apos;avocat à la signature.
          Prévoyez-la dans vos <L href="/blog/frais-caches-achat-maison-immigrant-checklist">frais d&apos;achat</L>.
        </p>
      </>
    ),
  },
  {
    h2: "Exemple de calcul de la prime SCHL",
    body: (
      <>
        <p>Pour une maison de 400 000 $ achetée avec 5 % de mise de fonds (20 000 $) :</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Montant du prêt : 380 000 $, soit un ratio prêt-valeur de 95 %.</li>
          <li>Prime à 4,00 % : 15 200 $, ajoutée au prêt, qui passe à 395 200 $.</li>
          <li>Sur un amortissement de plus de 25 ans : 4,20 %, soit 15 960 $.</li>
          <li>Au Québec, en Ontario ou en Saskatchewan, la taxe de vente provinciale sur la prime s&apos;ajoute, à payer comptant.</li>
        </ul>
      </>
    ),
  },
  {
    h2: "Calcul de la prime SCHL pour un multilogement (2 à 4 logements)",
    body: (
      <>
        <p>
          Si vous occupez l&apos;un des logements d&apos;un duplex, d&apos;un triplex ou d&apos;un quadruplex, c&apos;est le barème des propriétaires-occupants ci-dessus qui s&apos;applique.
          Voir <L href="/blog/acheter-duplex-triplex-immigrant-mise-de-fonds">acheter un duplex ou un triplex</L>.
        </p>
        <p>
          Pour un petit immeuble locatif de 2 à 4 logements que vous n&apos;occupez pas, la SCHL publie un barème distinct : 1,45 % jusqu&apos;à 65 % de ratio prêt-valeur,
          2,00 % de 65,01 à 75 %, et et 2,90 % de 75,01 à 80 %. Le barème s&apos;arrête à 80 % : prévoyez au moins 20 % de mise de fonds.
          Voir <L href="/blog/immeuble-locatif-2-4-logements-schl-income-property-immigrant">immeuble locatif de 2 à 4 logements</L>.
        </p>
        <p>
          Les immeubles de 5 logements et plus relèvent des programmes multilogements de la SCHL, avec d&apos;autres règles : ce calculateur ne les couvre pas.
        </p>
      </>
    ),
  },
];

export const primeFaq: ToolGuideFaq[] = [
  {
    q: "Quand la prime SCHL est-elle obligatoire ?",
    a: "Quand la mise de fonds est inférieure à 20 % du prix d'achat, le prêt doit être assuré auprès de la SCHL ou d'un assureur privé (Sagen, Canada Guaranty). Au-delà de 20 %, l'assurance n'est généralement pas exigée.",
  },
  {
    q: "La prime SCHL peut-elle être ajoutée à l'hypothèque ?",
    a: "Oui, la prime est habituellement ajoutée au montant du prêt et remboursée avec les paiements. La taxe de vente provinciale sur la prime (Québec, Ontario, Saskatchewan) ne peut pas l'être : elle se paie comptant.",
  },
  {
    q: "Combien coûte la prime SCHL avec 5 % de mise de fonds ?",
    a: "4,00 % du montant emprunté selon le barème de la SCHL, ou 4,50 % si la mise de fonds est non traditionnelle (empruntée, par exemple). Sur un prêt de 380 000 $, cela représente 15 200 $ à 4,00 %.",
  },
  {
    q: "La prime SCHL est-elle plus chère sur 30 ans ?",
    a: "Oui. La SCHL applique une surprime de 0,20 % lorsque la période d'amortissement dépasse 25 ans.",
  },
  {
    q: "Les nouveaux arrivants paient-ils une prime différente ?",
    a: "Le barème est le même. Ce qui change, ce sont les conditions d'admissibilité (statut, revenu, crédit), selon le programme et l'assureur. Voir notre guide du programme SCHL pour nouveaux arrivants.",
  },
];

/* ------------------------------------------------------------------ */
/* Test de résistance                                                  */
/* ------------------------------------------------------------------ */

export const stressSections: ToolGuideSection[] = [
  {
    h2: "Le test de résistance hypothécaire en une phrase",
    body: (
      <>
        <p>
          Pour s&apos;assurer que vous pourrez payer si les taux montent, le prêteur vérifie vos ratios d&apos;endettement non pas à votre taux réel,
          mais au <strong>taux admissible minimal</strong> : le plus élevé entre votre taux contractuel majoré de 2 % et 5,25 %.
          C&apos;est la règle publiée par le Bureau du surintendant des institutions financières (BSIF), qui la réexamine au moins une fois par an.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Taux offert de 4,5 % : vous êtes qualifié à 6,5 %.</li>
          <li>Taux offert de 3 % : 3 % + 2 % = 5 %, inférieur au plancher, donc qualification à 5,25 %.</li>
        </ul>
      </>
    ),
  },
  {
    h2: "Que faire si vous échouez au test de résistance",
    body: (
      <ul className="list-disc pl-6 space-y-2">
        <li>Réduire vos dettes mensuelles pour faire baisser le ratio ATD (<L href="/outils/calculateur-abd-atd">calculateur ABD/ATD</L>).</li>
        <li>Viser un prix plus bas ou une mise de fonds plus élevée (<L href="/outils/calculateur-montant-empruntable">calculateur de capacité d&apos;emprunt</L>).</li>
        <li>Ajouter un coemprunteur ou un cosignataire (<L href="/blog/hypotheque-cosignataire-parent-immigrant">cosignataire</L>).</li>
        <li>Comparer les prêteurs, avec l&apos;aide d&apos;un courtier (<L href="/blog/courtier-hypothecaire-vs-banque-immigrant">courtier ou banque</L>).</li>
      </ul>
    ),
  },
];

export const stressFaq: ToolGuideFaq[] = [
  {
    q: "Quel est le taux du test de résistance hypothécaire ?",
    a: "Le plus élevé entre votre taux contractuel majoré de 2 % et 5,25 %, selon le taux admissible minimal publié par le BSIF.",
  },
  {
    q: "Le test de résistance s'applique-t-il aux nouveaux arrivants ?",
    a: "Oui, il s'applique de la même manière, quel que soit le statut d'immigration. Ce qui varie, ce sont les revenus et le crédit que le prêteur accepte de retenir.",
  },
  {
    q: "Le test de résistance réduit-il le montant que je peux emprunter ?",
    a: "Oui : comme le paiement est calculé à un taux plus élevé que votre taux réel, le montant qui respecte les limites d'endettement est plus faible. Le simulateur montre l'écart.",
  },
];
