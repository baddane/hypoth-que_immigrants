import Link from "next/link";
import InternalLink from "@/components/InternalLink";

// Rich blog content for each article, using official CMHC/SCHL data
// Each article has multiple CTAs back to /wizard + internal links + external links

const WizardCta = ({ variant = "light" }: { variant?: "light" | "dark" }) => (
  <div className={`rounded-2xl p-6 not-prose ${variant === "dark" ? "bg-midnight text-white" : "bg-gold-light border border-gold/20"}`}>
    <p className={`font-semibold text-sm mb-2 ${variant === "dark" ? "text-white" : "text-midnight"}`}>
      {variant === "dark" ? "Prêt à passer à l\u2019action ?" : "Découvrez vos options personnalisées"}
    </p>
    <p className={`text-xs mb-3 ${variant === "dark" ? "text-gray-400" : "text-gray-500"}`}>
      Notre questionnaire gratuit analyse votre situation en 5 minutes et vous envoie vos options par e-mail.
    </p>
    <Link href="/wizard" className="inline-block bg-gold text-ink px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-white hover:text-gold border border-gold transition">
      Commencer le Wizard &rarr;
    </Link>
  </div>
);

export const blogContentMap: Record<string, React.ReactNode> = {
  "transferer-hypotheque-portabilite": (
    <>
      <p>
        Vous vendez votre maison pour en acheter une autre, vous changez de ville pour un emploi, ou vous voulez simplement quitter votre prêteur au renouvellement ?
        « Transférer une hypothèque » recouvre en réalité trois opérations différentes : <strong>emporter</strong> votre prêt sur la nouvelle propriété (la transférabilité, ou portabilité),
        laisser l’acheteur <strong>reprendre</strong> votre prêt (la prise en charge), ou <strong>déplacer</strong> votre prêt chez un autre prêteur (le transfert direct).
        Ce guide explique chacune, ce qu’elle coûte, le sort de la prime d’assurance SCHL, avec un exemple chiffré et les points d’attention pour les nouveaux arrivants.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Transférer une hypothèque : la réponse courte</h2>
      <p>
        Oui, on peut souvent transférer une hypothèque, mais seulement si votre contrat le permet. Selon l’
        <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/choisir-hypotheque.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Agence de la consommation en matière financière du Canada (ACFC)</a>,
        une hypothèque transférable vous permet d’emporter votre hypothèque existante sur une nouvelle maison après la vente, et peut vous éviter une pénalité de remboursement anticipé ; c’est au prêteur qu’il faut demander si la vôtre l’est, et à quelles conditions.
        Si votre prêt est assuré par la SCHL, l’assurance elle-même peut aussi suivre, avec une remise de prime pouvant atteindre <strong>100 %</strong> si vous rachetez dans les six mois.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-base border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Opération</th>
              <th className="text-left py-2 pr-4">Ce qui se passe</th>
              <th className="text-left py-2">Pour qui</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Transférabilité (portabilité)</td><td className="pr-4">Votre taux, votre solde et vos conditions suivent sur la nouvelle propriété</td><td>Le vendeur qui rachète</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Prise en charge</td><td className="pr-4">L’acheteur reprend votre prêt et vos paiements restants</td><td>L’acheteur de votre maison</td></tr>
            <tr><td className="py-2 pr-4">Transfert direct chez un autre prêteur</td><td className="pr-4">Même maison, même solde, nouveau prêteur, en général au renouvellement</td><td>Le propriétaire qui reste</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-extrabold text-midnight">La transférabilité : emporter son prêt sur la nouvelle maison</h2>
      <p>
        La transférabilité sert surtout quand vous êtes au milieu d’un terme fixe avantageux. Sans elle, vendre la maison oblige à rembourser le prêt avant l’échéance, et l’ACFC rappelle que vous pourriez alors devoir au prêteur « des milliers de dollars en frais de pénalité ».
        Avec elle, le contrat continue sur la nouvelle propriété : vous évitez la résiliation, et le taux obtenu il y a deux ou trois ans vous suit.
      </p>
      <p>Trois situations se présentent, selon le prix de la nouvelle maison :</p>
      <ul className="space-y-2">
        <li><strong>Le prêt nécessaire est égal au solde actuel.</strong> C’est le cas le plus simple : le prêt est reporté tel quel.</li>
        <li><strong>Il vous faut emprunter davantage.</strong> Le prêteur ajoute un montant au taux du jour et calcule un taux combiné (on parle aussi de taux mixte) sur l’ensemble. Ce montant supplémentaire suppose une nouvelle approbation : revenus, crédit et ratios sont réexaminés.</li>
        <li><strong>La nouvelle maison coûte moins cher que votre solde.</strong> L’ACFC prévient que vous pourriez encore devoir une pénalité sur la partie remboursée.</li>
      </ul>
      <p>
        Les délais pour acheter après la vente, la façon de calculer le taux combiné et les frais d’administration varient d’un prêteur à l’autre et figurent dans votre contrat. Demandez-les <strong>par écrit</strong> avant de mettre la maison en vente, pas après.
        Une précision importante : l’ACFC indique que le taux variable et la marge de crédit hypothécaire ne permettent pas la prise en charge ; pour la transférabilité, seule votre convention de prêt fait foi.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Transférer la prime d’assurance SCHL</h2>
      <p>
        Si vous avez acheté avec moins de 20 % de mise de fonds, votre prêt est probablement assuré, et vous avez payé une prime parfois supérieure à 10 000 $. Le produit
        <a href="https://www.cmhc-schl.gc.ca/professionnels/financement-de-projets-et-financement-hypothecaire/assurance-pret-hypothecaire/aph-po-et-petits-immeubles-locatifs/schl-transferabilite" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline"> SCHL Transférabilité</a> permet de reporter cette assurance sur la nouvelle propriété plutôt que d’en payer une seconde en entier.
        Les conditions publiées par la SCHL :
      </p>
      <ul className="space-y-2">
        <li>le prêt initial est assuré par la SCHL et au moins un emprunteur du nouveau prêt figurait sur le prêt initial ;</li>
        <li>l’ancienne propriété est vendue et le nouveau prêt finance l’achat de la nouvelle, située au Canada et habitable à l’année ;</li>
        <li>la demande parvient à la SCHL <strong>dans les six mois</strong> suivant la date de clôture de la vente ;</li>
        <li>le prêt initial est en règle, sans arriérés, et la nouvelle propriété a le même usage (occupée par le propriétaire, ou louée) ;</li>
        <li>l’avantage n’est pas offert si le prêt assuré a été pris en charge par un tiers.</li>
      </ul>
      <p>La SCHL distingue deux cas :</p>
      <ul className="space-y-2">
        <li><strong>Transfert simple</strong> : nouveau prêt égal ou inférieur au solde, ratio prêt-valeur (RPV) égal ou inférieur, amortissement au plus égal à celui qui reste. <strong>Aucune prime</strong> n’est exigée.</li>
        <li><strong>Transfert avec augmentation</strong> : seul l’écart est facturé. Dans l’exemple de la SCHL, un RPV qui augmente de 4 points sur une maison de 475 000 $ donne 19 000 $ ; à un taux de prime de 6,30 % sur le montant additionnel, la prime due est de 1 197 $.</li>
      </ul>
      <p>
        Quand le transfert intervient dans les deux ans suivant la clôture initiale, la SCHL accorde en plus une <strong>remise sur la prime déjà payée</strong> :
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-base border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Délai depuis la clôture du prêt initial</th>
              <th className="text-left py-2">Remise sur la prime payée</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Jusqu’à 6 mois</td><td>100 %</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Jusqu’à 12 mois</td><td>50 %</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Jusqu’à 24 mois</td><td>25 %</td></tr>
            <tr><td className="py-2 pr-4">Après 24 mois</td><td>Transfert possible, sans remise</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        L’exemple de la SCHL : un acheteur a payé 11 857,50 $ de prime il y a huit mois. Son nouveau prêt de 450 000 $, au taux de prime de 3,10 %, coûterait 13 950 $ ; la remise de 50 % (5 928,75 $) ramène la prime exigible à <strong>8 021,25 $</strong>.
        Pour estimer votre propre prime, utilisez le <a href="/outils/calculateur-prime-schl" className="text-gold hover:underline font-semibold">calculateur de prime SCHL</a>, et voyez le barème complet dans notre guide des <InternalLink slug="assurance-hypothecaire-schl-primes-guide-2026">primes d’assurance SCHL</InternalLink>.
        Si votre prêt est assuré par Sagen ou Canada Guaranty, renseignez-vous auprès de votre prêteur : les règles ci-dessus sont celles de la SCHL.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Exemple chiffré : transférer ou résilier ?</h2>
      <p>
        Prenons un cas <strong>hypothétique</strong>. Il vous reste 3 ans sur un terme fixe à 3,49 %, avec un solde de 300 000 $. Vous achetez une maison de 500 000 $ et avez besoin de 400 000 $.
        Le taux du jour sur un terme équivalent est de 4,29 %. Calcul sur 25 ans, capitalisation semestrielle d’usage au Canada.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-base border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Sur les 3 ans restants</th>
              <th className="text-left py-2 pr-4">Transfert avec taux combiné ≈ 3,69 %</th>
              <th className="text-left py-2">Résiliation + nouveau prêt à 4,29 %</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Paiement mensuel</td><td className="pr-4">≈ 2 037 $</td><td>≈ 2 167 $</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Intérêts payés en 3 ans</td><td className="pr-4">≈ 42 300 $</td><td>≈ 49 300 $</td></tr>
            <tr><td className="py-2 pr-4">Pénalité de résiliation</td><td className="pr-4">Aucune</td><td>Au moins 2 617,50 $ (3 mois d’intérêts), souvent plus</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le taux combiné est ici une moyenne pondérée (300 000 $ à 3,49 % et 100 000 $ à 4,29 %) ; chaque prêteur a sa propre méthode, ce chiffre donne un ordre de grandeur.
        Dans cet exemple, le transfert économise environ <strong>7 000 $ d’intérêts</strong> et évite une pénalité d’au moins 2 600 $. Sur un taux fixe, l’ACFC explique que la pénalité est habituellement le plus élevé de trois mois d’intérêts et du différentiel de taux d’intérêt (DTI), qui peut être bien plus lourd :
        son propre exemple aboutit à 12 000 $ sur un solde de 200 000 $. Voir notre guide de la <InternalLink slug="penalite-remboursement-anticipe-hypotheque-ird-immigrant">pénalité de remboursement anticipé</InternalLink>.
      </p>
      <p>
        L’inverse est aussi vrai : quand les taux ont baissé depuis la signature, votre ancien taux peut être plus élevé que celui du marché. Le transfert garde alors un taux défavorable, et la pénalité (souvent calculée au DTI) est elle aussi élevée. Faites calculer les deux scénarios par écrit.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">La prise en charge : quand l’acheteur reprend votre prêt</h2>
      <p>
        Avec une hypothèque à option de prise en charge, l’acheteur de votre maison reprend le solde, le taux et les paiements restants. Selon l’ACFC, cette option est habituellement disponible avec la plupart des hypothèques à taux fixe, mais <strong>pas</strong> avec les taux variables ni les marges de crédit hypothécaires.
        L’acheteur doit être approuvé par le prêteur, qui peut facturer des frais. Point souvent ignoré : dans certaines provinces, le vendeur peut rester personnellement responsable du prêt si l’acheteur ne paie plus. Demandez au prêteur une libération écrite.
      </p>
      <p>
        Côté acheteur, reprendre un prêt à 3,49 % quand le marché est à 4,29 % peut être intéressant, mais le solde repris couvre rarement tout le prix : la différence se paie en mise de fonds ou par un second financement.
        Et rappelez-vous que la SCHL n’offre pas la remise de prime de transférabilité sur un prêt qui a été pris en charge.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Changer de prêteur sans déménager : le transfert direct</h2>
      <p>
        Le troisième sens de « transférer » : vous gardez la maison, mais vous déplacez le prêt chez un prêteur qui offre un meilleur taux, en général à l’échéance du terme pour éviter toute pénalité.
        La page de l’ACFC sur le <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/renouveler-hypotheque.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">renouvellement</a> liste les frais possibles :
      </p>
      <ul className="space-y-2">
        <li>frais de transfert ou de cession facturés par le prêteur actuel ;</li>
        <li>frais de quittance de l’ancienne hypothèque et d’enregistrement de la nouvelle, évaluation de la propriété, frais d’avocat ou de notaire ;</li>
        <li>une nouvelle prime d’assurance si vous augmentez le montant ou prolongez l’amortissement.</li>
      </ul>
      <p>
        L’ACFC conseille de demander au nouveau prêteur s’il paie une partie ou la totalité de ces frais ; c’est fréquent dans les offres de transfert, mais jamais garanti.
        Bonne nouvelle pour les prêts non assurés : le <a href="https://www.osfi-bsif.gc.ca/fr/surveillance/institutions-financieres/banques/taux-admissible-minimal-pour-prets-hypothecaires-non-assures" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">BSIF</a> indique qu’il ne s’attend pas à ce que les prêteurs appliquent le taux admissible minimal (le <a href="/outils/simulateur-stress-test" className="text-gold hover:underline font-semibold">test de résistance</a>) à un transfert direct au renouvellement,
        à condition que ni le montant ni l’amortissement n’augmentent. Le nouveau prêteur garde néanmoins ses propres critères d’approbation.
        Pour une banque sous réglementation fédérale, l’avis de renouvellement doit vous parvenir au moins 21 jours avant la fin du terme : commencez à comparer bien avant. Notre guide du <InternalLink slug="renouvellement-hypothecaire-guide-eviter-choc-paiement">renouvellement hypothécaire</InternalLink> détaille le calendrier, et celui sur le <InternalLink slug="hypotheque-refinancement-renouvellement-immigrant">refinancement</InternalLink> couvre le cas où vous voulez emprunter davantage.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Nouveaux arrivants : les points d’attention</h2>
      <ul className="space-y-2">
        <li><strong>Mutation ou nouvel emploi dans une autre province.</strong> La transférabilité SCHL exige une propriété au Canada et le même usage : si vous gardez l’ancienne maison pour la louer, ce n’est plus un transfert, c’est un deuxième financement.</li>
        <li><strong>Prêt obtenu avec un programme pour nouveaux arrivants.</strong> Le montant supplémentaire d’un transfert est réévalué avec votre situation d’aujourd’hui (statut, revenus, crédit). Un historique de crédit canadien plus long joue en votre faveur ; voir le <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">programme SCHL pour nouveaux arrivants</InternalLink>.</li>
        <li><strong>Résident temporaire qui rachète.</strong> Acheter la nouvelle propriété reste soumis aux règles sur l’achat par des non-Canadiens : vérifiez votre situation dans notre guide de l’<InternalLink slug="interdiction-achat-non-canadien-exemptions-2027">interdiction d’achat et ses exemptions</InternalLink> avant de vendre.</li>
        <li><strong>Couple dont un seul conjoint rachète.</strong> La SCHL exige qu’au moins un emprunteur du nouveau prêt figure sur l’ancien ; si tous n’y figurent pas, l’avantage est attribué au premier qui le demande.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Questions fréquentes : transférer une hypothèque</h2>
      <p><strong>Comment savoir si mon hypothèque est transférable ?</strong><br />
        Lisez votre convention de prêt et demandez à votre prêteur, par écrit, s’il accepte le transfert, dans quel délai entre la vente et l’achat, et comment il calcule le taux combiné. L’ACFC renvoie systématiquement à cette vérification auprès du prêteur.</p>
      <p><strong>Quel est le délai pour transférer la prime SCHL ?</strong><br />
        La demande doit être reçue par la SCHL dans les six mois suivant la clôture de la vente de la propriété initiale. La remise sur la prime déjà payée dépend, elle, du temps écoulé depuis la clôture du prêt initial : 100 % jusqu’à 6 mois, 50 % jusqu’à 12 mois, 25 % jusqu’à 24 mois.</p>
      <p><strong>Peut-on transférer une hypothèque à taux variable ?</strong><br />
        L’ACFC précise que la prise en charge n’est pas offerte avec les taux variables ni les marges de crédit hypothécaires. Pour la transférabilité, tout dépend de votre contrat : certaines conventions la permettent, d’autres non.</p>
      <p><strong>Faut-il repasser le test de résistance pour transférer son hypothèque chez un autre prêteur ?</strong><br />
        Pour un prêt non assuré, le BSIF n’attend pas des prêteurs qu’ils appliquent le taux admissible minimal à un transfert direct au renouvellement sans hausse du montant ni de l’amortissement. Si vous empruntez davantage, la qualification complète revient.</p>
      <p><strong>Qui paie les frais quand on change de prêteur ?</strong><br />
        En principe vous : quittance, enregistrement, évaluation, notaire ou avocat, et frais du prêteur actuel. L’ACFC recommande de demander au nouveau prêteur d’en prendre une partie ou la totalité à sa charge.</p>
      <p><strong>Transférer son hypothèque évite-t-il toute pénalité ?</strong><br />
        Pas toujours. Si la nouvelle maison exige un prêt plus petit que votre solde, l’ACFC indique qu’une pénalité peut rester due sur la partie remboursée. Des frais d’administration peuvent aussi s’appliquer.</p>

      <p>
        Avant de vendre, faites le point sur ce que vous pourrez emprunter pour la prochaine maison : le <a href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de montant empruntable</a> applique les ratios ABD 39 % / ATD 44 %,
        et le <a href="/wizard" className="text-gold hover:underline font-semibold">questionnaire gratuit</a> analyse votre situation et vous envoie un diagnostic par e-mail.
      </p>

      <p className="text-base text-gray-500">
        Sources consultées le 19 décembre 2026 : SCHL, « SCHL Transférabilité » (page et fiche produit) ; ACFC, « Choisir la bonne hypothèque », « Renouveler votre hypothèque », « Résilier votre hypothèque » et « Frais hypothécaires : pénalités pour remboursements anticipés » (pages modifiées le 15 octobre 2025) ;
        BSIF, « Taux admissible minimal pour les prêts hypothécaires non assurés » (page modifiée le 29 janvier 2026). Les taux de l’exemple chiffré sont hypothétiques et donnent des ordres de grandeur.
        Ce guide est informatif et ne remplace pas l’analyse d’un prêteur ou d’un courtier.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "hypotheque-professionnel-reglemente-medecin-infirmiere-ingenieur-immigrant": (
    <>
      <p>
        Vous &ecirc;tes m&eacute;decin, infirmi&egrave;re, pharmacien, dentiste ou ing&eacute;nieur form&eacute; &agrave; l&rsquo;&eacute;tranger&nbsp;? Votre potentiel de revenu au Canada est &eacute;lev&eacute;, mais les premiers mois ressemblent souvent &agrave; un parcours d&rsquo;obstacles&nbsp;: reconnaissance du dipl&ocirc;me, examens de l&rsquo;ordre professionnel, stage ou pratique supervis&eacute;e, premier emploi &agrave; salaire r&eacute;duit. Pour un pr&ecirc;teur, ce qui compte n&rsquo;est pas votre titre, mais <strong>la stabilit&eacute; et la v&eacute;rifiabilit&eacute; de votre revenu aujourd&rsquo;hui</strong>. Bonne nouvelle&nbsp;: plusieurs banques ont des programmes pens&eacute;s pour les professions r&eacute;glement&eacute;es. Voici comment en tirer parti.
      </p>

      <h2>Ce que les pr&ecirc;teurs entendent par &laquo;&nbsp;professionnel&nbsp;&raquo;</h2>
      <p>
        Les grandes banques canadiennes (et certaines caisses) offrent des <strong>programmes pour professionnels</strong> destin&eacute;s aux membres de professions encadr&eacute;es par un ordre ou un coll&egrave;ge&nbsp;: m&eacute;decins, dentistes, pharmaciens, optom&eacute;tristes, v&eacute;t&eacute;rinaires, avocats, comptables professionnels agr&eacute;&eacute;s, et souvent ing&eacute;nieurs, architectes ou infirmi&egrave;res praticiennes. La liste exacte varie d&rsquo;un pr&ecirc;teur &agrave; l&rsquo;autre. Les avantages possibles&nbsp;:
      </p>
      <ul>
        <li><strong>Revenu futur pris en compte</strong>&nbsp;: un contrat de travail sign&eacute; ou une lettre d&rsquo;offre peut suffire, m&ecirc;me si l&rsquo;emploi commence dans quelques semaines.</li>
        <li><strong>Exigence d&rsquo;anciennet&eacute; assouplie</strong>&nbsp;: pas toujours besoin des deux ans d&rsquo;historique demand&eacute;s aux autres salari&eacute;s.</li>
        <li><strong>Marges de cr&eacute;dit professionnelles</strong> &agrave; taux r&eacute;duit, utiles pour l&rsquo;installation ou l&rsquo;achat d&rsquo;une clinique (attention toutefois &agrave; leur effet sur votre ratio ATD).</li>
        <li><strong>Remises en argent ou rabais de taux</strong> dans certains cas.</li>
      </ul>
      <p>
        Ces programmes ne contournent pas les r&egrave;gles f&eacute;d&eacute;rales&nbsp;: vous devez toujours r&eacute;ussir le <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">test de r&eacute;sistance</InternalLink> et respecter les ratios ABD/ATD. Avec moins de 20&nbsp;% de mise de fonds, le pr&ecirc;t doit &ecirc;tre assur&eacute; par la SCHL, Sagen ou Canada Guaranty, selon leurs propres crit&egrave;res.
      </p>

      <h2>Le permis d&rsquo;exercice&nbsp;: votre document le plus important</h2>
      <p>
        Pour un professionnel form&eacute; &agrave; l&rsquo;&eacute;tranger, le statut aupr&egrave;s de l&rsquo;ordre professionnel provincial change tout. Le pr&ecirc;teur voudra savoir si vous pouvez <strong>exercer et facturer</strong> l&eacute;galement dans la province o&ugrave; vous achetez.
      </p>
      <table>
        <thead>
          <tr>
            <th>Situation</th>
            <th>Lecture du pr&ecirc;teur</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Permis complet / inscription au tableau</strong></td><td>Dossier le plus solide&nbsp;: acc&egrave;s aux programmes professionnels si le revenu est document&eacute;.</td></tr>
          <tr><td><strong>Permis restrictif, temporaire ou conditionnel</strong> (pratique supervis&eacute;e, permis restrictif au Qu&eacute;bec, etc.)</td><td>Souvent accept&eacute; si l&rsquo;emploi est permanent et le contrat clair&nbsp;; le pr&ecirc;teur v&eacute;rifiera la date d&rsquo;expiration et les conditions.</td></tr>
          <tr><td><strong>En cours d&rsquo;&eacute;valuation, examens &agrave; passer</strong></td><td>Le revenu futur n&rsquo;est g&eacute;n&eacute;ralement pas retenu. Seul votre emploi actuel (m&ecirc;me hors profession) compte.</td></tr>
          <tr><td><strong>Stage, r&eacute;sidence m&eacute;dicale ou programme d&rsquo;int&eacute;gration</strong></td><td>Certains programmes pour m&eacute;decins r&eacute;sidents existent&nbsp;; ailleurs, seul le salaire de stage est retenu.</td></tr>
        </tbody>
      </table>
      <p>
        Au Qu&eacute;bec, par exemple, le <a href="https://www.cmq.org" target="_blank" rel="noopener noreferrer">Coll&egrave;ge des m&eacute;decins du Qu&eacute;bec</a>, l&rsquo;<a href="https://www.oiiq.org" target="_blank" rel="noopener noreferrer">OIIQ</a> (infirmi&egrave;res) et l&rsquo;<a href="https://www.oiq.qc.ca" target="_blank" rel="noopener noreferrer">Ordre des ing&eacute;nieurs du Qu&eacute;bec</a> d&eacute;livrent des permis dont les conditions figurent sur leur registre public. Joignez une <strong>attestation d&rsquo;inscription</strong> r&eacute;cente &agrave; votre dossier hypoth&eacute;caire&nbsp;: c&rsquo;est la premi&egrave;re chose qu&rsquo;un analyste v&eacute;rifie.
      </p>

      <WizardCta />

      <h2>Revenu&nbsp;: salari&eacute;, contractuel ou incorpor&eacute;&nbsp;?</h2>
      <p>
        Le mode de r&eacute;mun&eacute;ration compte autant que le montant. Trois cas fr&eacute;quents chez les professionnels immigrants&nbsp;:
      </p>
      <ul>
        <li><strong>Salari&eacute; (h&ocirc;pital, CISSS, firme d&rsquo;ing&eacute;nierie)</strong>&nbsp;: le cas le plus simple. Lettre d&rsquo;emploi, talons de paie et fin de la p&eacute;riode de probation id&eacute;alement. Les infirmi&egrave;res avec un poste permanent &agrave; temps plein ont g&eacute;n&eacute;ralement un dossier tr&egrave;s bien per&ccedil;u.</li>
        <li><strong>Paiement &agrave; l&rsquo;acte ou contrat de services</strong> (m&eacute;decins, consultants)&nbsp;: plusieurs programmes acceptent un contrat avec la r&eacute;gie ou l&rsquo;&eacute;tablissement, mais d&rsquo;autres pr&ecirc;teurs exigent l&rsquo;historique fiscal normalement demand&eacute; aux <InternalLink slug="hypotheque-travailleur-autonome-freelance">travailleurs autonomes</InternalLink>.</li>
        <li><strong>Soci&eacute;t&eacute; professionnelle incorpor&eacute;e</strong>&nbsp;: votre revenu personnel (salaire et dividendes) peut &ecirc;tre bas pour des raisons fiscales. Certains pr&ecirc;teurs ajoutent les b&eacute;n&eacute;fices non r&eacute;partis&nbsp;; pr&eacute;voyez les &eacute;tats financiers de la soci&eacute;t&eacute;.</li>
      </ul>
      <p>
        Votre revenu gagn&eacute; &agrave; l&rsquo;&eacute;tranger n&rsquo;est habituellement pas retenu pour qualifier un pr&ecirc;t canadien, mais il peut expliquer l&rsquo;origine de votre &eacute;pargne. Voir notre guide sur le <InternalLink slug="hypotheque-revenu-etranger-convert">revenu &eacute;tranger</InternalLink>.
      </p>

      <h2>Statut d&rsquo;immigration et cr&eacute;dit&nbsp;: les r&egrave;gles g&eacute;n&eacute;rales s&rsquo;appliquent</h2>
      <p>
        &Ecirc;tre professionnel ne dispense pas des exigences li&eacute;es au statut&nbsp;:
      </p>
      <ul>
        <li><strong>R&eacute;sident permanent</strong>&nbsp;: acc&egrave;s le plus large, y compris aux programmes pour <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">nouveaux arrivants</InternalLink> si vous &ecirc;tes au pays depuis peu.</li>
        <li><strong>Permis de travail</strong> (y compris m&eacute;decins et infirmi&egrave;res recrut&eacute;s &agrave; l&rsquo;international)&nbsp;: possible avec 5 &agrave; 10&nbsp;% de mise de fonds selon le pr&ecirc;teur et l&rsquo;assureur, &agrave; condition de respecter les exemptions de la <InternalLink slug="interdiction-achat-non-canadien-exemptions-2027">loi sur l&rsquo;interdiction d&rsquo;achat par des non-Canadiens</InternalLink>. Voir le guide <InternalLink slug="hypotheque-permis-travail-ouvert">permis de travail</InternalLink>.</li>
        <li><strong>Cr&eacute;dit</strong>&nbsp;: un historique canadien mince est fr&eacute;quent. Ouvrez une carte de cr&eacute;dit d&egrave;s l&rsquo;arriv&eacute;e et &eacute;vitez d&rsquo;encha&icirc;ner les demandes. Le guide <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construire son cr&eacute;dit en 6 mois</InternalLink> d&eacute;taille la m&eacute;thode.</li>
      </ul>

      <WizardCta variant="dark" />

      <h2>Les erreurs &agrave; &eacute;viter</h2>
      <ul>
        <li><strong>Acheter trop t&ocirc;t, avec un revenu de transition</strong>&nbsp;: attendez d&rsquo;avoir le permis et le contrat d&eacute;finitif si possible, plut&ocirc;t que de vous qualifier sur un salaire de pr&eacute;pos&eacute; ou de technicien.</li>
        <li><strong>S&rsquo;endetter pour l&rsquo;installation</strong>&nbsp;: une voiture neuve ou une grosse marge professionnelle avant l&rsquo;achat peut faire &eacute;chouer le ratio ATD.</li>
        <li><strong>Accepter la premi&egrave;re offre &laquo;&nbsp;professionnelle&nbsp;&raquo;</strong>&nbsp;: les conditions varient beaucoup. Un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire</InternalLink> peut comparer plusieurs programmes.</li>
        <li><strong>Ignorer la mobilit&eacute;</strong>&nbsp;: un permis restrictif li&eacute; &agrave; un &eacute;tablissement ou une r&eacute;gion peut vous obliger &agrave; rester sur place. Choisissez un pr&ecirc;t <InternalLink slug="penalite-remboursement-anticipe-hypotheque-ird-immigrant">transf&eacute;rable</InternalLink> si un d&eacute;m&eacute;nagement est probable.</li>
      </ul>

      <h2>&Agrave; retenir</h2>
      <ul>
        <li>Les programmes professionnels reconnaissent un revenu futur, mais seulement si votre <strong>permis d&rsquo;exercice</strong> et votre <strong>contrat</strong> sont en r&egrave;gle.</li>
        <li>Pr&eacute;parez&nbsp;: attestation de l&rsquo;ordre, contrat ou lettre d&rsquo;offre, talons de paie, preuve de mise de fonds et de son origine.</li>
        <li>Les r&egrave;gles du test de r&eacute;sistance, de l&rsquo;assurance hypoth&eacute;caire et de votre statut d&rsquo;immigration s&rsquo;appliquent toujours.</li>
        <li>Obtenez une <InternalLink slug="preapprobation-hypotheque-immigrant">pr&eacute;approbation</InternalLink> d&egrave;s que votre permis est d&eacute;livr&eacute; pour conna&icirc;tre votre budget r&eacute;el.</li>
      </ul>
      <p>
        Sources officielles&nbsp;: <a href="https://www.cmhc-schl.gc.ca/consommateurs/acheter-une-maison" target="_blank" rel="noopener noreferrer">SCHL &ndash; Acheter une maison</a>, <a href="https://www.canada.ca/fr/immigration-refugies-citoyennete/services/travailler-canada/professions-reglementees.html" target="_blank" rel="noopener noreferrer">IRCC &ndash; Professions r&eacute;glement&eacute;es au Canada</a> et <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques.html" target="_blank" rel="noopener noreferrer">ACFC &ndash; Hypoth&egrave;ques</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "acheter-maison-neuve-sur-plan-preconstruction-immigrant": (
    <>
      <p>
        Une maison ou un condo neuf achet&eacute; &laquo;&nbsp;sur plan&nbsp;&raquo; s&eacute;duit beaucoup de nouveaux arrivants&nbsp;: aucune r&eacute;novation &agrave; pr&eacute;voir, des garanties de construction, parfois un <InternalLink slug="rabais-tps-premier-acheteur-maison-neuve-2026-immigrant">rabais de TPS pour premiers acheteurs</InternalLink> et surtout du temps pour &eacute;pargner pendant les travaux. Mais entre la signature et la remise des cl&eacute;s, il peut s&rsquo;&eacute;couler <strong>un &agrave; quatre ans</strong>. Votre emploi, votre statut d&rsquo;immigration et les taux peuvent changer entre-temps &mdash; et c&rsquo;est &agrave; la livraison que le pr&ecirc;teur prend sa d&eacute;cision finale. Voici comment s&eacute;curiser votre projet.
      </p>

      <h2>Comment fonctionne un achat en pr&eacute;construction</h2>
      <p>
        Vous signez une convention d&rsquo;achat avec un constructeur pour une unit&eacute; qui n&rsquo;existe pas encore. Le prix est fix&eacute; aujourd&rsquo;hui, mais le pr&ecirc;t hypoth&eacute;caire ne sera d&eacute;bours&eacute; qu&rsquo;&agrave; la <strong>prise de possession</strong> (ou &agrave; l&rsquo;enregistrement du condo). Entre les deux, vous versez des <strong>d&eacute;p&ocirc;ts</strong> directement au constructeur ou &agrave; son fiduciaire.
      </p>
      <ul>
        <li><strong>Maison individuelle ou en rang&eacute;e</strong>&nbsp;: d&eacute;p&ocirc;ts souvent plus modestes, livraison en 12 &agrave; 24 mois.</li>
        <li><strong>Condo en tour</strong>&nbsp;: d&eacute;p&ocirc;ts fr&eacute;quemment de 15 &agrave; 20&nbsp;% du prix, &eacute;chelonn&eacute;s sur un ou deux ans, livraison en 3 &agrave; 5 ans dans les grands march&eacute;s comme Toronto ou Vancouver.</li>
        <li><strong>Occupation interm&eacute;diaire</strong> (Ontario)&nbsp;: dans un condo, vous pouvez emm&eacute;nager avant l&rsquo;enregistrement de l&rsquo;immeuble et payer des &laquo;&nbsp;frais d&rsquo;occupation&nbsp;&raquo; sans b&acirc;tir d&rsquo;&eacute;quit&eacute;, parfois pendant plusieurs mois.</li>
      </ul>
      <p>
        Ces d&eacute;p&ocirc;ts comptent dans votre mise de fonds. Ils doivent donc provenir de <InternalLink slug="transferer-mise-de-fonds-etranger-canada">sources document&eacute;es</InternalLink>&nbsp;: gardez chaque relev&eacute; et chaque re&ccedil;u, car le pr&ecirc;teur v&eacute;rifiera l&rsquo;origine des fonds au moment de l&rsquo;approbation finale.
      </p>

      <h2>Le vrai risque&nbsp;: la requalification &agrave; la livraison</h2>
      <p>
        Une pr&eacute;approbation est g&eacute;n&eacute;ralement valide de 90 &agrave; 120 jours. Pour un projet livr&eacute; dans deux ans, elle ne garantit rien&nbsp;: le pr&ecirc;teur r&eacute;examinera <strong>tout votre dossier</strong> quelques mois avant la prise de possession. Les points qui font d&eacute;railler les dossiers de nouveaux arrivants&nbsp;:
      </p>
      <ul>
        <li><strong>Permis de travail qui expire</strong> avant ou peu apr&egrave;s la livraison, sans renouvellement ou r&eacute;sidence permanente en vue. Planifiez votre d&eacute;marche de <InternalLink slug="hypotheque-nouveau-resident-permanent-guide-complet">r&eacute;sidence permanente</InternalLink> en fonction de la date de livraison pr&eacute;vue.</li>
        <li><strong>Changement d&rsquo;emploi</strong>&nbsp;: une nouvelle p&eacute;riode d&rsquo;essai ou un passage au <InternalLink slug="hypotheque-travailleur-autonome-freelance">travail autonome</InternalLink> peut rendre le revenu non admissible temporairement.</li>
        <li><strong>Hausse des taux</strong>&nbsp;: le <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">test de r&eacute;sistance</InternalLink> sera calcul&eacute; avec les taux en vigueur &agrave; la livraison, pas ceux du jour de la signature.</li>
        <li><strong>Nouvelles dettes</strong>&nbsp;: un pr&ecirc;t auto ou des achats de meubles &agrave; cr&eacute;dit avant la livraison font grimper votre ratio ATD.</li>
        <li><strong>&Eacute;valuation inf&eacute;rieure au prix</strong>&nbsp;: si le march&eacute; recule, le pr&ecirc;teur finance selon la valeur &eacute;valu&eacute;e. La diff&eacute;rence sort de votre poche, en plus de la mise de fonds.</li>
      </ul>
      <p>
        Si vous ne pouvez pas conclure, le constructeur peut conserver vos d&eacute;p&ocirc;ts et, selon le contrat, vous poursuivre pour la perte subie. C&rsquo;est pourquoi il faut b&acirc;tir une <strong>marge de s&eacute;curit&eacute;</strong> d&egrave;s la signature.
      </p>

      <WizardCta />

      <h2>Financer une pr&eacute;construction&nbsp;: les options</h2>
      <ul>
        <li><strong>Garantie de taux prolong&eacute;e</strong>&nbsp;: certains pr&ecirc;teurs offrent des garanties de taux sur de longues p&eacute;riodes pour les constructions neuves, souvent avec un taux l&eacute;g&egrave;rement plus &eacute;lev&eacute;. Comparez avec un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire</InternalLink>.</li>
        <li><strong>Pr&ecirc;teur partenaire du constructeur</strong>&nbsp;: pratique et parfois assorti d&rsquo;incitatifs, mais rien ne vous oblige &agrave; l&rsquo;accepter. Faites jouer la concurrence.</li>
        <li><strong>Pr&ecirc;t &agrave; la construction (d&eacute;caissements progressifs)</strong>&nbsp;: si vous faites b&acirc;tir sur votre propre terrain, le pr&ecirc;t est vers&eacute; par &eacute;tapes selon l&rsquo;avancement des travaux. Les exigences sont plus strictes et les int&eacute;r&ecirc;ts courent pendant la construction.</li>
        <li><strong>Amortissement de 30 ans</strong>&nbsp;: depuis d&eacute;cembre 2024, les pr&ecirc;ts assur&eacute;s pour l&rsquo;achat d&rsquo;une construction neuve peuvent &ecirc;tre amortis sur 30 ans, ce qui r&eacute;duit le paiement. Voir notre guide <InternalLink slug="premier-chez-soi-schl-amortissement-30-ans-guide">amortissement 30 ans</InternalLink>.</li>
      </ul>
      <p>
        Avec une mise de fonds inf&eacute;rieure &agrave; 20&nbsp;%, le pr&ecirc;t devra &ecirc;tre assur&eacute; (SCHL, Sagen ou Canada Guaranty). Assurez-vous que votre statut et votre historique de cr&eacute;dit correspondent aux crit&egrave;res de l&rsquo;assureur <em>au moment de la livraison</em>.
      </p>

      <h2>Les garanties des maisons neuves selon la province</h2>
      <p>
        Chaque province encadre les constructions neuves, et ces programmes prot&egrave;gent aussi une partie de vos d&eacute;p&ocirc;ts si le constructeur fait faillite&nbsp;&mdash; jusqu&rsquo;&agrave; un plafond qu&rsquo;il faut v&eacute;rifier avant de signer.
      </p>
      <table>
        <thead>
          <tr>
            <th>Province</th>
            <th>Programme</th>
            <th>Points cl&eacute;s</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Qu&eacute;bec</strong></td><td>Garantie de construction r&eacute;sidentielle (GCR)</td><td>Obligatoire pour les maisons neuves et la plupart des copropri&eacute;t&eacute;s&nbsp;; couvre acomptes, parach&egrave;vement, vices et malfa&ccedil;ons.</td></tr>
          <tr><td><strong>Ontario</strong></td><td>Tarion</td><td>Garanties de 1, 2 et 7 ans&nbsp;; protection des d&eacute;p&ocirc;ts plafonn&eacute;e et indemnisation pour retards de livraison.</td></tr>
          <tr><td><strong>Colombie-Britannique</strong></td><td>BC Housing (garantie 2-5-10)</td><td>2 ans mat&eacute;riaux et main-d&rsquo;&oelig;uvre, 5 ans enveloppe du b&acirc;timent, 10 ans structure.</td></tr>
          <tr><td><strong>Alberta</strong></td><td>New Home Warranty (1-2-5-10)</td><td>1 an mat&eacute;riaux et main-d&rsquo;&oelig;uvre, 2 ans syst&egrave;mes, 5 ans enveloppe, 10 ans structure.</td></tr>
        </tbody>
      </table>
      <p>
        Avant de signer, v&eacute;rifiez que le constructeur est <strong>accr&eacute;dit&eacute; ou titulaire d&rsquo;une licence</strong> aupr&egrave;s de l&rsquo;organisme provincial et consultez son historique de r&eacute;clamations. M&ecirc;me pour du neuf, une inspection ind&eacute;pendante avant la r&eacute;ception des travaux reste recommand&eacute;e&nbsp;: voir notre guide sur l&rsquo;<InternalLink slug="offre-achat-conditions-inspection-preachat-immigrant">inspection pr&eacute;achat</InternalLink>.
      </p>

      <h2>Les frais qui surprennent &agrave; la cl&ocirc;ture</h2>
      <p>
        Le prix affich&eacute; n&rsquo;est presque jamais le montant final. Les conventions de pr&eacute;construction pr&eacute;voient souvent des <strong>ajustements de cl&ocirc;ture</strong>&nbsp;:
      </p>
      <ul>
        <li><strong>Redevances d&rsquo;am&eacute;nagement</strong> municipales refactur&eacute;es &agrave; l&rsquo;acheteur, parfois plusieurs milliers de dollars.</li>
        <li><strong>Frais de raccordement</strong> (eau, &eacute;lectricit&eacute;, compteurs) et frais d&rsquo;inscription au programme de garantie.</li>
        <li><strong>Ajustements de taxes</strong> (TPS/TVH selon le rabais applicable) et <InternalLink slug="droits-mutation-immobiliere-province-rabais-premier-acheteur">droits de mutation</InternalLink>.</li>
        <li><strong>Extras et am&eacute;liorations</strong> choisis au salon de design, payables souvent au comptant.</li>
      </ul>
      <p>
        N&eacute;gociez un <strong>plafond sur les ajustements</strong> d&egrave;s la signature et faites relire le contrat par un avocat ou un notaire. En Ontario et en Colombie-Britannique, la loi pr&eacute;voit une <strong>p&eacute;riode de r&eacute;flexion</strong> pour les condos neufs (respectivement 10 et 7 jours)&nbsp;: profitez-en pour faire valider le financement. Pour le reste, consultez notre <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">checklist des frais cach&eacute;s</InternalLink>.
      </p>

      <WizardCta variant="dark" />

      <h2>Statut d&rsquo;immigration et interdiction d&rsquo;achat</h2>
      <p>
        La <InternalLink slug="interdiction-achat-non-canadien-exemptions-2027">Loi sur l&rsquo;interdiction d&rsquo;achat d&rsquo;immeubles r&eacute;sidentiels par des non-Canadiens</InternalLink> s&rsquo;applique aussi aux unit&eacute;s neuves. Les r&eacute;sidents permanents ne sont pas vis&eacute;s, mais un travailleur temporaire doit respecter les conditions d&rsquo;exemption (permis valide, historique de travail au Canada, une seule propri&eacute;t&eacute;) <strong>&agrave; la date de l&rsquo;achat</strong>. V&eacute;rifiez avec votre avocat ou notaire quelle date est retenue dans votre situation, et n&rsquo;achetez jamais une pr&eacute;construction dans l&rsquo;intention de la revendre avant livraison (cession)&nbsp;: les profits de cession sont impos&eacute;s comme un revenu d&rsquo;entreprise et plusieurs constructeurs l&rsquo;interdisent ou la facturent.
      </p>

      <h2>&Agrave; retenir</h2>
      <ul>
        <li>La d&eacute;cision de financement finale se prend &agrave; la <strong>livraison</strong>, pas &agrave; la signature&nbsp;: gardez emploi, cr&eacute;dit et statut stables.</li>
        <li>Pr&eacute;voyez une r&eacute;serve pour une &eacute;valuation inf&eacute;rieure au prix et pour les ajustements de cl&ocirc;ture.</li>
        <li>Documentez l&rsquo;origine de chaque d&eacute;p&ocirc;t et v&eacute;rifiez le plafond de protection de la garantie provinciale.</li>
        <li>Faites relire la convention d&rsquo;achat avant la fin de la p&eacute;riode de r&eacute;flexion et comparez les garanties de taux.</li>
      </ul>
      <p>
        Sources officielles&nbsp;: <a href="https://www.cmhc-schl.gc.ca/consommateurs/acheter-une-maison" target="_blank" rel="noopener noreferrer">SCHL &ndash; Acheter une maison</a>, <a href="https://www.garantiegcr.com" target="_blank" rel="noopener noreferrer">Garantie de construction r&eacute;sidentielle (Qu&eacute;bec)</a>, <a href="https://www.tarion.com" target="_blank" rel="noopener noreferrer">Tarion (Ontario)</a> et <a href="https://www.bchousing.org/licensing-assurance/home-warranty" target="_blank" rel="noopener noreferrer">BC Housing &ndash; Home Warranty</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "frequence-paiement-hypothecaire-accelere-immigrant": (
    <>
      <p>
        Lors de la signature de votre hypoth&egrave;que, le pr&ecirc;teur vous demandera de choisir une <strong>fr&eacute;quence de paiement</strong>&nbsp;: mensuelle, aux deux semaines, hebdomadaire&hellip; et parfois &laquo;&nbsp;acc&eacute;l&eacute;r&eacute;e&nbsp;&raquo;. Ce d&eacute;tail, souvent coch&eacute; en quelques secondes, peut pourtant <strong>raccourcir votre pr&ecirc;t de plusieurs ann&eacute;es</strong> et vous faire &eacute;conomiser des dizaines de milliers de dollars d&rsquo;int&eacute;r&ecirc;ts. Voici comment choisir, surtout quand on est nouvel arrivant et que l&rsquo;on est pay&eacute; aux deux semaines.
      </p>

      <h2>Les fr&eacute;quences offertes au Canada</h2>
      <ul>
        <li><strong>Mensuelle</strong>&nbsp;: 12 paiements par ann&eacute;e. C&rsquo;est la r&eacute;f&eacute;rence utilis&eacute;e pour calculer votre paiement.</li>
        <li><strong>Semi-mensuelle</strong>&nbsp;: 24 paiements par ann&eacute;e (par exemple le 1er et le 15). Le total annuel est identique au mensuel.</li>
        <li><strong>Aux deux semaines (r&eacute;guli&egrave;re)</strong>&nbsp;: 26 paiements, calcul&eacute;s pour que le total annuel reste &agrave; peu pr&egrave;s &eacute;gal au mensuel.</li>
        <li><strong>Hebdomadaire (r&eacute;guli&egrave;re)</strong>&nbsp;: 52 paiements, m&ecirc;me logique.</li>
        <li><strong>Aux deux semaines ou hebdomadaire acc&eacute;l&eacute;r&eacute;e</strong>&nbsp;: le paiement mensuel est divis&eacute; par 2 (ou par 4), puis vers&eacute; 26 (ou 52) fois par ann&eacute;e. R&eacute;sultat&nbsp;: vous payez l&rsquo;&eacute;quivalent d&rsquo;<strong>un paiement mensuel de plus chaque ann&eacute;e</strong>, enti&egrave;rement appliqu&eacute; au capital.</li>
      </ul>
      <p>
        La diff&eacute;rence entre &laquo;&nbsp;r&eacute;guli&egrave;re&nbsp;&raquo; et &laquo;&nbsp;acc&eacute;l&eacute;r&eacute;e&nbsp;&raquo; est cruciale&nbsp;: un paiement aux deux semaines r&eacute;gulier ne raccourcit presque pas votre pr&ecirc;t. C&rsquo;est l&rsquo;option acc&eacute;l&eacute;r&eacute;e qui fait le travail.
      </p>

      <h2>Exemple chiffr&eacute;&nbsp;: un pr&ecirc;t de 400&nbsp;000&nbsp;$</h2>
      <p>
        Hypoth&egrave;ses&nbsp;: 400&nbsp;000&nbsp;$ emprunt&eacute;s, taux de 4,5&nbsp;% (capitalis&eacute; semestriellement, comme l&rsquo;exige la loi canadienne pour les taux fixes), <InternalLink slug="hypotheque-amortissement-duree-choix">amortissement de 25 ans</InternalLink>, taux constant sur toute la dur&eacute;e.
      </p>
      <table>
        <thead>
          <tr>
            <th>Fr&eacute;quence</th>
            <th>Paiement</th>
            <th>Dur&eacute;e r&eacute;elle</th>
            <th>Int&eacute;r&ecirc;ts totaux (approx.)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Mensuelle</strong></td><td>2&nbsp;214&nbsp;$</td><td>25 ans</td><td>264&nbsp;000&nbsp;$</td></tr>
          <tr><td><strong>Aux 2 semaines r&eacute;guli&egrave;re</strong></td><td>1&nbsp;021&nbsp;$</td><td>25 ans</td><td>263&nbsp;500&nbsp;$</td></tr>
          <tr><td><strong>Aux 2 semaines acc&eacute;l&eacute;r&eacute;e</strong></td><td>1&nbsp;107&nbsp;$</td><td>&asymp; 21 ans et 8 mois</td><td>224&nbsp;000&nbsp;$</td></tr>
          <tr><td><strong>Hebdomadaire acc&eacute;l&eacute;r&eacute;e</strong></td><td>553&nbsp;$</td><td>&asymp; 21 ans et 8 mois</td><td>223&nbsp;700&nbsp;$</td></tr>
        </tbody>
      </table>
      <p>
        Pour environ <strong>86&nbsp;$ de plus aux deux semaines</strong>, vous terminez votre pr&ecirc;t plus de trois ans plus t&ocirc;t et &eacute;conomisez autour de <strong>40&nbsp;000&nbsp;$ d&rsquo;int&eacute;r&ecirc;ts</strong>. Ces chiffres sont illustratifs&nbsp;: en r&eacute;alit&eacute;, votre taux changera &agrave; chaque <InternalLink slug="renouvellement-hypothecaire-guide-eviter-choc-paiement">renouvellement</InternalLink>, mais le principe reste le m&ecirc;me.
      </p>

      <WizardCta />

      <h2>Pourquoi c&rsquo;est particuli&egrave;rement adapt&eacute; aux nouveaux arrivants</h2>
      <ul>
        <li><strong>Calquer le paiement sur la paie</strong>&nbsp;: la majorit&eacute; des employeurs canadiens paient aux deux semaines. Un pr&eacute;l&egrave;vement le lendemain de la paie &eacute;vite les d&eacute;couverts et les frais d&rsquo;effet sans provision, qui peuvent nuire &agrave; un <InternalLink slug="construire-credit-canadien-6-mois-immigrant">cr&eacute;dit canadien encore jeune</InternalLink>.</li>
        <li><strong>Aucun impact sur la qualification</strong>&nbsp;: le pr&ecirc;teur vous qualifie sur la base du paiement mensuel et du <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">test de r&eacute;sistance</InternalLink>. Choisir l&rsquo;option acc&eacute;l&eacute;r&eacute;e ne r&eacute;duit pas le montant que vous pouvez emprunter.</li>
        <li><strong>&Eacute;pargne forc&eacute;e</strong>&nbsp;: les deux &laquo;&nbsp;mois &agrave; trois paies&nbsp;&raquo; de l&rsquo;ann&eacute;e financent le paiement suppl&eacute;mentaire presque sans qu&rsquo;on le remarque.</li>
      </ul>
      <p>
        Attention toutefois si votre revenu est irr&eacute;gulier (travail autonome, commissions, contrats saisonniers)&nbsp;: un paiement mensuel combin&eacute; &agrave; des remboursements anticip&eacute;s ponctuels peut &ecirc;tre plus souple qu&rsquo;un engagement acc&eacute;l&eacute;r&eacute; fixe.
      </p>

      <h2>Les autres leviers&nbsp;: paiements anticip&eacute;s et augmentation du paiement</h2>
      <p>
        La fr&eacute;quence acc&eacute;l&eacute;r&eacute;e n&rsquo;est qu&rsquo;un des privil&egrave;ges de remboursement. La plupart des contrats permettent aussi&nbsp;:
      </p>
      <ul>
        <li><strong>Un paiement forfaitaire annuel</strong>, souvent de 10 &agrave; 20&nbsp;% du capital initial, sans p&eacute;nalit&eacute;.</li>
        <li><strong>L&rsquo;augmentation du paiement r&eacute;gulier</strong>, fr&eacute;quemment jusqu&rsquo;&agrave; 10 &agrave; 20&nbsp;% par ann&eacute;e.</li>
        <li><strong>Le &laquo;&nbsp;double paiement&nbsp;&raquo;</strong> offert par certains pr&ecirc;teurs, ponctuellement.</li>
      </ul>
      <p>
        Ces limites varient d&rsquo;un pr&ecirc;teur &agrave; l&rsquo;autre et sont souvent plus restrictives dans les hypoth&egrave;ques &agrave; rabais ou &laquo;&nbsp;tout inclus&nbsp;&raquo;. D&eacute;passer le plafond peut d&eacute;clencher une <InternalLink slug="penalite-remboursement-anticipe-hypotheque-ird-immigrant">p&eacute;nalit&eacute; de remboursement anticip&eacute;</InternalLink>&nbsp;: lisez la clause avant de signer. Un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire</InternalLink> peut comparer ces privil&egrave;ges entre plusieurs pr&ecirc;teurs.
      </p>

      <h2>Acc&eacute;l&eacute;rer le pr&ecirc;t ou garder de la liquidit&eacute;&nbsp;?</h2>
      <p>
        Rembourser plus vite n&rsquo;est pas toujours la meilleure priorit&eacute;. Avant de choisir l&rsquo;option acc&eacute;l&eacute;r&eacute;e, v&eacute;rifiez que&nbsp;:
      </p>
      <ol>
        <li>Vous disposez d&rsquo;un <strong>fonds d&rsquo;urgence</strong> de trois &agrave; six mois de d&eacute;penses &mdash; surtout important avec un permis de travail temporaire.</li>
        <li>Vous n&rsquo;avez pas de <strong>dettes plus co&ucirc;teuses</strong> (carte de cr&eacute;dit, pr&ecirc;t auto &agrave; taux &eacute;lev&eacute;) &agrave; rembourser en premier.</li>
        <li>Vous profitez d&eacute;j&agrave; des <strong>avantages fiscaux</strong> disponibles (REER avec cotisations de l&rsquo;employeur, CELI).</li>
        <li>Le paiement acc&eacute;l&eacute;r&eacute; laisse une marge confortable dans votre budget, frais de propri&eacute;t&eacute; compris.</li>
      </ol>
      <p>
        Bonne nouvelle&nbsp;: la fr&eacute;quence peut g&eacute;n&eacute;ralement &ecirc;tre modifi&eacute;e en cours de terme, parfois moyennant de simples frais administratifs. Vous pouvez commencer en mensuel et passer en acc&eacute;l&eacute;r&eacute; une fois votre situation stabilis&eacute;e.
      </p>

      <WizardCta variant="dark" />

      <h2>&Agrave; retenir</h2>
      <ul>
        <li>Seules les options <strong>acc&eacute;l&eacute;r&eacute;es</strong> raccourcissent r&eacute;ellement votre pr&ecirc;t&nbsp;: elles ajoutent l&rsquo;&eacute;quivalent d&rsquo;un paiement mensuel par ann&eacute;e.</li>
        <li>Sur 400&nbsp;000&nbsp;$ &agrave; 4,5&nbsp;%, l&rsquo;&eacute;conomie approche 40&nbsp;000&nbsp;$ et plus de trois ans de paiements.</li>
        <li>Aligner les paiements sur votre paie simplifie le budget et prot&egrave;ge votre cr&eacute;dit.</li>
        <li>Gardez un fonds d&rsquo;urgence et v&eacute;rifiez les privil&egrave;ges de remboursement de votre contrat.</li>
      </ul>
      <p>
        Sources officielles&nbsp;: <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/options-paiement-hypothecaire.html" target="_blank" rel="noopener noreferrer">Agence de la consommation en mati&egrave;re financi&egrave;re du Canada &ndash; Options de paiement</a>, <a href="https://itools-ioutils.fcac-acfc.gc.ca/MC-CH/MCCalc-CHCalc-fra.aspx" target="_blank" rel="noopener noreferrer">ACFC &ndash; Calculatrice hypoth&eacute;caire</a> et <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer">SCHL</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "louer-ou-acheter-maison-nouvel-arrivant-canada": (
    <>
      <p>
        &Agrave; votre arriv&eacute;e au Canada, la question revient vite&nbsp;: faut-il continuer &agrave; payer un loyer ou acheter le plus t&ocirc;t possible pour &laquo;&nbsp;b&acirc;tir de l&rsquo;&eacute;quit&eacute;&nbsp;&raquo;&nbsp;? Il n&rsquo;existe pas de r&eacute;ponse universelle. Le bon choix d&eacute;pend de votre <strong>horizon de s&eacute;jour</strong>, de la <strong>stabilit&eacute; de votre emploi</strong>, de votre <strong>dossier de cr&eacute;dit canadien</strong> et de la <strong>mise de fonds</strong> dont vous disposez. Voici une m&eacute;thode concr&egrave;te pour trancher sans pression.
      </p>

      <h2>Comparer les vrais co&ucirc;ts, pas seulement loyer vs paiement</h2>
      <p>
        Comparer un loyer de 2&nbsp;000&nbsp;$ &agrave; un paiement hypoth&eacute;caire de 2&nbsp;000&nbsp;$ est trompeur. Une partie du paiement rembourse du capital (c&rsquo;est de l&rsquo;&eacute;pargne forc&eacute;e), mais le propri&eacute;taire assume aussi des <strong>co&ucirc;ts irr&eacute;cup&eacute;rables</strong>&nbsp;:
      </p>
      <ul>
        <li><strong>Int&eacute;r&ecirc;ts hypoth&eacute;caires</strong> et, si votre mise de fonds est inf&eacute;rieure &agrave; 20&nbsp;%, la prime d&rsquo;assurance SCHL ajout&eacute;e au pr&ecirc;t.</li>
        <li><strong>Taxes municipales et scolaires</strong>, assurance habitation et, pour un condo, les frais de copropri&eacute;t&eacute;.</li>
        <li><strong>Entretien</strong>&nbsp;: on pr&eacute;voit souvent 1 &agrave; 2&nbsp;% de la valeur de la propri&eacute;t&eacute; par ann&eacute;e.</li>
        <li><strong>Frais d&rsquo;achat et de revente</strong>&nbsp;: droits de mutation, notaire ou avocat, inspection, puis commission de courtage &agrave; la vente.</li>
      </ul>
      <p>
        Le locataire, lui, paie son loyer et son assurance locataire, mais peut placer la diff&eacute;rence (mise de fonds non investie, frais &eacute;vit&eacute;s). La vraie question est donc&nbsp;: <em>les co&ucirc;ts irr&eacute;cup&eacute;rables de la propri&eacute;t&eacute; sont-ils inf&eacute;rieurs &agrave; votre loyer, une fois l&rsquo;appr&eacute;ciation probable prise en compte&nbsp;?</em> Notre checklist des <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">frais cach&eacute;s de l&rsquo;achat</InternalLink> vous aide &agrave; chiffrer chaque poste.
      </p>

      <h2>La r&egrave;gle de l&rsquo;horizon&nbsp;: combien de temps resterez-vous&nbsp;?</h2>
      <p>
        Les frais d&rsquo;entr&eacute;e et de sortie (souvent l&rsquo;&eacute;quivalent de plusieurs pourcents du prix) doivent &ecirc;tre amortis dans le temps. En pratique, beaucoup de conseillers estiment qu&rsquo;acheter devient int&eacute;ressant si vous pr&eacute;voyez rester <strong>au moins cinq ans</strong> dans la m&ecirc;me r&eacute;gion. Avant ce seuil, une revente rapide peut effacer le capital rembours&eacute;, surtout si le march&eacute; stagne.
      </p>
      <p>
        Pour un nouvel arrivant, cette question est d&eacute;licate&nbsp;: premier emploi parfois temporaire, ville choisie avant de bien conna&icirc;tre le pays, statut d&rsquo;immigration encore en &eacute;volution. Si vous h&eacute;sitez entre deux villes ou deux provinces, louer 12 &agrave; 24 mois est souvent un investissement en information. Gardez aussi en t&ecirc;te qu&rsquo;un d&eacute;m&eacute;nagement avant la fin du terme peut entra&icirc;ner une <InternalLink slug="penalite-remboursement-anticipe-hypotheque-ird-immigrant">p&eacute;nalit&eacute; de remboursement anticip&eacute;</InternalLink>.
      </p>

      <WizardCta />

      <h2>Les signaux qu&rsquo;il est temps d&rsquo;acheter</h2>
      <ul>
        <li><strong>Emploi stable</strong>&nbsp;: p&eacute;riode d&rsquo;essai termin&eacute;e, ou revenu de travailleur autonome d&eacute;clarable sur deux ans.</li>
        <li><strong>Cr&eacute;dit canadien &eacute;tabli</strong>&nbsp;: plusieurs mois d&rsquo;historique et un pointage solide. Voyez comment <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construire votre cr&eacute;dit en 6 mois</InternalLink>.</li>
        <li><strong>Mise de fonds pr&ecirc;te et document&eacute;e</strong>, plus une r&eacute;serve pour les frais de cl&ocirc;ture (souvent 1,5 &agrave; 4&nbsp;% du prix selon la province).</li>
        <li><strong>Paiement total confortable</strong>&nbsp;: vos ratios d&rsquo;endettement respectent les limites et vous passez le test de r&eacute;sistance avec une marge.</li>
        <li><strong>Projet de vie ancr&eacute;</strong>&nbsp;: quartier choisi, enfants scolaris&eacute;s, intention claire de rester.</li>
      </ul>
      <p>
        Si la plupart de ces cases sont coch&eacute;es, attendre peut co&ucirc;ter plus cher que d&rsquo;acheter. Pour v&eacute;rifier votre capacit&eacute; r&eacute;elle, lisez notre guide <InternalLink slug="puis-je-me-permettre-maison-canada-guide-realiste">puis-je me permettre une maison&nbsp;?</InternalLink>
      </p>

      <h2>Bien utiliser vos ann&eacute;es de location</h2>
      <p>
        Louer n&rsquo;est pas &laquo;&nbsp;jeter son argent par les fen&ecirc;tres&nbsp;&raquo; si la p&eacute;riode sert &agrave; pr&eacute;parer l&rsquo;achat&nbsp;:
      </p>
      <ul>
        <li><strong>Ouvrir un CELIAPP</strong> d&egrave;s que vous &ecirc;tes r&eacute;sident aux fins fiscales&nbsp;: jusqu&rsquo;&agrave; 8&nbsp;000&nbsp;$ par ann&eacute;e, d&eacute;ductibles d&rsquo;imp&ocirc;t et retirables sans imp&ocirc;t pour un premier achat. D&eacute;tails dans notre guide <InternalLink slug="celiapp-rap-immigrant-premier-acheteur-2026">CELIAPP et RAP</InternalLink>.</li>
        <li><strong>B&acirc;tir votre historique de cr&eacute;dit</strong> avec une carte utilis&eacute;e l&eacute;g&egrave;rement et pay&eacute;e en entier chaque mois.</li>
        <li><strong>Rapatrier et documenter vos fonds</strong> de l&rsquo;&eacute;tranger bien avant la demande, pour faciliter la v&eacute;rification d&rsquo;origine.</li>
        <li><strong>Explorer les quartiers</strong>&nbsp;: transport, &eacute;coles, temps de trajet, prix r&eacute;els des ventes.</li>
        <li><strong>Conserver vos preuves de loyer</strong>&nbsp;: certains pr&ecirc;teurs les consid&egrave;rent comme cr&eacute;dit alternatif pour les nouveaux arrivants.</li>
      </ul>

      <h2>Et si vous voulez acheter rapidement&nbsp;?</h2>
      <p>
        Plusieurs programmes pour nouveaux arrivants permettent d&rsquo;acheter avec 5 &agrave; 10&nbsp;% de mise de fonds sans long historique de cr&eacute;dit canadien, &agrave; condition de pr&eacute;senter des preuves solides (lettre de r&eacute;f&eacute;rence bancaire &eacute;trang&egrave;re, historique de loyer, revenu stable). Les conditions varient selon le pr&ecirc;teur et votre statut&nbsp;: une pr&eacute;approbation vous dira concr&egrave;tement o&ugrave; vous en &ecirc;tes avant m&ecirc;me de visiter.
      </p>

      <WizardCta variant="dark" />

      <h2>&Agrave; retenir</h2>
      <ul>
        <li>Comparez le loyer aux <strong>co&ucirc;ts irr&eacute;cup&eacute;rables</strong> de la propri&eacute;t&eacute;, pas au paiement hypoth&eacute;caire total.</li>
        <li>Un horizon d&rsquo;au moins cinq ans dans la m&ecirc;me r&eacute;gion rend l&rsquo;achat g&eacute;n&eacute;ralement plus avantageux.</li>
        <li>Emploi stable, cr&eacute;dit &eacute;tabli et mise de fonds document&eacute;e sont les trois feux verts.</li>
        <li>Louer quelques ann&eacute;es peut &ecirc;tre strat&eacute;gique si vous en profitez pour &eacute;pargner et b&acirc;tir votre cr&eacute;dit.</li>
      </ul>
      <p>
        Sources officielles&nbsp;: <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/acheter-louer.html" target="_blank" rel="noopener noreferrer">Agence de la consommation en mati&egrave;re financi&egrave;re du Canada</a>, <a href="https://www.cmhc-schl.gc.ca/consommateurs/acheter-une-maison" target="_blank" rel="noopener noreferrer">SCHL &ndash; Acheter une maison</a> et <a href="https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/compte-epargne-libre-impot-achat-premiere-propriete.html" target="_blank" rel="noopener noreferrer">ARC &ndash; CELIAPP</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "penalite-remboursement-anticipe-hypotheque-ird-immigrant": (
    <>
      <p>
        Vous venez d&rsquo;&ecirc;tre transf&eacute;r&eacute; dans une autre ville, votre famille s&rsquo;agrandit ou un nouvel emploi vous attend &agrave; l&rsquo;autre bout du pays : vendre avant la fin du terme est fr&eacute;quent chez les nouveaux arrivants. Or, rompre un pr&ecirc;t hypoth&eacute;caire ferm&eacute; entra&icirc;ne une <strong>p&eacute;nalit&eacute; de remboursement anticip&eacute;</strong> qui peut varier de quelques milliers &agrave; plusieurs dizaines de milliers de dollars. Voici comment elle est calcul&eacute;e et comment la limiter.
      </p>

      <h2>Les deux m&eacute;thodes de calcul</h2>
      <ul>
        <li><strong>Taux variable ou ajustable</strong> : la p&eacute;nalit&eacute; est g&eacute;n&eacute;ralement &eacute;gale &agrave; <strong>trois mois d&rsquo;int&eacute;r&ecirc;ts</strong> sur le solde restant.</li>
        <li><strong>Taux fixe</strong> : le pr&ecirc;teur applique le <strong>plus &eacute;lev&eacute; entre trois mois d&rsquo;int&eacute;r&ecirc;ts et le diff&eacute;rentiel de taux d&rsquo;int&eacute;r&ecirc;t (IRD)</strong>, soit l&rsquo;&eacute;cart entre votre taux et le taux actuel pour la dur&eacute;e restante, multipli&eacute; par le solde.</li>
      </ul>
      <p>
        Exemple simplifi&eacute; : sur un solde de 400&nbsp;000&nbsp;$ &agrave; 5&nbsp;%, trois mois d&rsquo;int&eacute;r&ecirc;ts repr&eacute;sentent environ 5&nbsp;000&nbsp;$. Si les taux ont baiss&eacute; et que l&rsquo;IRD donne un r&eacute;sultat plus &eacute;lev&eacute;, c&rsquo;est ce montant qui s&rsquo;applique. Lisez aussi notre comparatif <InternalLink slug="hypotheque-taux-fixe-variable-immigrant">taux fixe ou variable</InternalLink> avant de choisir votre produit.
      </p>

      <WizardCta />

      <h2>Pourquoi l&rsquo;IRD varie autant d&rsquo;un pr&ecirc;teur &agrave; l&rsquo;autre</h2>
      <p>
        Les grandes banques calculent souvent l&rsquo;IRD &agrave; partir de leurs <em>taux affich&eacute;s</em>, et non du taux r&eacute;ellement consenti : le rabais que vous avez obtenu est alors retranch&eacute; du taux de comparaison, ce qui gonfle la p&eacute;nalit&eacute;. Plusieurs pr&ecirc;teurs monolignes utilisent plut&ocirc;t votre taux contractuel, ce qui donne un r&eacute;sultat g&eacute;n&eacute;ralement plus bas. Cette diff&eacute;rence est rarement expliqu&eacute;e &agrave; la signature : demandez la formule exacte par &eacute;crit. Un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire</InternalLink> peut comparer les clauses de p&eacute;nalit&eacute; en plus des taux.
      </p>

      <h2>La portabilit&eacute; : emporter son hypoth&egrave;que</h2>
      <p>
        Plusieurs contrats permettent de <strong>transf&eacute;rer</strong> le pr&ecirc;t vers une nouvelle propri&eacute;t&eacute; sans payer de p&eacute;nalit&eacute;, &agrave; condition de conclure le nouvel achat dans un d&eacute;lai pr&eacute;vu (souvent entre 30 et 120 jours) et de se qualifier de nouveau. Si le nouveau pr&ecirc;t est plus &eacute;lev&eacute;, la portion additionnelle est financ&eacute;e au taux courant, ce qui donne un taux m&eacute;lang&eacute;. Cette option est pr&eacute;cieuse si vous pr&eacute;voyez d&eacute;m&eacute;nager : v&eacute;rifiez-la avant la signature, car elle varie selon le pr&ecirc;teur. Le nouveau pr&ecirc;t doit r&eacute;ussir le <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">test de r&eacute;sistance</InternalLink> selon les r&egrave;gles en vigueur.
      </p>

      <h2>Les privil&egrave;ges de remboursement anticip&eacute;</h2>
      <p>
        La plupart des pr&ecirc;ts permettent, sans p&eacute;nalit&eacute;, de rembourser chaque ann&eacute;e un pourcentage du capital initial (souvent 10 &agrave; 20&nbsp;%) par versement forfaitaire, et d&rsquo;augmenter les paiements r&eacute;guliers. Utiliser ces privil&egrave;ges r&eacute;duit votre solde, donc votre p&eacute;nalit&eacute; &eacute;ventuelle et vos int&eacute;r&ecirc;ts. Si vous transf&eacute;rez de l&rsquo;argent de l&rsquo;&eacute;tranger, voyez comment <InternalLink slug="transferer-mise-de-fonds-etranger-canada">documenter l&rsquo;origine des fonds</InternalLink>, car un paiement forfaitaire important peut aussi &ecirc;tre examin&eacute;.
      </p>

      <h2>Comment r&eacute;duire ou &eacute;viter la p&eacute;nalit&eacute;</h2>
      <ul>
        <li><strong>Choisir un terme adapt&eacute; &agrave; votre projet</strong> : si un d&eacute;m&eacute;nagement est probable, un terme plus court ou un taux variable limite le risque.</li>
        <li><strong>Attendre l&rsquo;&eacute;ch&eacute;ance</strong> quand c&rsquo;est possible : voyez notre guide sur le <InternalLink slug="renouvellement-hypothecaire-guide-eviter-choc-paiement">renouvellement hypoth&eacute;caire</InternalLink>.</li>
        <li><strong>Calculer avant de refinancer</strong> : les &eacute;conomies d&rsquo;un taux plus bas doivent d&eacute;passer la p&eacute;nalit&eacute; et les frais, voir <InternalLink slug="hypotheque-refinancement-renouvellement-immigrant">refinancement et renouvellement</InternalLink>.</li>
        <li><strong>Demander un d&eacute;compte de p&eacute;nalit&eacute; &eacute;crit</strong> et le faire v&eacute;rifier par un professionnel.</li>
      </ul>
      <p>
        En vertu de la <em>Loi sur l&rsquo;int&eacute;r&ecirc;t</em>, un pr&ecirc;t r&eacute;sidentiel de plus de cinq ans peut g&eacute;n&eacute;ralement &ecirc;tre rembours&eacute; apr&egrave;s cinq ans moyennant au plus trois mois d&rsquo;int&eacute;r&ecirc;ts. Cela concerne surtout les termes tr&egrave;s longs : validez votre situation aupr&egrave;s d&rsquo;un conseiller.
      </p>

      <WizardCta variant="dark" />

      <h2>&Agrave; retenir</h2>
      <ul>
        <li>Variable : environ trois mois d&rsquo;int&eacute;r&ecirc;ts. Fixe : le plus &eacute;lev&eacute; entre trois mois d&rsquo;int&eacute;r&ecirc;ts et l&rsquo;IRD.</li>
        <li>La m&eacute;thode de calcul de l&rsquo;IRD diff&egrave;re selon le pr&ecirc;teur : comparez-la avant de signer.</li>
        <li>La portabilit&eacute; et les privil&egrave;ges de remboursement sont vos meilleurs outils pour limiter les co&ucirc;ts.</li>
        <li>Les clauses varient : lisez votre contrat et faites-vous conseiller.</li>
      </ul>
      <p>
        Sources officielles&nbsp;: <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques.html" target="_blank" rel="noopener noreferrer">Agence de la consommation en mati&egrave;re financi&egrave;re du Canada</a>, <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer">SCHL</a> et <a href="https://laws-lois.justice.gc.ca/fra/lois/i-15/" target="_blank" rel="noopener noreferrer">Loi sur l&rsquo;int&eacute;r&ecirc;t</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "hypotheque-nouveau-brunswick-immigrants-moncton-fredericton": (
    <>
      <p>
        Seule province officiellement bilingue du Canada, le <strong>Nouveau-Brunswick</strong> attire de plus en plus de nouveaux arrivants francophones et anglophones gr&acirc;ce &agrave; des prix g&eacute;n&eacute;ralement plus bas qu&rsquo;en Ontario ou en Colombie-Britannique. Moncton, Fredericton, Saint-Jean et Dieppe offrent des march&eacute;s accessibles, mais l&rsquo;achat y a ses particularit&eacute;s. Voici ce qu&rsquo;un immigrant doit savoir avant de faire une offre.
      </p>

      <h2>Un march&eacute; plus abordable, mais pas uniforme</h2>
      <p>
        Les prix varient beaucoup selon la r&eacute;gion : le Grand Moncton et Fredericton sont plus actifs et plus chers que le nord ou l&rsquo;est de la province. Un prix d&rsquo;achat plus bas signifie une mise de fonds de 5&nbsp;% plus modeste en dollars, mais aussi un march&eacute; plus petit, avec moins de choix et parfois des d&eacute;lais de revente plus longs. Consultez les statistiques locales de l&rsquo;<a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer">SCHL</a> avant de d&eacute;cider.
      </p>
      <p>
        Les r&egrave;gles de base sont celles du reste du pays : 5&nbsp;% de mise de fonds sur la premi&egrave;re tranche de 500&nbsp;000&nbsp;$ et 10&nbsp;% sur la portion suivante jusqu&rsquo;&agrave; 1,5&nbsp;M$, et 20&nbsp;% au-del&agrave;. Sous 20&nbsp;%, l&rsquo;<InternalLink slug="assurance-hypothecaire-schl-primes-guide-2026">assurance hypoth&eacute;caire</InternalLink> est obligatoire, et vous devez r&eacute;ussir le <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">test de r&eacute;sistance</InternalLink>.
      </p>

      <WizardCta />

      <h2>Le Programme d&rsquo;immigration au Canada atlantique</h2>
      <p>
        Le <strong>Programme d&rsquo;immigration au Canada atlantique (PICA)</strong>, qui inclut le Nouveau-Brunswick, permet &agrave; des employeurs d&eacute;sign&eacute;s de recruter des travailleurs qualifi&eacute;s et des dipl&ocirc;m&eacute;s internationaux. Il m&egrave;ne &agrave; la r&eacute;sidence permanente, ce qui change votre dossier hypoth&eacute;caire : un r&eacute;sident permanent est trait&eacute; comme un citoyen par la plupart des pr&ecirc;teurs. Voyez notre guide sur l&rsquo;<InternalLink slug="hypotheque-nouveau-resident-permanent-guide-complet">hypoth&egrave;que pour nouveau r&eacute;sident permanent</InternalLink> et, pour la voisine, la <InternalLink slug="hypotheque-nouvelle-ecosse-immigrants-halifax-atlantique">Nouvelle-&Eacute;cosse</InternalLink>.
      </p>

      <h2>Travailleur temporaire ou &eacute;tudiant</h2>
      <p>
        Avec un permis de travail, plusieurs pr&ecirc;teurs exigent une dur&eacute;e de permis restante suffisante et un historique d&rsquo;emploi stable. Les dipl&ocirc;m&eacute;s qui ont un permis postdipl&ocirc;me peuvent aussi &ecirc;tre admissibles, comme l&rsquo;explique notre article sur l&rsquo;<InternalLink slug="hypotheque-etudiant-permis-postdiplome">hypoth&egrave;que avec permis postdipl&ocirc;me</InternalLink>. Le <InternalLink slug="hypotheque-travailleur-temporaire-5pourcent">guide pour travailleurs temporaires</InternalLink> d&eacute;taille les documents attendus.
      </p>

      <h2>Frais propres au Nouveau-Brunswick</h2>
      <ul>
        <li><strong>Taxe de transfert immobilier</strong> : la province pr&eacute;l&egrave;ve une taxe d&rsquo;environ 1&nbsp;% sur la valeur du bien. Confirmez le calcul exact aupr&egrave;s de votre avocat.</li>
        <li><strong>Taxe fonci&egrave;re</strong> : un taux plus bas s&rsquo;applique en g&eacute;n&eacute;ral aux propri&eacute;taires occup&eacute;s ; les propri&eacute;t&eacute;s non occup&eacute;es par leur propri&eacute;taire sont tax&eacute;es plus lourdement. Faites v&eacute;rifier votre cas.</li>
        <li><strong>Avocat</strong> : au Nouveau-Brunswick, la cl&ocirc;ture est g&eacute;n&eacute;ralement confi&eacute;e &agrave; un avocat. Voyez notre comparatif <InternalLink slug="notaire-vs-avocat-cloture-immobiliere-immigrant-guide">notaire ou avocat</InternalLink>.</li>
        <li><strong>Inspection, &eacute;valuation, assurance habitation</strong> : pr&eacute;voyez-les d&egrave;s l&rsquo;offre d&rsquo;achat, voir <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">les frais cach&eacute;s &agrave; anticiper</InternalLink>.</li>
      </ul>
      <p>
        Les r&egrave;gles et montants changent : validez chaque point aupr&egrave;s de votre avocat ou courtier avant de vous engager.
      </p>

      <h2>Chauffage, eau et inspection</h2>
      <p>
        Le climat et le parc immobilier ancien rendent l&rsquo;inspection particuli&egrave;rement importante : chauffage au mazout, puits, fosse septique et isolation peuvent co&ucirc;ter cher. Une inspection pr&eacute;achat est votre meilleure protection. Voir <InternalLink slug="offre-achat-conditions-inspection-preachat-immigrant">offre d&rsquo;achat, conditions et inspection</InternalLink>. Certains pr&ecirc;teurs ou assureurs imposent des exigences sur les maisons chauff&eacute;es au mazout ou au bois.
      </p>

      <h2>Un atout : le service en fran&ccedil;ais</h2>
      <p>
        Dans une province bilingue, vous pouvez g&eacute;n&eacute;ralement obtenir des services gouvernementaux et professionnels en fran&ccedil;ais, ce qui simplifie la compr&eacute;hension des documents juridiques. Demandez-le d&egrave;s votre premi&egrave;re rencontre avec le courtier ou l&rsquo;avocat. Un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire</InternalLink> peut aussi comparer les pr&ecirc;teurs actifs dans la province, y compris les coop&eacute;ratives de cr&eacute;dit locales.
      </p>

      <WizardCta variant="dark" />

      <h2>&Agrave; retenir</h2>
      <ul>
        <li>Des prix plus bas qu&rsquo;ailleurs, mais un march&eacute; plus petit et variable selon la r&eacute;gion.</li>
        <li>Le PICA m&egrave;ne &agrave; la r&eacute;sidence permanente, ce qui facilite grandement le financement.</li>
        <li>Pr&eacute;voyez la taxe de transfert, l&rsquo;avocat et l&rsquo;inspection dans votre budget.</li>
        <li>Les services en fran&ccedil;ais sont courants : demandez-les.</li>
      </ul>
      <p>
        Sources officielles&nbsp;: <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer">SCHL</a>, <a href="https://www.canada.ca/fr/immigration-refugies-citoyennete.html" target="_blank" rel="noopener noreferrer">Immigration, R&eacute;fugi&eacute;s et Citoyennet&eacute; Canada</a> et <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques.html" target="_blank" rel="noopener noreferrer">Agence de la consommation en mati&egrave;re financi&egrave;re du Canada</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 1: GUIDE PRINCIPAL (PILIER SEO)
  // ====================================================
  "hypotheque-travailleur-temporaire-5pourcent": (
    <>
      <p>
        Obtenir une hypothèque en tant que travailleur temporaire au Canada est non seulement possible, mais de plus en plus
        accessible grâce au <strong>programme SCHL Nouveaux Arrivants</strong>. Avec seulement <strong>5% de mise de fonds</strong>,
        vous pouvez devenir propriétaire même sans historique de crédit canadien.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Le programme SCHL Nouveaux Arrivants</h2>
      <p>
        La <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Société canadienne d&apos;hypothèques et de logement (SCHL/CMHC)</a> offre
        un programme spécifique pour les nouveaux arrivants au Canada depuis 5 ans ou moins :
      </p>
      <ul className="space-y-2">
        <li><strong>Statuts acceptés :</strong> Résidents permanents et résidents non permanents avec permis de travail</li>
        <li><strong>Mise de fonds minimum :</strong> 5% sur les premiers 500 000$ + 10% au-dessus</li>
        <li><strong>Score de crédit minimum :</strong> 600 (ou <InternalLink slug="hypotheque-sans-historique-credit">crédit alternatif accepté</InternalLink>)</li>
        <li><strong>Ratios d&apos;endettement :</strong> ABD max 35% / ATD max 42% (programme Nouveaux Arrivants)</li>
        <li><strong>Amortissement max :</strong> 25 ans (30 ans pour premiers acheteurs depuis déc. 2024)</li>
        <li><strong>Prix max propriété assurée :</strong> 1 500 000$ (hausse de déc. 2024)</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Le crédit alternatif : pas besoin d&apos;historique canadien</h2>
      <p>
        L&apos;un des plus grands avantages du programme est l&apos;acceptation de <strong>preuves alternatives de solvabilité</strong>.
        Consultez notre guide détaillé sur le <InternalLink slug="hypotheque-credit-international-alternative-data">crédit international et les données alternatives</InternalLink>.
      </p>
      <ul className="space-y-2">
        <li>Confirmation de paiement de loyer sur 12 mois</li>
        <li>Historique de paiement de factures (téléphone, internet, services)</li>
        <li>Relevés bancaires montrant une épargne régulière sur 12 mois</li>
        <li>Rapport de crédit international du pays d&apos;origine</li>
        <li>Références bancaires d&apos;institutions financières étrangères</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Les 6 grandes banques et leurs programmes</h2>
      <ul className="space-y-2">
        <li><strong>RBC :</strong> <a href="https://www.rbc.com/newcomers/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Programme Welcome to Canada</a> — mise de fonds 5% à 35%</li>
        <li><strong>TD :</strong> <a href="https://www.td.com/ca/en/personal-banking/solutions/newcomers-to-canada" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Programme Nouveaux Arrivants</a> — pas de crédit canadien requis pour RP</li>
        <li><strong>Scotiabank :</strong> <a href="https://www.scotiabank.com/ca/en/personal/programs/start-right.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Programme StartRight</a> — disponible aux résidents temporaires</li>
        <li><strong>BMO :</strong> <a href="https://www.bmo.com/main/personal/newcomers-to-canada/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Programme NewStart</a> — garantie de taux 130 jours</li>
        <li><strong>CIBC :</strong> <a href="https://www.cibc.com/en/special-offers/newcomers.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">3 programmes distincts</a> (Standard, PLUS, Travailleurs Étrangers)</li>
        <li><strong>Desjardins :</strong> <a href="https://www.desjardins.com/particuliers/nouveaux-arrivants/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Spécialiste Québec</a>, carte crédit gratuite</li>
      </ul>

      <WizardCta variant="dark" />

      <h2 className="text-xl font-extrabold text-midnight">Le stress test hypothécaire</h2>
      <p>
        Toutes les hypothèques assurées doivent passer le <strong>stress test</strong> : qualification au
        <strong> taux contractuel + 2% ou à 5,25%</strong>, le plus élevé des deux.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">L&apos;assurance SCHL : primes par ratio prêt-valeur</h2>
      <p>Si votre mise de fonds est inférieure à 20%, l&apos;<InternalLink slug="hypotheque-assurance-schl-sagen-cmhc">assurance SCHL est obligatoire</InternalLink> :</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Ratio prêt-valeur</th>
              <th className="text-left py-2">Prime (% du prêt)</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">65% et moins</td><td>0,60%</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">65,01% – 75%</td><td>1,70%</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">75,01% – 80%</td><td>2,40%</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">80,01% – 85%</td><td>2,80%</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">85,01% – 90%</td><td>3,10%</td></tr>
            <tr><td className="py-2 pr-4">90,01% – 95%</td><td>4,00%</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-extrabold text-midnight">Conditions spécifiques travailleur temporaire</h2>
      <ul className="space-y-2">
        <li><strong>Permis de travail valide</strong> — fermé ou <InternalLink slug="hypotheque-permis-travail-ouvert">ouvert</InternalLink></li>
        <li><strong>Minimum 3 mois d&apos;emploi canadien</strong> (sauf relocalisation par l&apos;employeur)</li>
        <li>La propriété doit être occupée par le propriétaire (1 à 4 logements)</li>
        <li>Les dettes étrangères SONT incluses dans le calcul du ratio d&apos;endettement</li>
      </ul>

      <p>
        Prêt à connaître vos options ? Commencez par une <InternalLink slug="preapprobation-hypotheque-immigrant">préapprobation hypothécaire</InternalLink> pour
        savoir exactement combien vous pouvez emprunter.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 2: SANS HISTORIQUE CRÉDIT
  // ====================================================
  "hypotheque-sans-historique-credit": (
    <>
      <p>
        Pas d&apos;historique de crédit canadien ? Ce n&apos;est <strong>pas un obstacle</strong>. Le programme
        <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline"> SCHL Nouveaux Arrivants</a> accepte
        spécifiquement des preuves alternatives de solvabilité pour les immigrants arrivés depuis 5 ans ou moins.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Crédit alternatif accepté par la SCHL</h2>
      <p>
        La SCHL permet aux prêteurs d&apos;utiliser des <strong>méthodes alternatives</strong> pour évaluer votre
        solvabilité. Vous devez fournir au moins <strong>2 types de preuves</strong> sur les 12 derniers mois :
      </p>
      <ul className="space-y-2">
        <li><strong>Paiements de loyer :</strong> Reçus ou relevés bancaires montrant des paiements réguliers sur 12 mois</li>
        <li><strong>Factures récurrentes :</strong> Téléphone, internet, électricité, assurance — payées à temps</li>
        <li><strong>Épargne régulière :</strong> Relevés montrant des dépôts constants sur 12 mois</li>
        <li><strong>Crédit international :</strong> Rapport de crédit de votre pays d&apos;origine via <a href="https://www.consumer.equifax.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Equifax</a> ou TransUnion</li>
        <li><strong>Références bancaires :</strong> Lettres de votre banque à l&apos;étranger</li>
      </ul>
      <p>
        Pour en savoir plus sur l&apos;utilisation de votre historique de crédit étranger, consultez notre guide sur le <InternalLink slug="hypotheque-credit-international-alternative-data">crédit international et les données alternatives</InternalLink>.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Banques qui n&apos;exigent PAS de crédit canadien</h2>
      <ul className="space-y-2">
        <li><strong>TD :</strong> <a href="https://www.td.com/ca/en/personal-banking/solutions/newcomers-to-canada" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Pas de crédit canadien requis</a> pour RP de 5 ans et moins</li>
        <li><strong>CIBC :</strong> Aucun historique requis pour les 3 programmes Nouveaux Arrivants</li>
        <li><strong>BMO :</strong> <a href="https://www.bmo.com/main/personal/newcomers-to-canada/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Programme NewStart</a> avec carte crédit gratuite pour démarrer</li>
        <li><strong>Desjardins :</strong> Carte crédit gratuite dès l&apos;ouverture de compte</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Bâtir votre crédit en parallèle</h2>
      <p>
        Pendant que vous préparez votre dossier, commencez à bâtir votre crédit canadien.
        En 6 à 12 mois d&apos;utilisation responsable d&apos;une carte de crédit, vous pouvez atteindre un
        <InternalLink slug="hypotheque-score-credit-minimum-immigrant">score de 650+</InternalLink> — ce qui ouvre encore plus d&apos;options.
      </p>
      <ul className="space-y-2">
        <li>Obtenez une carte de crédit sécurisée (BMO NewStart, Desjardins)</li>
        <li>Payez toutes vos factures à temps, sans exception</li>
        <li>Gardez votre utilisation du crédit sous 30% de la limite</li>
        <li>Ne faites pas trop de demandes de crédit en peu de temps</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 3: PERMIS DE TRAVAIL OUVERT
  // ====================================================
  "hypotheque-permis-travail-ouvert": (
    <>
      <p>
        Vous détenez un <strong>permis de travail ouvert</strong> au Canada ? Bonne nouvelle : vous pouvez obtenir une hypothèque.
        Cependant, les exigences diffèrent selon que votre permis est ouvert ou fermé. Voici ce que vous devez savoir.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Permis ouvert vs permis fermé : les différences</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Critère</th>
              <th className="text-left py-2 pr-4">Permis fermé</th>
              <th className="text-left py-2">Permis ouvert</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Employeur</td><td className="pr-4">Lié à un employeur</td><td>Libre de changer</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Stabilité perçue</td><td className="pr-4">Plus stable (lettre employeur)</td><td>Moins prévisible</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Mise de fonds typique</td><td className="pr-4">5% – 10%</td><td>10% – 35%</td></tr>
            <tr><td className="py-2 pr-4">Banques favorables</td><td className="pr-4">La plupart</td><td>Scotiabank, CIBC, courtiers</td></tr>
          </tbody>
        </table>
      </div>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Programmes bancaires pour permis ouvert</h2>
      <ul className="space-y-2">
        <li><strong>Scotiabank StartRight :</strong> <a href="https://www.scotiabank.com/ca/en/personal/programs/start-right.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Spécifiquement ouvert</a> aux résidents temporaires, mise de fonds 5%</li>
        <li><strong>CIBC Travailleurs Étrangers :</strong> Programme dédié, accepte permis ouvert</li>
        <li><strong>Courtiers hypothécaires :</strong> Accès à des prêteurs alternatifs plus flexibles</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Types de permis ouverts acceptés</h2>
      <p>
        Selon <a href="https://www.canada.ca/en/immigration-refugees-citizenship.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Immigration Canada</a>, les permis ouverts incluent :
      </p>
      <ul className="space-y-2">
        <li><strong>PGWP :</strong> Permis postdiplôme — voir notre <InternalLink slug="hypotheque-etudiant-permis-postdiplome">guide étudiant PGWP</InternalLink></li>
        <li><strong>Conjoint de travailleur qualifié :</strong> Permis ouvert lié au statut du conjoint</li>
        <li><strong>PVT / IEC :</strong> Programme vacances-travail (durée limitée, plus difficile)</li>
        <li><strong>Demandeur de RP :</strong> Permis ouvert en attente de résidence permanente</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Conseils pour maximiser vos chances</h2>
      <ul className="space-y-2">
        <li>Obtenez une lettre d&apos;emploi confirmant votre poste et salaire</li>
        <li>Montrez au moins 3 mois de talons de paie canadiens</li>
        <li>Préparez vos <InternalLink slug="hypotheque-sans-historique-credit">preuves de crédit alternatif</InternalLink> si vous n&apos;avez pas d&apos;historique canadien</li>
        <li>Envisagez une mise de fonds plus élevée pour renforcer votre dossier</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 4: ÉTUDIANT PERMIS POSTDIPLÔME
  // ====================================================
  "hypotheque-etudiant-permis-postdiplome": (
    <>
      <p>
        Vous êtes étudiant international avec un <strong>permis de travail postdiplôme (PGWP)</strong> ? Acheter une propriété
        au Canada est possible, mais les conditions sont spécifiques. Voici votre guide complet.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Admissibilité avec le PGWP</h2>
      <p>
        Le PGWP est un <InternalLink slug="hypotheque-permis-travail-ouvert">permis de travail ouvert</InternalLink> délivré par
        <a href="https://www.canada.ca/en/immigration-refugees-citizenship.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline"> Immigration Canada</a> aux diplômés d&apos;établissements canadiens désignés.
      </p>
      <ul className="space-y-2">
        <li><strong>Durée :</strong> 1 à 3 ans selon le programme d&apos;études</li>
        <li><strong>Statut SCHL :</strong> Résident non permanent avec permis de travail — admissible au programme Nouveaux Arrivants</li>
        <li><strong>Défi principal :</strong> Durée limitée du permis et historique d&apos;emploi court</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Ce que les banques exigent</h2>
      <ul className="space-y-2">
        <li><strong>Emploi à temps plein :</strong> Minimum 3 mois avec le même employeur</li>
        <li><strong>Revenu stable :</strong> Lettre d&apos;emploi + talons de paie récents</li>
        <li><strong>Mise de fonds :</strong> 5% minimum (souvent 10-20% recommandé pour compenser la durée du permis)</li>
        <li><strong>Crédit :</strong> Score 600+ ou <InternalLink slug="hypotheque-sans-historique-credit">crédit alternatif</InternalLink></li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Banques les plus favorables aux PGWP</h2>
      <ul className="space-y-2">
        <li><strong>Scotiabank StartRight :</strong> Accepte explicitement les résidents temporaires</li>
        <li><strong>CIBC Travailleurs Étrangers :</strong> Pas de crédit canadien requis</li>
        <li><strong>TD :</strong> Évalue au cas par cas, favorable si demande de RP en cours</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Stratégie optimale</h2>
      <p>
        Si vous avez déposé une demande de résidence permanente, mentionnez-le dans votre dossier. Les banques y voient
        un signal positif de stabilité. Commencez aussi à bâtir votre crédit dès l&apos;obtention du PGWP avec une carte sécurisée.
      </p>
      <p>
        Vérifiez aussi les <InternalLink slug="hypotheque-taxe-acheteur-etranger-exemption">exemptions à la taxe sur les acheteurs étrangers</InternalLink> qui
        peuvent s&apos;appliquer aux détenteurs de PGWP.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 5: FRANCOPHONE QUÉBEC
  // ====================================================
  "hypotheque-francophone-quebec": (
    <>
      <p>
        Acheter une maison au Québec ressemble à un achat ailleurs au Canada pour le financement : mêmes règles fédérales de qualification, même assurance prêt hypothécaire sous 20 % de mise de fonds.
        Mais la transaction, elle, suit des règles propres à la province : c&apos;est un <strong>notaire</strong> qui signe l&apos;acte d&apos;hypothèque, la municipalité vous envoie la <strong>taxe de bienvenue</strong> quelques semaines après l&apos;achat,
        et depuis 2026 Québec rembourse une bonne partie de cette taxe aux premiers acheteurs. Ce guide reprend chaque étape, avec un exemple chiffré à Laval et à Montréal, puis les points propres aux nouveaux arrivants.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Hypothèque au Québec : la réponse courte</h2>
      <p>
        Pour obtenir une hypothèque au Québec, vous devez réussir les mêmes tests que partout au Canada : des ratios d&apos;endettement sous les limites (39 % et 44 % du revenu brut pour un prêt assuré par la SCHL)
        calculés au taux de qualification du BSIF, et une mise de fonds d&apos;au moins 5 % jusqu&apos;à 500 000 $. Ce qui change au Québec, ce sont les frais : l&apos;hypothèque est obligatoirement reçue par un notaire,
        et vous payez des droits de mutation calculés par tranches, en partie remboursables depuis 2026 si c&apos;est votre première habitation.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-base border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Étape</th>
              <th className="text-left py-2 pr-4">Au Québec</th>
              <th className="text-left py-2">Qui fixe la règle</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Qualification au prêt</td><td className="pr-4">Ratios ABD/ATD et test de résistance, comme ailleurs au Canada</td><td>SCHL, BSIF, prêteur</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Mise de fonds et assurance</td><td className="pr-4">5 % jusqu&apos;à 500 000 $, 10 % au-delà ; prime d&apos;assurance si moins de 20 %</td><td>SCHL (règles fédérales)</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Signature de l&apos;hypothèque</td><td className="pr-4">Acte notarié reçu par un notaire</td><td>Code civil du Québec</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Taxe de bienvenue</td><td className="pr-4">Droits de mutation par tranches, payés à la municipalité</td><td>Loi provinciale, municipalités</td></tr>
            <tr><td className="py-2 pr-4">Aide au premier acheteur</td><td className="pr-4">Crédit d&apos;impôt pour accès à la propriété (jusqu&apos;à 5 875 $) et crédit pour achat d&apos;une habitation (jusqu&apos;à 1 400 $)</td><td>Revenu Québec</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-extrabold text-midnight">Se qualifier : les mêmes règles qu&apos;ailleurs au Canada</h2>
      <p>
        Le prêt hypothécaire relève du droit fédéral pour sa qualification. La{" "}
        <a href="https://www.cmhc-schl.gc.ca/fr/professionnels/financement-de-projets-et-financement-hypothecaire/assurance-pret-hypothecaire/calcul-des-rapports-abd-et-atd" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL</a>{" "}
        plafonne le ratio d&apos;amortissement brut de la dette (ABD : capital, intérêts, impôt foncier, chauffage et 50 % des charges de copropriété) à <strong>39 %</strong> du revenu brut,
        et le ratio d&apos;amortissement total de la dette (ATD : les mêmes frais plus vos autres dettes) à <strong>44 %</strong>.
        Ces ratios sont calculés au taux admissible : selon le{" "}
        <a href="https://www.osfi-bsif.gc.ca/fr/surveillance/institutions-financieres/banques/taux-admissible-minimal-pour-prets-hypothecaires-non-assures" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">BSIF</a>,
        le plus élevé entre votre taux contractuel majoré de 2 % et 5,25 %. C&apos;est le <a href="/outils/simulateur-stress-test" className="text-gold hover:underline font-semibold">test de résistance</a>.
      </p>
      <p>
        Pour la mise de fonds, la{" "}
        <a href="https://cmhc-schl.gc.ca/consommateurs/acheter-une-maison/assurance-pret-hypothecaire-pour-les-consommateurs/suisje-admissible-a-lassurance-pret" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL</a>{" "}
        exige 5 % jusqu&apos;à 500 000 $ de prix, puis 10 % sur la partie qui dépasse 500 000 $, pour une propriété de moins de 1 500 000 $. Sous 20 % de mise de fonds, le prêt doit être assuré.
        Particularité à retenir : au Québec, comme en Ontario et en Saskatchewan, la prime d&apos;assurance SCHL est soumise à la taxe de vente provinciale, et cette taxe <strong>ne peut pas être ajoutée au prêt</strong> :
        elle se paie comptant à la clôture. Le <a href="/outils/calculateur-prime-schl" className="text-gold hover:underline font-semibold">calculateur de prime SCHL</a> estime la prime selon votre mise de fonds,
        et notre guide de l&apos;<InternalLink slug="assurance-hypothecaire-schl-primes-guide-2026">assurance hypothécaire SCHL</InternalLink> explique le barème.
      </p>
      <p>
        Les prêteurs actifs au Québec sont les mêmes grandes banques qu&apos;ailleurs, auxquelles s&apos;ajoutent les caisses Desjardins et des institutions québécoises. Toutes servent leurs clients en français, mais leurs critères
        pour un dossier atypique (revenu récent, crédit court) varient : comparer plusieurs offres, directement ou par un courtier hypothécaire, reste la meilleure protection. Notre comparatif{" "}
        <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier ou banque</InternalLink> détaille les deux voies.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Le notaire : obligatoire pour l&apos;hypothèque</h2>
      <p>
        Au Québec, une hypothèque immobilière doit être constituée par un acte notarié en minute, c&apos;est-à-dire reçu par un notaire (Code civil du Québec, art. 2693 ;{" "}
        <a href="https://educaloi.qc.ca/capsules/les-hypotheques/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Éducaloi</a> le résume ainsi).
        Là où l&apos;Ontario passe par un avocat, c&apos;est donc un notaire qui reçoit l&apos;acte de vente et l&apos;acte d&apos;hypothèque, vérifie les titres, publie les actes au registre foncier et verse les fonds au vendeur.
      </p>
      <ul className="space-y-2">
        <li><strong>Qui le choisit ?</strong> En général, l&apos;acheteur choisit le notaire et paie ses honoraires. Demandez une soumission écrite à deux ou trois études : les honoraires ne sont pas fixés par un barème public.</li>
        <li><strong>Ce qu&apos;il vous demandera :</strong> pièces d&apos;identité, offre de financement du prêteur, preuve de la provenance de la mise de fonds, et le certificat de localisation de la propriété.</li>
        <li><strong>Le certificat de localisation :</strong> préparé par un arpenteur-géomètre, il décrit la propriété et ses limites. Le prêteur et le notaire l&apos;exigent généralement ; vérifiez dans la promesse d&apos;achat qui doit fournir un certificat à jour.</li>
      </ul>
      <p>
        Notre guide <InternalLink slug="notaire-vs-avocat-cloture-immobiliere-immigrant-guide">notaire ou avocat à la clôture</InternalLink> compare les deux systèmes si vous avez déjà acheté dans une autre province.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">La taxe de bienvenue : calcul et barème</h2>
      <p>
        La « taxe de bienvenue » est le nom courant des droits sur les mutations immobilières. Selon{" "}
        <a href="https://www.quebec.ca/gouvernement/gestion-municipale/finances-fiscalite-municipales/fiscalite/droits-mutations-immobilieres" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Québec.ca</a>,
        c&apos;est l&apos;acheteur qui la paie, à la municipalité, et il dispose de 31 jours après l&apos;envoi du compte avant que des intérêts s&apos;appliquent. La base d&apos;imposition est la plus élevée de trois valeurs :
        le prix payé, le prix inscrit à l&apos;acte, ou l&apos;évaluation municipale multipliée par le facteur comparatif. Les tranches sont indexées chaque année ; pour un transfert en 2027 :
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-base border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Tranche de la base d&apos;imposition (2027)</th>
              <th className="text-left py-2">Taux</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Jusqu&apos;à 64 400 $</td><td>0,5 %</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">De 64 400 $ à 322 600 $</td><td>1 %</td></tr>
            <tr><td className="py-2 pr-4">Au-delà de 322 600 $</td><td>1,5 %</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Une municipalité peut fixer un taux plus élevé sur la partie qui dépasse 500 000 $, jusqu&apos;à 3 %, et Montréal peut aller au-delà. Selon{" "}
        <a href="https://montreal.ca/articles/comment-sont-calcules-les-droits-sur-les-mutations-immobilieres-9279" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">montreal.ca</a>,
        les taux montréalais de 2027 passent à 1,5 % de 322 600 $ à 552 300 $, 2 % jusqu&apos;à 1 104 700 $, 2,5 % jusqu&apos;à 2 136 500 $, 3,5 % jusqu&apos;à 3 113 000 $ et 4 % au-delà.
        Avant de faire une offre ailleurs qu&apos;à Montréal, vérifiez sur le site de votre municipalité si elle applique un taux majoré. Notre comparatif des{" "}
        <InternalLink slug="droits-mutation-immobiliere-province-rabais-premier-acheteur">droits de mutation par province</InternalLink> situe le Québec par rapport aux autres provinces.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Premiers acheteurs : la taxe de bienvenue remboursée en partie</h2>
      <p>
        Depuis l&apos;année d&apos;imposition 2026,{" "}
        <a href="https://www.revenuquebec.ca/fr/salle-de-presse/nouvelles-fiscales/details/2026-04-21/instauration-dun-credit-dimpot-remboursable-pour-acces-a-la-propriete/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Revenu Québec</a>{" "}
        accorde un <strong>crédit d&apos;impôt remboursable pour accès à la propriété</strong>. Il rembourse 100 % des premiers 5 000 $ de droits de mutation et 25 % des 3 500 $ suivants, soit au plus <strong>5 875 $</strong>.
        Il diminue de 2,35 % de la partie de la base d&apos;imposition qui dépasse 750 000 $ et disparaît à 1 000 000 $. Les principales conditions publiées :
      </p>
      <ul className="space-y-2">
        <li>résider au Québec à la fin de l&apos;année d&apos;imposition ;</li>
        <li>avoir acquis l&apos;habitation dans l&apos;année et avoir payé les droits de mutation en totalité ;</li>
        <li>première habitation : ni vous ni votre conjoint ne devez avoir été propriétaires d&apos;un logement que vous occupiez pendant la période de référence, qui commence au début de la quatrième année civile précédant l&apos;achat.</li>
      </ul>
      <p>
        Un versement anticipé est possible si la base d&apos;imposition ne dépasse pas 1 000 000 $ et que le crédit estimé dépasse 1 000 $, avec une demande au plus tard le 1er décembre de l&apos;année.
        S&apos;y ajoute le <a href="https://www.revenuquebec.ca/fr/citoyens/credits-dimpot/credit-dimpot-pour-achat-dune-habitation/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">crédit d&apos;impôt pour achat d&apos;une habitation</a>,
        d&apos;au plus 1 400 $ par habitation admissible, que Revenu Québec présente comme pouvant s&apos;appliquer « également ». Les conditions détaillées des deux crédits figurent dans le formulaire TP-752.HA.
      </p>
      <p>
        Côté fédéral, le RAP permet de retirer jusqu&apos;à 60 000 $ de vos REER pour la mise de fonds selon l&apos;
        <a href="https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/reer-regimes-connexes/est-regime-accession-a-propriete/comment-retirer-fonds-reer-cadre-regime-accession-a-propriete.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">ARC</a>,
        et il se combine avec le CELIAPP : voir notre guide <InternalLink slug="celiapp-rap-immigrant-premier-acheteur-2026">CELIAPP et RAP</InternalLink>.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Exemple chiffré : une maison à 450 000 $ à Laval</h2>
      <p>
        Cas <strong>hypothétique</strong> : un couple achète en 2027 une maison à 450 000 $ à Laval, sa première au Canada, avec 45 000 $ de mise de fonds (10 %). On suppose que la municipalité applique le barème de base.
      </p>
      <ul className="space-y-2">
        <li><strong>Prêt et prime :</strong> 405 000 $ empruntés, soit un ratio prêt-valeur de 90 %. Selon le barème de la SCHL, la prime est de 3,10 %, soit 12 555 $, ajoutés au prêt (417 555 $). La taxe provinciale sur cette prime se paie comptant.</li>
        <li><strong>Taxe de bienvenue :</strong> 0,5 % × 64 400 $ = 322 $ ; 1 % × 258 200 $ = 2 582 $ ; 1,5 % × 127 400 $ = 1 911 $. Total : <strong>4 815 $</strong>.</li>
        <li><strong>Crédit pour accès à la propriété :</strong> les droits restent sous 5 000 $, le crédit les couvre donc en totalité : 4 815 $ remboursés, auxquels peut s&apos;ajouter le crédit pour achat d&apos;une habitation (au plus 1 400 $), si les conditions sont remplies.</li>
        <li><strong>Qualification :</strong> à un taux contractuel supposé de 4,5 %, le taux admissible est de 6,5 %. Le paiement de qualification sur 25 ans est d&apos;environ 2 800 $ par mois. Avec 450 $ de taxes et de chauffage (hypothèse), il faut environ <strong>100 000 $</strong> de revenu brut annuel pour rester sous 39 % d&apos;ABD, sans autre dette.</li>
      </ul>
      <p>
        <strong>Même couple, maison à 650 000 $ à Montréal :</strong> mise de fonds minimale de 25 000 $ + 15 000 $ = 40 000 $. Droits de mutation 2027 : 322 $ + 2 582 $ + 1,5 % × 229 700 $ (3 446 $) + 2 % × 97 700 $ (1 954 $) = environ <strong>8 304 $</strong>.
        Crédit : 5 000 $ + 25 % × 3 304 $ = environ <strong>5 826 $</strong>, sans réduction puisque la base reste sous 750 000 $. Il reste près de 2 500 $ à votre charge.
      </p>
      <p>
        Ces calculs sont des ordres de grandeur : la base d&apos;imposition peut dépasser le prix si l&apos;évaluation municipale ajustée est plus élevée, et chaque prêteur applique ses propres règles. Refaites-les avec vos chiffres dans le{" "}
        <a href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de montant empruntable</a>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Les autres frais à prévoir au Québec</h2>
      <ul className="space-y-2">
        <li><strong>Inspection préachat :</strong> non obligatoire, mais une condition d&apos;inspection dans la promesse d&apos;achat vous protège. Voir notre guide de l&apos;<InternalLink slug="offre-achat-conditions-inspection-preachat-immigrant">offre d&apos;achat et de l&apos;inspection</InternalLink>.</li>
        <li><strong>Honoraires du notaire et frais de publication</strong> des actes au registre foncier.</li>
        <li><strong>Ajustements à la clôture :</strong> taxes municipales et scolaires déjà payées par le vendeur, que vous lui remboursez au prorata.</li>
        <li><strong>Assurance habitation :</strong> le prêteur exige une preuve d&apos;assurance avant de verser les fonds.</li>
        <li><strong>Taxe de vente provinciale sur la prime SCHL</strong>, payable comptant.</li>
      </ul>
      <p>
        La SCHL rappelle que les frais de clôture représentent souvent de 1,5 % à 4 % du prix d&apos;achat, en plus de la mise de fonds. Notre{" "}
        <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">liste des frais cachés</InternalLink> vous aide à n&apos;en oublier aucun.
        Retenez surtout le calendrier : la taxe de bienvenue arrive quelques semaines après la clôture, alors que le crédit d&apos;impôt ne vous est versé qu&apos;avec la déclaration de revenus ou par versement anticipé. Il faut pouvoir l&apos;avancer.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Nouveaux arrivants au Québec : les points d&apos;attention</h2>
      <ul className="space-y-2">
        <li><strong>Résidents temporaires :</strong> l&apos;achat d&apos;une propriété résidentielle par des non-Canadiens est encadré par une loi fédérale, avec des exemptions selon le statut. Vérifiez votre cas dans notre guide de l&apos;<InternalLink slug="interdiction-achat-non-canadien-exemptions-2027">interdiction d&apos;achat et ses exemptions</InternalLink> avant toute promesse d&apos;achat.</li>
        <li><strong>Propriété dans votre pays d&apos;origine :</strong> la condition de première habitation du crédit québécois porte sur la période de référence. La page de Revenu Québec ne précise pas si un logement détenu à l&apos;étranger compte : vérifiez-le avant d&apos;intégrer ce crédit dans votre budget.</li>
        <li><strong>Mise de fonds venant de l&apos;étranger :</strong> le notaire et le prêteur demanderont d&apos;en retracer l&apos;origine. Prévoyez les relevés en amont ; voir notre guide pour <InternalLink slug="transferer-mise-de-fonds-etranger-canada">transférer une mise de fonds de l&apos;étranger</InternalLink>.</li>
        <li><strong>Historique de crédit court :</strong> les prêteurs peuvent accepter d&apos;autres preuves selon les programmes ; voir notre guide sur l&apos;<InternalLink slug="hypotheque-sans-historique-credit">hypothèque sans historique de crédit</InternalLink>.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Questions fréquentes : hypothèque au Québec</h2>
      <p><strong>Faut-il obligatoirement un notaire pour acheter une maison au Québec ?</strong><br />
        Pour l&apos;hypothèque, oui : une hypothèque immobilière doit être constituée par acte notarié en minute. En pratique, le même notaire reçoit l&apos;acte de vente et l&apos;acte d&apos;hypothèque, et publie les deux au registre foncier.</p>
      <p><strong>Comment calculer la taxe de bienvenue au Québec ?</strong><br />
        On applique le barème par tranches à la base d&apos;imposition (le plus élevé entre le prix, le prix inscrit à l&apos;acte et l&apos;évaluation municipale ajustée). En 2027 : 0,5 % jusqu&apos;à 64 400 $, 1 % jusqu&apos;à 322 600 $, 1,5 % au-delà, avec des taux plus élevés à Montréal et dans certaines municipalités au-delà de 500 000 $. Pour une base de 350 000 $, Québec.ca donne 3 315 $.</p>
      <p><strong>La taxe de bienvenue est-elle remboursée aux premiers acheteurs ?</strong><br />
        En partie, depuis 2026 : le crédit d&apos;impôt remboursable pour accès à la propriété couvre 100 % des premiers 5 000 $ de droits et 25 % des 3 500 $ suivants, au plus 5 875 $, avec une réduction au-delà de 750 000 $ de base d&apos;imposition.</p>
      <p><strong>Quand faut-il payer la taxe de bienvenue ?</strong><br />
        Le droit est dû dès le transfert, mais la municipalité vous envoie un compte : vous avez 31 jours après l&apos;envoi de ce compte avant que des intérêts courent. Certaines municipalités permettent de payer en plusieurs versements.</p>
      <p><strong>Les règles de qualification sont-elles différentes au Québec ?</strong><br />
        Non. Les ratios ABD et ATD, le taux admissible du BSIF, la mise de fonds minimale et l&apos;assurance prêt hypothécaire sont les mêmes partout au Canada. La seule différence liée à l&apos;assurance : la taxe de vente provinciale sur la prime, payable comptant.</p>
      <p><strong>Un nouvel arrivant peut-il obtenir le crédit pour accès à la propriété ?</strong><br />
        Les conditions publiées portent sur la résidence au Québec en fin d&apos;année, le paiement des droits et l&apos;absence de logement occupé en propriété pendant la période de référence, sans condition de citoyenneté mentionnée. Vérifiez votre situation dans le formulaire TP-752.HA, surtout si vous étiez propriétaire à l&apos;étranger.</p>

      <p>
        Pour savoir où vous en êtes, le <a href="/wizard/quebec" className="text-gold hover:underline font-semibold">questionnaire gratuit pour le Québec</a> analyse votre situation et vous envoie un diagnostic par e-mail.
      </p>

      <p className="text-base text-gray-500">
        Sources consultées le 22 décembre 2026 : Revenu Québec, « Instauration d&apos;un crédit d&apos;impôt remboursable pour accès à la propriété » (21 avril 2026), « Montant du crédit d&apos;impôt pour accès à la propriété » (page mise à jour le 28 septembre 2026),
        « Crédit d&apos;impôt pour achat d&apos;une habitation » (31 août 2026) ; Québec.ca, « Droits sur les mutations immobilières » ; Ville de Montréal, « Comment sont calculés les droits sur les mutations immobilières » (2 décembre 2026) ;
        SCHL, « Calcul des rapports ABD et ATD », « Coûts de l&apos;assurance prêt hypothécaire » et « Suis-je admissible à l&apos;assurance prêt hypothécaire? » ; BSIF, « Taux admissible minimal » ; ARC, « Comment retirer des fonds des REER dans le cadre du RAP » (20 janvier 2026) ; Éducaloi, « Les hypothèques ».
        Les taux de l&apos;exemple chiffré sont hypothétiques et donnent des ordres de grandeur. Ce guide est informatif et ne remplace pas l&apos;analyse d&apos;un prêteur, d&apos;un notaire ou d&apos;un fiscaliste.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 6: PRÉAPPROBATION
  // ====================================================
  "preapprobation-hypotheque-immigrant": (
    <>
      <p>
        Avant de visiter des maisons, la plupart des acheteurs demandent une <strong>préapprobation hypothécaire</strong>, qu&apos;on appelle aussi
        préautorisation ou prêt préétabli selon les institutions. Elle vous dit combien un prêteur serait prêt à vous prêter, à quel taux, et pendant combien de temps ce taux reste réservé.
        Ce guide explique ce qu&apos;elle contient vraiment, ce qu&apos;elle ne garantit pas, comment le prêteur calcule votre montant maximal, et ce qui change quand on est arrivé récemment au Canada.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Préapprobation hypothécaire : la réponse courte</h2>
      <p>
        La préapprobation est une première analyse de votre dossier par un prêteur : il vérifie habituellement votre crédit, vos revenus, vos dettes et votre mise de fonds,
        puis fixe un montant maximal et réserve un taux d&apos;intérêt <strong>pendant 60 à 130 jours selon le prêteur</strong>, d&apos;après l&apos;
        <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/preautorisation-qualifier-hypotheque.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Agence de la consommation en matière financière du Canada (ACFC)</a>.
        Elle ne garantit pas le prêt : l&apos;approbation finale dépend encore de la propriété choisie, de sa valeur et de votre situation au moment de l&apos;achat.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Préqualification, préautorisation, préapprobation : quelle différence ?</h2>
      <p>
        Ces mots désignent des étapes que chaque prêteur définit à sa façon. L&apos;ACFC le dit elle-même : le processus peut porter d&apos;autres noms
        (« processus préalable », « préadmissibilité hypothécaire ») et les prêteurs n&apos;en fixent pas les étapes ni les critères de la même manière.
        En pratique, on retrouve deux niveaux :
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-base">
          <thead>
            <tr className="bg-cream">
              <th className="py-2 px-3 border-b border-gray-200">&nbsp;</th>
              <th className="py-2 px-3 border-b border-gray-200">Préqualification (estimation)</th>
              <th className="py-2 px-3 border-b border-gray-200">Préapprobation / préautorisation</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="py-2 px-3 border-b border-gray-100 font-semibold">Ce que vous fournissez</td><td className="py-2 px-3 border-b border-gray-100">Revenus et dettes déclarés</td><td className="py-2 px-3 border-b border-gray-100">Pièces justificatives (identité, emploi, mise de fonds, dettes)</td></tr>
            <tr><td className="py-2 px-3 border-b border-gray-100 font-semibold">Vérification du crédit</td><td className="py-2 px-3 border-b border-gray-100">Souvent aucune</td><td className="py-2 px-3 border-b border-gray-100">Habituellement oui</td></tr>
            <tr><td className="py-2 px-3 border-b border-gray-100 font-semibold">Taux réservé</td><td className="py-2 px-3 border-b border-gray-100">Non</td><td className="py-2 px-3 border-b border-gray-100">Oui, de 60 à 130 jours selon le prêteur</td></tr>
            <tr><td className="py-2 px-3 font-semibold">Utilité</td><td className="py-2 px-3">Se faire une idée du budget</td><td className="py-2 px-3">Magasiner avec un plafond crédible et un taux protégé</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Ce tableau résume l&apos;usage courant, pas une définition officielle : demandez toujours au prêteur ce que couvre exactement son document, si votre crédit a été vérifié
        et jusqu&apos;à quelle date le taux est réservé. Pour une première estimation sans démarche, le{" "}
        <Link href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de capacité d&apos;emprunt</Link> fait le même calcul qu&apos;une préqualification.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Comment le prêteur calcule votre montant maximal</h2>
      <p>
        Le montant inscrit sur une préapprobation ne vient pas du prix des maisons du quartier : il découle de trois calculs que tous les prêteurs font.
      </p>
      <ul className="space-y-2">
        <li>
          <strong>Le taux de qualification (test de résistance).</strong> Votre paiement n&apos;est pas calculé à votre taux réel, mais au plus élevé entre
          votre taux contractuel majoré de 2 % et 5,25 %. C&apos;est la règle du{" "}
          <a href="https://www.osfi-bsif.gc.ca/fr/surveillance/institutions-financieres/banques/taux-admissible-minimal-pour-prets-hypothecaires-non-assures" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">BSIF</a>{" "}
          pour les prêts non assurés, et la{" "}
          <a href="https://www.cmhc-schl.gc.ca/fr/professionnels/financement-de-projets-et-financement-hypothecaire/assurance-pret-hypothecaire/calcul-des-rapports-abd-et-atd" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL</a>{" "}
          applique le même taux aux prêts qu&apos;elle assure, qu&apos;ils soient à taux fixe ou variable. Détails dans notre guide du{" "}
          <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">stress test hypothécaire</InternalLink>.
        </li>
        <li>
          <strong>Le ratio ABD (amortissement brut de la dette).</strong> Capital et intérêts, taxes foncières et chauffage, plus 50 % des frais de copropriété le cas échéant.
          Pour un prêt assuré par la SCHL, la limite est de <strong>39 %</strong> du revenu brut.
        </li>
        <li>
          <strong>Le ratio ATD (amortissement total de la dette).</strong> Les mêmes frais plus vos autres dettes : prêt auto, prêt étudiant, et au moins 3 % du solde impayé
          des cartes de crédit et marges non garanties. Limite SCHL : <strong>44 %</strong>.
        </li>
      </ul>
      <p>
        La SCHL précise que ces ratios sont des lignes directrices et que d&apos;autres exigences peuvent s&apos;appliquer. Pour un prêt non assuré (mise de fonds de 20 % ou plus),
        chaque prêteur fixe ses propres limites. Vous pouvez tester vos chiffres avec le{" "}
        <Link href="/outils/calculateur-abd-atd" className="text-gold hover:underline font-semibold">calculateur ABD/ATD</Link> et le{" "}
        <Link href="/outils/simulateur-stress-test" className="text-gold hover:underline font-semibold">simulateur de stress test</Link>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Exemple chiffré : un ménage à 110 000 $ de revenu</h2>
      <p>
        Prenons un couple qui gagne 110 000 $ bruts par an (environ 9 167 $ par mois), rembourse 450 $ par mois de prêt auto,
        et prévoit 450 $ par mois de taxes foncières et de chauffage. Le prêteur lui propose un taux de 4,6 % sur 25 ans.
      </p>
      <ul className="space-y-2">
        <li>Taux de qualification : 4,6 % + 2 % = 6,6 %, plus élevé que 5,25 %.</li>
        <li>Plafond ABD : 39 % × 9 167 $ − 450 $ = environ 3 125 $ de paiement hypothécaire par mois.</li>
        <li>Plafond ATD : 44 % × 9 167 $ − 450 $ − 450 $ = environ 3 133 $. C&apos;est donc l&apos;ABD qui limite.</li>
        <li>Un paiement de 3 125 $ à 6,6 % sur 25 ans correspond à un prêt d&apos;environ 458 000 $.</li>
        <li>Au taux réel de 4,6 %, ce même prêt coûterait environ 2 575 $ par mois : l&apos;écart, c&apos;est la marge de sécurité qu&apos;impose le test.</li>
      </ul>
      <p>
        Avec 50 000 $ de mise de fonds, le prix maximal estimé tourne autour de 508 000 $, avant la prime d&apos;assurance SCHL, qui s&apos;ajoute au prêt et réduit d&apos;autant
        le prix accessible (voir le <Link href="/outils/calculateur-prime-schl" className="text-gold hover:underline font-semibold">calculateur de prime SCHL</Link>).
        Ce sont des ordres de grandeur calculés avec un paiement mensuel simple : chaque prêteur applique sa propre méthode de calcul des revenus, des taxes et du chauffage.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Les documents demandés</h2>
      <p>D&apos;après l&apos;ACFC, le prêteur demande en général :</p>
      <ul className="space-y-2">
        <li>une preuve d&apos;identité ;</li>
        <li>une preuve d&apos;emploi, par exemple un talon de paie récent (beaucoup de prêteurs demandent aussi une lettre d&apos;emploi indiquant poste, salaire et date d&apos;embauche) ;</li>
        <li>la preuve des fonds pour la mise de fonds et les frais de clôture ;</li>
        <li>le détail de vos autres actifs ;</li>
        <li>le détail de vos dettes et obligations : cartes de crédit, pension alimentaire, prêt auto, marge de crédit, prêt étudiant ;</li>
        <li>pour un travailleur autonome, les avis de cotisation de l&apos;ARC des deux dernières années ;</li>
        <li>parfois, des relevés bancaires et de placements récents.</li>
      </ul>
      <p>
        Rassemblez ces pièces avant de lancer la demande : un dossier complet évite les allers-retours. Notre{" "}
        <Link href="/outils/checklist-documents" className="text-gold hover:underline font-semibold">checklist des documents</Link> les reprend une par une.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Mise de fonds : le minimum à prévoir</h2>
      <p>
        Selon la{" "}
        <a href="https://cmhc-schl.gc.ca/consommateurs/acheter-une-maison/assurance-pret-hypothecaire-pour-les-consommateurs/suisje-admissible-a-lassurance-pret" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL</a>,
        la mise de fonds minimale est de 5 % jusqu&apos;à 500 000 $ de prix, puis de 10 % sur la partie qui dépasse 500 000 $, et le prix doit être inférieur à 1 500 000 $
        pour un prêt assuré de propriétaire-occupant. Pour une maison à 600 000 $, le minimum est donc de 25 000 $ + 10 000 $ = 35 000 $.
        En dessous de 20 % de mise de fonds, le prêt doit être assuré, d&apos;où la prime.
      </p>
      <p>
        La SCHL rappelle aussi que les frais de clôture peuvent représenter de 1,5 % à 4 % du prix d&apos;achat : le prêteur voudra voir que vous les avez en plus de la mise de fonds.
        Si l&apos;argent vient de l&apos;étranger, préparez la trace complète des virements (voir{" "}
        <InternalLink slug="transferer-mise-de-fonds-etranger-canada">transférer sa mise de fonds de l&apos;étranger</InternalLink>).
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Nouvel arrivant : ce qui change pour la préapprobation</h2>
      <p>
        Les règles de calcul sont les mêmes pour tous. Ce qui change, c&apos;est la façon de prouver les trois éléments que le prêteur examine.
      </p>
      <ul className="space-y-2">
        <li>
          <strong>Le crédit.</strong> Sans historique canadien, le prêteur ne trouve rien ou presque au bureau de crédit. Certains prêteurs et assureurs acceptent d&apos;autres preuves
          de bonne gestion : voir <InternalLink slug="hypotheque-sans-historique-credit">hypothèque sans historique de crédit</InternalLink> et{" "}
          <InternalLink slug="construire-credit-canadien-6-mois-immigrant">bâtir son crédit au Canada</InternalLink>.
        </li>
        <li>
          <strong>Le revenu.</strong> Le prêteur regarde votre emploi au Canada, sa nature (permanent, période d&apos;essai, contrat) et, selon les cas, votre statut d&apos;immigration.
          Voir <InternalLink slug="hypotheque-travailleur-temporaire-5pourcent">hypothèque avec un permis de travail temporaire</InternalLink> et{" "}
          <InternalLink slug="hypotheque-nouveau-resident-permanent-guide-complet">nouveau résident permanent</InternalLink>.
        </li>
        <li>
          <strong>La mise de fonds.</strong> Des fonds arrivés récemment de l&apos;étranger doivent être documentés de leur origine jusqu&apos;à votre compte canadien.
        </li>
        <li>
          <strong>Le droit d&apos;acheter.</strong> Certains acheteurs qui ne sont ni citoyens ni résidents permanents sont visés par l&apos;interdiction fédérale d&apos;achat :
          vérifiez votre cas avec l&apos;outil <Link href="/outils/eligibilite-achat-non-canadien" className="text-gold hover:underline font-semibold">éligibilité achat non-canadien</Link>.
        </li>
      </ul>
      <p>
        Les assureurs prévoient des conditions propres aux nouveaux arrivants : elles sont détaillées dans notre guide du{" "}
        <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">programme SCHL pour nouveaux arrivants</InternalLink>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Les 5 étapes, de la demande à l&apos;offre d&apos;achat</h2>
      <ol className="list-decimal pl-6 space-y-2">
        <li><strong>Estimer</strong> votre capacité avec un calculateur, pour savoir si le projet tient avant de faire vérifier votre crédit.</li>
        <li><strong>Rassembler</strong> les documents listés plus haut, y compris la preuve d&apos;origine de la mise de fonds.</li>
        <li><strong>Demander</strong> la préapprobation à une banque, une caisse ou par l&apos;intermédiaire d&apos;un courtier (voir <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier ou banque</InternalLink>).</li>
        <li><strong>Lire</strong> le document : montant maximal, taux, date d&apos;expiration de la réservation, conditions à remplir.</li>
        <li><strong>Magasiner sous le plafond</strong>, puis faire une offre d&apos;achat conditionnelle au financement (voir <InternalLink slug="offre-achat-conditions-inspection-preachat-immigrant">offre d&apos;achat et conditions</InternalLink>).</li>
      </ol>
      <p>
        Pour les délais entre l&apos;offre et la signature chez le notaire, consultez le guide{" "}
        <InternalLink slug="hypotheque-timeline-fermeture-immigrant">combien de temps pour obtenir une hypothèque</InternalLink>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Pourquoi une préapprobation peut ne pas aboutir</h2>
      <p>
        L&apos;ACFC insiste : le prêteur peut refuser l&apos;hypothèque même après une préapprobation. Les causes les plus courantes sont prévisibles :
      </p>
      <ul className="space-y-2">
        <li>la propriété est évaluée à un prix inférieur à l&apos;offre, ce qui change le montant prêté et la mise de fonds nécessaire ;</li>
        <li>votre situation a changé : nouvel emploi, fin de contrat, nouvelle dette (auto, meubles à crédit) ;</li>
        <li>la réservation de taux a expiré et les taux ont monté ;</li>
        <li>une pièce du dossier n&apos;a pas pu être confirmée.</li>
      </ul>
      <p>
        Dans ces cas, l&apos;ACFC indique que le prêteur peut proposer un prêt plus petit, un taux plus élevé, une mise de fonds plus importante ou un cosignataire
        (voir <InternalLink slug="hypotheque-cosignataire-parent-immigrant">cosignataire</InternalLink>). La règle d&apos;or entre la préapprobation et la clôture :
        ne rien changer à votre situation financière sans en parler au prêteur.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Questions fréquentes sur la préapprobation hypothécaire</h2>
      <p><strong>Combien de temps dure une préapprobation hypothécaire ?</strong><br />
        Le taux est réservé de 60 à 130 jours selon le prêteur, d&apos;après l&apos;ACFC. Passé ce délai, il faut la renouveler, avec le taux du moment.</p>
      <p><strong>La préapprobation garantit-elle que j&apos;obtiendrai le prêt ?</strong><br />
        Non. Elle fixe un maximum, pas un prêt acquis. L&apos;approbation finale dépend de la propriété, de sa valeur, de votre mise de fonds et de votre situation au moment de l&apos;achat.</p>
      <p><strong>Préapprobation et préautorisation, est-ce la même chose ?</strong><br />
        Oui dans la plupart des cas : ce sont des noms différents pour la même démarche, que chaque prêteur organise à sa façon. La préqualification, elle, est généralement une simple estimation.</p>
      <p><strong>Le prêteur vérifie-t-il mon dossier de crédit ?</strong><br />
        Habituellement oui, selon l&apos;ACFC. Le document d&apos;autorisation que vous signez le précise : lisez-le avant de multiplier les demandes auprès de plusieurs prêteurs.</p>
      <p><strong>Puis-je obtenir une préapprobation sans historique de crédit canadien ?</strong><br />
        C&apos;est possible chez certains prêteurs, avec d&apos;autres preuves de bonne gestion financière. Les conditions varient selon le prêteur et l&apos;assureur : un courtier peut vous orienter.</p>
      <p><strong>Quel revenu faut-il pour emprunter 400 000 $ ?</strong><br />
        Cela dépend du taux, des taxes et de vos dettes. Avec un taux de qualification de 6,6 % sur 25 ans, 450 $ de taxes et chauffage et aucune autre dette, il faut environ 98 000 $ de revenu brut
        pour respecter un ABD de 39 %. C&apos;est une estimation : refaites le calcul avec vos chiffres dans le calculateur de capacité d&apos;emprunt.</p>

      <p className="text-sm text-gray-500">
        Sources consultées le 5 décembre 2026 : ACFC, « Obtenir une préapprobation hypothécaire » (page modifiée le 15 octobre 2025) ; SCHL, « Calcul des rapports ABD et ATD » ;
        SCHL, « Suis-je admissible à l&apos;assurance prêt hypothécaire ? » ; BSIF, « Taux admissible minimal pour les prêts hypothécaires non assurés ».
        Ce guide est informatif et ne remplace pas l&apos;analyse d&apos;un prêteur.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 7: CONJOINT CHÔMEUR
  // ====================================================
  "hypotheque-conjoint-chomeur-revenu": (
    <>
      <p>
        Votre conjoint n&apos;a pas encore trouvé d&apos;emploi au Canada ? Cela ne signifie pas que vous ne pouvez
        pas acheter. Plusieurs stratégies permettent d&apos;obtenir une hypothèque avec <strong>un seul revenu</strong>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Impact sur les ratios d&apos;endettement</h2>
      <p>
        La <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL</a> calcule
        vos ratios sur le revenu du ménage. Avec un seul revenu :
      </p>
      <ul className="space-y-2">
        <li><strong>ABD (Amortissement Brut de la Dette) :</strong> Max 35% de VOTRE revenu seul</li>
        <li><strong>ATD (Amortissement Total de la Dette) :</strong> Max 42% de VOTRE revenu seul</li>
        <li>Les dettes du conjoint SONT incluses même s&apos;il ne travaille pas</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Stratégies pour maximiser votre capacité</h2>
      <ul className="space-y-2">
        <li><strong>Demande individuelle :</strong> Faire la demande seul(e) pour exclure les dettes du conjoint</li>
        <li><strong>Mise de fonds élevée :</strong> Réduire le montant emprunté pour respecter les ratios</li>
        <li><strong><InternalLink slug="hypotheque-cosignataire-parent-immigrant">Co-signataire</InternalLink> :</strong> Un parent ou proche avec revenu canadien peut renforcer le dossier</li>
        <li><strong><InternalLink slug="hypotheque-amortissement-duree-choix">Amortissement 30 ans</InternalLink> :</strong> Réduit les paiements mensuels (premiers acheteurs uniquement)</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Exemple concret</h2>
      <p>
        Avec un revenu annuel de <strong>80 000$</strong>, un ratio ABD de 35% permet des paiements mensuels
        de logement d&apos;environ <strong>2 333$</strong>. Selon le taux et l&apos;amortissement, cela peut représenter
        une hypothèque d&apos;environ <strong>350 000$ à 400 000$</strong>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Quand le conjoint trouve un emploi</h2>
      <p>
        Dès que votre conjoint obtient un emploi, vous pouvez envisager un <InternalLink slug="hypotheque-refinancement-renouvellement-immigrant">refinancement</InternalLink> pour
        augmenter votre capacité d&apos;emprunt ou améliorer vos conditions.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 8: REVENU ÉTRANGER
  // ====================================================
  "hypotheque-revenu-etranger-convert": (
    <>
      <p>
        Vous gagnez encore des revenus de l&apos;étranger ? Certaines banques canadiennes acceptent de les inclure dans
        votre demande d&apos;hypothèque, mais sous <strong>conditions strictes</strong>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Ce que la SCHL accepte et refuse</h2>
      <ul className="space-y-2">
        <li><strong>Revenu d&apos;emploi étranger :</strong> Accepté par certaines banques (pas toutes), avec preuves</li>
        <li><strong>Revenu locatif étranger :</strong> NON inclus dans les calculs SCHL</li>
        <li><strong>Dettes étrangères :</strong> TOUJOURS incluses dans le calcul du ratio d&apos;endettement</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Comment convertir votre revenu</h2>
      <p>
        La conversion se fait au taux de change de la <a href="https://www.bankofcanada.ca/rates/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Banque du Canada</a> au
        moment de la demande. Les banques appliquent souvent une décote de 10-25% pour tenir compte de la volatilité.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Documents requis pour revenu étranger</h2>
      <ul className="space-y-2">
        <li>Déclarations de revenus du pays d&apos;origine (traduites et notariées)</li>
        <li>Relevés bancaires montrant les dépôts réguliers</li>
        <li>Contrat de travail ou preuves d&apos;activité professionnelle</li>
        <li>Lettre d&apos;un comptable confirmant les revenus</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Alternatives si le revenu étranger est refusé</h2>
      <ul className="space-y-2">
        <li>Utiliser le revenu étranger comme <strong>mise de fonds supplémentaire</strong> plutôt que comme revenu</li>
        <li>Se concentrer sur le revenu canadien et ajouter un <InternalLink slug="hypotheque-cosignataire-parent-immigrant">co-signataire</InternalLink></li>
        <li>Envisager un <InternalLink slug="hypotheque-travailleur-autonome-freelance">dossier travailleur autonome</InternalLink> si vous êtes freelance international</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 9: ALBERTA
  // ====================================================
  "hypotheque-alberta-immigrants-calgary-edmonton": (
    <>
      <p>
        L&apos;Alberta offre l&apos;un des marchés immobiliers les plus accessibles au Canada pour les immigrants,
        avec des prix bien inférieurs à Toronto et Vancouver, et <strong>aucune taxe provinciale de vente</strong>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Pourquoi l&apos;Alberta attire les immigrants</h2>
      <ul className="space-y-2">
        <li><strong>Prix médians abordables :</strong> Calgary ~500 000$, Edmonton ~400 000$ — bien sous le plafond SCHL de 1,5M$</li>
        <li><strong>Pas de taxe provinciale :</strong> L&apos;Alberta n&apos;a pas de PST, ce qui réduit le coût global</li>
        <li><strong>Économie diversifiée :</strong> Pétrole, technologie, agriculture, services</li>
        <li><strong>Programme d&apos;immigration provincial (AINP) :</strong> Voie accélérée vers la RP</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Frais d&apos;achat spécifiques Alberta</h2>
      <ul className="space-y-2">
        <li><strong>Land Title Transfer Fee :</strong> Calculé sur la valeur de la propriété</li>
        <li><strong>Pas de droits de mutation (taxe de bienvenue) :</strong> Contrairement au <InternalLink slug="hypotheque-francophone-quebec">Québec</InternalLink></li>
        <li><strong>Avocat (pas notaire) :</strong> L&apos;Alberta utilise le système de common law</li>
        <li><strong>Home inspection :</strong> Fortement recommandée, surtout pour les maisons plus anciennes</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Banques actives en Alberta</h2>
      <p>
        Toutes les grandes banques sont présentes. <a href="https://www.rbc.com/newcomers/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">RBC</a> et
        <a href="https://www.td.com/ca/en/personal-banking/solutions/newcomers-to-canada" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline"> TD</a> ont
        de fortes présences à Calgary et Edmonton avec des conseillers spécialisés en immigration.
      </p>
      <p>
        Comparez aussi avec les marchés de la <InternalLink slug="hypotheque-bc-immigrants-vancouver-victoria">Colombie-Britannique</InternalLink> et
        de l&apos;<InternalLink slug="hypotheque-ontario-immigrants-toronto">Ontario</InternalLink> pour faire le meilleur choix.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 10: COLOMBIE-BRITANNIQUE
  // ====================================================
  "hypotheque-bc-immigrants-vancouver-victoria": (
    <>
      <p>
        La Colombie-Britannique, et particulièrement Vancouver, offre un marché immobilier dynamique mais parmi
        les plus chers au Canada. Les immigrants doivent connaître les <strong>taxes supplémentaires</strong> et les stratégies pour réussir.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Le défi des prix en BC</h2>
      <p>
        Selon la <a href="https://www.bcrea.bc.ca/economics/monthly-statistics/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">BC Real Estate Association (BCREA)</a>,
        les prix en Colombie-Britannique restent parmi les plus élevés au pays.
      </p>
      <ul className="space-y-2">
        <li><strong>Vancouver :</strong> Prix médian maison ~1 200 000$ — proche du plafond SCHL 1,5M$</li>
        <li><strong>Victoria :</strong> Prix médian ~850 000$ — plus accessible</li>
        <li><strong>Kelowna, Nanaimo :</strong> Options plus abordables à partir de ~600 000$</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Taxes spécifiques BC</h2>
      <p>
        Le gouvernement de la BC impose plusieurs taxes sur les transactions immobilières. Consultez le
        site officiel de la <a href="https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Property Transfer Tax</a> pour les détails.
      </p>
      <ul className="space-y-2">
        <li><strong>Property Transfer Tax (PTT) :</strong> 1% sur les premiers 200 000$, 2% sur 200 001$ à 2M$, 3% au-dessus</li>
        <li><strong>Additional Property Transfer Tax :</strong> 20% supplémentaire pour les acheteurs étrangers dans certaines zones</li>
        <li><strong>Speculation and Vacancy Tax :</strong> Taxe annuelle sur les propriétés vacantes</li>
      </ul>
      <p>
        Vérifiez les <InternalLink slug="hypotheque-taxe-acheteur-etranger-exemption">exemptions à la taxe acheteur étranger</InternalLink> —
        les résidents permanents et certains travailleurs temporaires sont exemptés.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Stratégies pour acheter en BC</h2>
      <ul className="space-y-2">
        <li>Considérer un <InternalLink slug="hypotheque-maison-vs-condo-immigrant">condo</InternalLink> comme premier achat pour rester dans les limites d&apos;assurance SCHL</li>
        <li>Explorer les villes secondaires (Surrey, Burnaby, Langley) pour des prix plus bas</li>
        <li>Utiliser le <InternalLink slug="hypotheque-reer-rap-immigrant-premier-achat">RAP et le CELIAPP</InternalLink> pour maximiser votre mise de fonds</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 11: MANITOBA
  // ====================================================
  "hypotheque-manitoba-immigrants-winnipeg": (
    <>
      <p>
        Le Manitoba est l&apos;une des provinces les plus accueillantes pour les immigrants, avec un marché immobilier
        très abordable et un programme d&apos;immigration provincial réputé.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Un marché immobilier très accessible</h2>
      <ul className="space-y-2">
        <li><strong>Winnipeg :</strong> Prix médian ~350 000$ — parmi les plus bas des grandes villes canadiennes</li>
        <li><strong>Brandon, Steinbach :</strong> Encore plus abordable, à partir de ~250 000$</li>
        <li><strong>Avec 5% de mise de fonds :</strong> Seulement ~17 500$ pour une propriété de 350 000$</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Programme provincial d&apos;immigration (MPNP)</h2>
      <p>
        Le <a href="https://www.gov.mb.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Manitoba Provincial Nominee Program</a> est
        l&apos;un des plus actifs au Canada. Les nominees ont souvent un chemin accéléré vers la RP, ce qui renforce considérablement leur dossier hypothécaire.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Frais d&apos;achat au Manitoba</h2>
      <ul className="space-y-2">
        <li><strong>Land Transfer Tax :</strong> Progressive, de 0% à 2% selon la valeur</li>
        <li><strong>Avocat :</strong> Obligatoire pour la fermeture (1 000$ à 2 000$)</li>
        <li><strong>PST sur assurance SCHL :</strong> Le Manitoba applique la taxe provinciale sur la prime d&apos;<InternalLink slug="hypotheque-assurance-schl-sagen-cmhc">assurance hypothécaire</InternalLink></li>
      </ul>

      <p>
        Comparez avec l&apos;<InternalLink slug="hypotheque-alberta-immigrants-calgary-edmonton">Alberta</InternalLink> et
        le <InternalLink slug="hypotheque-francophone-quebec">Québec</InternalLink> pour trouver la province qui correspond le mieux à votre budget.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 12: MAISON VS CONDO
  // ====================================================
  "hypotheque-maison-vs-condo-immigrant": (
    <>
      <p>
        Maison ou condo ? C&apos;est l&apos;une des premières décisions à prendre. Pour un immigrant, le choix a des
        implications directes sur le <strong>financement, les ratios d&apos;endettement et le budget mensuel</strong>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Comparaison financière</h2>
      <p>
        La <a href="https://www.cmhc-schl.gc.ca/professionals/housing-markets-data-and-research" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL publie régulièrement des données</a> sur
        les tendances du marché résidentiel, incluant les différences entre condos et maisons unifamiliales.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Critère</th>
              <th className="text-left py-2 pr-4">Maison</th>
              <th className="text-left py-2">Condo</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Prix d&apos;entrée</td><td className="pr-4">Plus élevé</td><td>Plus accessible</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Frais mensuels</td><td className="pr-4">Taxes + entretien</td><td>Taxes + frais condo (300-800$/mois)</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Impact sur ratios</td><td className="pr-4">Taxes foncières seulement</td><td>Taxes + 50% des frais condo dans ABD</td></tr>
            <tr><td className="py-2 pr-4">Appréciation</td><td className="pr-4">Généralement plus forte</td><td>Variable selon le marché</td></tr>
          </tbody>
        </table>
      </div>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Impact sur votre capacité d&apos;emprunt</h2>
      <p>
        Les frais de copropriété sont partiellement inclus dans le calcul du ratio ABD par la SCHL. Cela réduit votre
        capacité d&apos;emprunt comparé à une maison sans frais de condo. Consultez notre guide
        sur l&apos;<InternalLink slug="hypotheque-amortissement-duree-choix">amortissement</InternalLink> pour optimiser vos paiements.
      </p>

      <p>
        Utilisez le <a href="https://itools-ioutils.fcac-acfc.gc.ca/MQ-HQ/MQCalc-EAPHCalc-fra.aspx" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">calculateur hypothécaire de l&apos;ACFC</a> pour
        comparer les paiements mensuels selon le type de propriété.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Avantages du condo pour un immigrant</h2>
      <ul className="space-y-2">
        <li><strong>Prix d&apos;entrée plus bas :</strong> Mise de fonds 5% sur un condo à 400 000$ = 20 000$</li>
        <li><strong>Entretien réduit :</strong> Pas besoin de gérer la toiture, le terrain, le déneigement</li>
        <li><strong>Emplacement :</strong> Souvent plus central, près du transport en commun</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Avantages de la maison</h2>
      <ul className="space-y-2">
        <li><strong>Pas de frais de condo :</strong> Plus de capacité d&apos;emprunt pour le même revenu</li>
        <li><strong>Appréciation :</strong> La valeur du terrain augmente généralement plus</li>
        <li><strong>Liberté :</strong> Pas de règlements de copropriété</li>
      </ul>
      <p>
        Quel que soit votre choix, commencez par une <InternalLink slug="preapprobation-hypotheque-immigrant">préapprobation</InternalLink> pour connaître votre budget exact.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 13: TRAVAILLEUR AUTONOME / FREELANCE
  // ====================================================
  "hypotheque-travailleur-autonome-freelance": (
    <>
      <p>
        Obtenir une hypothèque en tant que travailleur autonome immigrant est plus complexe mais tout à fait possible.
        Les banques exigent des <strong>preuves de revenus plus détaillées</strong> et parfois une mise de fonds plus élevée.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Exigences spécifiques</h2>
      <ul className="space-y-2">
        <li><strong>2 ans de déclarations T1 General :</strong> Les banques veulent voir 2 années complètes de revenus au Canada</li>
        <li><strong>Avis de cotisation (NOA) :</strong> Émis par l&apos;<a href="https://www.canada.ca/en/revenue-agency.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Agence du revenu du Canada</a></li>
        <li><strong>Mise de fonds :</strong> Souvent 10% à 20% demandé (vs 5% pour les salariés)</li>
        <li><strong>Revenu utilisé :</strong> Moyenne des 2 dernières années de revenu net</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Le programme « Déclaré » vs « Prouvé »</h2>
      <ul className="space-y-2">
        <li><strong>Programme traditionnel :</strong> Basé sur le revenu net des déclarations d&apos;impôts — souvent bas pour les autonomes qui déduisent beaucoup</li>
        <li><strong>Programme revenu déclaré :</strong> Certains prêteurs acceptent un revenu « raisonnable » basé sur l&apos;industrie, avec 10-20% de mise de fonds</li>
        <li><strong>Prêteurs B :</strong> Plus flexibles mais taux plus élevés (1-2% de plus)</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Stratégies pour les freelancers immigrants</h2>
      <ul className="space-y-2">
        <li>Si vous êtes au Canada depuis moins de 2 ans, combinez avec un <InternalLink slug="hypotheque-revenu-etranger-convert">revenu étranger</InternalLink></li>
        <li>Envisagez un <InternalLink slug="hypotheque-cosignataire-parent-immigrant">co-signataire</InternalLink> pour renforcer le dossier</li>
        <li>Incorporez-vous si possible — les revenus d&apos;entreprise sont parfois mieux perçus</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 14: CRÉDIT INTERNATIONAL / ALTERNATIVE DATA
  // ====================================================
  "hypotheque-credit-international-alternative-data": (
    <>
      <p>
        Le système de crédit canadien (Equifax, TransUnion) ne reconnaît pas automatiquement votre historique de crédit étranger.
        Mais la <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL</a> a
        prévu des solutions avec les <strong>données alternatives (alternative credit data)</strong>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Qu&apos;est-ce que le crédit alternatif ?</h2>
      <p>
        Ce sont des preuves de fiabilité financière qui remplacent le score de crédit canadien traditionnel.
        La SCHL les accepte officiellement dans le cadre du programme Nouveaux Arrivants.
      </p>
      <ul className="space-y-2">
        <li><strong>Historique de loyer :</strong> 12 mois de paiements ponctuels (la preuve la plus forte)</li>
        <li><strong>Factures récurrentes :</strong> Téléphone, internet, hydro payés à temps sur 12 mois</li>
        <li><strong>Épargne régulière :</strong> Dépôts constants démontrant la discipline financière</li>
        <li><strong>Crédit international :</strong> Rapport d&apos;<a href="https://www.consumer.equifax.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Equifax</a> ou TransUnion de votre pays d&apos;origine</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Comment obtenir votre rapport de crédit international</h2>
      <ul className="space-y-2">
        <li><strong>Equifax International :</strong> Disponible dans plusieurs pays — demandez un rapport avant d&apos;immigrer</li>
        <li><strong>TransUnion Global :</strong> Couvre de nombreux marchés asiatiques, européens et latino-américains</li>
        <li><strong>Faire traduire et notarier :</strong> Les documents doivent être en français ou anglais</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Combien de preuves faut-il ?</h2>
      <p>
        La SCHL recommande au minimum <strong>2 types de preuves alternatives</strong> couvrant 12 mois.
        Plus vous en fournissez, plus votre dossier est solide. Voir aussi notre guide sur
        les <InternalLink slug="hypotheque-sans-historique-credit">hypothèques sans historique de crédit</InternalLink> et
        le <InternalLink slug="hypotheque-score-credit-minimum-immigrant">score de crédit minimum requis</InternalLink>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 15: CO-SIGNATAIRE PARENT
  // ====================================================
  "hypotheque-cosignataire-parent-immigrant": (
    <>
      <p>
        Faire signer un parent comme co-signataire peut transformer votre dossier hypothécaire. Mais c&apos;est une
        décision sérieuse avec des <strong>implications légales et financières</strong> pour les deux parties.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Co-signataire vs co-emprunteur vs garant</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Rôle</th>
              <th className="text-left py-2 pr-4">Sur le titre ?</th>
              <th className="text-left py-2">Responsabilité</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Co-emprunteur</td><td className="pr-4">Oui</td><td>100% solidaire</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Co-signataire</td><td className="pr-4">Non</td><td>100% solidaire</td></tr>
            <tr><td className="py-2 pr-4">Garant</td><td className="pr-4">Non</td><td>Activée seulement en cas de défaut</td></tr>
          </tbody>
        </table>
      </div>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Exigences pour le co-signataire</h2>
      <p>
        L&apos;<a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/co-signataire.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Agence de la consommation en matière financière du Canada (ACFC)</a> détaille
        les responsabilités légales d&apos;un co-signataire hypothécaire.
      </p>
      <ul className="space-y-2">
        <li><strong>Résident canadien ou RP :</strong> La plupart des banques exigent un co-signataire au Canada</li>
        <li><strong>Revenu suffisant :</strong> Son revenu est ajouté au calcul des ratios</li>
        <li><strong>Bon crédit :</strong> Score 680+ recommandé</li>
        <li><strong>Impact sur sa capacité :</strong> La dette hypothécaire apparaît sur SON rapport de crédit</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Risques à connaître</h2>
      <ul className="space-y-2">
        <li>Le co-signataire est responsable à 100% si vous ne payez pas</li>
        <li>Cela réduit la capacité d&apos;emprunt du co-signataire pour ses propres projets</li>
        <li>Difficile à retirer — il faut refinancer pour enlever le co-signataire</li>
      </ul>

      <p>
        Consultez la page <a href="https://www.cmhc-schl.gc.ca/consumers/home-buying/newcomers" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL pour nouveaux arrivants</a> pour
        vérifier si vous êtes admissible sans co-signataire grâce au programme Nouveaux Arrivants.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Alternatives au co-signataire</h2>
      <ul className="space-y-2">
        <li>Augmenter votre mise de fonds pour compenser un revenu insuffisant</li>
        <li>Attendre de bâtir votre <InternalLink slug="hypotheque-sans-historique-credit">crédit canadien</InternalLink></li>
        <li>Acheter avec un <InternalLink slug="hypotheque-conjoint-chomeur-revenu">seul revenu</InternalLink> si les ratios le permettent</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 16: REER / RAP
  // ====================================================
  "hypotheque-reer-rap-immigrant-premier-achat": (
    <>
      <p>
        Le <strong>Régime d&apos;accession à la propriété (RAP)</strong> et le <strong>CELIAPP</strong> sont deux outils puissants
        pour les immigrants qui veulent maximiser leur mise de fonds sans payer d&apos;impôts.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Le RAP (Régime d&apos;accession à la propriété)</h2>
      <ul className="space-y-2">
        <li><strong>Montant max :</strong> 60 000$ par personne (120 000$ pour un couple) — augmenté en 2024</li>
        <li><strong>Condition :</strong> Premier achat (pas propriétaire dans les 4 dernières années)</li>
        <li><strong>Source :</strong> Vos REER doivent être déposés depuis au moins 90 jours</li>
        <li><strong>Remboursement :</strong> Sur 15 ans, à partir de la 2e année après le retrait</li>
        <li><strong>Avantage fiscal :</strong> Aucun impôt au retrait si remboursé à temps</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Le CELIAPP (Compte d&apos;épargne libre d&apos;impôt pour l&apos;achat d&apos;une première propriété)</h2>
      <ul className="space-y-2">
        <li><strong>Contribution max :</strong> 8 000$/an, jusqu&apos;à 40 000$ à vie</li>
        <li><strong>Double avantage :</strong> Déduction d&apos;impôt à la cotisation ET retrait libre d&apos;impôt</li>
        <li><strong>Pas de remboursement :</strong> Contrairement au RAP, pas besoin de rembourser</li>
        <li><strong>Cumulable avec le RAP :</strong> Vous pouvez utiliser les DEUX (60 000$ + 40 000$ = 100 000$)</li>
      </ul>
      <p>
        Plus d&apos;informations sur le <a href="https://www.canada.ca/en/revenue-agency.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">site de l&apos;ARC</a>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Stratégie pour immigrants</h2>
      <p>
        Dès votre arrivée au Canada, ouvrez un REER et un CELIAPP. Même de petites cotisations régulières
        s&apos;accumulent. Combinés à l&apos;<InternalLink slug="hypotheque-assurance-schl-sagen-cmhc">assurance SCHL</InternalLink> (qui
        permet d&apos;acheter avec 5% de mise de fonds), ces outils peuvent accélérer votre accès à la propriété.
      </p>
      <p>
        Consultez aussi notre guide sur la <InternalLink slug="preapprobation-hypotheque-immigrant">préapprobation</InternalLink> pour
        préparer votre dossier en parallèle.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 17: ASSURANCE SCHL / SAGEN / CMHC
  // ====================================================
  "hypotheque-assurance-schl-sagen-cmhc": (
    <>
      <p>
        Si votre mise de fonds est inférieure à 20%, l&apos;assurance prêt hypothécaire est <strong>obligatoire</strong> au Canada.
        Trois assureurs se partagent le marché : la <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL</a>, Sagen et Canada Guaranty.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Qui paie et pourquoi ?</h2>
      <p>
        L&apos;assurance protège le <strong>prêteur</strong> (pas vous) en cas de défaut de paiement. Cependant, c&apos;est
        l&apos;emprunteur qui paie la prime, ajoutée au montant de l&apos;hypothèque.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Barème des primes</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Ratio prêt-valeur</th>
              <th className="text-left py-2 pr-4">Prime (% du prêt)</th>
              <th className="text-left py-2">Exemple sur 400 000$</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">65% et moins</td><td className="pr-4">0,60%</td><td>2 400$</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">65,01% – 75%</td><td className="pr-4">1,70%</td><td>6 800$</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">75,01% – 80%</td><td className="pr-4">2,40%</td><td>9 600$</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">80,01% – 85%</td><td className="pr-4">2,80%</td><td>11 200$</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">85,01% – 90%</td><td className="pr-4">3,10%</td><td>12 400$</td></tr>
            <tr><td className="py-2 pr-4">90,01% – 95%</td><td className="pr-4">4,00%</td><td>16 000$</td></tr>
          </tbody>
        </table>
      </div>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Les 3 assureurs comparés</h2>
      <ul className="space-y-2">
        <li><strong>SCHL (CMHC) :</strong> Assureur public, seul à offrir le programme Nouveaux Arrivants — choix privilégié pour les immigrants</li>
        <li><strong>Sagen (ex-Genworth) :</strong> Assureur privé, critères parfois plus flexibles</li>
        <li><strong>Canada Guaranty :</strong> Assureur privé, bonne alternative si refusé par la SCHL</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Quand l&apos;assurance n&apos;est PAS requise</h2>
      <p>
        Avec 20% ou plus de mise de fonds, l&apos;assurance n&apos;est pas obligatoire. Cependant, les ratios d&apos;endettement
        standard s&apos;appliquent (ABD 39%, ATD 44%) au lieu des ratios réduits du programme Nouveaux Arrivants.
        Consultez notre guide sur l&apos;<InternalLink slug="hypotheque-amortissement-duree-choix">amortissement</InternalLink> et
        le <InternalLink slug="hypotheque-reer-rap-immigrant-premier-achat">RAP/CELIAPP</InternalLink> pour optimiser votre mise de fonds.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 18: REFINANCEMENT / RENOUVELLEMENT
  // ====================================================
  "hypotheque-refinancement-renouvellement-immigrant": (
    <>
      <p>
        Votre terme hypothécaire arrive à échéance ? C&apos;est l&apos;occasion de <strong>renouveler ou refinancer</strong> pour
        obtenir de meilleures conditions. En tant qu&apos;immigrant, votre situation s&apos;est probablement améliorée depuis l&apos;achat.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Renouvellement vs refinancement</h2>
      <ul className="space-y-2">
        <li><strong>Renouvellement :</strong> Vous gardez le même montant mais renégociez le taux et le terme</li>
        <li><strong>Refinancement :</strong> Vous modifiez le montant (emprunter plus sur la valeur nette) ou changez de prêteur</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Avantages pour les immigrants</h2>
      <ul className="space-y-2">
        <li><strong>Crédit amélioré :</strong> Après 2-5 ans de paiements ponctuels, votre score est bien meilleur</li>
        <li><strong>Statut amélioré :</strong> Passage de permis temporaire à RP ou citoyenneté</li>
        <li><strong>Plus de choix :</strong> Accès à des prêteurs et taux qui étaient inaccessibles au départ</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Pénalités de remboursement anticipé</h2>
      <p>
        Si vous refinancez avant la fin du terme, des pénalités s&apos;appliquent selon les règles du <a href="https://www.osfi-bsif.gc.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">BSIF (OSFI)</a> :
      </p>
      <ul className="space-y-2">
        <li><strong>Taux variable :</strong> Pénalité de 3 mois d&apos;intérêts</li>
        <li><strong>Taux fixe :</strong> Le plus élevé entre 3 mois d&apos;intérêts et le différentiel de taux (IRD)</li>
      </ul>
      <p>
        Comparez les <InternalLink slug="hypotheque-taux-fixe-variable-immigrant">taux fixes vs variables</InternalLink> et
        l&apos;<InternalLink slug="hypotheque-amortissement-duree-choix">amortissement optimal</InternalLink> avant de décider.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 19: TAUX FIXE VS VARIABLE
  // ====================================================
  "hypotheque-taux-fixe-variable-immigrant": (
    <>
      <p>
        Choisir entre un <strong>taux fixe et un taux variable</strong> est une décision cruciale. Pour un immigrant,
        la stabilité financière est souvent prioritaire, mais le taux variable peut offrir des économies significatives.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Comparaison rapide</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Critère</th>
              <th className="text-left py-2 pr-4">Taux fixe</th>
              <th className="text-left py-2">Taux variable</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Paiement</td><td className="pr-4">Stable pendant le terme</td><td>Fluctue avec le taux directeur</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Taux initial</td><td className="pr-4">Généralement plus élevé</td><td>Généralement plus bas</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Pénalité rupture</td><td className="pr-4">IRD (potentiellement élevée)</td><td>3 mois d&apos;intérêts</td></tr>
            <tr><td className="py-2 pr-4">Risque</td><td className="pr-4">Aucun (taux garanti)</td><td>Hausse possible des paiements</td></tr>
          </tbody>
        </table>
      </div>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Le taux directeur de la Banque du Canada</h2>
      <p>
        Le taux variable est directement lié au <a href="https://www.bankofcanada.ca/rates/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">taux directeur de la Banque du Canada</a>.
        Quand la Banque baisse son taux, vos paiements diminuent. Quand elle le hausse, ils augmentent.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Recommandation pour les immigrants</h2>
      <ul className="space-y-2">
        <li><strong>Nouveau au Canada (moins de 2 ans) :</strong> Le taux fixe offre la prévisibilité nécessaire pendant votre installation</li>
        <li><strong>Établi (2+ ans, revenu stable) :</strong> Le variable peut être avantageux si vous tolérez le risque</li>
        <li><strong>Terme recommandé :</strong> 5 ans fixe est le choix le plus populaire au Canada</li>
      </ul>
      <p>
        Peu importe votre choix, le <strong>stress test</strong> s&apos;applique : vous devez qualifier à taux + 2% ou 5,25%.
        Voir aussi notre guide sur le <InternalLink slug="hypotheque-refinancement-renouvellement-immigrant">refinancement</InternalLink> et
        l&apos;<InternalLink slug="hypotheque-amortissement-duree-choix">amortissement</InternalLink>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 20: TIMELINE FERMETURE
  // ====================================================
  "hypotheque-timeline-fermeture-immigrant": (
    <>
      <p>
        Du premier contact avec un courtier à la remise des clés, le processus hypothécaire prend généralement
        <strong> 60 à 90 jours</strong>. Voici chaque étape détaillée pour un immigrant au Canada.
      </p>

      <p>
        Le <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/processus-achat-maison.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">gouvernement du Canada</a> détaille
        le processus complet d&apos;achat d&apos;une propriété, et la <a href="https://www.cmhc-schl.gc.ca/consumers/home-buying/buying-guides" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL offre des guides d&apos;achat</a> pour
        les premiers acheteurs.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Étape 1 : Préapprobation (Jours 1-5)</h2>
      <ul className="space-y-2">
        <li>Rassemblez vos documents (identité, emploi, revenus, mise de fonds)</li>
        <li>Soumettez votre demande de <InternalLink slug="preapprobation-hypotheque-immigrant">préapprobation</InternalLink></li>
        <li>Recevez votre montant maximum et verrouillage de taux</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Étape 2 : Recherche de propriété (Jours 5-40)</h2>
      <ul className="space-y-2">
        <li>Travaillez avec un agent immobilier</li>
        <li>Visitez les propriétés dans votre budget</li>
        <li>Décidez entre <InternalLink slug="hypotheque-maison-vs-condo-immigrant">maison et condo</InternalLink></li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Étape 3 : Offre d&apos;achat (Jours 40-45)</h2>
      <ul className="space-y-2">
        <li>Soumettez une offre conditionnelle (financement + inspection)</li>
        <li>Négociez le prix et les conditions</li>
        <li>Signez la promesse d&apos;achat</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Étape 4 : Conditions et financement (Jours 45-65)</h2>
      <ul className="space-y-2">
        <li>Inspection de la propriété</li>
        <li>Évaluation par le prêteur</li>
        <li>Approbation finale de l&apos;hypothèque</li>
        <li>Levée des conditions</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Étape 5 : Fermeture (Jours 65-90)</h2>
      <ul className="space-y-2">
        <li>Rencontre avec le notaire (Québec) ou l&apos;avocat (autres provinces)</li>
        <li>Signature des documents hypothécaires</li>
        <li>Transfert des fonds et de la propriété</li>
        <li>Remise des clés</li>
      </ul>
      <p>
        Consultez notre guide principal sur l&apos;<InternalLink slug="hypotheque-travailleur-temporaire-5pourcent">hypothèque pour travailleur temporaire</InternalLink> pour
        les détails complets du programme SCHL.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 21: SCORE CRÉDIT MINIMUM
  // ====================================================
  "hypotheque-score-credit-minimum-immigrant": (
    <>
      <p>
        Le score de crédit minimum pour une hypothèque assurée SCHL est de <strong>600</strong> (abaissé de 680 en 2021).
        Mais chaque banque a ses propres exigences. Voici ce que vous devez savoir.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Scores requis par institution</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Institution</th>
              <th className="text-left py-2 pr-4">Score minimum</th>
              <th className="text-left py-2">Notes</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">SCHL (assurance)</td><td className="pr-4">600</td><td>Ou crédit alternatif</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">RBC</td><td className="pr-4">650+</td><td>Flexible pour newcomers</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">TD</td><td className="pr-4">600</td><td>Pas requis pour RP &lt; 5 ans</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Scotiabank</td><td className="pr-4">600</td><td>Programme StartRight</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">BMO</td><td className="pr-4">600</td><td>Programme NewStart</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">CIBC</td><td className="pr-4">600</td><td>3 programmes newcomers</td></tr>
            <tr><td className="py-2 pr-4">Prêteurs B</td><td className="pr-4">500-550</td><td>Taux plus élevés</td></tr>
          </tbody>
        </table>
      </div>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Comment vérifier votre score</h2>
      <p>
        Consultez votre score gratuitement via <a href="https://www.consumer.equifax.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Equifax Canada</a> ou
        TransUnion. Si vous n&apos;avez pas encore de score canadien, consultez notre guide sur
        les <InternalLink slug="hypotheque-sans-historique-credit">hypothèques sans historique de crédit</InternalLink>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Améliorer votre score rapidement</h2>
      <ul className="space-y-2">
        <li><strong>Carte sécurisée :</strong> Obtenez une carte de crédit sécurisée et utilisez-la chaque mois</li>
        <li><strong>Paiements à temps :</strong> C&apos;est le facteur #1 — ne manquez jamais une date</li>
        <li><strong>Utilisation &lt; 30% :</strong> Ne dépassez pas 30% de votre limite de crédit</li>
        <li><strong>Pas trop de demandes :</strong> Chaque demande de crédit fait baisser le score temporairement</li>
        <li><strong>Délai :</strong> Comptez 6 à 12 mois pour atteindre 650+ en partant de zéro</li>
      </ul>
      <p>
        Découvrez aussi comment le <InternalLink slug="hypotheque-credit-international-alternative-data">crédit international</InternalLink> peut
        compléter votre dossier.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 22: AMORTISSEMENT
  // ====================================================
  "hypotheque-amortissement-duree-choix": (
    <>
      <p>
        Depuis décembre 2024, les premiers acheteurs peuvent choisir un amortissement de <strong>30 ans</strong> au lieu
        de 25 ans. Ce changement a un impact majeur sur vos paiements mensuels et votre capacité d&apos;emprunt.
      </p>

      <p>
        Selon le <a href="https://www.canada.ca/fr/ministere-finances/nouvelles/2024/09/le-gouvernement-du-canada-annonce-de-nouvelles-mesures-hypothecaires.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">ministère des Finances du Canada</a>,
        les nouvelles règles d&apos;amortissement de 30 ans sont entrées en vigueur en décembre 2024. La <a href="https://www.cmhc-schl.gc.ca/consumers/home-buying/calculators/mortgage-calculator" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">calculatrice hypothécaire de la SCHL</a> vous
        permet de comparer les scénarios.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">25 ans vs 30 ans : comparaison</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Critère</th>
              <th className="text-left py-2 pr-4">25 ans</th>
              <th className="text-left py-2">30 ans</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Paiement mensuel (400k$ à 5%)</td><td className="pr-4">~2 326$</td><td>~2 138$</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Économie mensuelle</td><td className="pr-4">—</td><td>~188$/mois</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Intérêt total</td><td className="pr-4">~297 800$</td><td>~369 700$</td></tr>
            <tr><td className="py-2 pr-4">Coût additionnel</td><td className="pr-4">—</td><td>~71 900$ de plus</td></tr>
          </tbody>
        </table>
      </div>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Qui peut accéder au 30 ans ?</h2>
      <ul className="space-y-2">
        <li><strong>Premiers acheteurs :</strong> Pas propriétaire dans les 4 dernières années</li>
        <li><strong>Hypothèque assurée :</strong> Mise de fonds &lt; 20% avec <InternalLink slug="hypotheque-assurance-schl-sagen-cmhc">assurance SCHL</InternalLink></li>
        <li><strong>Propriété neuve :</strong> Les nouvelles constructions sont aussi admissibles au 30 ans</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Quel choix pour un immigrant ?</h2>
      <ul className="space-y-2">
        <li><strong>Budget serré :</strong> 30 ans réduit les paiements et améliore les ratios ABD/ATD</li>
        <li><strong>Budget confortable :</strong> 25 ans vous fait économiser ~72 000$ d&apos;intérêts sur la durée</li>
        <li><strong>Stratégie hybride :</strong> Choisir 30 ans mais faire des paiements accélérés quand possible</li>
      </ul>
      <p>
        Combinez cette décision avec le choix de <InternalLink slug="hypotheque-taux-fixe-variable-immigrant">taux fixe ou variable</InternalLink> pour
        optimiser votre hypothèque.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 23: ONTARIO / TORONTO
  // ====================================================
  "hypotheque-ontario-immigrants-toronto": (
    <>
      <p>
        L&apos;Ontario accueille le plus grand nombre d&apos;immigrants au Canada. Toronto et le GTA offrent un marché
        immobilier compétitif avec des <strong>taxes spécifiques</strong> à connaître avant d&apos;acheter.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Marché immobilier Ontario</h2>
      <ul className="space-y-2">
        <li><strong>Toronto (GTA) :</strong> Prix médian ~900 000$ à 1 100 000$ — les condos restent plus accessibles (~600 000$)</li>
        <li><strong>Ottawa :</strong> Prix médian ~550 000$ — marché bilingue attractif pour les francophones</li>
        <li><strong>Hamilton, London, Kitchener :</strong> Marchés en croissance, 400 000$ à 650 000$</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Taxes spécifiques Ontario</h2>
      <ul className="space-y-2">
        <li><strong>Land Transfer Tax (LTT) provinciale :</strong> Progressive de 0,5% à 2,5% selon la valeur</li>
        <li><strong>Municipal Land Transfer Tax (Toronto seulement) :</strong> Taxe additionnelle de la ville de Toronto — doublement de la LTT</li>
        <li><strong>Non-Resident Speculation Tax (NRST) :</strong> 25% pour les acheteurs non canadiens (exemptions pour RP et certains travailleurs)</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Programmes d&apos;aide Ontario</h2>
      <ul className="space-y-2">
        <li><strong>Remboursement LTT premiers acheteurs :</strong> Jusqu&apos;à 4 000$ de remboursement provincial</li>
        <li><strong>Remboursement LTT Toronto :</strong> Jusqu&apos;à 4 475$ additionnel pour les premiers acheteurs à Toronto</li>
        <li><strong><InternalLink slug="hypotheque-reer-rap-immigrant-premier-achat">RAP et CELIAPP</InternalLink> :</strong> Programmes fédéraux accessibles partout</li>
      </ul>
      <p>
        Plus d&apos;informations sur <a href="https://www.ontario.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Ontario.ca</a>.
        Comparez aussi avec le <InternalLink slug="hypotheque-francophone-quebec">Québec</InternalLink> et
        la <InternalLink slug="hypotheque-bc-immigrants-vancouver-victoria">Colombie-Britannique</InternalLink>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 24: TAXE ACHETEUR ÉTRANGER
  // ====================================================
  "hypotheque-taxe-acheteur-etranger-exemption": (
    <>
      <p>
        La <strong>Loi sur l&apos;interdiction d&apos;achat de propriétés résidentielles par des non-Canadiens</strong> et les
        taxes provinciales sur les acheteurs étrangers sont des obstacles potentiels. Mais de nombreuses <strong>exemptions</strong> existent
        pour les immigrants.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">La loi fédérale (interdiction d&apos;achat)</h2>
      <p>
        Entrée en vigueur en janvier 2023, cette loi interdit aux non-Canadiens d&apos;acheter des propriétés résidentielles.
        Consultez les détails sur <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">le site de la SCHL</a>.
      </p>
      <h2 className="text-xl font-extrabold text-midnight">Qui est EXEMPTÉ ?</h2>
      <ul className="space-y-2">
        <li><strong>Résidents permanents :</strong> Totalement exemptés — aucune restriction</li>
        <li><strong>Personnes protégées / réfugiés :</strong> Exemptés</li>
        <li><strong>Travailleurs temporaires :</strong> Exemptés si au Canada depuis 12 mois+ et conditions remplies (déclaration de revenus déposée)</li>
        <li><strong>Étudiants internationaux :</strong> Exemptés sous conditions (18 mois+ au Canada, déclaration déposée, prix &lt; 500 000$)</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Taxes provinciales sur acheteurs étrangers</h2>
      <ul className="space-y-2">
        <li><strong>Ontario (NRST) :</strong> 25% — exemption pour RP et certains <InternalLink slug="hypotheque-permis-travail-ouvert">travailleurs temporaires</InternalLink></li>
        <li><strong>Colombie-Britannique :</strong> 20% Additional PTT — exemption pour RP et nominees provinciaux</li>
        <li><strong>Autres provinces :</strong> Pas de taxe spécifique aux acheteurs étrangers</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Conseils pratiques</h2>
      <ul className="space-y-2">
        <li>Si vous êtes en attente de RP, attendez la confirmation avant d&apos;acheter pour éviter les taxes</li>
        <li>Si vous êtes travailleur temporaire, assurez-vous d&apos;avoir 12 mois+ au Canada et une déclaration de revenus</li>
        <li>Consultez un avocat en immigration ET un courtier hypothécaire spécialisé</li>
      </ul>
      <p>
        Pour le processus complet d&apos;achat, consultez notre <InternalLink slug="hypotheque-travailleur-temporaire-5pourcent">guide principal</InternalLink> et
        notre <InternalLink slug="hypotheque-timeline-fermeture-immigrant">timeline de fermeture</InternalLink>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 23: CELIAPP ET RAP POUR IMMIGRANTS
  // ====================================================
  "celiapp-rap-immigrant-premier-acheteur-2026": (
    <>
      <p>
        Le <strong>CELIAPP</strong> (Compte d&apos;épargne libre d&apos;impôt pour l&apos;achat d&apos;une première propriété) est
        l&apos;un des outils les plus puissants pour les immigrants qui veulent acheter. Combiné au <strong>RAP</strong> (Régime
        d&apos;accession à la propriété), vous pouvez accumuler une mise de fonds considérable avec des avantages fiscaux majeurs.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Le CELIAPP : jusqu&apos;à 40 000$ en épargne défiscalisée</h2>
      <p>
        Créé en 2023 par le <a href="https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/celiapp.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">gouvernement du Canada</a>,
        le CELIAPP permet aux premiers acheteurs d&apos;épargner pour leur mise de fonds avec un triple avantage fiscal :
      </p>
      <ul className="space-y-2">
        <li><strong>Cotisations déductibles :</strong> 8 000$/an réduisent votre revenu imposable (comme un REER)</li>
        <li><strong>Croissance libre d&apos;impôt :</strong> Les rendements ne sont jamais imposés (comme un CELI)</li>
        <li><strong>Retrait non imposable :</strong> Aucun impôt au retrait si utilisé pour acheter une première propriété</li>
        <li><strong>Plafond à vie :</strong> 40 000$ (5 ans × 8 000$), avec report possible d&apos;un an</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Le piège pour les immigrants : le bien à l&apos;étranger</h2>
      <p>
        <strong>Attention :</strong> pour être admissible au CELIAPP, vous ne devez pas avoir habité une propriété dont vous
        étiez propriétaire pendant l&apos;année d&apos;ouverture du compte <strong>ni les 4 années précédentes</strong>. Cette
        règle s&apos;applique <strong>même si la propriété était à l&apos;étranger</strong>.
      </p>
      <p>
        Exemple concret : si vous avez vendu votre maison au Maroc en 2023 et immigré au Canada en 2024, vous ne pourrez
        ouvrir un CELIAPP qu&apos;en <strong>2028</strong> (4 ans après avoir cessé d&apos;habiter votre propriété).
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Le RAP : retirer 60 000$ de votre REER sans impôt</h2>
      <p>
        Le <InternalLink slug="hypotheque-reer-rap-immigrant-premier-achat">Régime d&apos;accession à la propriété (RAP)</InternalLink> vous
        permet de retirer jusqu&apos;à 60 000$ de votre REER pour acheter votre première propriété, sans payer d&apos;impôt
        immédiat. Vous devez rembourser le montant sur 15 ans.
      </p>
      <ul className="space-y-2">
        <li><strong>Montant max :</strong> 60 000$ par personne (120 000$ en couple)</li>
        <li><strong>Condition :</strong> L&apos;argent doit être dans le REER depuis au moins 90 jours</li>
        <li><strong>Remboursement :</strong> Sur 15 ans, à partir de la 2e année suivant le retrait</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Stratégie combinée : CELIAPP + RAP + épargne</h2>
      <p>
        Pour un couple immigrant admissible, la stratégie optimale peut générer une mise de fonds impressionnante :
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Source</th>
              <th className="text-left py-2 pr-4">Par personne</th>
              <th className="text-left py-2">En couple</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">CELIAPP (2 ans)</td><td className="pr-4">16 000$</td><td>32 000$</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">RAP (REER)</td><td className="pr-4">60 000$</td><td>120 000$</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Épargne personnelle</td><td className="pr-4">Variable</td><td>Variable</td></tr>
            <tr><td className="py-2 pr-4 font-semibold">Total potentiel</td><td className="pr-4 font-semibold">76 000$+</td><td className="font-semibold">152 000$+</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Avec 152 000$ de mise de fonds, un couple peut acheter une propriété de <strong>760 000$ avec 20% de mise de fonds</strong> —
        évitant même l&apos;assurance SCHL. Consultez aussi nos guides sur
        l&apos;<InternalLink slug="hypotheque-amortissement-duree-choix">amortissement 25 vs 30 ans</InternalLink> pour optimiser vos paiements.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Où ouvrir un CELIAPP ?</h2>
      <p>
        Toutes les grandes banques et caisses offrent le CELIAPP. <a href="https://www.desjardins.com/fr/conseils/admissibilite-celiapp.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Desjardins</a>,
        RBC, TD, BMO, Scotiabank et les courtiers en ligne (Wealthsimple, Questrade) le proposent avec différentes options
        de placement (compte épargne, CPG, fonds communs).
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 24: INTERDICTION ACHAT NON-CANADIENS
  // ====================================================
  "interdiction-achat-non-canadien-exemptions-2027": (
    <>
      <p>
        Depuis janvier 2023, la <strong>Loi sur l&apos;interdiction d&apos;achat de propriétés résidentielles par des non-Canadiens</strong> empêche
        certains non-citoyens d&apos;acheter un bien résidentiel au Canada. Mais la loi est <strong>truffée d&apos;exemptions</strong> — et
        elle expire le <strong>1er janvier 2027</strong>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Ce que dit la loi</h2>
      <p>
        Adoptée pour lutter contre la spéculation immobilière, la <a href="https://laws-lois.justice.gc.ca/eng/acts/P-25.2/page-1.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Loi C-19</a> interdit
        aux non-Canadiens d&apos;acheter des propriétés résidentielles (1 à 3 logements) dans les régions métropolitaines de
        recensement (RMR) et les agglomérations de recensement (AR).
      </p>
      <ul className="space-y-2">
        <li><strong>Durée :</strong> Du 1er janvier 2023 au 1er janvier 2027 (prolongée deux fois)</li>
        <li><strong>Pénalités :</strong> Amende jusqu&apos;à 10 000$ et ordonnance de vente forcée possible</li>
        <li><strong>Portée géographique :</strong> Uniquement dans les RMR et AR (pas en zone rurale)</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Qui est EXEMPTÉ ? (la majorité des immigrants)</h2>
      <p>
        La bonne nouvelle : la plupart des immigrants sont exemptés. Selon la <a href="https://www.cmhc-schl.gc.ca/professionals/housing-markets-data-and-research/housing-research/consultations/prohibition-purchase-residential-property-non-canadians-act" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL</a>,
        les exemptions incluent :
      </p>
      <ul className="space-y-2">
        <li><strong>Résidents permanents :</strong> Totalement exemptés, aucune restriction</li>
        <li><strong>Personnes protégées / réfugiés :</strong> Totalement exemptés</li>
        <li><strong>Travailleurs temporaires :</strong> Exemptés si 183 jours+ restants sur le permis ET déclaration de revenus déposée</li>
        <li><strong>Étudiants internationaux :</strong> Exemptés sous conditions (18 mois+ au Canada, déclaration déposée, prix &lt; 500 000$)</li>
        <li><strong>Conjoints :</strong> Exemptés si le conjoint est citoyen, RP, personne protégée ou travailleur exempté</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Ce qui n&apos;est PAS couvert par l&apos;interdiction</h2>
      <ul className="space-y-2">
        <li><strong>Immeubles de 4+ logements :</strong> Les immeubles à revenus de 4 unités ou plus ne sont pas visés</li>
        <li><strong>Terrains vacants :</strong> L&apos;achat de terrain pour développement est permis</li>
        <li><strong>Zones rurales :</strong> En dehors des RMR/AR, aucune restriction</li>
        <li><strong>Héritage, divorce, don :</strong> Les transferts non commerciaux sont exclus</li>
      </ul>
      <p>
        Pour les <InternalLink slug="hypotheque-taxe-acheteur-etranger-exemption">taxes provinciales sur acheteurs étrangers</InternalLink> (Ontario 25%, BC 20%),
        les exemptions sont différentes — consultez notre guide dédié.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Que faire en attendant janvier 2027 ?</h2>
      <ul className="space-y-2">
        <li>Si vous êtes RP ou personne protégée : achetez dès maintenant, vous n&apos;êtes pas concerné</li>
        <li>Si vous avez un <InternalLink slug="hypotheque-permis-travail-ouvert">permis de travail</InternalLink> : vérifiez qu&apos;il reste 183+ jours de validité</li>
        <li>Si vous êtes étudiant : la limite de 500 000$ est restrictive dans les grandes villes — attendez la RP ou la fin de la loi</li>
        <li>Dans tous les cas : commencez à bâtir votre crédit et votre mise de fonds dès maintenant</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 25: FRAIS CACHÉS ACHAT MAISON
  // ====================================================
  "frais-caches-achat-maison-immigrant-checklist": (
    <>
      <p>
        Au-delà de la mise de fonds, l&apos;achat d&apos;une maison au Canada implique des <strong>frais de fermeture de 2 à 3%
        du prix d&apos;achat</strong>. Pour une propriété de 500 000$, prévoyez 10 000 à 15 000$ en frais additionnels.
        Voici la checklist complète pour ne rien oublier.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Checklist des frais de fermeture</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Frais</th>
              <th className="text-left py-2 pr-4">Coût estimé</th>
              <th className="text-left py-2">Obligatoire ?</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Taxe de bienvenue (mutation)</td><td className="pr-4">0,5% à 3% du prix</td><td>Oui</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Notaire / avocat</td><td className="pr-4">1 000 à 2 500$</td><td>Oui</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Inspection préachat</td><td className="pr-4">400 à 600$</td><td>Recommandé</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Assurance titre</td><td className="pr-4">200 à 400$</td><td>Recommandé</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Évaluation de la propriété</td><td className="pr-4">300 à 500$</td><td>Parfois inclus</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Assurance habitation</td><td className="pr-4">800 à 2 000$/an</td><td>Oui</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Ajustements (taxes, services)</td><td className="pr-4">500 à 2 000$</td><td>Oui</td></tr>
            <tr><td className="py-2 pr-4">Déménagement</td><td className="pr-4">500 à 3 000$</td><td>Variable</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Consultez le <a href="https://itools-ioutils.fcac-acfc.gc.ca/MQ-HQ/MQCalc-EAPHCalc-fra.aspx" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">calculateur de l&apos;ACFC</a> pour
        estimer vos paiements hypothécaires, puis ajoutez ces frais à votre budget.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">La taxe de bienvenue par province</h2>
      <ul className="space-y-2">
        <li><strong>Québec (taxe de mutation) :</strong> 0,5% sur les premiers 55 200$, 1% de 55 200$ à 276 200$, 1,5% au-dessus. Montréal ajoute 0,5% supplémentaire au-delà de 500 000$</li>
        <li><strong>Ontario (land transfer tax) :</strong> 0,5% à 2,5% progressif. Toronto impose une <strong>taxe municipale additionnelle</strong> équivalente</li>
        <li><strong>Colombie-Britannique (PTT) :</strong> 1% sur les premiers 200 000$, 2% de 200 000$ à 2M$, 3% au-dessus</li>
        <li><strong>Alberta, Manitoba, Saskatchewan :</strong> Frais d&apos;enregistrement plus modestes (quelques centaines de dollars)</li>
      </ul>
      <p>
        Les premiers acheteurs bénéficient souvent d&apos;exemptions partielles ou totales. Vérifiez votre admissibilité auprès de votre
        <InternalLink slug="hypotheque-timeline-fermeture-immigrant">notaire lors de la fermeture</InternalLink>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Frais spécifiques aux immigrants</h2>
      <ul className="space-y-2">
        <li><strong>Conversion de devises :</strong> Les frais de change lors du transfert de votre mise de fonds peuvent représenter 1 à 3% du montant</li>
        <li><strong>Traduction de documents :</strong> 50 à 200$ par document (relevés bancaires, lettres d&apos;emploi étrangères)</li>
        <li><strong>Taxes acheteurs étrangers :</strong> Si applicable, 20 à 25% du prix dans certaines provinces (voir les <InternalLink slug="hypotheque-taxe-acheteur-etranger-exemption">exemptions</InternalLink>)</li>
        <li><strong>Vérification de fonds :</strong> Votre prêteur peut exiger des preuves additionnelles sur l&apos;origine des fonds étrangers</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Exemple de budget complet</h2>
      <p>
        Pour une propriété de 500 000$ à Montréal avec 5% de mise de fonds :
      </p>
      <ul className="space-y-2">
        <li>Mise de fonds : 25 000$</li>
        <li>Assurance SCHL (~4%) : ~19 000$ (ajouté au prêt)</li>
        <li>Taxe de mutation : ~5 500$</li>
        <li>Notaire : ~1 500$</li>
        <li>Inspection + assurance titre : ~900$</li>
        <li>Assurance habitation : ~1 200$ (première année)</li>
        <li>Ajustements + divers : ~1 500$</li>
        <li><strong>Total à prévoir en liquidités : ~35 600$</strong> (mise de fonds + frais)</li>
      </ul>
      <p>
        Source : <a href="https://www.bnc.ca/particuliers/conseils/maison/frais-achat-maison.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Banque Nationale — Frais d&apos;achat d&apos;une maison</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 26: DUPLEX / TRIPLEX IMMIGRANT
  // ====================================================
  "acheter-duplex-triplex-immigrant-mise-de-fonds": (
    <>
      <p>
        Acheter un duplex ou un triplex est l&apos;une des stratégies les plus populaires pour les immigrants qui veulent
        <strong> devenir propriétaires tout en générant des revenus locatifs</strong>. La mise de fonds peut être aussi basse
        que <strong>5% pour un duplex occupé</strong>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Mise de fonds minimale par type</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Type</th>
              <th className="text-left py-2 pr-4">Occupé par le proprio</th>
              <th className="text-left py-2">Non occupé (investissement)</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Duplex</td><td className="pr-4">5%</td><td>20%</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Triplex</td><td className="pr-4">10%</td><td>20%</td></tr>
            <tr><td className="py-2 pr-4">Quadruplex</td><td className="pr-4">10%</td><td>20%</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Un duplex occupé à 600 000$ ne nécessite que <strong>30 000$ de mise de fonds</strong> — et les revenus locatifs
        aident à payer l&apos;hypothèque. Consultez la <a href="https://www.cmhc-schl.gc.ca/consumers/home-buying/buying-guides/homebuying-in-canada" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL</a> pour
        les conditions d&apos;assurance sur les multilogements.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Comment les banques calculent les revenus locatifs</h2>
      <p>
        Les prêteurs ajoutent une partie des revenus locatifs à votre revenu pour le calcul des ratios d&apos;endettement :
      </p>
      <ul className="space-y-2">
        <li><strong>Méthode traditionnelle :</strong> 50% des loyers bruts ajoutés au revenu (Big 5 banks)</li>
        <li><strong>Méthode par compensation :</strong> 80% des loyers compensent les paiements hypothécaires (certains prêteurs alternatifs comme MCAP, First National)</li>
        <li><strong>Preuves requises :</strong> Baux signés, ou évaluation du loyer de marché par un évaluateur</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Restriction pour les non-RP</h2>
      <p>
        <strong>Attention :</strong> la <InternalLink slug="interdiction-achat-non-canadien-exemptions-2027">Loi sur l&apos;interdiction d&apos;achat</InternalLink> interdit
        aux non-Canadiens d&apos;acheter des propriétés de <strong>3 logements ou moins</strong>. Cela inclut les duplex et triplex.
        Les résidents permanents sont exemptés, mais les travailleurs temporaires doivent vérifier leur admissibilité.
      </p>
      <p>
        Exception : les immeubles de <strong>4 logements ou plus</strong> ne sont pas visés par cette loi.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Avantages financiers du plex pour un immigrant</h2>
      <ul className="space-y-2">
        <li><strong>Revenus locatifs :</strong> Les loyers couvrent souvent 50 à 80% de l&apos;hypothèque</li>
        <li><strong>Déductions fiscales :</strong> Intérêts hypothécaires, taxes, assurances et entretien de la partie locative sont déductibles</li>
        <li><strong>Appréciation :</strong> Les plex prennent souvent plus de valeur que les unifamiliales dans les quartiers en demande</li>
        <li><strong>Premier achat stratégique :</strong> Achetez un duplex, habitez un logement, louez l&apos;autre, puis achetez votre maison dans quelques années</li>
      </ul>
      <p>
        Pour comparer avec l&apos;achat d&apos;un condo ou d&apos;une maison, consultez notre guide
        <InternalLink slug="hypotheque-maison-vs-condo-immigrant">maison vs condo</InternalLink>. Pour en apprendre plus sur le processus,
        consultez les conseils de la <a href="https://www.corpiq.com/fr/nouvelles/2404-mon-premier-plex-quoi-savoir-avant-dacheter-en-2026.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">CORPIQ</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 27: CONSTRUIRE SON CRÉDIT EN 6 MOIS
  // ====================================================
  "construire-credit-canadien-6-mois-immigrant": (
    <>
      <p>
        Vous arrivez au Canada avec un score de crédit de <strong>zéro</strong>. Votre historique de crédit de votre
        pays d&apos;origine ne compte pas ici. La bonne nouvelle : avec la bonne stratégie, vous pouvez atteindre
        un <strong>score de 680+ en seulement 6 mois</strong>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Mois 1 : Les fondations</h2>
      <ul className="space-y-2">
        <li><strong>Ouvrir un compte bancaire :</strong> Choisissez une banque avec un programme nouveaux arrivants (RBC, TD, Scotiabank)</li>
        <li><strong>Obtenir une carte de crédit sécurisée :</strong> Déposez 500 à 1 000$ comme garantie. Capital One Guaranteed, Home Trust Secured sont les plus accessibles</li>
        <li><strong>Configurer des paiements récurrents :</strong> Téléphone, internet, abonnements — tout sur la carte de crédit</li>
        <li><strong>Règle d&apos;or :</strong> Ne jamais dépasser 30% de la limite de crédit</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Mois 2-3 : Bâtir l&apos;historique</h2>
      <ul className="space-y-2">
        <li>Utilisez la carte pour de petits achats réguliers (épicerie, essence)</li>
        <li><strong>Payez le solde en entier</strong> chaque mois, avant la date d&apos;échéance</li>
        <li>Ne faites PAS de demande pour d&apos;autres produits de crédit — chaque demande réduit temporairement votre score</li>
        <li>Inscrivez-vous à <a href="https://www.consumer.equifax.ca/personal/products/equifax-complete/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Equifax</a> ou <a href="https://www.transunion.ca/product/transunion-credit-monitoring" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">TransUnion</a> pour surveiller votre score gratuitement</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Mois 4 : Accélérer</h2>
      <ul className="space-y-2">
        <li>Demandez une <strong>augmentation de limite</strong> sur votre carte sécurisée (sans nouvelle enquête de crédit)</li>
        <li>Postulez pour une <strong>carte de crédit non sécurisée</strong> — votre historique de 3 mois devrait suffire</li>
        <li>Ajoutez votre loyer à votre rapport de crédit via des services comme Landlord Credit Bureau</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Mois 5-6 : Score hypothécaire</h2>
      <ul className="space-y-2">
        <li>Votre score devrait être entre <strong>650 et 700</strong></li>
        <li>Commencez votre <InternalLink slug="preapprobation-hypotheque-immigrant">demande de préapprobation</InternalLink></li>
        <li>Si votre score est sous 680, continuez le processus — le <InternalLink slug="hypotheque-sans-historique-credit">crédit alternatif</InternalLink> de la SCHL accepte des preuves non traditionnelles</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Les 5 règles d&apos;or du crédit</h2>
      <ul className="space-y-2">
        <li><strong>1. Utilisation &lt; 30% :</strong> Ne dépassez jamais 30% de votre limite de crédit</li>
        <li><strong>2. Paiement à temps :</strong> Un seul retard peut faire chuter votre score de 100+ points</li>
        <li><strong>3. Ancienneté :</strong> Ne fermez pas votre première carte — l&apos;ancienneté du compte compte</li>
        <li><strong>4. Diversité :</strong> Avoir 2 types de crédit (carte + prêt) est mieux qu&apos;un seul</li>
        <li><strong>5. Peu de demandes :</strong> Chaque demande de crédit crée une enquête qui réduit votre score</li>
      </ul>
      <p>
        Pour les scores minimums par banque, consultez notre guide sur le <InternalLink slug="hypotheque-score-credit-minimum-immigrant">score de crédit minimum</InternalLink>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 28: TRANSFÉRER MISE DE FONDS DE L'ÉTRANGER
  // ====================================================
  "transferer-mise-de-fonds-etranger-canada": (
    <>
      <p>
        Transférer votre mise de fonds depuis votre pays d&apos;origine est un processus que chaque immigrant doit planifier
        soigneusement. Les banques exigent des <strong>preuves rigoureuses de l&apos;origine des fonds</strong> et un
        <strong> historique de 90 jours</strong> dans un compte canadien.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Ce que votre prêteur exige</h2>
      <ul className="space-y-2">
        <li><strong>90 jours de seasoning :</strong> Les fonds doivent être dans votre compte canadien depuis au moins 90 jours avant la fermeture</li>
        <li><strong>Traçabilité complète :</strong> Relevés bancaires du pays d&apos;origine montrant la source + relevés canadiens montrant la réception</li>
        <li><strong>Preuve d&apos;origine :</strong> Contrat de vente immobilière, relevés d&apos;épargne, lettre d&apos;employeur, contrat de travail</li>
        <li><strong>Lettre de don :</strong> Si les fonds proviennent d&apos;un proche, une lettre de don signée confirmant que c&apos;est un cadeau sans remboursement</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Règles anti-blanchiment (FINTRAC)</h2>
      <p>
        Le <a href="https://fintrac-canafe.gc.ca/reporting-declaration/info/rptER-fra" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Centre d&apos;analyse des opérations et déclarations financières du Canada (CANAFE)</a> impose
        des déclarations obligatoires pour les transferts de 10 000$ CAD ou plus :
      </p>
      <ul className="space-y-2">
        <li>Votre banque doit déclarer tout transfert international de 10 000$+</li>
        <li>Fractionner les transferts pour éviter le seuil (« structuration ») est <strong>illégal</strong></li>
        <li>Vous devez déclarer à la douane si vous entrez au Canada avec 10 000$+ en espèces ou instruments monétaires</li>
        <li>Conservez tous les reçus de transfert pendant au moins 5 ans</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Méthodes de transfert comparées</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Méthode</th>
              <th className="text-left py-2 pr-4">Frais</th>
              <th className="text-left py-2 pr-4">Délai</th>
              <th className="text-left py-2">Taux de change</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Virement bancaire (SWIFT)</td><td className="pr-4">25-50$ + frais intermédiaires</td><td className="pr-4">2-5 jours</td><td>Taux banque (marge ~2-3%)</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4"><a href="https://wise.com/ca/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Wise</a> / Remitly</td><td className="pr-4">0,5-1,5%</td><td className="pr-4">1-3 jours</td><td>Taux mid-market (le meilleur)</td></tr>
            <tr><td className="py-2 pr-4">Traite bancaire</td><td className="pr-4">10-25$</td><td className="pr-4">Immédiat (en personne)</td><td>Taux banque</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-extrabold text-midnight">Conseils pour minimiser les coûts</h2>
      <ul className="space-y-2">
        <li><strong>Transférez tôt :</strong> Envoyez les fonds au moins 3-4 mois avant la date de fermeture prévue</li>
        <li><strong>Comparez les taux :</strong> Les services en ligne offrent souvent 1-2% de mieux que les banques traditionnelles</li>
        <li><strong>Évitez les conversions multiples :</strong> Transférez directement dans la devise finale (CAD)</li>
        <li><strong>Gardez tout :</strong> Chaque reçu, chaque relevé — votre prêteur et votre <InternalLink slug="preapprobation-hypotheque-immigrant">courtier</InternalLink> les demanderont</li>
      </ul>
      <p>
        Pour inclure des revenus étrangers dans votre demande, consultez notre guide sur les <InternalLink slug="hypotheque-revenu-etranger-convert">revenus étrangers</InternalLink>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 29: COURTIER HYPOTHÉCAIRE VS BANQUE
  // ====================================================
  "courtier-hypothecaire-vs-banque-immigrant": (
    <>
      <p>
        Pour financer un premier achat au Canada, deux portes s’offrent à vous : aller voir directement une banque ou une caisse, ou passer par un <strong>courtier hypothécaire</strong>, qui présente votre dossier à plusieurs prêteurs.
        Ce guide compare les deux de façon concrète : qui fait quoi, qui paie qui, ce que la loi impose au courtier, un exemple chiffré de ce que rapporte la comparaison des offres, et les situations où l’une ou l’autre option est la plus logique quand on est nouvel arrivant.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Courtier hypothécaire ou banque : la réponse courte</h2>
      <p>
        Un courtier hypothécaire est un intermédiaire autorisé qui compare les offres de <strong>plusieurs prêteurs</strong> ; une banque ne vous propose que <strong>ses propres produits</strong>.
        Dans la plupart des cas, le courtier est rémunéré par le prêteur, mais ce n’est pas automatique : au Québec, l’
        <a href="https://lautorite.qc.ca/grand-public/finances-personnelles/prets-hypothecaires/le-courtier-hypothecaire-residentiel" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Autorité des marchés financiers (AMF)</a> l’oblige à vous expliquer <strong>par écrit</strong> comment il est payé avant de vous servir.
        Le bon réflexe, quel que soit votre choix : obtenir au moins deux offres écrites et les comparer sur le taux, les pénalités et les privilèges de remboursement.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Ce que fait un courtier, ce que fait la banque</h2>
      <p>
        L’<a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/choisir-hypotheque.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Agence de la consommation en matière financière du Canada (ACFC)</a> le résume simplement :
        les prêts hypothécaires sont offerts par les banques, les coopératives de crédit et d’autres institutions financières, et les courtiers hypothécaires « offrent également des prêts en reliant les emprunteurs avec les prêteurs hypothécaires ».
        Le courtier ne prête donc pas lui-même : l’AMF précise d’ailleurs que votre courtier hypothécaire ne peut pas vous prêter d’argent.
      </p>
      <p>
        <strong>À la banque</strong>, vous traitez avec un employé (conseiller en succursale ou spécialiste hypothécaire qui se déplace) qui ne peut proposer que les produits de son employeur. Il peut négocier un rabais sur le taux affiché, mais il ne vous dira pas que le prêteur d’en face fait mieux.
      </p>
      <p>
        <strong>Chez un courtier</strong>, vous remplissez une seule demande, il analyse votre profil, puis la soumet au prêteur, ou aux prêteurs, dont les critères conviennent : grandes banques, prêteurs dits monolignes (qui ne font que de l’hypothèque), coopératives et, pour les dossiers refusés ailleurs, prêteurs alternatifs.
        L’AMF ajoute qu’un courtier peut même vous déconseiller d’emprunter si vous n’en avez pas les moyens.
      </p>
      <p>
        Attention au vocabulaire : « agent hypothécaire » ne désigne pas la même chose partout. En Ontario, c’est un titre réglementé (agent en hypothèques, qui travaille sous un courtier dans une maison de courtage titulaire d’un permis) ; dans le langage courant, on l’emploie aussi pour le spécialiste hypothécaire d’une banque.
        Demandez toujours à la personne si elle travaille pour un seul prêteur ou pour vous auprès de plusieurs.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-base border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Critère</th>
              <th className="text-left py-2 pr-4">Courtier hypothécaire</th>
              <th className="text-left py-2">Banque ou caisse en direct</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Choix de prêteurs</td><td className="pr-4">Plusieurs (au Québec, il doit vous dire par écrit combien en 12 mois)</td><td>Un seul : l’institution elle-même</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Qui le paie</td><td className="pr-4">En général le prêteur ; parfois vous (à divulguer par écrit)</td><td>Salarié de l’institution</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Encadrement</td><td className="pr-4">Permis ou inscription provinciale (AMF, ARSF, BCFSA, RECA…)</td><td>Règles de l’institution et de son régulateur</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Dossier atypique (revenu étranger, travail autonome, crédit court)</td><td className="pr-4">Peut chercher le prêteur dont les critères conviennent</td><td>Accepté ou refusé selon la seule politique interne</td></tr>
            <tr><td className="py-2 pr-4">Relation globale</td><td className="pr-4">Hypothèque seulement</td><td>Compte, carte, épargne, parfois rabais groupés</td></tr>
          </tbody>
        </table>
      </div>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Qui paie le courtier, et ce qu’il doit vous dire</h2>
      <p>
        Les règles dépendent de la province, car le courtage hypothécaire est encadré province par province. Deux exemples, tirés des pages officielles des régulateurs :
      </p>
      <p><strong>Au Québec (AMF)</strong>, depuis que l’encadrement du courtage hypothécaire a été confié à l’Autorité des marchés financiers, le courtier doit notamment :</p>
      <ul className="space-y-2">
        <li>vous expliquer <strong>par écrit</strong>, avant de vous fournir ses services, comment il est rémunéré : commission versée par le prêteur ou paiement direct de votre part ;</li>
        <li>vous divulguer les autres avantages, comme un boni, qu’il recevrait si vous acceptez un prêt qu’il propose ;</li>
        <li>vous indiquer par écrit le <strong>nombre de prêteurs</strong> avec lesquels lui ou son entreprise ont fait affaire au cours des 12 derniers mois, et si un prêteur a représenté <strong>plus de 50 %</strong> de ses prêts ou renouvellements sur la période ;</li>
        <li>vous expliquer la nature de ses services, les caractéristiques du prêt et les pénalités possibles.</li>
      </ul>
      <p>
        L’AMF signale aussi un piège : certaines ententes d’<strong>exclusivité</strong> prévoient des frais si vous ne retenez aucune des options proposées, par exemple 1 % du montant du prêt envisagé, et vous empêchent d’obtenir un prêt ailleurs pendant leur durée.
        Sur un prêt de 400 000 $, ce 1 % représenterait 4 000 $. Lisez cette clause avant de signer quoi que ce soit.
      </p>
      <p>
        <strong>En Ontario (ARSF)</strong>, l’<a href="https://www.fsrao.ca/fr/pour-les-consommateurs/courtage-hypothecaire/travailler-avec-un-professionnel-hypothecaire" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Autorité ontarienne de réglementation des services financiers</a> indique
        que les courtiers sont habituellement rémunérés par une commission du prêteur, que les conflits d’intérêts doivent être divulgués par écrit, et que vous devez recevoir l’information sur le coût d’emprunt au moins deux jours ouvrables avant de signer.
        Pour un prêt de 400 000 $ ou moins, le professionnel ne devrait pas vous demander d’avance ni de dépôt ; au-delà, des frais initiaux sont possibles, jamais en espèces, et payés à la maison de courtage.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Exemple chiffré : ce que vaut une deuxième offre</h2>
      <p>
        Prenons un prêt de 400 000 $ amorti sur 25 ans, terme fixe de 5 ans. Les taux ci-dessous sont <strong>hypothétiques</strong>, choisis pour illustrer l’écart : votre banque vous propose 4,29 % et un autre prêteur, trouvé par un courtier ou par vos propres démarches, 4,09 %.
        Calcul avec la capitalisation semestrielle d’usage au Canada.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-base border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Sur le terme de 5 ans</th>
              <th className="text-left py-2 pr-4">Offre A : 4,29 %</th>
              <th className="text-left py-2">Offre B : 4,09 %</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Paiement mensuel</td><td className="pr-4">≈ 2 167 $</td><td>≈ 2 124 $</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Intérêts payés en 5 ans</td><td className="pr-4">≈ 80 000 $</td><td>≈ 76 200 $</td></tr>
            <tr><td className="py-2 pr-4">Solde restant après 5 ans</td><td className="pr-4">≈ 349 950 $</td><td>≈ 348 760 $</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Un écart de 0,20 point représente environ <strong>3 800 $ d’intérêts en moins</strong> sur cinq ans, et un solde plus bas au <InternalLink slug="renouvellement-hypothecaire-guide-eviter-choc-paiement">renouvellement</InternalLink>.
        Mais le taux n’est pas tout : une offre à taux plus bas peut cacher une pénalité de remboursement anticipé plus lourde ou des privilèges de paiement réduits.
        Si vous risquez de vendre ou de refinancer avant cinq ans, lisez notre guide sur la <InternalLink slug="penalite-remboursement-anticipe-hypotheque-ird-immigrant">pénalité de remboursement anticipé</InternalLink> : quelques milliers de dollars d’écart d’intérêts peuvent être effacés par une seule pénalité.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Quand le courtier est le choix logique pour un nouvel arrivant</h2>
      <p>Le statut d’immigration n’est pas un critère de prix, mais votre dossier ressemble rarement au dossier type. Le courtier est particulièrement utile si :</p>
      <ul className="space-y-2">
        <li><strong>Votre historique de crédit canadien est court.</strong> Les exigences varient d’un prêteur à l’autre ; voir <InternalLink slug="hypotheque-score-credit-minimum-immigrant">le pointage de crédit minimum</InternalLink>.</li>
        <li><strong>Une partie de vos revenus vient de l’étranger ou d’un travail autonome.</strong> Tous les prêteurs ne retiennent pas les mêmes revenus : voir <InternalLink slug="hypotheque-revenu-etranger-convert">revenu étranger et hypothèque</InternalLink> et <InternalLink slug="hypotheque-travailleur-autonome-freelance">travailleur autonome</InternalLink>.</li>
        <li><strong>Vous visez un programme pour nouveaux arrivants</strong> avec une petite mise de fonds : le courtier sait quels prêteurs le proposent ; voir le <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">programme SCHL pour nouveaux arrivants</InternalLink>.</li>
        <li><strong>Votre banque a refusé ou réduit le montant.</strong> Un refus chez un prêteur ne vaut pas refus partout ; en dernier recours, des prêteurs alternatifs existent, à un coût plus élevé (voir <InternalLink slug="hypotheque-apres-faillite-mauvais-credit-immigrant">options après un mauvais crédit</InternalLink>).</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Quand aller directement à la banque a du sens</h2>
      <ul className="space-y-2">
        <li>Votre dossier est simple : emploi stable au Canada, crédit établi, mise de fonds documentée.</li>
        <li>Votre banque vous offre des avantages groupés réels (frais de compte, rabais) que vous savez chiffrer.</li>
        <li>Vous êtes prêt à faire vous-même le tour de deux ou trois institutions et à négocier. L’ACFC le conseille : allez voir d’autres prêteurs pour tenter d’obtenir le meilleur taux, et demandez un taux plus bas que le taux affiché.</li>
      </ul>
      <p>
        Les deux approches se combinent très bien : obtenez une <InternalLink slug="preapprobation-hypotheque-immigrant">préapprobation</InternalLink> auprès de votre banque, puis demandez à un courtier s’il peut faire mieux. La meilleure offre devient votre levier de négociation.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Vérifier un courtier et les bonnes questions à poser</h2>
      <p>Avant de transmettre vos documents, vérifiez que la personne et son entreprise sont autorisées à exercer :</p>
      <ul className="space-y-2">
        <li><strong>Québec :</strong> le <em>Registre des entreprises et des individus autorisés à exercer</em> de l’<a href="https://lautorite.qc.ca/grand-public/finances-personnelles/prets-hypothecaires/le-courtier-hypothecaire-residentiel" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">AMF</a> (secteur du courtage hypothécaire).</li>
        <li><strong>Ontario :</strong> la base de données des titulaires de permis indiquée par l’<a href="https://www.fsrao.ca/fr/pour-les-consommateurs/courtage-hypothecaire/travailler-avec-un-professionnel-hypothecaire" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">ARSF</a>.</li>
        <li><strong>Colombie-Britannique :</strong> l’outil <a href="https://www.bcfsa.ca/public-resources/mortgage-brokers/find-mortgage-broker" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Find a mortgage broker</a> de la BCFSA.</li>
        <li><strong>Alberta :</strong> l’outil <a href="https://procheck.reca.ca/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">ProCheck</a> du RECA.</li>
      </ul>
      <p>Puis posez ces questions, et demandez les réponses par écrit :</p>
      <ul className="space-y-2">
        <li>Comment êtes-vous rémunéré, et recevez-vous un boni d’un prêteur ?</li>
        <li>Avec combien de prêteurs avez-vous fait affaire l’an dernier, et l’un d’eux représente-t-il plus de la moitié de vos dossiers ?</li>
        <li>Combien de propositions pourrai-je comparer ?</li>
        <li>Y a-t-il une entente d’exclusivité ou des frais si je ne retiens aucune offre ?</li>
        <li>Comment se calcule la pénalité de remboursement anticipé du prêt proposé ?</li>
      </ul>
      <p>
        Avant tout rendez-vous, sachez ce que vous pouvez emprunter : le <a href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de montant empruntable</a> et le <a href="/outils/simulateur-stress-test" className="text-gold hover:underline font-semibold">simulateur de test de résistance</a> appliquent les ratios ABD 39 % / ATD 44 % et le taux admissible du BSIF.
        Comparer le choix du taux fait aussi partie de la discussion : voir <InternalLink slug="hypotheque-taux-fixe-variable-immigrant">taux fixe ou variable</InternalLink>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Questions fréquentes : courtier hypothécaire ou banque</h2>
      <p><strong>Un courtier hypothécaire est-il gratuit ?</strong><br />
        Souvent, pour l’emprunteur, car le prêteur verse une commission. Mais des frais directs sont possibles : au Québec, le courtier doit vous expliquer par écrit comment il est payé avant de vous servir ; en Ontario, des frais initiaux ne sont permis que pour un prêt de plus de 400 000 $.</p>
      <p><strong>Un courtier obtient-il toujours un meilleur taux que ma banque ?</strong><br />
        Non. Il élargit le choix, ce qui augmente les chances de trouver mieux, mais votre banque peut égaler ou battre l’offre, surtout si vous négociez avec une offre concurrente en main.</p>
      <p><strong>Quelle différence entre un agent hypothécaire et un courtier hypothécaire ?</strong><br />
        En Ontario, l’agent en hypothèques est un titre réglementé : il travaille sous un courtier, dans une maison de courtage titulaire d’un permis. Dans le langage courant, « agent hypothécaire » désigne aussi le spécialiste d’une banque, qui ne propose que les produits de son employeur.</p>
      <p><strong>Puis-je refuser toutes les offres d’un courtier ?</strong><br />
        Oui, mais vérifiez d’abord si vous avez signé une entente d’exclusivité : l’AMF rappelle qu’elle peut prévoir des frais, par exemple 1 % du montant du prêt envisagé, et vous interdire d’emprunter ailleurs pendant sa durée. Ces frais doivent vous être divulgués par écrit.</p>
      <p><strong>Un nouvel arrivant peut-il passer par un courtier ?</strong><br />
        Oui. Le courtier présente votre dossier aux prêteurs dont les critères correspondent à votre statut, à vos revenus et à votre historique de crédit. Les règles de l’assureur et du prêteur restent les mêmes.</p>
      <p><strong>Comment vérifier qu’un courtier est autorisé ?</strong><br />
        Consultez le registre de l’AMF au Québec, la base de données de l’ARSF en Ontario, la BCFSA en Colombie-Britannique ou ProCheck du RECA en Alberta.</p>

      <p>
        Avant de rencontrer une banque ou un courtier, faites le point sur votre dossier : le <a href="/wizard" className="text-gold hover:underline font-semibold">questionnaire gratuit</a> analyse votre situation et vous envoie un diagnostic par e-mail.
      </p>

      <p className="text-base text-gray-500">
        Sources consultées le 15 décembre 2026 : AMF, « Le courtier hypothécaire résidentiel » ; ARSF, « Travailler avec un professionnel hypothécaire » ; ACFC, « Choisir la bonne hypothèque » (page modifiée le 15 octobre 2025) ;
        BCFSA, « Find a mortgage broker » ; RECA, ProCheck. Les taux de l’exemple chiffré sont hypothétiques et donnent des ordres de grandeur.
        Ce guide est informatif et ne remplace pas l’analyse d’un prêteur ou d’un courtier.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 30: HYPOTHÈQUE APRÈS FAILLITE / MAUVAIS CRÉDIT
  // ====================================================
  "hypotheque-apres-faillite-mauvais-credit-immigrant": (
    <>
      <p>
        Une faillite ou un mauvais crédit ne signifie pas la fin de votre rêve de propriété. Même en tant qu&apos;immigrant,
        vous pouvez obtenir une hypothèque <strong>2 ans après votre libération de faillite</strong>. Il existe aussi des
        prêteurs alternatifs accessibles immédiatement.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Faillite vs proposition de consommateur</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Critère</th>
              <th className="text-left py-2 pr-4">Faillite</th>
              <th className="text-left py-2">Proposition de consommateur</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Durée au dossier</td><td className="pr-4">6-7 ans après libération</td><td>3 ans après complétion</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Accès prêteur A</td><td className="pr-4">2 ans après libération</td><td>Dès la complétion</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Mise de fonds minimum</td><td className="pr-4">5-10% (prêteur A)</td><td>5-10% (prêteur A)</td></tr>
            <tr><td className="py-2 pr-4">Impact sur le crédit</td><td className="pr-4">Score réduit à ~300-400</td><td>Moins sévère</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Consultez le <a href="https://ised-isde.canada.ca/site/bureau-surintendant-faillites-canada/fr" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Bureau du surintendant des faillites</a> pour
        comprendre vos obligations légales.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Les 3 niveaux de prêteurs</h2>
      <ul className="space-y-2">
        <li><strong>Prêteurs A (banques) :</strong> Score 680+, 2 ans après faillite, taux 4-6%. Les meilleures conditions mais les plus exigeants</li>
        <li><strong>Prêteurs B (alternatifs) :</strong> Score 500-680, acceptent les faillites récentes, taux 6-10%, mise de fonds 20-25%</li>
        <li><strong>Prêteurs privés :</strong> Aucun minimum de crédit, taux 10-15%, mise de fonds 25-35%. Solution temporaire de 1-2 ans</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Stratégie de reconstruction pour immigrants</h2>
      <p>
        La bonne nouvelle pour les immigrants : votre faillite dans votre pays d&apos;origine n&apos;apparaît <strong>pas</strong> sur
        votre dossier de crédit canadien. Seules les faillites canadiennes sont enregistrées par <a href="https://www.consumer.equifax.ca/personal/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Equifax</a> et TransUnion.
      </p>
      <ul className="space-y-2">
        <li><strong>Mois 1-6 :</strong> Suivez notre plan pour <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construire votre crédit en 6 mois</InternalLink></li>
        <li><strong>Mois 6-12 :</strong> Ajoutez un prêt de consolidation de crédit pour diversifier votre profil</li>
        <li><strong>Mois 12-24 :</strong> Demandez une préapprobation auprès d&apos;un prêteur B, puis refinancez vers un prêteur A quand votre score atteint 680+</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Conseils clés</h2>
      <ul className="space-y-2">
        <li>Travaillez avec un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypothécaire</InternalLink> — ils connaissent les prêteurs qui acceptent les dossiers difficiles</li>
        <li>Augmentez votre mise de fonds : plus elle est élevée, plus vous compensez un mauvais crédit</li>
        <li>Ne mentez jamais sur votre historique — les prêteurs vérifieront et le mensonge est un motif de refus immédiat</li>
        <li>Un prêteur privé est une solution <strong>temporaire</strong> (1-2 ans) — planifiez le refinancement dès le départ</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 31: ASSURANCE HABITATION IMMIGRANT
  // ====================================================
  "assurance-habitation-immigrant-guide": (
    <>
      <p>
        Votre prêteur hypothécaire exige une <strong>preuve d&apos;assurance habitation avant la fermeture</strong>. Sans elle,
        pas de clés. Pour les immigrants sans historique d&apos;assurance canadien, les primes sont souvent plus élevées —
        mais il existe des stratégies pour réduire les coûts.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Pourquoi c&apos;est obligatoire</h2>
      <ul className="space-y-2">
        <li><strong>Exigence du prêteur :</strong> La banque doit protéger son investissement — votre propriété est la garantie du prêt</li>
        <li><strong>Couverture minimale :</strong> L&apos;assurance doit couvrir au minimum le montant du prêt hypothécaire</li>
        <li><strong>Timing :</strong> La preuve doit être fournie au notaire/avocat <strong>avant le jour de la fermeture</strong></li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Types de couverture</h2>
      <ul className="space-y-2">
        <li><strong>Tous risques (comprehensive) :</strong> Couvre tous les sinistres sauf les exclusions nommées. Recommandé pour les propriétaires</li>
        <li><strong>Risques désignés (named perils) :</strong> Couvre seulement les risques listés (feu, vol, tempête). Moins cher mais moins complet</li>
        <li><strong>Condo :</strong> Couvre votre unité et vos biens — le syndicat couvre les parties communes. Voir notre guide <InternalLink slug="hypotheque-maison-vs-condo-immigrant">maison vs condo</InternalLink></li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Coûts typiques</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Type</th>
              <th className="text-left py-2 pr-4">Coût annuel</th>
              <th className="text-left py-2">Notes</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Maison unifamiliale</td><td className="pr-4">1 200 à 2 500$</td><td>Varie selon province et valeur</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">Condo</td><td className="pr-4">400 à 800$</td><td>Moins cher (parties communes couvertes)</td></tr>
            <tr><td className="py-2 pr-4">Duplex / triplex</td><td className="pr-4">1 500 à 3 000$</td><td>Plus élevé (risque locatif)</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le <a href="https://www.ibc.ca/about-home-insurance" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Bureau d&apos;assurance du Canada (BAC)</a> offre des
        ressources pour comprendre vos options.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Réduire vos primes sans historique canadien</h2>
      <ul className="space-y-2">
        <li><strong>Regroupez :</strong> Achetez auto + habitation chez le même assureur pour un rabais de 10-20%</li>
        <li><strong>Augmentez la franchise :</strong> Passer de 500$ à 1 000$ de franchise peut réduire la prime de 15%</li>
        <li><strong>Système de sécurité :</strong> Alarme, détecteurs de fumée connectés, serrures intelligentes = rabais</li>
        <li><strong>Demandez des lettres :</strong> Certains assureurs acceptent un historique d&apos;assurance de votre pays d&apos;origine</li>
        <li><strong>Obtenez 3+ soumissions :</strong> Utilisez un courtier en assurance qui magasine pour vous auprès de <a href="https://www.infoassurance.ca/fr/trouver-un-representant-en-assurance" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">plusieurs assureurs</a></li>
      </ul>
      <p>
        Ajoutez ce coût à votre <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">checklist des frais de fermeture</InternalLink> pour
        ne pas avoir de mauvaise surprise.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 32: RÉFUGIÉS ET PERSONNES PROTÉGÉES
  // ====================================================
  "hypotheque-refugie-personne-protegee-canada": (
    <>
      <p>
        Les réfugiés reconnus et les personnes protégées au Canada bénéficient de <strong>droits hypothécaires équivalents
        aux résidents permanents</strong>. Vous êtes exemptés de la loi sur les acheteurs étrangers et éligibles au programme
        SCHL Nouveaux Arrivants avec seulement <strong>5% de mise de fonds</strong>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Votre statut juridique</h2>
      <p>
        Selon la <a href="https://www.canada.ca/fr/immigration-refugies-citoyennete/services/refugies/statut-personne-protegee.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Loi sur l&apos;immigration et la protection des réfugiés (LIPR)</a>,
        une personne protégée inclut :
      </p>
      <ul className="space-y-2">
        <li><strong>Réfugiés au sens de la Convention :</strong> Reconnus par la Commission de l&apos;immigration et du statut de réfugié (CISR)</li>
        <li><strong>Personnes à protéger :</strong> Reconnues comme ayant besoin de protection contre la torture, les traitements cruels ou un risque pour leur vie</li>
        <li><strong>Réfugiés parrainés par le gouvernement (RPG) :</strong> Réinstallés au Canada avec l&apos;aide du Programme d&apos;aide à la réinstallation (PAR)</li>
        <li><strong>Réfugiés parrainés par le secteur privé (RPSP) :</strong> Réinstallés grâce à des groupes de parrainage</li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Vos avantages pour l&apos;accession à la propriété</h2>
      <ul className="space-y-2">
        <li><strong>Exemption de la loi sur les acheteurs étrangers :</strong> Vous pouvez acheter n&apos;importe où au Canada sans restriction</li>
        <li><strong>Programme SCHL Nouveaux Arrivants :</strong> Mise de fonds 5%, crédit alternatif accepté (même sans historique canadien)</li>
        <li><strong>Pas de taxe d&apos;acheteur étranger :</strong> Exemptés des taxes provinciales (Ontario NRST, BC Additional PTT)</li>
        <li><strong>Programmes bancaires :</strong> Admissibles aux programmes Nouveaux Arrivants de toutes les grandes banques</li>
      </ul>
      <p>
        Pour les détails du programme SCHL, consultez la page officielle sur le site de la <a href="https://www.cmhc-schl.gc.ca/consumers/home-buying/newcomers" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL pour les nouveaux arrivants</a>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Défis spécifiques et solutions</h2>
      <ul className="space-y-2">
        <li><strong>Pas de crédit canadien :</strong> Utilisez le <InternalLink slug="hypotheque-sans-historique-credit">crédit alternatif</InternalLink> (loyer, factures, épargne régulière)</li>
        <li><strong>Revenus limités au début :</strong> Le PAR offre un soutien financier la première année, mais les prêteurs préfèrent un emploi stable de 3+ mois</li>
        <li><strong>Documents manquants :</strong> Si vous ne pouvez pas obtenir de documents de votre pays d&apos;origine, expliquez la situation à votre courtier — les prêteurs ont des processus d&apos;exception</li>
        <li><strong>Mise de fonds :</strong> Combinez épargne, programmes gouvernementaux et potentiellement le <InternalLink slug="celiapp-rap-immigrant-premier-acheteur-2026">CELIAPP</InternalLink> (si admissible)</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Étapes recommandées</h2>
      <ul className="space-y-2">
        <li><strong>Mois 1-3 :</strong> Ouvrez un compte bancaire, obtenez une carte sécurisée, commencez à bâtir votre crédit</li>
        <li><strong>Mois 3-6 :</strong> Stabilisez votre emploi, commencez à épargner pour la mise de fonds</li>
        <li><strong>Mois 6-12 :</strong> Ouvrez un CELIAPP si admissible, continuez l&apos;épargne et le crédit</li>
        <li><strong>Mois 12-24 :</strong> Demandez une préapprobation avec le programme SCHL Nouveaux Arrivants</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  "assurance-hypothecaire-schl-primes-guide-2026": (
    <>
      <p>
        Vous achetez avec moins de 20 % de mise de fonds ? Votre prêt devra être assuré, et la prime d’assurance SCHL sera l’un des plus gros frais de votre achat, souvent plus de 10 000 $.
        Ce guide donne le barème officiel, la façon exacte de calculer la prime, la surprime de l’amortissement sur 30 ans, la taxe à payer comptant au Québec, un exemple chiffré complet
        et les points qui concernent particulièrement les nouveaux arrivants.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Prime SCHL : la réponse courte</h2>
      <p>
        La prime SCHL est un pourcentage du <strong>montant du prêt</strong> (pas du prix), qui dépend de votre mise de fonds : <strong>4,00 %</strong> avec 5 % à 9,99 % de mise de fonds,
        <strong> 3,10 %</strong> avec 10 % à 14,99 %, <strong>2,80 %</strong> avec 15 % à 19,99 %, selon le
        <a href="https://www.cmhc-schl.gc.ca/consommateurs/acheter-une-maison/assurance-pret-hypothecaire-pour-les-consommateurs/couts-de-lassurance-pret-hypothecaire-schl" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline"> barème publié par la SCHL</a>.
        Elle est en général ajoutée au prêt. Au Québec, en Ontario et en Saskatchewan, une taxe provinciale s’ajoute à la prime et se paie comptant à la signature.
        Pour votre cas précis, le <a href="/outils/calculateur-prime-schl" className="text-gold hover:underline font-semibold">calculateur de prime SCHL</a> fait le calcul en quelques secondes.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">À quoi sert l’assurance prêt hypothécaire, et quand est-elle obligatoire ?</h2>
      <p>
        L’assurance prêt hypothécaire protège le <strong>prêteur</strong>, pas vous : si l’emprunteur ne rembourse plus, c’est l’assureur qui couvre la perte. En échange, le prêteur accepte de financer
        jusqu’à 95 % du prix d’une maison. C’est ce qui permet d’acheter avec 5 % de mise de fonds au lieu de 20 %.
      </p>
      <p>
        L’<a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/combien-mise-de-fonds.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Agence de la consommation en matière financière du Canada (ACFC)</a> le
        résume ainsi : si votre mise de fonds est inférieure à 20 % du prix d’achat, l’assurance est habituellement requise. Elle ajoute qu’un prêteur peut aussi l’exiger avec 20 % ou plus,
        par exemple pour un travailleur autonome ou un dossier de crédit faible.
      </p>
      <p>
        La SCHL (Société canadienne d’hypothèques et de logement) n’est pas le seul assureur : des assureurs privés, comme Sagen et Canada Guaranty, offrent le même type de couverture.
        C’est le prêteur qui choisit l’assureur, pas vous. Ce guide utilise le barème de la SCHL, la référence publique ; les autres assureurs publient leurs propres grilles.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Le barème officiel des primes SCHL</h2>
      <p>
        Tout part du <strong>ratio prêt-valeur (RPV)</strong> : la part du prix financée par le prêt. Avec 5 % de mise de fonds, le RPV est de 95 % ; avec 15 %, il est de 85 %.
        Voici les taux de la SCHL pour un propriétaire-occupant (1 à 4 logements, dont un occupé par vous) :
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-base border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Ratio prêt-valeur</th>
              <th className="text-left py-2 pr-4">Mise de fonds</th>
              <th className="text-left py-2 pr-4">Prime (amortissement 25 ans)</th>
              <th className="text-left py-2">Prime (amortissement 30 ans)</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">65 % ou moins</td><td className="pr-4">35 % ou plus</td><td className="pr-4">0,60 %</td><td>—</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">65,01 % à 75 %</td><td className="pr-4">25 % à 34,99 %</td><td className="pr-4">1,70 %</td><td>—</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">75,01 % à 80 %</td><td className="pr-4">20 % à 24,99 %</td><td className="pr-4">2,40 %</td><td>—</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">80,01 % à 85 %</td><td className="pr-4">15 % à 19,99 %</td><td className="pr-4">2,80 %</td><td>3,00 %</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">85,01 % à 90 %</td><td className="pr-4">10 % à 14,99 %</td><td className="pr-4">3,10 %</td><td>3,30 %</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">90,01 % à 95 %</td><td className="pr-4">5 % à 9,99 %</td><td className="pr-4">4,00 %</td><td>4,20 %</td></tr>
            <tr><td className="py-2 pr-4">90,01 % à 95 %, mise de fonds non traditionnelle</td><td className="pr-4">5 % à 9,99 % (empruntée)</td><td className="pr-4">4,50 %</td><td>4,70 %</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Les lignes de 65 % à 80 % concernent les prêts qu’un prêteur choisit de faire assurer alors que vous avez 20 % ou plus : vous n’êtes pas obligé de les payer en tant qu’acheteur.
        La colonne « 30 ans » applique la surprime de <strong>0,20 %</strong> que la SCHL prévoit quand l’amortissement dépasse 25 ans ; elle correspond aux taux publiés pour le produit
        <a href="https://www.cmhc-schl.gc.ca/fr/professionnels/financement-de-projets-et-financement-hypothecaire/assurance-pret-hypothecaire/aph-po-et-petits-immeubles-locatifs/premier-chez-soi" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline"> SCHL Premier chez-soi</a>.
      </p>
      <p>
        Une <strong>mise de fonds non traditionnelle</strong> est une mise de fonds empruntée, par exemple avec un prêt personnel ou une marge de crédit non garantie. La SCHL ne l’accepte que pour
        1 ou 2 logements, avec un RPV de 90,01 % à 95 % et de solides antécédents de crédit. Une mise de fonds tirée de vos économies, de la vente d’une propriété ou d’un don non remboursable
        d’un proche parent est dite traditionnelle.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Comment calculer la prime SCHL : exemple chiffré</h2>
      <p>
        Prenons l’achat d’un condo à <strong>450 000 $</strong> au Québec, avec la mise de fonds minimale de 5 % (22 500 $) et un amortissement de 25 ans.
      </p>
      <ul className="space-y-2">
        <li><strong>Montant du prêt</strong> : 450 000 $ − 22 500 $ = 427 500 $ (RPV de 95 %).</li>
        <li><strong>Prime SCHL</strong> : 427 500 $ × 4,00 % = <strong>17 100 $</strong>, ajoutés au prêt.</li>
        <li><strong>Prêt total</strong> : 427 500 $ + 17 100 $ = 444 600 $, sur lequel vous paierez des intérêts pendant toute la durée.</li>
        <li><strong>Taxe québécoise sur la prime</strong> : 9 % × 17 100 $ = 1 539 $, à payer comptant. Pour une prime payée après le 31 décembre 2026, le taux passe à 9,975 %, soit environ 1 706 $.</li>
      </ul>
      <p>
        Si le même acheteur est admissible à l’amortissement de 30 ans (premier acheteur ou construction neuve), la prime passe à 427 500 $ × 4,20 % = 17 955 $, soit 855 $ de plus,
        sans compter les intérêts supplémentaires d’un remboursement plus long. Notre guide sur l’<InternalLink slug="premier-chez-soi-schl-amortissement-30-ans-guide">amortissement de 30 ans pour premier acheteur</InternalLink> aide à peser ce choix.
      </p>
      <p>Voici ce que donne la même maison de 450 000 $ avec une mise de fonds plus élevée :</p>
      <div className="overflow-x-auto">
        <table className="w-full text-base border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Mise de fonds</th>
              <th className="text-left py-2 pr-4">Prêt</th>
              <th className="text-left py-2 pr-4">Taux de prime</th>
              <th className="text-left py-2">Prime SCHL</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">5 % (22 500 $)</td><td className="pr-4">427 500 $</td><td className="pr-4">4,00 %</td><td>17 100 $</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">10 % (45 000 $)</td><td className="pr-4">405 000 $</td><td className="pr-4">3,10 %</td><td>12 555 $</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">15 % (67 500 $)</td><td className="pr-4">382 500 $</td><td className="pr-4">2,80 %</td><td>10 710 $</td></tr>
            <tr><td className="py-2 pr-4">20 % (90 000 $)</td><td className="pr-4">360 000 $</td><td className="pr-4">aucune prime obligatoire</td><td>0 $</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>L’effet de seuil à surveiller.</strong> Le taux s’applique à tout le prêt, pas à une tranche. Avec 44 000 $ de mise de fonds sur 450 000 $ (9,78 %), le prêt de 406 000 $ reste dans la
        tranche à 4,00 % : 16 240 $ de prime. En ajoutant 1 000 $ pour atteindre 10 %, la prime tombe à 12 555 $. Ces 1 000 $ font économiser 3 685 $ de prime. Vérifiez toujours si vous êtes juste sous un seuil.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Mise de fonds minimale et prix maximal assurable</h2>
      <p>
        Selon les critères du produit <a href="https://www.cmhc-schl.gc.ca/fr/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL Achat</a>,
        la mise de fonds minimale pour 1 ou 2 logements est de <strong>5 % sur les premiers 500 000 $</strong> et de <strong>10 % sur la partie qui dépasse 500 000 $</strong>. Pour 3 ou 4 logements, elle est de 10 %.
        Le prix d’achat doit être <strong>inférieur à 1 500 000 $</strong> : au-delà, le prêt n’est pas assurable et il faut 20 % de mise de fonds.
      </p>
      <p>
        Exemple : pour une maison à 600 000 $, la mise de fonds minimale est de 25 000 $ (5 % de 500 000 $) + 10 000 $ (10 % de 100 000 $) = 35 000 $. Le prêt de 565 000 $ correspond à un RPV d’environ 94,2 % :
        la prime est de 4,00 %, soit 22 600 $.
      </p>
      <p>
        La SCHL fixe aussi les limites de dette du dossier : ratio ABD de 39 % et ATD de 44 %, calculés au plus élevé entre votre taux contractuel majoré de 2 % et 5,25 %, et une cote de crédit
        d’au moins 600 pour un emprunteur ou une caution. Ce sont les mêmes ratios que ceux du <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">test de résistance hypothécaire</InternalLink>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">La taxe sur la prime : le frais que l’on oublie</h2>
      <p>
        La SCHL précise qu’au Québec, en Ontario et en Saskatchewan, la taxe de vente provinciale s’applique à la prime et <strong>ne peut pas être ajoutée au prêt</strong>. Elle se règle donc comptant,
        en général chez le notaire au Québec ou chez l’avocat ailleurs, au moment de la signature.
      </p>
      <p>
        Au Québec, il s’agit de la taxe sur les primes d’assurance. <a href="https://www.revenuquebec.ca/fr/salle-de-presse/nouvelles-fiscales/details/2026-04-09/uniformisation-du-taux-de-la-taxe-sur-les-primes-dassurance-avec-celui-de-la-tvq/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Revenu Québec</a> indique
        que son taux de 9 % passe à <strong>9,975 %</strong>, le taux de la TVQ, pour les primes payées après le 31 décembre 2026. Pour un achat signé en 2027, prévoyez donc près de 10 % de la prime en liquidités,
        en plus de la mise de fonds, de la <InternalLink slug="droits-mutation-immobiliere-province-rabais-premier-acheteur">taxe de bienvenue</InternalLink> et des autres <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">frais d’achat</InternalLink>.
        Pour l’Ontario et la Saskatchewan, demandez le montant exact à votre prêteur ou à votre avocat.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Comment payer moins de prime SCHL</h2>
      <ul className="space-y-2">
        <li><strong>Franchir le seuil suivant.</strong> Passer de 9,99 % à 10 % ou de 14,99 % à 15 % de mise de fonds change le taux appliqué à tout le prêt, comme dans l’exemple ci-dessus.</li>
        <li><strong>Grossir la mise de fonds avec le CELIAPP et le RAP.</strong> Ces deux comptes permettent d’épargner à l’abri de l’impôt pour une première propriété ; notre guide <InternalLink slug="celiapp-rap-immigrant-premier-acheteur-2026">CELIAPP et RAP</InternalLink> explique comment les combiner.</li>
        <li><strong>Garder 25 ans si les paiements le permettent.</strong> L’amortissement de 30 ans ajoute 0,20 % de prime et des intérêts.</li>
        <li><strong>Viser une habitation éconergétique.</strong> La SCHL annonce une remise pouvant aller jusqu’à 25 % de la prime pour une habitation éconergétique achetée avec un prêt qu’elle assure.</li>
        <li><strong>Penser à la transférabilité.</strong> Si vous revendez pour racheter, la prime déjà payée peut suivre, avec une remise de 100 % dans les 6 mois, 50 % dans les 12 mois et 25 % dans les 24 mois suivant la clôture du prêt initial. Voir notre guide pour <InternalLink slug="transferer-hypotheque-portabilite">transférer son hypothèque</InternalLink>.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Nouveaux arrivants : ce qui change pour vous</h2>
      <ul className="space-y-2">
        <li><strong>Vous êtes admissible.</strong> Les produits SCHL Achat et Premier chez-soi visent les citoyens canadiens, les résidents permanents et les résidents non permanents légalement autorisés à travailler au Canada, pour un logement qu’ils occupent.</li>
        <li><strong>Pas de mise de fonds empruntée si vous n’êtes pas résident permanent.</strong> La SCHL exclut la mise de fonds non traditionnelle pour les résidents non permanents : il faut des économies, le produit d’une vente ou un don.</li>
        <li><strong>Argent venu de l’étranger.</strong> Le prêteur demandera d’où viennent les fonds. Préparez les relevés et l’historique du transfert ; notre guide pour <InternalLink slug="transferer-mise-de-fonds-etranger-canada">transférer sa mise de fonds de l’étranger</InternalLink> détaille les preuves attendues.</li>
        <li><strong>Peu ou pas d’historique de crédit canadien.</strong> La SCHL a des critères adaptés aux nouveaux arrivants ; voir le <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">programme SCHL pour nouveaux arrivants</InternalLink>.</li>
        <li><strong>Premier acheteur au Canada.</strong> La définition de la SCHL vise notamment quiconque n’a jamais acheté de propriété au Canada : beaucoup de nouveaux arrivants y entrent, et peuvent donc demander l’amortissement de 30 ans.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Questions fréquentes sur la prime SCHL</h2>
      <p><strong>La prime SCHL est-elle calculée sur le prix ou sur le prêt ?</strong><br />
        Sur le montant du prêt. Pour une maison de 450 000 $ avec 5 % de mise de fonds, la prime de 4,00 % s’applique aux 427 500 $ empruntés, soit 17 100 $.</p>
      <p><strong>Doit-on payer la prime SCHL comptant ?</strong><br />
        Non, la prime est habituellement ajoutée au prêt et remboursée avec vos paiements. Seule la taxe provinciale sur la prime (Québec, Ontario, Saskatchewan) se paie comptant.</p>
      <p><strong>Combien coûte l’assurance SCHL avec 10 % de mise de fonds ?</strong><br />
        3,10 % du prêt avec un amortissement de 25 ans, 3,30 % sur 30 ans. Sur une maison de 450 000 $, cela fait 12 555 $ sur 25 ans.</p>
      <p><strong>Y a-t-il une prime SCHL avec 20 % de mise de fonds ?</strong><br />
        Pas d’assurance obligatoire en général. Un prêteur peut toutefois exiger une assurance dans certains dossiers (travailleur autonome, crédit faible, selon l’ACFC) ou faire assurer le prêt de son côté.</p>
      <p><strong>Quel est le prix maximal pour une hypothèque assurée ?</strong><br />
        Selon les critères de la SCHL, le prix d’achat doit être inférieur à 1 500 000 $. Au-delà, il faut au moins 20 % de mise de fonds.</p>
      <p><strong>La prime SCHL est-elle remboursée si je vends ?</strong><br />
        Elle ne vous est pas versée, mais elle peut être reportée sur la propriété suivante grâce à la transférabilité SCHL, avec une remise qui dépend du délai depuis la clôture du prêt initial.</p>

      <p>
        Pour connaître le montant que vous pourrez emprunter, prime comprise, utilisez le <a href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de montant empruntable</a>,
        puis le <a href="/wizard" className="text-gold hover:underline font-semibold">questionnaire gratuit</a>, qui analyse votre situation et vous envoie un diagnostic par e-mail.
      </p>

      <p className="text-base text-gray-500">
        Sources consultées le 26 décembre 2026 : SCHL, « Coûts de l’assurance prêt hypothécaire SCHL » et « Primes d’assurance prêt hypothécaire » (propriétaires-occupants et petits immeubles locatifs) ;
        SCHL, critères des produits « SCHL Achat » et « SCHL Premier chez-soi » ; ACFC, « Combien faut-il pour une mise de fonds » (page modifiée le 15 octobre 2025) ;
        Revenu Québec, « Uniformisation du taux de la taxe sur les primes d’assurance avec celui de la TVQ » (9 avril 2026). Les exemples chiffrés appliquent ces barèmes à des prix hypothétiques.
        Ce guide est informatif et ne remplace pas l’analyse d’un prêteur ou d’un courtier.
      </p>

      <WizardCta variant="dark" />
    </>
  ),


  "stress-test-hypothecaire-canada-immigrant-guide": (
    <>
      <h2>Qu&rsquo;est-ce que le stress test hypothécaire ?</h2>
      <p>
        Depuis 2018, <strong>tous les acheteurs au Canada</strong> doivent passer un « test de résistance » (stress test) avant d&rsquo;obtenir une hypothèque. L&rsquo;objectif : vérifier que vous pourriez continuer à payer votre hypothèque même si les taux d&rsquo;intérêt augmentent significativement.
      </p>
      <p>
        Concrètement, votre banque ne vous qualifie <strong>pas au taux réel</strong> de votre hypothèque, mais à un taux plus élevé appelé <strong>taux de qualification</strong>. En 2026, ce taux correspond au plus élevé entre :
      </p>
      <ul>
        <li>Votre taux contractuel + 2 %</li>
        <li>Le taux plancher du BSIF (Bureau du surintendant des institutions financières)</li>
      </ul>
      <p>
        Par exemple, si vous obtenez un taux de 4,50 %, vous devez démontrer que vous pouvez assumer des paiements à 6,50 %. Cette règle est imposée par le <a href="https://www.osfi-bsif.gc.ca/en" target="_blank" rel="noopener noreferrer">BSIF (OSFI)</a> et s&rsquo;applique à toutes les banques réglementées au fédéral.
      </p>

      <WizardCta />

      <h2>Les deux ratios que la banque calcule : ABD et ATD</h2>
      <p>
        Le stress test utilise deux ratios pour évaluer votre capacité d&rsquo;emprunt. Ces ratios sont calculés au <strong>taux de qualification</strong>, pas au taux réel :
      </p>
      <table>
        <thead>
          <tr>
            <th>Ratio</th>
            <th>Formule</th>
            <th>Maximum</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ABD</strong> (Amortissement Brut de la Dette)</td>
            <td>(Paiement hypothécaire + taxes + chauffage + 50 % frais condo) ÷ Revenu brut</td>
            <td>39 %</td>
          </tr>
          <tr>
            <td><strong>ATD</strong> (Amortissement Total de la Dette)</td>
            <td>(Coûts logement + toutes les dettes) ÷ Revenu brut</td>
            <td>44 %</td>
          </tr>
        </tbody>
      </table>
      <p>
        <strong>Pour les immigrants</strong>, le défi est souvent l&rsquo;ATD : si vous avez un prêt auto, des cartes de crédit ou un prêt étudiant, ces dettes réduisent votre capacité d&rsquo;emprunt hypothécaire. Rembourser ou consolider vos dettes avant de faire une demande est une stratégie efficace.
      </p>

      <h2>Impact concret : combien pouvez-vous emprunter ?</h2>
      <p>
        Voici un exemple simplifié pour un couple immigrant avec un revenu brut combiné de 120 000 $ :
      </p>
      <table>
        <thead>
          <tr>
            <th>Scénario</th>
            <th>Taux réel</th>
            <th>Taux qualification</th>
            <th>Capacité d&rsquo;emprunt approx.</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Sans autres dettes</td><td>4,50 %</td><td>6,50 %</td><td>~480 000 $</td></tr>
          <tr><td>Avec prêt auto 500 $/mois</td><td>4,50 %</td><td>6,50 %</td><td>~390 000 $</td></tr>
          <tr><td>Avec dettes totales 1 000 $/mois</td><td>4,50 %</td><td>6,50 %</td><td>~300 000 $</td></tr>
        </tbody>
      </table>
      <p>
        Le stress test réduit typiquement votre capacité d&rsquo;emprunt de <strong>15 à 20 %</strong> par rapport à une qualification au taux réel. Vous pouvez estimer votre situation avec l&rsquo;<a href="https://itools-ioutils.fcac-acfc.gc.ca/MQ-HQ/MQ-EAPH-fra.aspx" target="_blank" rel="noopener noreferrer">outil de qualification hypothécaire de l&rsquo;ACFC</a>.
      </p>

      <h2>5 stratégies pour maximiser votre qualification</h2>
      <ul>
        <li><strong>Remboursez vos dettes</strong> : chaque 100 $ de paiement mensuel éliminé libère environ 20 000 $ de capacité hypothécaire</li>
        <li><strong>Augmentez la mise de fonds</strong> : plus elle est élevée, moins le prêt est gros, plus facile de passer le test. Voir <InternalLink slug="celiapp-rap-immigrant-premier-acheteur-2026">CELIAPP + RAP pour accumuler plus</InternalLink></li>
        <li><strong>Ajoutez un co-emprunteur</strong> : le revenu combiné augmente votre capacité. Un conjoint qui travaille fait une différence majeure</li>
        <li><strong>Choisissez un amortissement de 30 ans</strong> : disponible pour les premiers acheteurs depuis décembre 2024, ça réduit les paiements mensuels et améliore vos ratios</li>
        <li><strong>Optimisez votre cote de crédit</strong> : une meilleure cote donne accès à de meilleurs taux, donc un stress test moins sévère. Voir <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construire votre crédit en 6 mois</InternalLink></li>
      </ul>

      <h2>Le stress test s&rsquo;applique-t-il au renouvellement ?</h2>
      <p>
        <strong>Bonne nouvelle</strong> : si vous renouvelez chez le <em>même prêteur</em>, le stress test ne s&rsquo;applique pas. Cependant, si vous changez de prêteur pour obtenir un meilleur taux, vous devrez repasser le test. C&rsquo;est pourquoi certains emprunteurs se retrouvent « coincés » avec leur prêteur actuel au renouvellement.
      </p>
      <p>
        Pour les immigrants, la situation s&rsquo;améliore généralement au renouvellement : après 5 ans au Canada, vous avez un historique de crédit établi et possiblement un revenu plus élevé, ce qui facilite la qualification.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "droits-mutation-immobiliere-province-rabais-premier-acheteur": (
    <>
      <h2>Qu&rsquo;est-ce que les droits de mutation immobilière ?</h2>
      <p>
        Les <strong>droits de mutation immobilière</strong> (aussi appelés « taxe de bienvenue » au Québec ou « land transfer tax » en anglais) sont une taxe provinciale ou municipale que vous payez lors de l&rsquo;achat d&rsquo;une propriété. C&rsquo;est un <strong>frais de clôture majeur</strong> que beaucoup d&rsquo;immigrants sous-estiment.
      </p>
      <p>
        Cette taxe varie considérablement selon la province et le prix d&rsquo;achat. Pour une propriété de 500 000 $, vous pourriez payer entre 0 $ (Alberta) et plus de 12 000 $ (Toronto). Bonne nouvelle : plusieurs provinces offrent des <strong>rabais pour les premiers acheteurs</strong>, y compris les immigrants admissibles.
      </p>

      <WizardCta />

      <h2>Tableau comparatif par province (propriété de 500 000 $)</h2>
      <table>
        <thead>
          <tr>
            <th>Province</th>
            <th>Droits de mutation</th>
            <th>Rabais 1er acheteur</th>
            <th>Coût net pour 1er acheteur</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Québec</strong></td><td>~5 500 $</td><td>Aucun rabais provincial</td><td>~5 500 $</td></tr>
          <tr><td><strong>Ontario</strong></td><td>~6 475 $</td><td>Jusqu&rsquo;à 4 000 $</td><td>~2 475 $</td></tr>
          <tr><td><strong>Toronto</strong> (ON + municipal)</td><td>~12 950 $</td><td>Jusqu&rsquo;à 8 475 $</td><td>~4 475 $</td></tr>
          <tr><td><strong>Colombie-Britannique</strong></td><td>~8 000 $</td><td>Jusqu&rsquo;à 8 000 $ (si &lt; 500 K)</td><td>0 $ (si &lt; 500 K)</td></tr>
          <tr><td><strong>Alberta</strong></td><td>~350 $ (frais seulement)</td><td>N/A</td><td>~350 $</td></tr>
          <tr><td><strong>Manitoba</strong></td><td>~5 250 $</td><td>Aucun rabais</td><td>~5 250 $</td></tr>
          <tr><td><strong>Î.-P.-É.</strong></td><td>~5 000 $</td><td>Jusqu&rsquo;à 2 000 $</td><td>~3 000 $</td></tr>
          <tr><td><strong>Saskatchewan</strong></td><td>~1 500 $ (frais seulement)</td><td>N/A</td><td>~1 500 $</td></tr>
        </tbody>
      </table>
      <p>
        Source : <a href="https://www.ratehub.ca/land-transfer-tax" target="_blank" rel="noopener noreferrer">Ratehub.ca — Land Transfer Tax Calculator</a>. Les montants sont approximatifs et varient selon les municipalités.
      </p>

      <h2>Rabais premier acheteur : êtes-vous éligible en tant qu&rsquo;immigrant ?</h2>
      <p>
        Les critères d&rsquo;éligibilité varient par province, mais en général :
      </p>
      <ul>
        <li><strong>Citoyen canadien ou résident permanent</strong> — les travailleurs temporaires ne sont généralement pas éligibles aux rabais (mais peuvent acheter)</li>
        <li><strong>18 ans ou plus</strong></li>
        <li><strong>N&rsquo;avoir jamais possédé de propriété</strong> — nulle part dans le monde (certaines provinces) ou au Canada seulement (d&rsquo;autres provinces)</li>
        <li><strong>Occuper la propriété comme résidence principale</strong></li>
        <li><strong>Votre conjoint ne doit pas avoir possédé de propriété</strong> pendant votre union</li>
      </ul>
      <p>
        <strong>Conseil pour immigrants</strong> : si vous avez possédé une propriété dans votre pays d&rsquo;origine, vérifiez les règles spécifiques de votre province. L&rsquo;Ontario et la C-B considèrent que vous devez n&rsquo;avoir jamais possédé de propriété <em>dans le monde entier</em>, tandis que d&rsquo;autres provinces ne regardent que le Canada.
      </p>

      <h2>Focus Québec : la « taxe de bienvenue »</h2>
      <p>
        Au Québec, les droits de mutation sont calculés selon des <strong>tranches progressives</strong> basées sur le plus élevé entre le prix d&rsquo;achat et l&rsquo;évaluation municipale :
      </p>
      <ul>
        <li>0,5 % sur les premiers 58 900 $</li>
        <li>1,0 % de 58 900 $ à 294 600 $</li>
        <li>1,5 % de 294 600 $ à 500 000 $</li>
        <li>3,0 % au-delà de 500 000 $ (à Montréal : barèmes spécifiques)</li>
      </ul>
      <p>
        Le Québec ne prévoit <strong>aucun rabais</strong> pour les premiers acheteurs sur les droits de mutation. Cependant, la Ville de Montréal offre occasionnellement des programmes de remboursement partiel. Consultez notre <InternalLink slug="hypotheque-francophone-quebec">guide hypothèque Québec</InternalLink> pour plus de détails.
      </p>

      <h2>Comment budgéter les droits de mutation dans votre plan d&rsquo;achat</h2>
      <p>
        Les droits de mutation sont payés <strong>dans les 30 jours</strong> suivant l&rsquo;achat (au Québec, votre notaire émet la facture). Contrairement à la mise de fonds, vous ne pouvez <strong>pas les financer dans votre hypothèque</strong>. Vous devez avoir cette somme disponible en liquide.
      </p>
      <p>
        Budget à prévoir pour les frais de clôture totaux (incluant les droits de mutation) : <strong>3 à 5 % du prix d&rsquo;achat</strong>. Détails complets dans notre <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">checklist des frais cachés</InternalLink>.
      </p>
      <p>
        Calculateur officiel de l&rsquo;Ontario : <a href="https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers" target="_blank" rel="noopener noreferrer">Ontario.ca — Land Transfer Tax Refunds</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "programme-schl-nouveaux-arrivants-guide-complet": (
    <>
      <h2>Le programme SCHL Nouveaux Arrivants en bref</h2>
      <p>
        Le <strong>programme SCHL Nouveaux Arrivants</strong> (CMHC Newcomers) est un programme d&rsquo;assurance prêt hypothécaire spécialement conçu pour permettre aux immigrants récents d&rsquo;acheter une propriété au Canada avec des conditions assouplies. C&rsquo;est le programme le plus important pour les immigrants qui veulent devenir propriétaires.
      </p>
      <p>
        Contrairement au programme standard qui exige un historique de crédit canadien établi, ce programme offre des <strong>flexibilités</strong> pour ceux qui n&rsquo;ont pas encore eu le temps de construire leur profil financier au Canada.
      </p>
      <p>
        Source officielle : <a href="https://www.cmhc-schl.gc.ca/professionals/industry-innovation-and-leadership/industry-expertise/resources-for-mortgage-professionals/housing-for-newcomers" target="_blank" rel="noopener noreferrer">SCHL — Logement pour les nouveaux arrivants</a>.
      </p>

      <WizardCta />

      <h2>Qui est éligible ? Conditions réelles détaillées</h2>
      <p>
        La fiche technique officielle de la SCHL (<a href="https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/factsheets/cmhc-newcomers-fact-sheet.pdf" target="_blank" rel="noopener noreferrer">PDF - CMHC Newcomers Fact Sheet</a>) détaille les critères. Voici ce que ça signifie concrètement :
      </p>
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>Exigence</th>
            <th>Ce que ça veut dire</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Statut</strong></td><td>RP ou permis de travail valide</td><td>Les résidents permanents et les travailleurs temporaires avec permis valide sont admissibles</td></tr>
          <tr><td><strong>Ancienneté au Canada</strong></td><td>Moins de 5 ans (RP) / Permis valide (temporaire)</td><td>Après 5 ans de RP, vous passez au programme standard</td></tr>
          <tr><td><strong>Emploi</strong></td><td>Emploi à temps plein au Canada</td><td>Contrat stable, pas nécessairement permanent. Lettre d&rsquo;employeur requise</td></tr>
          <tr><td><strong>Mise de fonds</strong></td><td>Minimum 5 %</td><td>Doit provenir de vos propres fonds (épargne, don documenté, CELIAPP/RAP)</td></tr>
          <tr><td><strong>Crédit</strong></td><td>Pas de minimum obligatoire</td><td>Sources alternatives acceptées : historique de paiement de loyer, factures, relevé bancaire de 12 mois</td></tr>
          <tr><td><strong>Propriété</strong></td><td>Résidence principale uniquement</td><td>Pas d&rsquo;investissement locatif sous ce programme</td></tr>
          <tr><td><strong>Amortissement</strong></td><td>Max 25 ans (30 ans si 1er achat)</td><td>30 ans disponible depuis décembre 2024 pour les premiers acheteurs</td></tr>
        </tbody>
      </table>

      <h2>Ce que les banques ne vous disent pas</h2>
      <p>
        Le programme SCHL Nouveaux Arrivants est un <strong>programme d&rsquo;assurance</strong>, pas un programme bancaire. Cela signifie :
      </p>
      <ul>
        <li><strong>Toutes les banques n&rsquo;y participent pas activement</strong> — certaines succursales ne connaissent même pas le programme. Si on vous refuse, essayez une autre banque ou passez par un courtier</li>
        <li><strong>Les banques ajoutent leurs propres critères</strong> — la SCHL accepte un prêt, mais la banque peut demander plus (par exemple, un historique d&rsquo;emploi plus long)</li>
        <li><strong>Le « crédit alternatif » a des limites</strong> — 12 mois de relevés bancaires montrant des paiements réguliers (loyer, téléphone, électricité) sont acceptés, mais certaines banques préfèrent quand même une cote de crédit</li>
        <li><strong>Le délai d&rsquo;approbation est plus long</strong> — comptez 2-4 semaines de plus qu&rsquo;un dossier standard car la SCHL doit approuver séparément</li>
      </ul>
      <p>
        Notre recommandation : passez par un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypothécaire</InternalLink> qui connaît le programme et travaille avec plusieurs banques.
      </p>

      <h2>Documents requis pour le programme</h2>
      <p>
        Préparez ces documents <strong>avant</strong> votre demande pour accélérer le processus :
      </p>
      <ul>
        <li><strong>Preuve de statut</strong> : carte de RP, permis de travail ou confirmation de RP (IRCC)</li>
        <li><strong>Preuve d&rsquo;emploi</strong> : lettre d&rsquo;employeur, 2-3 derniers talons de paie, T4 si disponible</li>
        <li><strong>Preuve de mise de fonds</strong> : 90 jours de relevés bancaires montrant l&rsquo;épargne OU lettre de don + relevé du donateur</li>
        <li><strong>Crédit alternatif</strong> : 12 mois de preuves de paiement régulier (loyer, téléphone, assurance auto)</li>
        <li><strong>Pièce d&rsquo;identité</strong> : 2 pièces avec photo (passeport + permis de conduire ou carte santé)</li>
      </ul>
      <p>
        Liste complète dans notre <InternalLink slug="documents-hypotheque-immigrant">guide des documents requis</InternalLink>.
      </p>

      <h2>Programme SCHL vs programmes bancaires spécifiques</h2>
      <p>
        En plus du programme SCHL, certaines banques offrent leurs propres programmes pour nouveaux arrivants :
      </p>
      <table>
        <thead>
          <tr>
            <th>Programme</th>
            <th>Avantage clé</th>
            <th>Limite</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>SCHL Nouveaux Arrivants</strong></td><td>5 % mise de fonds, toutes les banques</td><td>Résidence principale seulement</td></tr>
          <tr><td><strong>Scotiabank StartRight</strong></td><td>Taux préférentiels, accompagnement</td><td>Clients Scotiabank seulement</td></tr>
          <tr><td><strong>RBC Arrivée</strong></td><td>Pré-approbation sans crédit canadien</td><td>Limité aux nouveaux RP</td></tr>
          <tr><td><strong>TD Nouveau au Canada</strong></td><td>Forfait bancaire + hypothèque</td><td>Conditions spécifiques TD</td></tr>
        </tbody>
      </table>
      <p>
        L&rsquo;idéal est souvent de <strong>combiner</strong> le programme SCHL avec un programme bancaire pour obtenir les meilleures conditions.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "rapport-credit-equifax-transunion-immigrant-canada": (
    <>
      <h2>Les deux bureaux de crédit au Canada : Equifax et TransUnion</h2>
      <p>
        Au Canada, votre vie financière est suivie par <strong>deux bureaux de crédit</strong> : <a href="https://www.equifax.ca" target="_blank" rel="noopener noreferrer">Equifax Canada</a> et <a href="https://www.transunion.ca" target="_blank" rel="noopener noreferrer">TransUnion Canada</a>. Ces organismes collectent des informations sur vos emprunts, vos paiements et vos habitudes financières pour créer votre <strong>rapport de crédit</strong> et calculer votre <strong>cote de crédit</strong> (score).
      </p>
      <p>
        <strong>Problème pour les immigrants</strong> : le Canada ne reconnaît pas votre historique de crédit étranger. Même si vous aviez un excellent dossier dans votre pays d&rsquo;origine, vous repartez à zéro ici. Votre rapport sera vide et votre cote inexistante jusqu&rsquo;à ce que vous commenciez à utiliser du crédit canadien.
      </p>

      <WizardCta />

      <h2>Comment obtenir votre rapport de crédit gratuitement</h2>
      <p>
        Vous avez le droit légal d&rsquo;obtenir votre rapport de crédit <strong>gratuitement</strong> une fois par an (ou à tout moment par courrier). Voici comment :
      </p>
      <table>
        <thead>
          <tr>
            <th>Bureau</th>
            <th>En ligne (gratuit)</th>
            <th>Par courrier (gratuit)</th>
            <th>Cote incluse ?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Equifax</strong></td>
            <td>equifax.ca/personnel — créer un compte</td>
            <td>Formulaire PDF à poster</td>
            <td>Non (rapport seulement). Cote : ~20 $/mois avec abonnement</td>
          </tr>
          <tr>
            <td><strong>TransUnion</strong></td>
            <td>transunion.ca — créer un compte</td>
            <td>Formulaire PDF à poster</td>
            <td>Non (rapport seulement). Cote : ~20 $/mois avec abonnement</td>
          </tr>
        </tbody>
      </table>
      <p>
        <strong>Astuce gratuite</strong> : plusieurs banques et apps offrent votre cote de crédit gratuitement : Borrowell (Equifax), Credit Karma (TransUnion), ou via votre app bancaire (RBC, TD, BMO).
      </p>
      <p>
        Source officielle : <a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/order-credit-report.html" target="_blank" rel="noopener noreferrer">Canada.ca — Obtenir votre rapport de crédit</a>.
      </p>

      <h2>Comment lire votre rapport de crédit</h2>
      <p>
        Votre rapport contient plusieurs sections importantes :
      </p>
      <ul>
        <li><strong>Informations personnelles</strong> : nom, adresse, NAS (partiellement masqué), employeur</li>
        <li><strong>Comptes de crédit</strong> : cartes de crédit, prêts, marges — avec l&rsquo;historique de paiement mois par mois</li>
        <li><strong>Demandes de crédit (enquêtes)</strong> : chaque fois qu&rsquo;un prêteur vérifie votre dossier. Trop d&rsquo;enquêtes en peu de temps peuvent baisser votre cote</li>
        <li><strong>Dossiers publics</strong> : faillites, jugements, recouvrements</li>
        <li><strong>Cote de crédit</strong> : un chiffre de 300 à 900 qui résume votre fiabilité</li>
      </ul>
      <p>
        Pour une hypothèque, les prêteurs regardent principalement votre <strong>cote de crédit</strong> et votre <strong>historique de paiement</strong>. Une cote de 680+ est considérée « bonne » pour une hypothèque. En dessous de 600, ça devient difficile avec les grandes banques.
      </p>

      <h2>Construire votre crédit de zéro en tant qu&rsquo;immigrant</h2>
      <p>
        Voici un plan d&rsquo;action concret pour bâtir votre crédit rapidement :
      </p>
      <ul>
        <li><strong>Mois 1</strong> : ouvrez un compte bancaire et demandez une carte de crédit sécurisée (dépôt de 500-1000 $). Home Trust, Capital One et plusieurs banques en offrent</li>
        <li><strong>Mois 1-6</strong> : utilisez la carte pour des petits achats (essence, épicerie) et payez le solde <strong>complet</strong> chaque mois, jamais en retard</li>
        <li><strong>Mois 3</strong> : ajoutez un petit prêt ou une marge de crédit si possible — avoir 2+ types de crédit améliore votre score</li>
        <li><strong>Mois 6</strong> : vérifiez votre cote — elle devrait être entre 650 et 700 si vous avez tout payé à temps</li>
        <li><strong>Mois 12</strong> : demandez une carte non sécurisée avec de meilleures récompenses. Gardez l&rsquo;ancienne ouverte (l&rsquo;ancienneté du crédit compte)</li>
      </ul>
      <p>
        Guide détaillé : <InternalLink slug="construire-credit-canadien-6-mois-immigrant">Construire son crédit canadien en 6 mois</InternalLink>.
      </p>

      <h2>Erreurs courantes qui détruisent votre crédit</h2>
      <ul>
        <li><strong>Payer en retard</strong> — même 1 jour de retard peut apparaître sur votre rapport et rester 6 ans</li>
        <li><strong>Utiliser plus de 30 % de votre limite</strong> — si votre carte a une limite de 1 000 $, ne dépassez pas 300 $ de solde</li>
        <li><strong>Ouvrir trop de comptes en peu de temps</strong> — chaque demande crée une « enquête » qui baisse temporairement votre cote</li>
        <li><strong>Fermer vos anciennes cartes</strong> — l&rsquo;ancienneté moyenne de vos comptes affecte votre cote</li>
        <li><strong>Ignorer les erreurs</strong> — vérifiez votre rapport au moins 1 fois par an et contestez toute erreur auprès d&rsquo;Equifax ou TransUnion</li>
      </ul>
      <p>
        Prêt pour l&rsquo;hypothèque malgré un crédit difficile ? Voir <InternalLink slug="hypotheque-apres-faillite-mauvais-credit-immigrant">hypothèque après mauvais crédit</InternalLink>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "immeuble-locatif-2-4-logements-schl-income-property-immigrant": (
    <>
      <h2>Le programme SCHL Income Property : c&rsquo;est quoi ?</h2>
      <p>
        Le <strong>programme SCHL Income Property</strong> (Immeuble à revenus) est un programme d&rsquo;assurance hypothécaire qui permet d&rsquo;acheter un immeuble de <strong>2 à 4 logements</strong> (duplex, triplex, quadruplex) avec une mise de fonds réduite. C&rsquo;est l&rsquo;un des meilleurs moyens pour un immigrant de devenir propriétaire tout en générant des revenus locatifs.
      </p>
      <p>
        L&rsquo;avantage clé : les <strong>revenus locatifs des autres logements</strong> sont pris en compte pour votre qualification hypothécaire, ce qui augmente considérablement votre capacité d&rsquo;emprunt.
      </p>
      <p>
        Source officielle : <a href="https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/factsheets/cmhc-income-property-fact-sheet.pdf" target="_blank" rel="noopener noreferrer">PDF — SCHL Income Property Fact Sheet</a>.
      </p>

      <WizardCta />

      <h2>Mise de fonds requise selon le type d&rsquo;immeuble</h2>
      <table>
        <thead>
          <tr>
            <th>Type d&rsquo;immeuble</th>
            <th>Occupé par le propriétaire</th>
            <th>Non occupé (investissement pur)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Duplex (2 logements)</strong></td><td>5 % (assurance SCHL)</td><td>20 % (pas d&rsquo;assurance)</td></tr>
          <tr><td><strong>Triplex (3 logements)</strong></td><td>10 %</td><td>20 %</td></tr>
          <tr><td><strong>Quadruplex (4 logements)</strong></td><td>10 %</td><td>20 %</td></tr>
        </tbody>
      </table>
      <p>
        <strong>Stratégie populaire chez les immigrants</strong> : acheter un duplex, habiter un logement et louer l&rsquo;autre. Avec 5 % de mise de fonds, c&rsquo;est le chemin le plus accessible vers la propriété + revenus locatifs. Voir notre <InternalLink slug="acheter-duplex-triplex-immigrant-mise-de-fonds">guide duplex/triplex pour immigrants</InternalLink>.
      </p>

      <h2>Comment les revenus locatifs aident votre qualification</h2>
      <p>
        C&rsquo;est le vrai avantage du programme : la SCHL permet d&rsquo;utiliser jusqu&rsquo;à <strong>50 % des revenus locatifs bruts</strong> (ou les revenus locatifs nets) pour améliorer vos ratios de qualification (ABD et ATD). De plus, les taxes et le chauffage de la propriété locative peuvent être <strong>exclus</strong> de vos ratios.
      </p>
      <p>
        <strong>Exemple concret</strong> : vous achetez un triplex à 600 000 $ et habitez un logement. Les 2 autres logements génèrent 2 400 $/mois de loyers.
      </p>
      <ul>
        <li>Revenu locatif additionnel pour qualification : 2 400 $ × 50 % = <strong>1 200 $/mois</strong></li>
        <li>Sur un revenu brut personnel de 6 000 $/mois, ça équivaut à une hausse de 20 % de votre capacité</li>
        <li>Résultat : vous pourriez vous qualifier pour un prêt de ~450 000 $ au lieu de ~370 000 $ sans revenus locatifs</li>
      </ul>

      <h2>Critères d&rsquo;éligibilité pour immigrants</h2>
      <p>
        Le programme Income Property est accessible aux :
      </p>
      <ul>
        <li><strong>Citoyens canadiens et résidents permanents</strong> — admissibles de plein droit</li>
        <li><strong>Travailleurs autonomes</strong> — avec 2 ans d&rsquo;historique d&rsquo;entreprise (combinable avec <InternalLink slug="hypotheque-travailleur-autonome-freelance">le programme SCHL Self-Employed</InternalLink>)</li>
        <li><strong>Emprunteurs corporatifs</strong> — avec garantie personnelle ou co-emprunteur</li>
      </ul>
      <p>
        <strong>Attention</strong> : les travailleurs temporaires avec permis sont généralement limités à l&rsquo;achat de résidence principale (programme Newcomers). Pour l&rsquo;investissement locatif pur, la résidence permanente est préférable.
      </p>

      <h2>Pièges à éviter pour votre premier immeuble locatif</h2>
      <ul>
        <li><strong>Sous-estimer les dépenses</strong> — prévoyez 5-10 % des loyers pour l&rsquo;entretien, les vacances locatives et les imprévus</li>
        <li><strong>Ne pas vérifier les baux existants</strong> — si les locataires sont déjà en place, leurs baux sont transférés avec la propriété (au Québec, c&rsquo;est la loi)</li>
        <li><strong>Ignorer l&rsquo;inspection</strong> — un immeuble locatif ancien peut cacher des problèmes coûteux (plomberie, toiture, fondations)</li>
        <li><strong>Oublier la taxe sur les revenus locatifs</strong> — les loyers sont imposables mais vous pouvez déduire les intérêts hypothécaires, les taxes, l&rsquo;assurance et les réparations</li>
        <li><strong>Acheter trop loin</strong> — si vous gérez vous-même, choisissez un immeuble proche de chez vous</li>
      </ul>
      <p>
        Pour l&rsquo;assurance de votre immeuble, consultez notre <InternalLink slug="assurance-habitation-immigrant-guide">guide assurance habitation</InternalLink>.
      </p>
      <p>
        Plus d&rsquo;informations sur la page officielle : <a href="https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/income-property" target="_blank" rel="noopener noreferrer">SCHL — Income Property</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====== ARTICLE #41 — PREMIER CHEZ-SOI ======
  "premier-chez-soi-schl-amortissement-30-ans-guide": (
    <>
      <h2>Qu&rsquo;est-ce que le programme Premier Chez-Soi ?</h2>
      <p>
        Le programme <strong>Premier Chez-Soi</strong> de la SCHL, lanc&eacute; en ao&ucirc;t 2024, permet aux premiers acheteurs et aux acheteurs de propri&eacute;t&eacute;s neuves d&rsquo;obtenir un amortissement de <strong>30 ans</strong> au lieu du maximum habituel de 25 ans avec assurance hypoth&eacute;caire. L&rsquo;objectif : r&eacute;duire les paiements mensuels pour faciliter l&rsquo;acc&egrave;s &agrave; la propri&eacute;t&eacute;.
      </p>
      <p>
        D&eacute;tails officiels sur la page <a href="https://www.cmhc-schl.gc.ca/professionnels/financement-de-projets-et-financement-hypothecaire/assurance-pret-hypothecaire/aph-po-et-petits-immeubles-locatifs/premier-chez-soi" target="_blank" rel="noopener noreferrer">SCHL — Premier Chez-Soi</a>.
      </p>

      <WizardCta />

      <h2>Crit&egrave;res d&rsquo;admissibilit&eacute;</h2>
      <p>Pour b&eacute;n&eacute;ficier du programme, vous devez remplir <strong>au moins une</strong> de ces conditions :</p>
      <ul>
        <li><strong>Premier acheteur</strong> : vous n&rsquo;avez jamais &eacute;t&eacute; propri&eacute;taire au Canada (ou pas depuis 4 ans)</li>
        <li><strong>Propri&eacute;t&eacute; neuve</strong> : vous achetez une construction neuve, m&ecirc;me si vous &ecirc;tes d&eacute;j&agrave; propri&eacute;taire</li>
      </ul>
      <p>Conditions suppl&eacute;mentaires :</p>
      <ul>
        <li>Prix d&rsquo;achat maximum : <strong>1 500 000 $</strong></li>
        <li>Mise de fonds minimum : <strong>5 %</strong> (avec assurance SCHL)</li>
        <li>Vous devez passer le <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">stress test hypoth&eacute;caire</InternalLink></li>
      </ul>

      <h2>Comparaison 25 ans vs 30 ans : impact concret</h2>
      <p>Prenons un exemple concret avec une hypoth&egrave;que de <strong>400 000 $</strong> &agrave; un taux de 4,5 % :</p>
      <table>
        <thead>
          <tr><th></th><th>25 ans</th><th>30 ans</th><th>Diff&eacute;rence</th></tr>
        </thead>
        <tbody>
          <tr><td>Paiement mensuel</td><td>2 200 $</td><td>2 027 $</td><td>-173 $/mois</td></tr>
          <tr><td>Int&eacute;r&ecirc;ts totaux</td><td>260 000 $</td><td>329 720 $</td><td>+69 720 $</td></tr>
          <tr><td>Total rembours&eacute;</td><td>660 000 $</td><td>729 720 $</td><td>+69 720 $</td></tr>
        </tbody>
      </table>
      <p>
        Utilisez notre <a href="/outils/comparateur-25-vs-30-ans" className="text-gold hover:underline font-semibold">comparateur 25 vs 30 ans</a> pour calculer avec vos propres chiffres.
      </p>

      <h2>Avantages et inconv&eacute;nients pour les immigrants</h2>
      <p><strong>Avantages :</strong></p>
      <ul>
        <li>Paiements mensuels r&eacute;duits de 5 &agrave; 8 % — facilite la qualification au <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">stress test</InternalLink></li>
        <li>Plus de marge budg&eacute;taire pour les frais d&rsquo;installation au Canada</li>
        <li>Meilleur ratio ABD/ATD, donc plus de chances d&rsquo;approbation</li>
      </ul>
      <p><strong>Inconv&eacute;nients :</strong></p>
      <ul>
        <li>Co&ucirc;t total en int&eacute;r&ecirc;ts plus &eacute;lev&eacute; (environ 25 % de plus)</li>
        <li>Vous construisez l&rsquo;&eacute;quit&eacute; plus lentement</li>
        <li>5 ans de paiements suppl&eacute;mentaires avant d&rsquo;&ecirc;tre libre d&rsquo;hypoth&egrave;que</li>
      </ul>

      <WizardCta variant="dark" />

      <h2>Strat&eacute;gie recommand&eacute;e</h2>
      <p>
        Pour beaucoup de nouveaux arrivants, le programme Premier Chez-Soi est un excellent levier. Notre recommandation : <strong>prenez l&rsquo;amortissement 30 ans pour la qualification</strong>, puis faites des paiements anticip&eacute;s d&egrave;s que votre situation financi&egrave;re s&rsquo;am&eacute;liore. La plupart des hypoth&egrave;ques permettent 15 &agrave; 20 % de remboursement anticip&eacute; par an sans p&eacute;nalit&eacute;.
      </p>
      <p>
        Consultez aussi le <InternalLink slug="celiapp-rap-immigrant-premier-acheteur-2026">CELIAPP et RAP pour premiers acheteurs</InternalLink> pour maximiser votre mise de fonds. Pour conna&icirc;tre votre prime SCHL, utilisez notre <a href="/outils/calculateur-prime-schl" className="text-gold hover:underline font-semibold">calculateur de prime SCHL</a>.
      </p>
    </>
  ),

  // ====== ARTICLE #42 — PUIS-JE ME PERMETTRE ======
  "puis-je-me-permettre-maison-canada-guide-realiste": (
    <>
      <p>
        Avant de visiter des maisons, une question décide de tout : combien la banque acceptera-t-elle de vous prêter, et combien pouvez-vous vraiment payer chaque mois sans vous mettre en danger ?
        Ce guide explique le calcul que font les prêteurs canadiens, avec un exemple chiffré complet, le revenu nécessaire selon le prix visé, l’argent comptant à prévoir en plus de la mise de fonds,
        et les points propres aux nouveaux arrivants.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Combien puis-je emprunter pour une maison : la réponse courte</h2>
      <p>
        Votre capacité d’emprunt est le montant dont le paiement, calculé à un taux majoré, garde vos frais de logement sous <strong>39 %</strong> de votre revenu brut (ratio ABD)
        et l’ensemble de vos dettes sous <strong>44 %</strong> (ratio ATD). Ce sont les limites indiquées par l’
        <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/acheter-maison.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Agence de la consommation en matière financière du Canada (ACFC)</a>
        et par la SCHL pour les prêts assurés. Le taux utilisé est le plus élevé entre votre taux contractuel majoré de 2 % et 5,25 %. En pratique, avec 100 000 $ de revenu brut et peu de dettes,
        on arrive autour de 400 000 $ de prêt. Pour votre cas, le <a href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de montant empruntable</a> fait le calcul en une minute.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Les trois éléments que regarde le prêteur</h2>
      <p>
        Le prix des maisons de votre quartier n’entre pas dans le calcul. Ce qui compte, ce sont votre revenu brut, vos dettes actuelles et le taux auquel on vous « qualifie ».
      </p>
      <h3 className="text-lg font-bold text-midnight">1. Le ratio ABD (amortissement brut de la dette)</h3>
      <p>
        Selon la page de la <a href="https://www.cmhc-schl.gc.ca/fr/professionnels/financement-de-projets-et-financement-hypothecaire/assurance-pret-hypothecaire/calcul-des-rapports-abd-et-atd" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL sur le calcul des rapports ABD et ATD</a>,
        l’ABD additionne le capital et les intérêts du prêt (prime d’assurance SCHL comprise), l’impôt foncier et le chauffage, puis divise par le revenu brut. En copropriété, 50 % des frais de condo s’ajoutent.
        La limite est de 39 %.
      </p>
      <h3 className="text-lg font-bold text-midnight">2. Le ratio ATD (amortissement total de la dette)</h3>
      <p>
        L’ATD reprend les mêmes frais de logement et y ajoute toutes vos autres dettes : prêt auto, prêt étudiant, paiements de cartes et de marges de crédit. Pour une carte ou une marge non garantie,
        la SCHL compte au minimum <strong>3 % du solde impayé</strong> par mois, même si vous payez moins. La limite est de 44 %.
        Le <a href="/outils/calculateur-abd-atd" className="text-gold hover:underline font-semibold">calculateur ABD/ATD</a> vous montre où vous en êtes sur chacun des deux.
      </p>
      <h3 className="text-lg font-bold text-midnight">3. Le taux de qualification (test de résistance)</h3>
      <p>
        Le paiement n’est pas calculé à votre vrai taux, mais au taux admissible minimal du
        <a href="https://www.osfi-bsif.gc.ca/fr/surveillance/institutions-financieres/banques/taux-admissible-minimal-pour-prets-hypothecaires-non-assures" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline"> Bureau du surintendant des institutions financières (BSIF)</a> :
        <strong> le plus élevé entre le taux contractuel majoré de 2 % et 5,25 %</strong>. La SCHL applique la même règle aux prêts qu’elle assure. Avec un taux offert de 4,5 %, vous êtes donc qualifié à 6,5 %.
        Notre guide du <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">test de résistance hypothécaire</InternalLink> détaille ce mécanisme, et le
        <a href="/outils/simulateur-stress-test" className="text-gold hover:underline font-semibold"> simulateur de stress test</a> l’applique à vos chiffres.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Exemple chiffré : un ménage à 100 000 $ de revenu</h2>
      <p>
        Prenons un couple qui gagne 100 000 $ bruts par an à deux, soit 8 333 $ par mois. Il rembourse un prêt auto de 350 $ par mois et a un solde de 4 000 $ sur une carte de crédit.
        Il a épargné 35 000 $ pour la mise de fonds. On suppose un taux contractuel de 4,5 % sur 25 ans et 425 $ par mois d’impôt foncier et de chauffage. Ces hypothèses sont à remplacer par vos vrais chiffres.
      </p>
      <ul className="space-y-2">
        <li><strong>Taux de qualification</strong> : 4,5 % + 2 % = 6,5 %, plus élevé que 5,25 %.</li>
        <li><strong>Plafond ABD</strong> : 39 % × 8 333 $ − 425 $ = 2 825 $ de paiement hypothécaire par mois.</li>
        <li><strong>Plafond ATD</strong> : la carte compte pour 3 % × 4 000 $ = 120 $. On a donc 44 % × 8 333 $ − 425 $ − 350 $ − 120 $ = 2 772 $. C’est l’ATD qui limite.</li>
        <li><strong>Prêt maximal</strong> : un paiement de 2 772 $ à 6,5 % sur 25 ans correspond à un prêt d’environ 410 500 $, prime SCHL comprise.</li>
        <li><strong>Prix maximal</strong> : avec 35 000 $ de mise de fonds (environ 8 % du prix), la prime SCHL est de 4,00 % du prêt. Le prêt de base est d’environ 394 700 $, et le prix maximal d’environ <strong>430 000 $</strong>.</li>
      </ul>
      <p>
        Une fois le prêt accordé, le vrai paiement se calcule au taux contractuel : environ <strong>2 280 $ par mois</strong> à 4,5 %, soit près de 500 $ de moins que le paiement de qualification.
        Cet écart est la marge de sécurité que la règle du BSIF vous impose. Ce calcul est simplifié (capitalisation mensuelle, comme notre calculateur) : chaque prêteur a sa propre méthode de calcul des revenus et des frais.
      </p>
      <p>
        <strong>Ce que change le remboursement d’une dette.</strong> Au taux de qualification de 6,5 % sur 25 ans, chaque 100 $ de paiement mensuel en moins représente environ 14 800 $ de prêt en plus,
        tant que c’est l’ATD qui limite. Dans l’exemple, solder le prêt auto ne rapporterait pourtant qu’environ 8 000 $ de capacité : une fois la dette disparue, c’est l’ABD qui devient le plafond.
        Avant de vider votre épargne pour rembourser une dette, vérifiez lequel des deux ratios vous limite.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Quel revenu pour acheter une maison à 350 000 $, 450 000 $ ou 550 000 $ ?</h2>
      <p>
        Le tableau inverse le calcul : il donne le revenu brut minimal pour que l’ABD passe, avec la mise de fonds minimale, la prime SCHL de 4,00 % ajoutée au prêt, un taux contractuel de 4,5 % (qualifié à 6,5 %)
        sur 25 ans, et aucune autre dette. Ce sont des estimations construites sur ces hypothèses, pas des seuils officiels.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-base border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4">Prix</th>
              <th className="text-left py-2 pr-4">Mise de fonds minimale</th>
              <th className="text-left py-2 pr-4">Taxes et chauffage (hypothèse)</th>
              <th className="text-left py-2 pr-4">Paiement au taux réel</th>
              <th className="text-left py-2">Revenu brut estimé</th>
            </tr>
          </thead>
          <tbody className="text-gray-500">
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">350 000 $</td><td className="pr-4">17 500 $</td><td className="pr-4">350 $/mois</td><td className="pr-4">≈ 1 920 $</td><td>≈ 83 000 $</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">450 000 $</td><td className="pr-4">22 500 $</td><td className="pr-4">400 $/mois</td><td className="pr-4">≈ 2 470 $</td><td>≈ 105 000 $</td></tr>
            <tr className="border-b border-gray-100"><td className="py-2 pr-4">550 000 $</td><td className="pr-4">30 000 $</td><td className="pr-4">450 $/mois</td><td className="pr-4">≈ 3 010 $</td><td>≈ 126 000 $</td></tr>
            <tr><td className="py-2 pr-4">700 000 $</td><td className="pr-4">45 000 $</td><td className="pr-4">500 $/mois</td><td className="pr-4">≈ 3 790 $</td><td>≈ 157 000 $</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        La mise de fonds minimale suit la règle de la SCHL pour 1 ou 2 logements : 5 % sur les premiers 500 000 $ et 10 % sur la partie qui dépasse. Chaque dette mensuelle relève le revenu nécessaire,
        et une mise de fonds plus élevée le baisse deux fois : moins de prêt, et une prime SCHL plus faible. Le guide de la <InternalLink slug="assurance-hypothecaire-schl-primes-guide-2026">prime SCHL</InternalLink> donne le barème complet.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">L’argent comptant à prévoir en plus de la mise de fonds</h2>
      <p>
        Pouvoir emprunter ne suffit pas : il faut aussi payer comptant tout ce qui ne peut pas être ajouté au prêt. L’ACFC recommande de prévoir <strong>entre 1,5 % et 4 % du prix d’achat</strong>
        pour les frais de clôture : inspection, notaire ou avocat, droits de mutation (la « taxe de bienvenue » au Québec), ajustements de taxes, assurance habitation.
        Sur une maison de 430 000 $, cela représente de 6 450 $ à 17 200 $.
      </p>
      <ul className="space-y-2">
        <li><strong>La taxe provinciale sur la prime SCHL</strong> au Québec, en Ontario et en Saskatchewan, qui se paie comptant à la signature.</li>
        <li><strong>Les droits de mutation</strong>, souvent le plus gros poste : voir notre guide des <InternalLink slug="droits-mutation-immobiliere-province-rabais-premier-acheteur">droits de mutation par province</InternalLink>.</li>
        <li><strong>Une réserve pour les imprévus</strong> : réparations, déménagement, premiers meubles. Ce montant n’est fixé par aucune règle, mais un acheteur qui arrive à la signature sans aucune réserve prend un vrai risque.</li>
      </ul>
      <p>
        La liste complète est dans notre <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">checklist des frais cachés de l’achat</InternalLink>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Ce que la banque accepte n’est pas ce que vous pouvez payer</h2>
      <p>
        Les ratios de 39 % et 44 % sont des plafonds, pas des objectifs. Ils se calculent sur le revenu <em>brut</em>, avant impôt et cotisations : un paiement à 39 % du brut peut représenter la moitié de votre salaire net.
        Ils ignorent aussi la garderie, les transferts d’argent à la famille restée au pays, l’épargne retraite ou le coût d’une deuxième voiture.
      </p>
      <p>
        Faites donc le calcul dans l’autre sens : partez de votre budget mensuel net réel, retirez toutes vos dépenses courantes, et regardez ce qui reste pour l’hypothèque, les taxes, le chauffage et l’entretien.
        Si ce montant est plus bas que le paiement accepté par la banque, c’est lui qui doit fixer votre prix d’achat. Pensez aussi au <InternalLink slug="renouvellement-hypothecaire-guide-eviter-choc-paiement">renouvellement</InternalLink> :
        dans 5 ans, le taux pourra être plus élevé que celui que vous signez aujourd’hui.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Comment augmenter votre capacité d’emprunt</h2>
      <ul className="space-y-2">
        <li><strong>Réduire les dettes qui pèsent sur l’ATD</strong>, en commençant par les soldes de cartes de crédit, comptés à 3 % par mois même si vous payez moins.</li>
        <li><strong>Ajouter un revenu</strong> : emprunter à deux combine les revenus et les dettes. Si votre conjoint ne travaille pas encore, lisez notre guide <InternalLink slug="hypotheque-conjoint-chomeur-revenu">hypothèque avec un seul revenu</InternalLink>.</li>
        <li><strong>Grossir la mise de fonds</strong> avec le <InternalLink slug="celiapp-rap-immigrant-premier-acheteur-2026">CELIAPP et le RAP</InternalLink>, et viser le seuil suivant de prime SCHL (10 % ou 15 %).</li>
        <li><strong>Allonger l’amortissement</strong> : un premier acheteur peut être admissible à 30 ans, ce qui baisse le paiement mais coûte plus d’intérêts. Voir l’<InternalLink slug="premier-chez-soi-schl-amortissement-30-ans-guide">amortissement de 30 ans pour premier acheteur</InternalLink>.</li>
        <li><strong>Regarder un plex</strong> : un duplex ou un triplex que vous habitez produit des loyers, et les règles de mise de fonds changent dès 3 logements. Notre guide <InternalLink slug="acheter-duplex-triplex-immigrant-mise-de-fonds">acheter un duplex ou un triplex</InternalLink> fait le point.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Nouveaux arrivants : ce qui change pour vous</h2>
      <p>
        La page <a href="https://www.cmhc-schl.gc.ca/professionnels/financement-de-projets-et-financement-hypothecaire/assurance-pret-hypothecaire/aph-po-et-petits-immeubles-locatifs/nouveaux-arrivants" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">SCHL Nouveaux arrivants</a> fixe le cadre des prêts assurés :
      </p>
      <ul className="space-y-2">
        <li><strong>Aucune durée de résidence minimale.</strong> Les résidents permanents ont accès à tous les produits pour propriétaires-occupants ; les résidents non permanents doivent être légalement autorisés à travailler au Canada, par exemple avec un permis de travail.</li>
        <li><strong>Les mêmes ratios.</strong> ABD de 39 % et ATD de 44 %, au même taux de qualification : le calcul de ce guide s’applique tel quel.</li>
        <li><strong>Le crédit.</strong> Au moins un emprunteur ou une caution doit avoir une cote de 600. Avec un historique canadien limité, la SCHL peut tenir compte d’un rapport de crédit international ou d’une lettre de votre banque d’origine. En parallèle, <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construire votre crédit canadien</InternalLink> reste la meilleure protection.</li>
        <li><strong>Pas de mise de fonds empruntée</strong> pour un résident non permanent : il faut des économies, le produit d’une vente ou un don. Préparez les preuves si l’argent vient de l’étranger : voir <InternalLink slug="transferer-mise-de-fonds-etranger-canada">transférer sa mise de fonds de l’étranger</InternalLink>.</li>
        <li><strong>Le revenu retenu.</strong> C’est votre revenu canadien que le prêteur peut vérifier qui compte : un salaire tout juste commencé, en période d’essai ou payé à l’étranger sera regardé de près. Notre guide sur le <InternalLink slug="hypotheque-revenu-etranger-convert">revenu étranger</InternalLink> explique ce qui peut être pris en compte.</li>
      </ul>
      <p>
        Le <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">programme SCHL pour nouveaux arrivants</InternalLink> détaille ces critères.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Questions fréquentes sur la capacité d’emprunt</h2>
      <p><strong>Combien puis-je emprunter avec 80 000 $ de revenu ?</strong><br />
        Sans autre dette, avec 400 $ par mois de taxes et de chauffage et un taux contractuel de 4,5 % qualifié à 6,5 % sur 25 ans, le plafond ABD donne un paiement de 2 200 $ et un prêt d’environ 326 000 $, prime SCHL comprise.
        Chaque dette et chaque point de taux font varier ce chiffre : refaites-le avec le calculateur.</p>
      <p><strong>Quel salaire pour une maison de 500 000 $ ?</strong><br />
        Avec la mise de fonds minimale de 25 000 $, la prime de 4,00 % et les hypothèses du tableau ci-dessus (425 $ par mois de taxes et de chauffage, aucune dette), il faut environ 116 000 $ de revenu brut. Avec 20 % de mise de fonds, il en faut nettement moins.</p>
      <p><strong>Les banques prêtent-elles « 5 fois le salaire » ?</strong><br />
        Non, il n’existe pas de multiple officiel du revenu au Canada. Le calcul passe par les ratios ABD et ATD au taux de qualification : le résultat dépend donc des taux, de vos dettes et des frais de la propriété.</p>
      <p><strong>La préapprobation garantit-elle le montant ?</strong><br />
        Non. Elle fixe un montant maximal et réserve souvent un taux pour un temps limité, mais le prêteur revérifie tout avant le financement final, y compris la propriété elle-même. Voir notre guide de la <InternalLink slug="preapprobation-hypotheque-immigrant">préapprobation hypothécaire</InternalLink>.</p>
      <p><strong>Puis-je acheter si je viens d’arriver au Canada ?</strong><br />
        La SCHL n’impose aucune durée de résidence minimale. En pratique, il faut un revenu canadien que le prêteur peut vérifier, une mise de fonds dont vous prouvez l’origine et un dossier de crédit, canadien ou étranger, qu’il accepte.</p>

      <p>
        Pour passer de l’estimation à votre cas réel, utilisez le <a href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de montant empruntable</a>,
        puis le <a href="/wizard" className="text-gold hover:underline font-semibold">questionnaire gratuit</a>, qui analyse votre situation et vous envoie un diagnostic par e-mail.
      </p>

      <p className="text-base text-gray-500">
        Sources consultées le 29 décembre 2026 : ACFC, « Acheter une maison » (page modifiée le 20 octobre 2025 : ratios de 39 % et 44 %, frais de clôture de 1,5 % à 4 %) ;
        SCHL, « Calcul des rapports ABD et ATD » et « SCHL Nouveaux arrivants » ; BSIF, « Taux admissible minimal pour les prêts hypothécaires non assurés » (page modifiée le 29 janvier 2026).
        Les exemples chiffrés appliquent ces règles à des revenus, des prix et un taux hypothétiques : ce sont des estimations. Ce guide est informatif et ne remplace pas l’analyse d’un prêteur ou d’un courtier.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====== ARTICLE #43 — RENOUVELLEMENT ======
  "renouvellement-hypothecaire-guide-eviter-choc-paiement": (
    <>
      <p>
        À la fin de chaque terme, votre prêt hypothécaire doit être <strong>renouvelé</strong> : nouveau taux, nouveau terme, parfois nouveau prêteur.
        C’est le moment où l’on peut économiser le plus, ou payer le plus cher sans s’en rendre compte, parce que beaucoup de ménages signent la lettre de leur banque sans comparer.
        Ce guide explique comment fonctionne le renouvellement hypothécaire au Canada, quand commencer, comment négocier, ce que coûte un changement de prêteur, et que faire si le nouveau paiement ne passe plus dans le budget.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Renouvellement hypothécaire : la réponse courte</h2>
      <p>
        Le renouvellement intervient à la fin du terme (souvent 5 ans), alors que l’amortissement continue de courir sur 25 ou 30 ans. Un prêteur sous réglementation fédérale, comme une banque, doit vous envoyer un
        <strong> avis de renouvellement au moins 21 jours avant la fin du terme</strong>, d’après l’
        <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/renouveler-hypotheque.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Agence de la consommation en matière financière du Canada (ACFC)</a>.
        Si vous ne faites rien, le prêt peut se renouveler automatiquement, sans que vous ayez obtenu le meilleur taux. Commencez donc à magasiner quelques mois avant l’échéance, sans attendre la lettre.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Terme et amortissement : pourquoi on renouvelle</h2>
      <p>
        Deux durées coexistent dans un prêt hypothécaire canadien. L’<strong>amortissement</strong> est le temps total nécessaire pour rembourser le prêt, par exemple 25 ans
        (voir <InternalLink slug="hypotheque-amortissement-duree-choix">choisir sa durée d’amortissement</InternalLink>). Le <strong>terme</strong> est la durée pendant laquelle votre contrat actuel,
        avec son taux et ses conditions, s’applique : un, trois, cinq ans selon ce que vous avez choisi. À la fin du terme, il reste un solde à rembourser, et il faut un nouveau contrat pour le terme suivant.
      </p>
      <p>
        Un prêt amorti sur 25 ans avec des termes de 5 ans passe donc en moyenne par quatre renouvellements. Chacun est une occasion de changer de taux, de type de taux (fixe ou variable),
        de fréquence de paiement, voire de prêteur.
      </p>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Ce que doit contenir l’avis de renouvellement</h2>
      <p>Selon l’ACFC, l’avis qu’un prêteur fédéral vous envoie au moins 21 jours avant la fin du terme doit indiquer :</p>
      <ul className="space-y-2">
        <li>le solde du prêt à la date du renouvellement ;</li>
        <li>le taux d’intérêt proposé, la fréquence des paiements et la durée du terme ;</li>
        <li>tous les frais applicables ;</li>
        <li>l’assurance que le taux offert n’augmentera pas d’ici la date de renouvellement.</li>
      </ul>
      <p>
        Le même délai de 21 jours s’applique si le prêteur décide de <strong>ne pas renouveler</strong> votre prêt. L’avis peut être papier ou électronique, si vous avez accepté les communications électroniques.
        Vingt et un jours, c’est court pour comparer des offres et faire approuver un dossier ailleurs : c’est pourquoi l’ACFC recommande de commencer plusieurs mois avant.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Exemple chiffré : le choc de paiement au renouvellement</h2>
      <p>
        Prenons un ménage qui a emprunté <strong>450 000 $</strong> en 2021, amorti sur 25 ans, à un taux fixe de 2,09 % sur 5 ans. Son paiement mensuel est d’environ <strong>1 925 $</strong>.
        Après 5 ans, il reste environ <strong>377 700 $</strong> à rembourser, sur les 20 ans d’amortissement restants. Voici le nouveau paiement selon le taux obtenu au renouvellement :
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-base">
          <thead>
            <tr className="bg-cream">
              <th className="py-2 px-3 border-b border-gray-200">Taux au renouvellement</th>
              <th className="py-2 px-3 border-b border-gray-200">Paiement mensuel (20 ans restants)</th>
              <th className="py-2 px-3 border-b border-gray-200">Hausse par mois</th>
              <th className="py-2 px-3 border-b border-gray-200">Intérêts payés sur 5 ans</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="py-2 px-3 border-b border-gray-100">3,79 %</td><td className="py-2 px-3 border-b border-gray-100">≈ 2 241 $</td><td className="py-2 px-3 border-b border-gray-100">+ 316 $</td><td className="py-2 px-3 border-b border-gray-100">≈ 64 800 $</td></tr>
            <tr><td className="py-2 px-3 border-b border-gray-100">4,29 %</td><td className="py-2 px-3 border-b border-gray-100">≈ 2 339 $</td><td className="py-2 px-3 border-b border-gray-100">+ 414 $</td><td className="py-2 px-3 border-b border-gray-100">≈ 73 600 $</td></tr>
            <tr><td className="py-2 px-3">4,79 %</td><td className="py-2 px-3">≈ 2 439 $</td><td className="py-2 px-3">+ 514 $</td><td className="py-2 px-3">≈ 82 400 $</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Deux leçons. D’abord, l’écart entre l’offre automatique et une offre négociée compte : un quart de point de moins (4,04 % au lieu de 4,29 %) réduit le paiement d’environ 49 $ par mois,
        soit près de <strong>3 000 $ sur un terme de 5 ans</strong>. Ensuite, le choc se prépare : un ménage qui sait qu’il passera de 1 925 $ à 2 339 $ peut ajuster son budget un an à l’avance,
        rembourser une dette ou constituer un coussin.
      </p>
      <p className="text-base text-gray-600">
        Calculs illustratifs (capitalisation semestrielle, paiements mensuels) ; les taux du tableau sont des hypothèses, pas des taux du marché. Refaites le calcul avec vos chiffres dans le
        {" "}<a href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de montant empruntable</a> et vérifiez vos ratios avec le
        {" "}<a href="/outils/calculateur-abd-atd" className="text-gold hover:underline font-semibold">calculateur ABD/ATD</a>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Le calendrier : quand faire quoi</h2>
      <ol className="list-decimal pl-6 space-y-2">
        <li><strong>6 à 12 mois avant</strong> : relisez votre contrat (date de fin du terme, solde estimé, pénalité en cas de sortie anticipée) et estimez votre nouveau paiement avec deux ou trois taux plausibles.</li>
        <li><strong>4 à 6 mois avant</strong> : demandez des offres à d’autres prêteurs et à un courtier. Plusieurs prêteurs permettent de réserver un taux quelques mois à l’avance ; la durée de cette réservation varie selon l’institution, demandez-la par écrit.</li>
        <li><strong>2 à 3 mois avant</strong> : présentez la meilleure offre concurrente à votre prêteur actuel. L’ACFC rappelle que vous pouvez obtenir un taux plus bas que celui de la lettre, en montrant des offres d’autres prêteurs ou d’un courtier.</li>
        <li><strong>À réception de l’avis (21 jours avant au minimum)</strong> : comparez-le ligne par ligne à vos offres, puis signez le renouvellement ou lancez le transfert.</li>
      </ol>

      <h2 className="text-xl font-extrabold text-midnight">Négocier avec son prêteur actuel</h2>
      <p>
        La lettre de renouvellement n’est pas un tarif imposé. Pour négocier efficacement :
      </p>
      <ul className="space-y-2">
        <li><strong>Arrivez avec une offre écrite</strong> d’un autre prêteur ou d’un courtier, pour le même terme et le même type de taux.</li>
        <li><strong>Comparez le coût total</strong>, pas seulement le taux : frais, conditions de remboursement anticipé, possibilité de transférer le prêt si vous déménagez.</li>
        <li><strong>Profitez du moment pour ajuster</strong> : l’ACFC suggère de se demander si vous pouvez payer plus pour rembourser plus vite, changer la fréquence des paiements ou faire des versements supplémentaires.</li>
        <li><strong>Révisez vos assurances</strong> : l’ACFC recommande aussi de vérifier si vous avez encore besoin de l’assurance vie, maladie grave, invalidité ou perte d’emploi liée au prêt.</li>
      </ul>
      <p>
        Un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypothécaire</InternalLink> compare plusieurs prêteurs pour vous ; c’est souvent le moyen le plus simple d’obtenir l’offre concurrente qui sert de levier.
        Pour comprendre ce qui fait bouger les taux, lisez <InternalLink slug="taux-hypothecaires-comprendre-choisir-guide">comprendre et choisir son taux hypothécaire</InternalLink>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Changer de prêteur au renouvellement : coûts et règles</h2>
      <p>
        Vous pouvez transférer le même montant de prêt à un nouveau prêteur, qui doit toutefois approuver votre demande selon ses propres critères. L’ACFC énumère les frais possibles :
      </p>
      <ul className="space-y-2">
        <li>frais de quittance et d’enregistrement du nouveau prêteur ;</li>
        <li>frais de transfert ou de cession de votre prêteur actuel ;</li>
        <li>évaluation de la propriété, si elle est exigée ;</li>
        <li>honoraires d’un notaire ou d’un avocat pour les documents d’enregistrement (au Québec, c’est le notaire) ;</li>
        <li>remboursement ou transfert des autres prêts garantis par l’hypothèque, comme une marge de crédit.</li>
      </ul>
      <p>
        Demandez au nouveau prêteur s’il prend en charge une partie de ces frais. Si votre prêt est assuré (prime SCHL ou autre assureur), remettez-lui le numéro de votre certificat d’assurance :
        l’ACFC précise qu’une nouvelle prime peut être due si vous augmentez le prêt ou prolongez l’amortissement.
      </p>
      <p><strong>Le test de résistance ne s’applique plus aux « transferts directs ».</strong>{" "}
        Depuis le 21 novembre 2024, le{" "}
        <a href="https://www.osfi-bsif.gc.ca/fr/consignes/repertoire-consignes/bsif-exempte-prets-hypothecaires-non-assures-qui-font-lobjet-dun-transfert-direct-du-tam-prescrit" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Bureau du surintendant des institutions financières (BSIF)</a>{" "}
        n’attend plus des institutions fédérales qu’elles appliquent le taux admissible minimal à un prêt non assuré qui passe directement d’une institution fédérale à une autre au renouvellement,
        à condition que ni le montant du prêt ni l’amortissement restant n’augmentent. Le solde peut augmenter de 3 000 $ au plus pour couvrir les frais de transaction, sans retrait de valeur nette.
        Le prêteur doit tout de même analyser votre dossier. Le{" "}
        <a href="https://www.canada.ca/fr/ministere-finances/nouvelles/2024/12/transferts-directs--et-assurance-de-portefeuille.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">ministère des Finances</a>{" "}
        a étendu ce principe à certains prêts assurés à compter du 16 décembre 2024, si l’échéancier d’amortissement initial a été respecté.
      </p>
      <p>
        En dehors de ces cas (prêt augmenté, amortissement allongé, prêteur non fédéral), le nouveau prêteur peut vous qualifier au taux du{" "}
        <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">test de résistance</InternalLink> : le plus élevé entre votre taux contractuel majoré de 2 % et 5,25 %, selon le BSIF.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Fixe, variable ou terme court ?</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-base">
          <thead>
            <tr className="bg-cream">
              <th className="py-2 px-3 border-b border-gray-200">Option</th>
              <th className="py-2 px-3 border-b border-gray-200">Avantage</th>
              <th className="py-2 px-3 border-b border-gray-200">Risque</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="py-2 px-3 border-b border-gray-100 font-semibold">Taux fixe 5 ans</td><td className="py-2 px-3 border-b border-gray-100">Paiement connu pour tout le terme</td><td className="py-2 px-3 border-b border-gray-100">Pénalité de sortie souvent plus lourde</td></tr>
            <tr><td className="py-2 px-3 border-b border-gray-100 font-semibold">Taux variable</td><td className="py-2 px-3 border-b border-gray-100">Suit les baisses du taux directeur</td><td className="py-2 px-3 border-b border-gray-100">Paiement ou amortissement qui bouge à la hausse</td></tr>
            <tr><td className="py-2 px-3 font-semibold">Terme court (1 à 3 ans)</td><td className="py-2 px-3">Renégocier plus tôt</td><td className="py-2 px-3">S’exposer plus souvent au taux du moment</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le bon choix dépend surtout de votre marge budgétaire : si une hausse de 300 $ par mois vous mettrait en difficulté, la stabilité vaut plus qu’un écart de taux.
        Le détail est dans notre guide <InternalLink slug="hypotheque-taux-fixe-variable-immigrant">taux fixe ou variable</InternalLink>. Avant de rompre un terme en cours pour profiter d’un taux, calculez la{" "}
        <InternalLink slug="penalite-remboursement-anticipe-hypotheque-ird-immigrant">pénalité de remboursement anticipé</InternalLink> : à l’échéance, il n’y en a pas.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Si le nouveau paiement ne passe plus</h2>
      <p>
        L’ACFC conseille de communiquer avec votre institution <strong>dès que possible</strong> et indique que les institutions fédérales devraient offrir des mesures d’allègement adaptées à votre situation.
        Parmi les options qu’elle liste dans{" "}
        <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/options-allegement.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Options d’allègement hypothécaire</a> :
      </p>
      <ul className="space-y-2">
        <li>prolonger l’amortissement pour réduire le paiement ;</li>
        <li>passer d’un taux variable à un taux fixe, ou combiner plusieurs taux ;</li>
        <li>reporter des paiements (généralement jusqu’à 4 mois) ou sauter un paiement ;</li>
        <li>réemprunter un remboursement anticipé déjà fait ;</li>
        <li>en dernier recours, vendre selon un plan de vente (habituellement 90 jours ou moins).</li>
      </ul>
      <p>
        La{" "}
        <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/industrie/ligne-directrices-commissaire/prets-hypothecaires-circonstances-exceptionnelles.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">ligne directrice de l’ACFC</a>{" "}
        sur les prêts hypothécaires dans des circonstances exceptionnelles ajoute qu’un prêteur ne devrait pas vous offrir un taux moins favorable au renouvellement parce que vous ne pouvez pas changer de prêteur,
        et qu’un allongement d’amortissement devrait être le plus court possible. Un refinancement (emprunter davantage pour consolider des dettes) est une autre piste, avec ses propres règles :
        voyez <InternalLink slug="hypotheque-refinancement-renouvellement-immigrant">refinancement et renouvellement</InternalLink> et la{" "}
        <InternalLink slug="marge-credit-hypothecaire-heloc-immigrant-guide">marge de crédit hypothécaire</InternalLink>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Nouvel arrivant : ce qui change au premier renouvellement</h2>
      <p>
        Si vous avez acheté peu après votre arrivée, le premier renouvellement est souvent le moment où votre dossier est le plus solide : historique de crédit canadien de plusieurs années,
        emploi stable, parfois résidence permanente obtenue entre-temps. C’est un argument de négociation, et une raison de comparer les prêteurs plutôt que de signer d’office.
      </p>
      <ul className="space-y-2">
        <li><strong>Vérifiez votre dossier de crédit</strong> avant de magasiner, auprès d’Equifax et de TransUnion (voir <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construire son crédit canadien</InternalLink>).</li>
        <li><strong>Un changement de statut</strong> (passage d’un permis de travail à la résidence permanente) peut élargir le nombre de prêteurs prêts à vous financer ; signalez-le.</li>
        <li><strong>Si votre prêt a été accordé par un prêteur non fédéral</strong> (certaines caisses ou prêteurs alternatifs), l’exemption de test de résistance décrite plus haut ne s’applique pas d’office : demandez au nouveau prêteur comment il qualifiera votre dossier.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Questions fréquentes sur le renouvellement hypothécaire</h2>
      <p><strong>Quand ma banque doit-elle m’envoyer l’avis de renouvellement ?</strong><br />
        Au moins 21 jours avant la fin du terme, pour un prêteur sous réglementation fédérale, d’après l’ACFC. N’attendez pas cet avis pour comparer : commencez plusieurs mois avant.</p>
      <p><strong>Que se passe-t-il si je ne réponds pas à la lettre de renouvellement ?</strong><br />
        Le prêt peut se renouveler automatiquement pour un autre terme, aux conditions proposées, qui ne sont pas forcément les meilleures. L’avis précise si c’est le cas.</p>
      <p><strong>Dois-je repasser le test de résistance si je change de prêteur ?</strong><br />
        Pas pour un transfert direct entre institutions fédérales, sans hausse du montant ni de l’amortissement (BSIF, depuis le 21 novembre 2024 ; mesure étendue à certains prêts assurés depuis le 16 décembre 2024). Le prêteur analyse tout de même votre dossier.</p>
      <p><strong>Combien coûte un changement de prêteur ?</strong><br />
        Cela dépend des prêteurs : frais de quittance et d’enregistrement, frais de transfert, évaluation, notaire. Demandez un chiffrage écrit et si le nouveau prêteur en rembourse une partie.</p>
      <p><strong>Y a-t-il une pénalité au renouvellement ?</strong><br />
        Non si vous changez de prêteur à l’échéance du terme. Une pénalité s’applique quand on rompt le contrat avant la fin du terme.</p>
      <p><strong>Puis-je emprunter davantage au moment du renouvellement ?</strong><br />
        Oui, mais c’est alors un refinancement : le prêteur requalifie votre dossier, et en cas de prêt assuré une nouvelle prime peut être due si le montant ou l’amortissement augmente (ACFC).</p>

      <p>
        Vous préparez un renouvellement ou un premier achat ? Le <a href="/wizard" className="text-gold hover:underline font-semibold">questionnaire gratuit</a> fait le point sur votre dossier et vous envoie un diagnostic par e-mail.
      </p>

      <p className="text-base text-gray-500">
        Sources consultées le 8 décembre 2026 : ACFC, « Renouveler votre hypothèque » (page modifiée le 15 octobre 2025) ; ACFC, « Options d’allègement hypothécaire » (modifiée le 15 octobre 2025) ;
        ACFC, « Ligne directrice sur les prêts hypothécaires existants des consommateurs dans des circonstances exceptionnelles » ; BSIF, lettre du 21 novembre 2024 sur les transferts directs ;
        BSIF, « Taux admissible minimal pour les prêts hypothécaires non assurés » (modifiée le 29 janvier 2026) ; ministère des Finances, « Transferts directs et assurance de portefeuille » (décembre 2024).
        Ce guide est informatif et ne remplace pas l’analyse d’un prêteur.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====== ARTICLE #44 — TAUX HYPOTHÉCAIRES COMPRENDRE ET CHOISIR ======
  "taux-hypothecaires-comprendre-choisir-guide": (
    <>
      <h2>Comment fonctionnent les taux hypoth&eacute;caires au Canada ?</h2>
      <p>
        Les taux hypoth&eacute;caires canadiens sont influenc&eacute;s par deux facteurs principaux : le <strong>taux directeur de la Banque du Canada</strong> (qui affecte les taux variables) et le <strong>rendement des obligations du gouvernement</strong> (qui influence les taux fixes). Comprendre cette dynamique vous aide &agrave; faire de meilleurs choix.
      </p>
      <p>
        Pour en savoir plus sur les taux en g&eacute;n&eacute;ral, consultez la page officielle <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/taux-hypothecaires.html" target="_blank" rel="noopener noreferrer">ACFC — Taux hypoth&eacute;caires</a>.
      </p>

      <WizardCta />

      <h2>Taux fixe vs variable : avantages et risques</h2>
      <table>
        <thead>
          <tr><th></th><th>Taux fixe</th><th>Taux variable</th></tr>
        </thead>
        <tbody>
          <tr><td>Paiement</td><td>Stable pendant tout le terme</td><td>Fluctue avec le taux directeur</td></tr>
          <tr><td>Taux de d&eacute;part</td><td>Plus &eacute;lev&eacute;</td><td>G&eacute;n&eacute;ralement plus bas</td></tr>
          <tr><td>P&eacute;nalit&eacute; rupture</td><td>&Eacute;lev&eacute;e (diff&eacute;rentiel taux)</td><td>Faible (3 mois int&eacute;r&ecirc;t)</td></tr>
          <tr><td>Id&eacute;al si</td><td>Taux bas, risque de hausse</td><td>Taux &eacute;lev&eacute;s, baisse attendue</td></tr>
          <tr><td>Risque</td><td>Payer trop si les taux baissent</td><td>Hausse impr&eacute;visible des paiements</td></tr>
        </tbody>
      </table>
      <p>
        Pour une analyse d&eacute;taill&eacute;e, lisez notre guide <InternalLink slug="hypotheque-taux-fixe-variable-immigrant">taux fixe vs variable pour immigrants</InternalLink>.
      </p>

      <h2>Le taux de qualification (stress test)</h2>
      <p>
        Quel que soit le taux que vous obtenez, les banques doivent vous qualifier au <strong>taux le plus &eacute;lev&eacute;</strong> entre votre taux + 2 % et 5,25 %. C&rsquo;est le <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">stress test du BSIF</InternalLink>.
      </p>
      <p>
        Cela signifie qu&rsquo;un taux variable plus bas ne vous permet pas forc&eacute;ment d&rsquo;emprunter davantage — la qualification se fait au m&ecirc;me taux de r&eacute;sistance. Utilisez notre <a href="/outils/simulateur-stress-test" className="text-gold hover:underline font-semibold">simulateur de stress test</a> pour calculer.
      </p>

      <h2>Strat&eacute;gies pour obtenir le meilleur taux</h2>
      <ul>
        <li><strong>Passez par un courtier</strong> : un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire</InternalLink> compare les offres de dizaines de pr&ecirc;teurs gratuitement</li>
        <li><strong>Am&eacute;liorez votre score de cr&eacute;dit</strong> : 680+ vous donne acc&egrave;s aux meilleurs taux. Consultez notre guide <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construire son cr&eacute;dit</InternalLink></li>
        <li><strong>Augmentez votre mise de fonds</strong> : 20 %+ &eacute;limine la prime SCHL et peut donner un meilleur taux</li>
        <li><strong>Choisissez le bon terme</strong> : les termes courts (1-3 ans) offrent parfois des taux plus bas, mais vous renouvelez plus souvent</li>
        <li><strong>N&eacute;gociez</strong> : les banques ont une marge de n&eacute;gociation, surtout si vous avez une offre concurrente</li>
      </ul>

      <h2>Impact du taux sur votre paiement</h2>
      <p>Sur une hypoth&egrave;que de 400 000 $ (25 ans), chaque 0,25 % de diff&eacute;rence de taux change votre paiement d&rsquo;environ <strong>50 &agrave; 55 $ par mois</strong>, soit 15 000 &agrave; 16 500 $ sur la dur&eacute;e du terme (5 ans).</p>
      <p>
        Pour voir l&rsquo;impact pr&eacute;cis sur votre situation, utilisez notre <a href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de montant empruntable</a> ou notre <a href="/outils/comparateur-25-vs-30-ans" className="text-gold hover:underline font-semibold">comparateur 25 vs 30 ans</a>.
      </p>
      <p>
        Consultez aussi la page officielle de la <a href="https://www.banqueducanada.ca/taux/" target="_blank" rel="noopener noreferrer">Banque du Canada — Taux</a> pour les taux directeurs actuels.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 45: ACTUALITÉ — TAUX DIRECTEUR JUIN 2026
  // ====================================================
  "taux-directeur-banque-canada-juin-2026-impact-immigrant": (
    <>
      <p>
        Le <strong>10 juin 2026</strong>, la <a href="https://www.banqueducanada.ca/2026/06/annonce-banque-canada-concernant-taux-directeur-2026-06-10/" target="_blank" rel="noopener noreferrer">Banque du Canada</a> a maintenu son taux directeur &agrave; <strong>2,25 %</strong> pour la cinqui&egrave;me r&eacute;union cons&eacute;cutive. Le taux pr&eacute;f&eacute;rentiel des banques reste donc &agrave; <strong>4,45 %</strong>. Voici ce que cette stabilit&eacute; signifie concr&egrave;tement quand on est nouvel arrivant et qu&rsquo;on pr&eacute;pare un achat.
      </p>

      <h2>Pourquoi la Banque a maintenu le taux</h2>
      <p>
        La Banque invoque une activit&eacute; &eacute;conomique faible, l&rsquo;incertitude commerciale avec les &Eacute;tats-Unis et des prix de l&rsquo;&eacute;nergie &eacute;lev&eacute;s. Elle s&rsquo;attend &agrave; ce que l&rsquo;inflation reste autour de <strong>3 %</strong> avant de redescendre progressivement vers la cible de 2 %. En clair : pas de baisse rapide en vue, mais pas de hausse non plus &agrave; court terme.
      </p>

      <WizardCta />

      <h2>Impact sur votre taux variable</h2>
      <p>
        Les <InternalLink slug="hypotheque-taux-fixe-variable-immigrant">taux variables</InternalLink> suivent directement le taux directeur. Tant qu&rsquo;il reste &agrave; 2,25 %, votre paiement variable ne bouge pas. Pour un nouvel arrivant qui h&eacute;site, c&rsquo;est une fen&ecirc;tre de pr&eacute;visibilit&eacute; : vous savez &agrave; quoi vous attendre dans les prochains mois, sans la volatilit&eacute; des ann&eacute;es 2022-2023.
      </p>

      <h2>Impact sur votre taux fixe</h2>
      <p>
        Les <strong>taux fixes</strong> d&eacute;pendent surtout du rendement des obligations du gouvernement, pas du taux directeur. Avec une inflation encore autour de 3 %, les taux fixes &agrave; 5 ans ne baissent que lentement. Comparez toujours fixe et variable avant de signer : consultez notre guide <InternalLink slug="taux-hypothecaires-comprendre-choisir-guide">comprendre et choisir le bon taux</InternalLink>.
      </p>

      <h2>Ce que &ccedil;a change pour votre capacit&eacute; d&rsquo;emprunt</h2>
      <p>
        M&ecirc;me avec un taux stable, vous &ecirc;tes qualifi&eacute; au <strong>taux de r&eacute;sistance (stress test)</strong> : le plus &eacute;lev&eacute; entre votre taux + 2 % et 5,25 %. Un taux directeur stable signifie que votre capacit&eacute; d&rsquo;emprunt ne se d&eacute;t&eacute;riore pas d&rsquo;un mois &agrave; l&rsquo;autre &mdash; c&rsquo;est un bon moment pour faire calculer votre <InternalLink slug="preapprobation-hypotheque-immigrant">pr&eacute;approbation</InternalLink>. Utilisez aussi notre <a href="/outils/simulateur-stress-test" className="text-gold hover:underline font-semibold">simulateur de stress test</a>.
      </p>

      <h2>Strat&eacute;gie 2026 pour un nouvel arrivant</h2>
      <ul>
        <li><strong>Verrouillez une pr&eacute;approbation</strong> : la plupart des banques garantissent le taux 90 &agrave; 130 jours, ce qui vous prot&egrave;ge si les taux remontent.</li>
        <li><strong>Surveillez le calendrier</strong> : les prochaines annonces de la <a href="https://www.banqueducanada.ca/grandes-fonctions/politique-monetaire/taux-directeur/" target="_blank" rel="noopener noreferrer">Banque du Canada</a> peuvent changer la donne.</li>
        <li><strong>Pensez au renouvellement</strong> : si vous renouvelez bient&ocirc;t, lisez notre guide sur l&rsquo;<InternalLink slug="onde-renouvellement-hypothecaire-2026-choc-paiement-immigrant">onde de renouvellements 2026</InternalLink>.</li>
        <li><strong>Passez par un courtier</strong> pour comparer les offres de dizaines de pr&ecirc;teurs gratuitement.</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 46: ACTUALITÉ — PLAN IMMIGRATION 2026-2028
  // ====================================================
  "plan-immigration-2026-2028-impact-hypotheque-nouveaux-arrivants": (
    <>
      <p>
        Le <a href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/corporate-initiatives/levels/supplementary-immigration-levels-2026-2028.html" target="_blank" rel="noopener noreferrer">Plan des niveaux d&rsquo;immigration 2026-2028</a> marque un tournant : forte baisse des r&eacute;sidents temporaires et stabilisation des r&eacute;sidents permanents. Si vous comptez acheter une propri&eacute;t&eacute; au Canada, ces cibles influencent directement votre statut &mdash; et donc votre acc&egrave;s &agrave; l&rsquo;hypoth&egrave;que.
      </p>

      <h2>Les nouvelles cibles en bref</h2>
      <table>
        <thead>
          <tr><th>Cat&eacute;gorie</th><th>2026</th><th>2027-2028</th></tr>
        </thead>
        <tbody>
          <tr><td>R&eacute;sidents permanents (admissions)</td><td>380 000</td><td>380 000 / an</td></tr>
          <tr><td>Nouveaux r&eacute;sidents temporaires</td><td>385 000</td><td>370 000 / an</td></tr>
          <tr><td>&Eacute;tudiants internationaux</td><td>155 000</td><td>150 000 / an</td></tr>
          <tr><td>Travailleurs temporaires</td><td>230 000</td><td>220 000 / an</td></tr>
        </tbody>
      </table>
      <p>
        La cible des nouveaux r&eacute;sidents temporaires chute d&rsquo;environ <strong>43 %</strong> par rapport &agrave; 2025, l&rsquo;objectif &eacute;tant de ramener la population temporaire sous <strong>5 %</strong> de la population totale d&rsquo;ici fin 2027.
      </p>

      <WizardCta />

      <h2>Bonne nouvelle : la voie vers la r&eacute;sidence permanente s&rsquo;acc&eacute;l&egrave;re</h2>
      <p>
        Le gouvernement pr&eacute;voit d&rsquo;acc&eacute;l&eacute;rer la transition de <strong>jusqu&rsquo;&agrave; 33 000 travailleurs temporaires</strong> vers la r&eacute;sidence permanente en 2026 et 2027, en ciblant ceux qui ont des racines solides et paient leurs imp&ocirc;ts. Or, le statut de <strong>r&eacute;sident permanent</strong> est le sc&eacute;nario le plus simple pour une hypoth&egrave;que : aucune restriction d&rsquo;achat, meilleures conditions bancaires. Voir notre <InternalLink slug="hypotheque-travailleur-temporaire-5pourcent">guide travailleur temporaire</InternalLink>.
      </p>

      <h2>Ce que &ccedil;a change si vous &ecirc;tes travailleur temporaire</h2>
      <p>
        Moins de places ne veut pas dire moins de droits : si vous d&eacute;tenez d&eacute;j&agrave; un permis valide, vous restez admissible au <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">programme SCHL Nouveaux Arrivants</InternalLink> (mise de fonds 5 %). Le conseil pratique : <strong>s&eacute;curisez votre achat tant que votre permis est valide</strong> et conservez un permis avec 183+ jours restants pour rester exempt&eacute; de l&rsquo;interdiction d&rsquo;achat pour non-Canadiens.
      </p>

      <h2>Ce que &ccedil;a change si vous &ecirc;tes &eacute;tudiant international</h2>
      <p>
        Avec une cible r&eacute;duite &agrave; 155 000 places, la comp&eacute;tition se durcit. Planifiez t&ocirc;t votre passage au <InternalLink slug="hypotheque-etudiant-permis-postdiplome">permis postdipl&ocirc;me (PGWP)</InternalLink>, qui ouvre l&rsquo;acc&egrave;s &agrave; un revenu d&rsquo;emploi canadien &mdash; condition cl&eacute; pour qualifier une hypoth&egrave;que.
      </p>

      <h2>Faut-il acheter maintenant ou attendre ?</h2>
      <ul>
        <li><strong>RP ou en voie de l&rsquo;&ecirc;tre</strong> : aucune urgence li&eacute;e au statut, concentrez-vous sur le cr&eacute;dit et la mise de fonds.</li>
        <li><strong>Permis temporaire</strong> : agissez pendant que votre statut le permet ; consultez les d&eacute;tails officiels sur <a href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/corporate-initiatives/levels.html" target="_blank" rel="noopener noreferrer">Canada.ca &mdash; Niveaux d&rsquo;immigration</a>.</li>
        <li><strong>Dans tous les cas</strong> : faites valider votre admissibilit&eacute; avec une pr&eacute;approbation avant de magasiner.</li>
      </ul>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 47: ACTUALITÉ — ONDE DE RENOUVELLEMENTS 2026
  // ====================================================
  "onde-renouvellement-hypothecaire-2026-choc-paiement-immigrant": (
    <>
      <p>
        2026 est l&rsquo;ann&eacute;e du grand renouvellement : selon la <a href="https://www.bankofcanada.ca/2025/07/staff-analytical-note-2025-21/" target="_blank" rel="noopener noreferrer">Banque du Canada</a>, environ <strong>60 % des hypoth&egrave;ques</strong> en cours sont renouvel&eacute;es en 2025-2026. Beaucoup avaient &eacute;t&eacute; sign&eacute;es &agrave; des taux planchers de 2020-2021. Pour les immigrants qui ont achet&eacute; &agrave; leur arriv&eacute;e, le choc de paiement peut &ecirc;tre r&eacute;el &mdash; mais il se pr&eacute;pare.
      </p>

      <h2>L&rsquo;ampleur du choc de paiement</h2>
      <ul>
        <li>En moyenne, les paiements augmentent d&rsquo;environ <strong>6 %</strong> pour les renouvellements de 2026 (vs d&eacute;cembre 2024).</li>
        <li>Les pr&ecirc;ts <strong>fixes 5 ans</strong> renouvelant en 2026 subissent la plus forte hausse moyenne : environ <strong>20 %</strong>.</li>
        <li>Environ <strong>10 %</strong> des d&eacute;tenteurs de taux variable &agrave; paiement fixe verront une hausse de <strong>plus de 40 %</strong>.</li>
        <li>Bonne nouvelle : pr&egrave;s d&rsquo;un quart des emprunteurs (souvent &agrave; terme court) verront leur paiement <strong>baisser</strong> d&rsquo;ici fin 2026.</li>
      </ul>
      <p>
        La <a href="https://www.cmhc-schl.gc.ca/observer/2026/mortgage-renewal-wave-strains-some-regions-borrowers" target="_blank" rel="noopener noreferrer">SCHL</a> note que les taux de d&eacute;faut augmentent mod&eacute;r&eacute;ment, avec <strong>Toronto et Vancouver</strong> les plus &agrave; risque.
      </p>

      <WizardCta />

      <h2>Pourquoi les immigrants sont particuli&egrave;rement concern&eacute;s</h2>
      <p>
        Beaucoup de nouveaux arrivants ont achet&eacute; avec une <strong>mise de fonds de 5 %</strong> et un amortissement long, ce qui laisse un solde &eacute;lev&eacute; au renouvellement. Si votre revenu a augment&eacute; depuis (promotion, passage &agrave; la RP, deuxi&egrave;me revenu du conjoint), votre dossier est aujourd&rsquo;hui plus solide qu&rsquo;&agrave; l&rsquo;achat : c&rsquo;est un levier de n&eacute;gociation.
      </p>

      <h2>5 strat&eacute;gies pour amortir le choc</h2>
      <ul>
        <li><strong>Magasinez 4 &agrave; 6 mois avant l&rsquo;&eacute;ch&eacute;ance</strong> : ne signez jamais la simple lettre de renouvellement de votre banque sans comparer.</li>
        <li><strong>Changez de pr&ecirc;teur si &ccedil;a vaut le coup</strong> : voir notre guide <InternalLink slug="hypotheque-refinancement-renouvellement-immigrant">refinancement et renouvellement</InternalLink>.</li>
        <li><strong>Allongez l&rsquo;amortissement</strong> au renouvellement pour r&eacute;duire le paiement mensuel (au prix de plus d&rsquo;int&eacute;r&ecirc;ts &agrave; long terme).</li>
        <li><strong>Faites un paiement forfaitaire</strong> avant le renouvellement si vous avez de l&rsquo;&eacute;pargne, pour r&eacute;duire le solde.</li>
        <li><strong>Comparez fixe et variable</strong> &agrave; la lumi&egrave;re du <InternalLink slug="taux-directeur-banque-canada-juin-2026-impact-immigrant">taux directeur de 2026</InternalLink>.</li>
      </ul>

      <h2>Quels outils utiliser</h2>
      <p>
        Estimez votre nouveau paiement avec notre <a href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de montant empruntable</a> et v&eacute;rifiez vos ratios avec le <a href="/outils/calculateur-abd-atd" className="text-gold hover:underline font-semibold">calculateur ABD/ATD</a>. Pour la m&eacute;thode compl&egrave;te, lisez notre guide <InternalLink slug="renouvellement-hypothecaire-guide-eviter-choc-paiement">&eacute;viter le choc de paiement</InternalLink>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 48: ACTUALITÉ — RABAIS TPS MAISON NEUVE 2026
  // ====================================================
  "rabais-tps-premier-acheteur-maison-neuve-2026-immigrant": (
    <>
      <p>
        Depuis le printemps 2026, les premiers acheteurs d&rsquo;une <strong>maison neuve</strong> peuvent &eacute;conomiser gros. Le projet de loi <strong>C-4</strong> (&laquo; Loi rendant la vie plus abordable pour les Canadiens &raquo;), ayant re&ccedil;u la sanction royale le <strong>12 mars 2026</strong>, &eacute;limine la TPS sur les habitations neuves. Pour un nouvel arrivant qui ach&egrave;te son premier chez-soi, c&rsquo;est jusqu&rsquo;&agrave; <strong>50 000 $</strong> d&rsquo;&eacute;conomies &mdash; et bien plus en Ontario.
      </p>

      <h2>Comment fonctionne le rabais f&eacute;d&eacute;ral</h2>
      <ul>
        <li><strong>TPS &eacute;limin&eacute;e &agrave; 100 %</strong> sur les maisons neuves jusqu&rsquo;&agrave; <strong>1 000 000 $</strong>.</li>
        <li><strong>Rabais d&eacute;gressif</strong> pour les maisons entre <strong>1 M$ et 1,5 M$</strong>.</li>
        <li>&Eacute;conomie maximale d&rsquo;environ <strong>50 000 $</strong>.</li>
        <li>R&eacute;serv&eacute; aux <strong>habitations neuves</strong> (construction neuve), pas &agrave; la revente.</li>
        <li>Les ententes doivent &ecirc;tre sign&eacute;es avant le <strong>1er janvier 2031</strong>.</li>
      </ul>
      <p>
        D&eacute;tails officiels sur la page de l&rsquo;<a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates/first-time-home-buyers-gst-hst-rebate.html" target="_blank" rel="noopener noreferrer">Agence du revenu du Canada &mdash; Remboursement de TPS/TVH pour les premiers acheteurs</a>.
      </p>

      <WizardCta />

      <h2>Le bonus Ontario : jusqu&rsquo;&agrave; 130 000 $ combin&eacute;s</h2>
      <p>
        Par un <a href="https://www.pm.gc.ca/en/news/news-releases/2026/03/30/prime-minister-carney-secures-new-partnership-ontario-cut-taxes" target="_blank" rel="noopener noreferrer">partenariat f&eacute;d&eacute;ral-provincial</a>, l&rsquo;Ontario retire sa part de la TVH sur les maisons neuves. Combin&eacute; au rabais f&eacute;d&eacute;ral, un premier acheteur peut &eacute;conomiser <strong>jusqu&rsquo;&agrave; 130 000 $</strong> (50 000 $ f&eacute;d&eacute;ral + 80 000 $ Ontario) sur une maison neuve admissible. Ce volet ontarien vise les ententes sign&eacute;es entre le <strong>1er avril 2026 et le 31 mars 2027</strong>.
      </p>

      <h2>Les immigrants y sont-ils admissibles ?</h2>
      <p>
        Oui &mdash; le rabais vise les <strong>premiers acheteurs</strong>, sans exigence de citoyennet&eacute; pour le volet TPS. Vous devez toutefois acheter une r&eacute;sidence principale et r&eacute;pondre &agrave; la d&eacute;finition de premier acheteur. Attention : si vous &ecirc;tes non-RP, v&eacute;rifiez d&rsquo;abord votre droit d&rsquo;achat via notre guide sur l&rsquo;<InternalLink slug="revision-interdiction-achat-non-canadien-2027-nouvelles-regles">interdiction d&rsquo;achat pour non-Canadiens</InternalLink>.
      </p>

      <h2>L&rsquo;effet sur votre mise de fonds et vos liquidit&eacute;s</h2>
      <p>
        Ne plus payer la TPS lib&egrave;re des liquidit&eacute;s que vous pouvez rediriger vers votre <InternalLink slug="celiapp-rap-immigrant-premier-acheteur-2026">mise de fonds via le CELIAPP et le RAP</InternalLink>. Pensez aussi aux autres co&ucirc;ts d&rsquo;achat : consultez notre <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">checklist des frais cach&eacute;s</InternalLink>.
      </p>

      <h2>Maison neuve vs revente : le calcul a chang&eacute;</h2>
      <p>
        Comme le rabais ne s&rsquo;applique qu&rsquo;au neuf, l&rsquo;&eacute;cart de prix avec la revente se r&eacute;duit. Pour un primo-acc&eacute;dant immigrant, une maison neuve devient souvent plus comp&eacute;titive qu&rsquo;avant 2026. Faites le calcul complet avec notre <a href="/outils/calculateur-montant-empruntable" className="text-gold hover:underline font-semibold">calculateur de montant empruntable</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 49: ACTUALITÉ — RÉVISION INTERDICTION NON-CANADIENS
  // ====================================================
  "revision-interdiction-achat-non-canadien-2027-nouvelles-regles": (
    <>
      <p>
        La <strong>Loi sur l&rsquo;interdiction d&rsquo;achat de propri&eacute;t&eacute;s r&eacute;sidentielles par des non-Canadiens</strong> expire le <strong>1er janvier 2027</strong>. Fin 2025, le gouvernement a confirm&eacute; mener une <strong>r&eacute;vision formelle</strong> de la loi. R&eacute;sultat possible : un nouveau cadre &laquo; &agrave; l&rsquo;australienne &raquo; plut&ocirc;t qu&rsquo;une simple disparition. Voici ce que les acheteurs immigrants doivent surveiller.
      </p>

      <h2>O&ugrave; en est la r&eacute;vision</h2>
      <p>
        Selon plusieurs sources, dont <a href="https://www.bloomberg.com/news/articles/2025-12-22/canada-weighs-opening-its-housing-market-to-more-foreign-capital" target="_blank" rel="noopener noreferrer">Bloomberg</a>, le gouvernement &eacute;tudie un mod&egrave;le inspir&eacute; de l&rsquo;Australie : les acheteurs &eacute;trangers pourraient acqu&eacute;rir de la <strong>construction neuve et des terrains vacants</strong>, mais resteraient exclus du march&eacute; des <strong>maisons existantes (revente)</strong>. L&rsquo;objectif affich&eacute; : stimuler l&rsquo;offre de logements neufs sans rouvrir la sp&eacute;culation sur le parc existant.
      </p>

      <WizardCta />

      <h2>Rappel : la majorit&eacute; des immigrants sont d&eacute;j&agrave; exempt&eacute;s</h2>
      <p>
        La r&eacute;vision ne change rien au fait que la plupart des nouveaux arrivants peuvent <strong>d&eacute;j&agrave; acheter aujourd&rsquo;hui</strong> :
      </p>
      <ul>
        <li><strong>R&eacute;sidents permanents</strong> : aucune restriction.</li>
        <li><strong>R&eacute;fugi&eacute;s et personnes prot&eacute;g&eacute;es</strong> : exempt&eacute;s &mdash; voir notre <InternalLink slug="hypotheque-refugie-personne-protegee-canada">guide d&eacute;di&eacute;</InternalLink>.</li>
        <li><strong>Travailleurs temporaires</strong> : exempt&eacute;s si 183+ jours restants sur le permis et d&eacute;claration de revenus d&eacute;pos&eacute;e.</li>
        <li><strong>&Eacute;tudiants internationaux</strong> : exempt&eacute;s sous conditions (dur&eacute;e au Canada, prix &lt; 500 000 $).</li>
      </ul>
      <p>
        Les d&eacute;tails complets sont dans notre guide <InternalLink slug="interdiction-achat-non-canadien-exemptions-2027">exemptions et fin pr&eacute;vue 2027</InternalLink>.
      </p>

      <h2>Et les taxes provinciales ?</h2>
      <p>
        M&ecirc;me apr&egrave;s 2027, les <InternalLink slug="hypotheque-taxe-acheteur-etranger-exemption">taxes provinciales sur acheteurs &eacute;trangers</InternalLink> (Ontario, C.-B.) resteront en vigueur ind&eacute;pendamment de la loi f&eacute;d&eacute;rale. Ne confondez pas les deux : ce sont des r&eacute;gimes distincts, avec leurs propres exemptions.
      </p>

      <h2>Que faire en attendant ?</h2>
      <ul>
        <li><strong>Si vous &ecirc;tes exempt&eacute;</strong> (RP, r&eacute;fugi&eacute;, permis valide) : inutile d&rsquo;attendre 2027, vous pouvez acheter d&egrave;s maintenant.</li>
        <li><strong>Si vous &ecirc;tes non-RP non exempt&eacute;</strong> : surveillez les annonces officielles &mdash; un mod&egrave;le australien permettrait au moins l&rsquo;achat de neuf.</li>
        <li><strong>Dans tous les cas</strong> : pr&eacute;parez votre cr&eacute;dit et votre mise de fonds pour &ecirc;tre pr&ecirc;t le jour o&ugrave; les r&egrave;gles changent.</li>
      </ul>
      <p>
        L&rsquo;opinion publique reste un facteur : un sondage cit&eacute; par <a href="https://www.mpamag.com/ca/mortgage-industry/industry-trends/is-it-time-for-canadas-foreign-homebuyer-ban-to-go/549246" target="_blank" rel="noopener noreferrer">Canadian Mortgage Professional</a> indique que 76 % des Canadiens soutiennent l&rsquo;interdiction, ce qui pousse vers un assouplissement <em>partiel</em> plut&ocirc;t qu&rsquo;une suppression totale.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 50: NAS ET HYPOTHÈQUE
  // ====================================================
  "numero-assurance-sociale-nas-hypotheque-immigrant": (
    <>
      <p>
        Avant m&ecirc;me de penser &agrave; une mise de fonds ou &agrave; un taux d&rsquo;int&eacute;r&ecirc;t, tout nouvel arrivant doit r&eacute;gler un d&eacute;tail administratif souvent sous-estim&eacute; : son <strong>num&eacute;ro d&rsquo;assurance sociale (NAS)</strong>. Ce num&eacute;ro &agrave; 9 chiffres conditionne votre capacit&eacute; &agrave; travailler, &agrave; b&acirc;tir un dossier de cr&eacute;dit et, au final, &agrave; obtenir une hypoth&egrave;que. Voici ce qu&rsquo;un immigrant doit savoir avant de d&eacute;poser une demande.
      </p>

      <h2>Qu&rsquo;est-ce que le NAS et pourquoi votre pr&ecirc;teur en a besoin</h2>
      <p>
        Le NAS est un identifiant unique &eacute;mis par <a href="https://www.canada.ca/fr/emploi-developpement-social/services/numero-assurance-sociale.html" target="_blank" rel="noopener noreferrer">Service Canada</a>, utilis&eacute; pour travailler l&eacute;galement, produire vos d&eacute;clarations de revenus et acc&eacute;der aux programmes gouvernementaux. Pour une demande d&rsquo;hypoth&egrave;que, il sert &agrave; trois choses pr&eacute;cises&nbsp;:
      </p>
      <ul>
        <li><strong>Rattacher votre historique de cr&eacute;dit</strong> &mdash; Equifax et TransUnion utilisent le NAS pour cr&eacute;er et faire correspondre votre dossier de cr&eacute;dit canadien.</li>
        <li><strong>V&eacute;rifier vos revenus</strong> &mdash; votre employeur d&eacute;clare vos gains &agrave; l&rsquo;Agence du revenu du Canada (ARC) sous votre NAS, ce qui g&eacute;n&egrave;re vos relev&eacute;s T4 et votre avis de cotisation (NOA), documents exig&eacute;s par tous les pr&ecirc;teurs.</li>
        <li><strong>Confirmer votre statut l&eacute;gal de travail</strong> &mdash; un NAS valide prouve que vous &ecirc;tes autoris&eacute; &agrave; travailler au Canada, une condition de base pour tout dossier hypoth&eacute;caire.</li>
      </ul>
      <p>
        Sans NAS, impossible d&rsquo;&ecirc;tre pay&eacute; l&eacute;galement, donc impossible de b&acirc;tir le revenu et le cr&eacute;dit qu&rsquo;un pr&ecirc;teur exige. C&rsquo;est souvent la toute premi&egrave;re &eacute;tape &agrave; r&eacute;gler &agrave; votre arriv&eacute;e, avant m&ecirc;me d&rsquo;ouvrir un compte bancaire.
      </p>

      <WizardCta />

      <h2>NAS temporaire (commen&ccedil;ant par 9) vs NAS permanent</h2>
      <p>
        Tous les NAS ne se valent pas aux yeux d&rsquo;un pr&ecirc;teur. Il existe deux types, et la diff&eacute;rence a un impact direct sur votre dossier&nbsp;:
      </p>
      <table>
        <thead>
          <tr>
            <th>Type de NAS</th>
            <th>Qui le re&ccedil;oit</th>
            <th>Date d&rsquo;expiration</th>
            <th>Impact hypoth&eacute;caire</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>NAS temporaire (commence par 9)</strong></td>
            <td>Travailleurs temporaires, &eacute;tudiants avec permis de travail</td>
            <td>M&ecirc;me date que votre permis de travail ou d&rsquo;&eacute;tudes</td>
            <td>Le pr&ecirc;teur peut exiger une preuve de renouvellement si l&rsquo;expiration approche</td>
          </tr>
          <tr>
            <td><strong>NAS permanent</strong></td>
            <td>Citoyens, r&eacute;sidents permanents, personnes prot&eacute;g&eacute;es</td>
            <td>Aucune (permanent)</td>
            <td>Aucune restriction li&eacute;e au statut</td>
          </tr>
        </tbody>
      </table>
      <p>
        Si votre num&eacute;ro commence par le chiffre <strong>9</strong>, vous d&eacute;tenez un statut temporaire. Ce n&rsquo;est pas un obstacle en soi &mdash; c&rsquo;est le sc&eacute;nario standard pour un <InternalLink slug="hypotheque-travailleur-temporaire-5pourcent">travailleur temporaire admissible &agrave; une hypoth&egrave;que avec 5&nbsp;% de mise de fonds</InternalLink> &mdash; mais le pr&ecirc;teur va syst&eacute;matiquement v&eacute;rifier la date d&rsquo;expiration inscrite sur votre carte ou votre lettre de confirmation.
      </p>

      <h2>Comment obtenir votre NAS rapidement</h2>
      <p>
        La demande est gratuite et se fait aupr&egrave;s de Service Canada, en personne, par la poste ou en ligne selon votre statut. Pr&eacute;voyez les documents suivants&nbsp;:
      </p>
      <ul>
        <li><strong>Passeport valide</strong></li>
        <li><strong>Permis de travail ou d&rsquo;&eacute;tudes</strong> (ou confirmation de r&eacute;sidence permanente pour les nouveaux RP)</li>
        <li><strong>Preuve d&rsquo;adresse au Canada</strong> dans certains cas</li>
      </ul>
      <p>
        En personne dans un Centre Service Canada, la carte n&rsquo;est plus &eacute;mise physiquement&nbsp;: vous recevez une <strong>confirmation officielle</strong> le jour m&ecirc;me, suffisante pour ouvrir un compte bancaire ou commencer un emploi. Faites cette d&eacute;marche d&egrave;s votre arriv&eacute;e &mdash; c&rsquo;est un pr&eacute;alable &agrave; toute la suite de votre parcours&nbsp;: compte bancaire, premier emploi, puis <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construction de votre cr&eacute;dit canadien</InternalLink>.
      </p>

      <h2>Que se passe-t-il si votre NAS expire avant la fin de votre pr&ecirc;t</h2>
      <p>
        Un NAS temporaire qui expire ne veut pas dire qu&rsquo;il faut renoncer &agrave; l&rsquo;hypoth&egrave;que &mdash; mais le pr&ecirc;teur va vouloir s&rsquo;assurer que vous pourrez continuer &agrave; g&eacute;n&eacute;rer un revenu pendant toute la dur&eacute;e du terme. En pratique&nbsp;:
      </p>
      <ul>
        <li><strong>Permis en voie de renouvellement</strong> &mdash; une lettre de votre employeur confirmant une prolongation pr&eacute;vue, ou une preuve de demande de renouvellement d&eacute;pos&eacute;e aupr&egrave;s d&rsquo;IRCC, rassure la plupart des pr&ecirc;teurs.</li>
        <li><strong>Demande de r&eacute;sidence permanente en cours</strong> &mdash; mentionnez-le &agrave; votre courtier&nbsp;: certains programmes, dont l&rsquo;assurance SCHL Nouveaux Arrivants, tiennent compte de cette transition.</li>
        <li><strong>Aucune obligation de NAS permanent</strong> &mdash; contrairement &agrave; une id&eacute;e re&ccedil;ue, vous n&rsquo;avez pas besoin d&rsquo;&ecirc;tre r&eacute;sident permanent pour obtenir une hypoth&egrave;que. Le NAS temporaire suffit tant que le reste du dossier (revenu, cr&eacute;dit, mise de fonds) est solide.</li>
      </ul>
      <p>
        Pour bien comprendre l&rsquo;ensemble du processus, consultez notre guide sur la <InternalLink slug="preapprobation-hypotheque-immigrant">pr&eacute;approbation hypoth&eacute;caire pour immigrants</InternalLink>.
      </p>

      <h2>Erreurs fr&eacute;quentes &agrave; &eacute;viter avec votre NAS</h2>
      <ul>
        <li><strong>Attendre pour en faire la demande</strong> &mdash; sans NAS, aucun revenu d&eacute;clar&eacute;, donc aucun historique &agrave; pr&eacute;senter au pr&ecirc;teur des mois plus tard.</li>
        <li><strong>Le partager inutilement</strong> &mdash; ne le communiquez qu&rsquo;&agrave; votre employeur, votre institution financi&egrave;re, l&rsquo;ARC et votre courtier hypoth&eacute;caire. C&rsquo;est une cible de choix pour la fraude d&rsquo;identit&eacute;.</li>
        <li><strong>Oublier de le renouveler avec votre permis</strong> &mdash; si votre permis de travail est prolong&eacute;, votre NAS temporaire doit &ecirc;tre mis &agrave; jour aupr&egrave;s de Service Canada avec la nouvelle date d&rsquo;expiration.</li>
        <li><strong>Croire qu&rsquo;un NAS temporaire bloque l&rsquo;acc&egrave;s au cr&eacute;dit</strong> &mdash; il permet tout aussi bien d&rsquo;ouvrir une carte s&eacute;curis&eacute;e et de b&acirc;tir un dossier, comme expliqu&eacute; dans notre guide <InternalLink slug="hypotheque-sans-historique-credit">hypoth&egrave;que sans historique de cr&eacute;dit</InternalLink>.</li>
      </ul>
      <p>
        Source officielle&nbsp;: <a href="https://www.canada.ca/fr/emploi-developpement-social/services/numero-assurance-sociale/demande.html" target="_blank" rel="noopener noreferrer">Canada.ca &mdash; Demander un num&eacute;ro d&rsquo;assurance sociale</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "hypotheque-nouveau-resident-permanent-guide-complet": (
    <>
      <p>
        Recevoir sa confirmation de r&eacute;sidence permanente est une &eacute;tape majeure &mdash; mais contrairement &agrave; une id&eacute;e r&eacute;pandue, elle ne <strong>d&eacute;bloque pas</strong> l&rsquo;acc&egrave;s &agrave; l&rsquo;hypoth&egrave;que&nbsp;: la plupart des travailleurs temporaires et &eacute;tudiants y ont d&eacute;j&agrave; acc&egrave;s avec 5&nbsp;% de mise de fonds. Ce qui change vraiment avec le statut RP est plus subtil, et souvent mal expliqu&eacute; par les conseillers bancaires press&eacute;s. Voici ce qu&rsquo;un nouveau r&eacute;sident permanent doit r&eacute;ellement savoir avant de d&eacute;poser une demande.
      </p>

      <h2>Ce qui change concr&egrave;tement quand vous devenez RP</h2>
      <p>
        Le statut de r&eacute;sident permanent retire certaines restrictions et ouvre l&rsquo;acc&egrave;s complet &agrave; quelques programmes, sans pour autant garantir l&rsquo;approbation &mdash; le pr&ecirc;teur &eacute;value toujours votre revenu, votre cr&eacute;dit et votre mise de fonds en priorit&eacute;.
      </p>
      <table>
        <thead>
          <tr>
            <th>Aspect du dossier</th>
            <th>Permis temporaire</th>
            <th>Nouveau r&eacute;sident permanent</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Loi sur l&rsquo;interdiction d&rsquo;achat pour non-Canadiens</strong></td>
            <td>Exempt&eacute; si permis de travail valide 183&nbsp;jours+</td>
            <td>Enti&egrave;rement exempt&eacute;, aucune condition &agrave; v&eacute;rifier</td>
          </tr>
          <tr>
            <td><strong>Mise de fonds minimale</strong></td>
            <td>5&nbsp;% (propri&eacute;t&eacute; occup&eacute;e, &le;&nbsp;500&nbsp;000&nbsp;$)</td>
            <td>Identique &mdash; 5&nbsp;% comme tout citoyen canadien</td>
          </tr>
          <tr>
            <td><strong>Programme SCHL Nouveaux Arrivants</strong></td>
            <td>Admissible avec permis valide</td>
            <td>Admissible pendant les 5 premi&egrave;res ann&eacute;es de RP seulement</td>
          </tr>
          <tr>
            <td><strong>Risque li&eacute; &agrave; l&rsquo;expiration du statut</strong></td>
            <td>Le pr&ecirc;teur peut demander une preuve de renouvellement</td>
            <td>Aucun &mdash; le statut RP n&rsquo;expire pas</td>
          </tr>
          <tr>
            <td><strong>Historique de cr&eacute;dit et revenu exig&eacute;s</strong></td>
            <td>M&ecirc;mes crit&egrave;res que RP</td>
            <td>M&ecirc;mes crit&egrave;res que permis temporaire</td>
          </tr>
        </tbody>
      </table>
      <p>
        En clair&nbsp;: le principal gain du statut RP est la <strong>stabilit&eacute; administrative</strong>, pas un acc&egrave;s suppl&eacute;mentaire au cr&eacute;dit. Un dossier faible avec RP reste un dossier faible &mdash; et un bon dossier de travailleur temporaire passe souvent plus facilement qu&rsquo;un RP avec peu d&rsquo;historique.
      </p>

      <WizardCta />

      <h2>Quel document prouve votre statut &mdash; et faut-il attendre la carte RP</h2>
      <p>
        Contrairement &agrave; une croyance fr&eacute;quente, vous n&rsquo;avez <strong>pas besoin d&rsquo;attendre votre carte de r&eacute;sident permanent physique</strong> pour d&eacute;poser une demande d&rsquo;hypoth&egrave;que. Le pr&ecirc;teur accepte g&eacute;n&eacute;ralement l&rsquo;un des documents suivants&nbsp;:
      </p>
      <ul>
        <li><strong>Confirmation de r&eacute;sidence permanente (CRP)</strong> &mdash; le document remis &agrave; votre entr&eacute;e ou &agrave; l&rsquo;approbation, accept&eacute; par la plupart des pr&ecirc;teurs d&egrave;s le premier jour.</li>
        <li><strong>Carte RP</strong> &mdash; si vous l&rsquo;avez d&eacute;j&agrave; re&ccedil;ue, elle simplifie la v&eacute;rification mais n&rsquo;est pas obligatoire.</li>
        <li><strong>Lettre de confirmation d&rsquo;IRCC</strong> &mdash; utile si votre carte est en traitement depuis plusieurs mois.</li>
      </ul>
      <p>
        La v&eacute;ritable limite n&rsquo;est donc pas administrative, mais financi&egrave;re&nbsp;: il faut avoir accumul&eacute; assez de revenu d&eacute;clar&eacute; et, id&eacute;alement, un d&eacute;but d&rsquo;historique de cr&eacute;dit canadien. C&rsquo;est pourquoi de nombreux nouveaux RP qui &eacute;taient d&eacute;j&agrave; travailleurs temporaires au Canada ach&egrave;tent en fait <em>avant</em> de recevoir leur statut, sur la base de leur historique existant.
      </p>

      <h2>La fen&ecirc;tre de 5 ans du programme SCHL Nouveaux Arrivants</h2>
      <p>
        C&rsquo;est le point le plus mal compris&nbsp;: le <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">programme SCHL Nouveaux Arrivants</InternalLink>, qui permet d&rsquo;acheter avec 5&nbsp;% de mise de fonds sans historique de cr&eacute;dit canadien &eacute;tabli, n&rsquo;est disponible aux r&eacute;sidents permanents que pendant les <strong>5&nbsp;premi&egrave;res ann&eacute;es</strong> suivant l&rsquo;obtention du statut. Pass&eacute; ce d&eacute;lai, vous basculez automatiquement dans le programme standard, qui exige un dossier de cr&eacute;dit canadien complet.
      </p>
      <p>
        Cons&eacute;quence pratique&nbsp;: si vous &ecirc;tes RP depuis plusieurs ann&eacute;es mais que vous n&rsquo;avez jamais b&acirc;ti de cr&eacute;dit canadien (par exemple si vous avez surtout viv&eacute; de revenus &eacute;trangers), il est pr&eacute;f&eacute;rable de commencer votre dossier <strong>avant la fin de la 5e ann&eacute;e</strong>. Consultez notre guide pour <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construire un dossier de cr&eacute;dit canadien en 6 mois</InternalLink> si vous approchez de cette limite.
      </p>

      <h2>Erreurs fr&eacute;quentes des nouveaux r&eacute;sidents permanents</h2>
      <ul>
        <li><strong>Attendre la carte RP physique avant de commencer</strong> &mdash; la confirmation de r&eacute;sidence permanente suffit pour d&eacute;marrer une pr&eacute;approbation.</li>
        <li><strong>Croire que le RP am&eacute;liore automatiquement le score de cr&eacute;dit</strong> &mdash; le statut n&rsquo;a aucun effet sur Equifax ou TransUnion&nbsp;; seul votre comportement de paiement au Canada compte.</li>
        <li><strong>Rater la fen&ecirc;tre de 5 ans</strong> &mdash; sans cr&eacute;dit canadien &eacute;tabli au moment o&ugrave; elle se termine, vous perdez l&rsquo;acc&egrave;s au programme Nouveaux Arrivants et devez qualifier selon les crit&egrave;res standards, plus stricts.</li>
        <li><strong>Oublier de mettre &agrave; jour son statut aupr&egrave;s du pr&ecirc;teur</strong> &mdash; si vous &eacute;tiez d&eacute;j&agrave; en processus d&rsquo;approbation comme travailleur temporaire, informez votre courtier d&egrave;s que votre CRP est &eacute;mise&nbsp;: certains prix ou conditions peuvent s&rsquo;am&eacute;liorer.</li>
      </ul>
      <p>
        Pour la suite du processus une fois votre statut confirm&eacute;, consultez notre guide sur la <InternalLink slug="preapprobation-hypotheque-immigrant">pr&eacute;approbation hypoth&eacute;caire pour immigrants</InternalLink>.
      </p>
      <p>
        Sources officielles&nbsp;: <a href="https://www.canada.ca/fr/immigration-refugies-citoyennete/services/nouveau-venu-canada/apres-arrivee-canada/carte-rp.html" target="_blank" rel="noopener noreferrer">IRCC &mdash; Carte de r&eacute;sident permanent</a> et <a href="https://www.cmhc-schl.gc.ca/professionals/industry-innovation-and-leadership/industry-expertise/resources-for-mortgage-professionals/housing-for-newcomers" target="_blank" rel="noopener noreferrer">SCHL &mdash; Logement pour les nouveaux arrivants</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "marge-credit-hypothecaire-heloc-immigrant-guide": (
    <>
      <p>
        Après quelques années de remboursement, une partie de votre maison vous appartient vraiment : c’est la <strong>valeur nette</strong>. La <strong>marge de crédit hypothécaire</strong>
        (en anglais <em>HELOC</em>, pour <em>home equity line of credit</em>) permet d’emprunter sur cette valeur sans vendre ni refaire tout son prêt.
        Ce guide explique comment elle fonctionne, combien on peut obtenir, ce qu’elle coûte vraiment, comment elle se compare au refinancement, et à partir de quand elle devient accessible quand on a acheté avec une petite mise de fonds, comme beaucoup de nouveaux arrivants.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Marge de crédit hypothécaire : la réponse courte</h2>
      <p>
        Une marge de crédit hypothécaire est un crédit renouvelable garanti par votre maison. D’après l’
        <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques/marge-credit-hypothecaire.html" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline">Agence de la consommation en matière financière du Canada (ACFC)</a>,
        on peut emprunter <strong>jusqu’à 65 % de la valeur de la maison</strong> ; il faut plus de 35 % de valeur nette pour une marge autonome, et 20 % pour une marge combinée à une hypothèque.
        Le taux est généralement variable, et l’on ne paie des intérêts que sur le montant utilisé. Il faut réussir le test de résistance pour l’obtenir.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Comment fonctionne une marge de crédit hypothécaire</h2>
      <p>
        Le prêteur vous accorde une <strong>limite</strong>, par exemple 60 000 $. Vous retirez ce dont vous avez besoin, quand vous en avez besoin, vous remboursez, et le montant remboursé redevient disponible.
        C’est le principe d’une marge de crédit ordinaire, à une différence près : la maison sert de garantie, ce qui permet au prêteur de proposer un taux plus bas qu’un crédit non garanti.
      </p>
      <p>
        Selon l’ACFC, le taux est en général variable et fondé sur le <strong>taux préférentiel du prêteur</strong>, auquel on ajoute souvent une marge (l’ACFC donne l’exemple du taux préférentiel plus 1 %).
        Ce taux bouge lorsque la Banque du Canada modifie son taux directeur. Côté paiements, le prêteur peut n’exiger que les intérêts, ou une partie du capital en plus des intérêts.
        L’ACFC le rappelle sans détour : si vous ne payez que les intérêts, vous ne remboursez pas la dette.
      </p>
      <p>Deux formes existent :</p>
      <ul className="space-y-2">
        <li>
          <strong>La marge autonome</strong> : un produit distinct, qui peut exister sans hypothèque ou à côté d’une hypothèque détenue ailleurs. Il faut plus de 35 % de valeur nette.
        </li>
        <li>
          <strong>La marge combinée à une hypothèque</strong>, parfois appelée « hypothèque réoctroyable » : la marge et le prêt hypothécaire sont réunis chez <strong>le même prêteur</strong>,
          et le crédit disponible augmente à mesure que vous remboursez le capital de l’hypothèque. Il faut au moins 20 % de valeur nette.
        </li>
      </ul>

      <WizardCta />

      <h2 className="text-xl font-extrabold text-midnight">Combien peut-on emprunter : 65 % et 80 %</h2>
      <p>
        Deux plafonds se superposent. Le premier vient de la
        <a href="https://www.osfi-bsif.gc.ca/fr/print/pdf/node/574" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-dark underline"> ligne directrice B-20 du Bureau du surintendant des institutions financières (BSIF)</a> :
        la partie <strong>non amortie</strong> (renouvelable) d’un crédit garanti par une maison est limitée à <strong>65 % de la valeur</strong> du bien.
        Une somme au-delà de 65 % peut être accordée, mais elle doit être amortie, c’est-à-dire remboursée selon un calendrier comme une hypothèque.
      </p>
      <p>
        Le second est le seuil de <strong>80 %</strong> : un prêt dont le rapport prêt-valeur dépasse 80 % doit être assuré, et l’ACFC indique qu’on peut généralement emprunter jusqu’à 80 % de la valeur de sa maison
        en mobilisant sa valeur nette. Dans une marge combinée, l’hypothèque et la marge réunies restent donc sous 80 % de la valeur, et la portion renouvelable sous 65 %.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Produit</th>
              <th>Valeur nette exigée (ACFC)</th>
              <th>Plafond</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Marge autonome</strong></td>
              <td>Plus de 35 % de la valeur</td>
              <td>65 % de la valeur pour la marge</td>
            </tr>
            <tr>
              <td><strong>Marge combinée à une hypothèque</strong></td>
              <td>20 % de la valeur</td>
              <td>Total sous 80 %, dont au plus 65 % en crédit renouvelable</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-extrabold text-midnight">Exemple chiffré : ce que coûte vraiment la marge</h2>
      <p>
        Prenons l’exemple de l’ACFC : une maison évaluée à <strong>500 000 $</strong>, avec <strong>200 000 $</strong> encore dus sur l’hypothèque. La valeur nette est de 300 000 $, soit 60 % de la valeur.
      </p>
      <ul className="space-y-2">
        <li>Plafond global de 80 % : 400 000 $. Moins le solde de 200 000 $, il reste <strong>jusqu’à 200 000 $</strong> de crédit envisageable.</li>
        <li>Plafond renouvelable de 65 % : 325 000 $. La partie renouvelable ne peut pas dépasser ce montant : tout ce qui dépasse 65 % de la valeur (ici les 75 000 $ entre 325 000 $ et 400 000 $) doit être amorti, ce que l’hypothèque de 200 000 $, elle-même amortie, couvre déjà.</li>
        <li>Le prêteur fixe ensuite la limite réelle selon votre revenu, vos dettes et le test de résistance : le plafond réglementaire est un maximum, pas un droit.</li>
      </ul>
      <p>
        Supposons maintenant que vous utilisiez <strong>40 000 $</strong> pour une rénovation, à un taux hypothétique de 7 % (à remplacer par le taux qu’on vous propose). Calcul indicatif :
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Façon de rembourser</th>
              <th>Paiement mensuel</th>
              <th>Intérêts payés sur 5 ans</th>
              <th>Dette restante après 5 ans</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Intérêts seulement, à 7 %</td>
              <td>environ 233 $</td>
              <td>environ 14 000 $</td>
              <td>40 000 $</td>
            </tr>
            <tr>
              <td>Remboursement complet en 5 ans, à 7 %</td>
              <td>environ 792 $</td>
              <td>environ 7 500 $</td>
              <td>0 $</td>
            </tr>
            <tr>
              <td>Intérêts seulement, si le taux passe à 9 %</td>
              <td>environ 300 $</td>
              <td>jusqu’à 18 000 $</td>
              <td>40 000 $</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        La leçon : la marge est bon marché <em>par mois</em>, mais elle coûte cher si l’on se contente du paiement minimum. Fixez-vous un calendrier de remboursement dès le premier retrait,
        comme le recommande l’ACFC, et vérifiez que le paiement complet tient dans vos ratios avec le <a href="/outils/calculateur-abd-atd" className="text-gold hover:underline font-semibold">calculateur ABD/ATD</a>.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Les frais à prévoir</h2>
      <p>L’ACFC liste les frais qui peuvent s’appliquer à l’ouverture puis pendant la vie de la marge :</p>
      <ul className="space-y-2">
        <li>l’évaluation de la maison ;</li>
        <li>les frais juridiques pour enregistrer la garantie sur la propriété (au Québec, l’acte est reçu par un notaire) et la recherche de titres ;</li>
        <li>des frais administratifs ou mensuels selon les prêteurs ;</li>
        <li>des frais d’annulation et de quittance lorsque vous fermez la marge.</li>
      </ul>
      <p>
        Demandez un chiffrage écrit avant de signer : pour un besoin ponctuel et modeste, ces frais peuvent annuler l’avantage du taux plus bas.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Marge de crédit, refinancement ou prêt personnel</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Critère</th>
              <th>Marge hypothécaire</th>
              <th>Refinancement</th>
              <th>Prêt personnel</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Garantie</td>
              <td>La maison</td>
              <td>La maison</td>
              <td>Aucune</td>
            </tr>
            <tr>
              <td>Versement des fonds</td>
              <td>À la demande, renouvelable</td>
              <td>Une fois, montant fixe</td>
              <td>Une fois, montant fixe</td>
            </tr>
            <tr>
              <td>Taux</td>
              <td>Généralement variable, sur le montant utilisé</td>
              <td>Fixe ou variable, sur tout le prêt</td>
              <td>Souvent plus élevé (non garanti)</td>
            </tr>
            <tr>
              <td>Remboursement</td>
              <td>Intérêts seulement possible</td>
              <td>Amorti, comme une hypothèque</td>
              <td>Amorti sur quelques années</td>
            </tr>
            <tr>
              <td>Point de vigilance</td>
              <td>Discipline de remboursement</td>
              <td>Pénalité si l’on rompt le terme en cours</td>
              <td>Coût total</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Le <InternalLink slug="hypotheque-refinancement-renouvellement-immigrant">refinancement</InternalLink> convient mieux à un gros montant connu d’avance, que l’on veut rembourser sur une longue durée.
        Le meilleur moment pour l’envisager est souvent l’échéance du terme, sans pénalité : voir notre guide du <InternalLink slug="renouvellement-hypothecaire-guide-eviter-choc-paiement">renouvellement hypothécaire</InternalLink>.
        La marge convient à des besoins étalés ou incertains (travaux par étapes, coussin pour imprévus) où l’on ne veut payer des intérêts que sur ce qui sert vraiment.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Nouvel arrivant : quand la marge devient-elle possible ?</h2>
      <p>
        Le statut d’immigration n’est pas un critère en soi : le prêteur examine la valeur nette, le revenu, les dettes et le dossier de crédit, comme pour tout propriétaire. Mais trois réalités repoussent souvent l’échéance pour un nouvel arrivant :
      </p>
      <ul className="space-y-2">
        <li>
          <strong>La valeur nette de départ est faible.</strong> Avec une mise de fonds de 5 % ou 10 %, comme le permet un prêt assuré (voir le <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">programme SCHL pour nouveaux arrivants</InternalLink>),
          vous êtes loin des 20 % exigés pour une marge combinée. Il faut des années de remboursement, une hausse de la valeur de la maison, ou des remboursements anticipés pour y arriver.
        </li>
        <li>
          <strong>Le dossier de crédit est jeune.</strong> La marge est un nouveau crédit : le prêteur regarde votre <InternalLink slug="hypotheque-score-credit-minimum-immigrant">pointage de crédit</InternalLink> au moment de la demande.
          Quelques années d’historique canadien propre changent beaucoup la réponse (voir <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construire son crédit canadien</InternalLink>).
        </li>
        <li>
          <strong>Le test de résistance s’applique.</strong> L’ACFC indique qu’il faut prouver sa capacité de payer à un taux admissible. Pour les prêts non assurés, le BSIF fixe ce taux au plus élevé entre votre taux contractuel majoré de 2 % et 5,25 %.
          Testez votre marge de manœuvre avec le <a href="/outils/simulateur-stress-test" className="text-gold hover:underline font-semibold">simulateur de test de résistance</a>.
        </li>
      </ul>
      <p>
        Une bonne pratique : demander, dès l’achat, si le prêteur propose une hypothèque réoctroyable, sans l’activer tout de suite. Elle pourra servir plus tard, quand la valeur nette aura atteint 20 %, sans avoir à changer de prêteur.
      </p>

      <h2 className="text-xl font-extrabold text-midnight">Utilisations sensées et pièges à éviter</h2>
      <p>
        Les usages qui ont du sens sont ceux qui préservent ou augmentent votre patrimoine : des rénovations, un coussin pour un vrai imprévu, ou la mise de fonds d’un <InternalLink slug="acheter-duplex-triplex-immigrant-mise-de-fonds">duplex ou triplex</InternalLink> si le projet tient debout sans cette marge.
        Les pièges que l’ACFC signale sont, eux, toujours les mêmes :
      </p>
      <ul className="space-y-2">
        <li><strong>La hausse des taux</strong> : le taux suit le taux préférentiel, et votre paiement monte aussitôt (voir <InternalLink slug="hypotheque-taux-fixe-variable-immigrant">taux fixe ou variable</InternalLink>).</li>
        <li><strong>Le paiement minimum</strong> : payer seulement les intérêts ne fait pas baisser la dette.</li>
        <li><strong>L’accès trop facile</strong> : une marge toujours disponible pousse à financer des dépenses courantes avec sa maison.</li>
        <li><strong>La baisse de la valeur nette</strong> : si le marché recule alors que la marge est pleine, il reste peu de marge de manœuvre pour vendre ou renouveler.</li>
        <li><strong>La garantie</strong> : en cas de défaut, le prêteur peut prendre possession de la maison. Et si vous vendez, la marge doit être remboursée.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-midnight">Questions fréquentes sur la marge de crédit hypothécaire</h2>
      <p><strong>Quel pourcentage de ma maison puis-je emprunter avec une marge hypothécaire ?</strong><br />
        Jusqu’à 65 % de la valeur pour la partie renouvelable, selon l’ACFC et la ligne directrice B-20 du BSIF. Combinée à une hypothèque, la dette totale reste généralement sous 80 % de la valeur.</p>
      <p><strong>Faut-il passer le test de résistance pour une marge de crédit hypothécaire ?</strong><br />
        Oui. L’ACFC précise qu’il faut démontrer sa capacité de faire les paiements à un taux admissible pour être approuvé par une banque.</p>
      <p><strong>Le taux d’une marge hypothécaire est-il fixe ?</strong><br />
        Généralement non : il est variable et fondé sur le taux préférentiel du prêteur, souvent majoré. Il change quand la Banque du Canada modifie son taux directeur.</p>
      <p><strong>Puis-je ouvrir une marge si j’ai acheté avec 5 % de mise de fonds ?</strong><br />
        Pas tout de suite : il faut au moins 20 % de valeur nette pour une marge combinée, et plus de 35 % pour une marge autonome. On y arrive par le remboursement du capital, la hausse de la valeur ou des remboursements anticipés.</p>
      <p><strong>Quelle différence entre une marge hypothécaire et un refinancement ?</strong><br />
        La marge est renouvelable et l’on ne paie des intérêts que sur ce qu’on utilise. Le refinancement remplace votre prêt par un prêt plus gros, versé en une fois et amorti ; rompu en cours de terme, il peut entraîner une pénalité.</p>
      <p><strong>Que se passe-t-il si je vends la maison ?</strong><br />
        Le solde de la marge doit être remboursé à la vente, comme l’hypothèque, et des frais de quittance peuvent s’appliquer.</p>

      <p>
        Vous voulez savoir où en est votre dossier avant de demander une marge ou d’acheter ? Le <a href="/wizard" className="text-gold hover:underline font-semibold">questionnaire gratuit</a> fait le point sur votre situation et vous envoie un diagnostic par e-mail.
      </p>

      <p className="text-base text-gray-500">
        Sources consultées le 12 décembre 2026 : ACFC, « Marges de crédit hypothécaires » (page modifiée le 15 octobre 2025) ; ACFC, « Emprunter sur la valeur nette de votre maison » (modifiée le 15 octobre 2025) ;
        BSIF, ligne directrice B-20 « Pratiques et procédures de souscription de prêts hypothécaires résidentiels » ; BSIF, « Clarification on the Treatment of Innovative Real Estate Secured Lending Products under Guideline B-20 » ;
        BSIF, « Taux admissible minimal pour les prêts hypothécaires non assurés » (modifiée le 29 janvier 2026). L’exemple chiffré utilise un taux hypothétique et donne des ordres de grandeur.
        Ce guide est informatif et ne remplace pas l’analyse d’un prêteur.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "hypotheque-saskatchewan-immigrants-regina-saskatoon": (
    <>
      <p>
        Pendant que Toronto et Vancouver dominent les manchettes sur l&rsquo;inabordabilit&eacute; du logement, la Saskatchewan reste largement m&eacute;connue des nouveaux arrivants &mdash; alors qu&rsquo;elle combine l&rsquo;un des march&eacute;s immobiliers les plus abordables du pays avec l&rsquo;un des programmes provinciaux d&rsquo;immigration les plus actifs, le <strong>Saskatchewan Immigrant Nominee Program (SINP)</strong>. Voici ce qu&rsquo;un immigrant doit savoir avant d&rsquo;acheter &agrave; Regina, Saskatoon ou ailleurs dans la province.
      </p>

      <h2>Un march&eacute; immobilier parmi les plus accessibles du Canada</h2>
      <p>
        Contrairement aux grands centres ontariens ou britanno-colombiens, les principales villes de la Saskatchewan restent largement sous la barre des 450&nbsp;000&nbsp;$ &mdash; un &eacute;cart consid&eacute;rable qui change concr&egrave;tement le montant de mise de fonds n&eacute;cessaire pour devenir propri&eacute;taire.
      </p>
      <table>
        <thead>
          <tr>
            <th>Ville</th>
            <th>Prix m&eacute;dian approximatif</th>
            <th>Mise de fonds 5&nbsp;%</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Regina</strong></td>
            <td>~350&nbsp;000&nbsp;$ &agrave; 390&nbsp;000&nbsp;$</td>
            <td>~17&nbsp;500&nbsp;$ &agrave; 19&nbsp;500&nbsp;$</td>
          </tr>
          <tr>
            <td><strong>Saskatoon</strong></td>
            <td>~380&nbsp;000&nbsp;$ &agrave; 430&nbsp;000&nbsp;$</td>
            <td>~19&nbsp;000&nbsp;$ &agrave; 21&nbsp;500&nbsp;$</td>
          </tr>
          <tr>
            <td><strong>Moose Jaw, Prince Albert</strong></td>
            <td>~250&nbsp;000&nbsp;$ &agrave; 300&nbsp;000&nbsp;$</td>
            <td>~12&nbsp;500&nbsp;$ &agrave; 15&nbsp;000&nbsp;$</td>
          </tr>
        </tbody>
      </table>
      <p>
        &Agrave; titre de comparaison, la m&ecirc;me mise de fonds de 5&nbsp;% sur un condo torontois moyen d&eacute;passe souvent 30&nbsp;000&nbsp;$, sans compter des mensualit&eacute;s nettement plus &eacute;lev&eacute;es. Pour un immigrant qui arrive avec des &eacute;conomies limit&eacute;es, cet &eacute;cart peut faire la diff&eacute;rence entre acheter maintenant ou louer encore plusieurs ann&eacute;es.
      </p>

      <WizardCta />

      <h2>Le Programme des candidats de la Saskatchewan (SINP)</h2>
      <p>
        Le <a href="https://www.saskatchewan.ca/immigration" target="_blank" rel="noopener noreferrer">Saskatchewan Immigrant Nominee Program</a> est l&rsquo;un des programmes provinciaux les plus actifs au pays, avec une allocation de nomination de plusieurs milliers de places chaque ann&eacute;e et des d&eacute;lais de traitement parmi les plus rapides du Canada pour certains volets. Trois grandes cat&eacute;gories existent&nbsp;:
      </p>
      <ul>
        <li><strong>Travailleur qualifi&eacute; &eacute;tranger (International Skilled Worker)</strong> &mdash; pour les candidats &agrave; l&rsquo;ext&eacute;rieur du Canada, avec des sous-volets cibl&eacute;s (sant&eacute;, technologie, agriculture, professions en demande).</li>
        <li><strong>Exp&eacute;rience Saskatchewan</strong> &mdash; pour les travailleurs temporaires ou &eacute;tudiants d&eacute;j&agrave; &eacute;tablis dans la province, souvent le chemin le plus rapide vers la nomination.</li>
        <li><strong>Entrepreneur et agriculture</strong> &mdash; pour les propri&eacute;taires d&rsquo;entreprise et exploitants agricoles souhaitant s&rsquo;&eacute;tablir.</li>
      </ul>
      <p>
        Une nomination SINP acc&eacute;l&egrave;re le traitement de la demande de r&eacute;sidence permanente aupr&egrave;s d&rsquo;IRCC &mdash; ce qui, du point de vue d&rsquo;un pr&ecirc;teur hypoth&eacute;caire, renforce la stabilit&eacute; per&ccedil;ue du dossier sans pour autant remplacer les crit&egrave;res financiers habituels (revenu, cr&eacute;dit, mise de fonds). Consultez notre guide sur ce qui change r&eacute;ellement au <InternalLink slug="hypotheque-nouveau-resident-permanent-guide-complet">passage au statut de r&eacute;sident permanent</InternalLink>.
      </p>

      <h2>Pas de taxe de mutation, mais une PST &agrave; ne pas oublier</h2>
      <p>
        Bonne nouvelle&nbsp;: la Saskatchewan n&rsquo;impose <strong>aucune taxe de transfert de propri&eacute;t&eacute;</strong> comme l&rsquo;Ontario ou la Colombie-Britannique. Elle applique plut&ocirc;t des <strong>frais d&rsquo;enregistrement de titre</strong> beaucoup plus modestes&nbsp;:
      </p>
      <ul>
        <li><strong>Frais de transfert de titre (Land Titles) :</strong> environ 0,4&nbsp;% de la valeur de la propri&eacute;t&eacute; (soit 4&nbsp;$ par tranche de 1&nbsp;000&nbsp;$), pergus par Information Services Corporation (ISC).</li>
        <li><strong>Honoraires d&rsquo;avocat :</strong> g&eacute;n&eacute;ralement 1&nbsp;000&nbsp;$ &agrave; 1&nbsp;800&nbsp;$ pour la fermeture &mdash; obligatoire en Saskatchewan comme dans le reste du Canada anglophone.</li>
        <li><strong>PST de 6&nbsp;% sur la prime d&rsquo;<InternalLink slug="hypotheque-assurance-schl-sagen-cmhc">assurance hypoth&eacute;caire</InternalLink> :</strong> si votre mise de fonds est inf&eacute;rieure &agrave; 20&nbsp;%, la taxe de vente provinciale s&rsquo;applique sur la prime SCHL, Sagen ou Canada Guaranty. Elle doit &ecirc;tre pay&eacute;e comptant &agrave; la fermeture &mdash; elle ne peut pas &ecirc;tre ajout&eacute;e au montant de l&rsquo;hypoth&egrave;que.</li>
      </ul>
      <p>
        Ce dernier point surprend souvent les nouveaux arrivants qui budg&eacute;tisent uniquement la mise de fonds&nbsp;: sur une propri&eacute;t&eacute; de 380&nbsp;000&nbsp;$ achet&eacute;e avec 5&nbsp;% de mise de fonds, la PST sur la prime d&rsquo;assurance peut repr&eacute;senter plusieurs milliers de dollars &agrave; pr&eacute;voir en liquidit&eacute;s suppl&eacute;mentaires, en plus des frais de cl&ocirc;ture habituels.
      </p>

      <WizardCta variant="dark" />

      <h2>Programmes f&eacute;d&eacute;raux applicables partout en Saskatchewan</h2>
      <p>
        Les incitatifs f&eacute;d&eacute;raux pour premiers acheteurs s&rsquo;appliquent int&eacute;gralement en Saskatchewan, comme dans les autres provinces&nbsp;: le <InternalLink slug="hypotheque-reer-rap-immigrant-premier-achat">R&eacute;gime d&rsquo;accession &agrave; la propri&eacute;t&eacute; (RAP) et le CELIAPP</InternalLink>, ainsi que le <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">programme SCHL Nouveaux Arrivants</InternalLink> pour les immigrants au Canada depuis cinq ans ou moins qui n&rsquo;ont pas encore d&rsquo;historique de cr&eacute;dit canadien &eacute;tabli.
      </p>

      <h2>&Agrave; retenir avant d&rsquo;acheter en Saskatchewan</h2>
      <ul>
        <li><strong>March&eacute; d&eacute;tendu, pas de guerre d&rsquo;ench&egrave;res syst&eacute;matique</strong> &mdash; contrairement &agrave; Toronto ou Vancouver, les d&eacute;lais de transaction sont g&eacute;n&eacute;ralement plus longs et laissent le temps de n&eacute;gocier.</li>
        <li><strong>Moins de pr&ecirc;teurs sp&eacute;cialis&eacute;s &laquo;&nbsp;nouveaux arrivants&nbsp;&raquo; en succursale physique</strong> &mdash; les grandes banques offrent leurs programmes, mais un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire</InternalLink> ind&eacute;pendant permet souvent de comparer plus d&rsquo;options dans les march&eacute;s secondaires.</li>
        <li><strong>Pr&eacute;voyez la PST sur l&rsquo;assurance SCHL en liquidit&eacute;s</strong> &mdash; contrairement &agrave; la prime elle-m&ecirc;me, cette taxe ne peut pas &ecirc;tre financ&eacute;e dans le pr&ecirc;t.</li>
      </ul>
      <p>
        Comparez aussi avec le march&eacute; voisin du <InternalLink slug="hypotheque-manitoba-immigrants-winnipeg">Manitoba</InternalLink> et celui de l&rsquo;<InternalLink slug="hypotheque-alberta-immigrants-calgary-edmonton">Alberta</InternalLink> pour situer la Saskatchewan parmi les options les plus abordables du pays.
      </p>
      <p>
        Sources officielles&nbsp;: <a href="https://www.saskatchewan.ca/immigration" target="_blank" rel="noopener noreferrer">Gouvernement de la Saskatchewan &mdash; Immigration</a>, <a href="https://isc.ca" target="_blank" rel="noopener noreferrer">Information Services Corporation (ISC) &mdash; Frais de transfert de titre</a> et <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer">SCHL</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 54: NOUVELLE-ÉCOSSE / CANADA ATLANTIQUE
  // ====================================================
  "hypotheque-nouvelle-ecosse-immigrants-halifax-atlantique": (
    <>
      <p>
        Halifax gagne en popularit&eacute; chez les nouveaux arrivants, mais c&rsquo;est tout le Canada atlantique &mdash; Nouveau-Brunswick, &Icirc;le-du-Prince-&Eacute;douard et Terre-Neuve-et-Labrador inclus &mdash; qui combine des prix d&rsquo;achat parmi les plus bas &agrave; l&rsquo;est de Winnipeg avec l&rsquo;un des programmes d&rsquo;immigration r&eacute;gionaux les plus actifs du pays&nbsp;: le <strong>Programme d&rsquo;immigration au Canada atlantique (PICA)</strong>. Voici ce qu&rsquo;un immigrant doit savoir avant d&rsquo;acheter &agrave; Halifax, Moncton, St. John&rsquo;s ou ailleurs dans la r&eacute;gion.
      </p>

      <h2>Trois march&eacute;s atlantiques, un seul budget serr&eacute;</h2>
      <p>
        Halifax reste la ville la plus ch&egrave;re de la r&eacute;gion, mais demeure nettement plus abordable que Toronto ou Vancouver. Moncton et St. John&rsquo;s offrent des prix encore plus bas, avec des mises de fonds minimales beaucoup plus accessibles pour un nouvel arrivant.
      </p>
      <table>
        <thead>
          <tr>
            <th>Ville</th>
            <th>Prix moyen approximatif</th>
            <th>Mise de fonds 5&nbsp;%</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Halifax (N.-&Eacute;.)</strong></td>
            <td>~560&nbsp;000&nbsp;$ &agrave; 580&nbsp;000&nbsp;$</td>
            <td>~28&nbsp;000&nbsp;$ &agrave; 29&nbsp;000&nbsp;$</td>
          </tr>
          <tr>
            <td><strong>Moncton (N.-B.)</strong></td>
            <td>~400&nbsp;000&nbsp;$ &agrave; 410&nbsp;000&nbsp;$</td>
            <td>~20&nbsp;000&nbsp;$ &agrave; 20&nbsp;500&nbsp;$</td>
          </tr>
          <tr>
            <td><strong>St. John&rsquo;s (T.-N.-L.)</strong></td>
            <td>~395&nbsp;000&nbsp;$ &agrave; 405&nbsp;000&nbsp;$</td>
            <td>~19&nbsp;750&nbsp;$ &agrave; 20&nbsp;250&nbsp;$</td>
          </tr>
        </tbody>
      </table>
      <p>
        &Agrave; titre de comparaison, la m&ecirc;me mise de fonds de 5&nbsp;% sur un condo torontois moyen d&eacute;passe souvent 30&nbsp;000&nbsp;$, avec des mensualit&eacute;s bien plus &eacute;lev&eacute;es qu&rsquo;&agrave; Moncton ou St. John&rsquo;s. Pour un nouvel arrivant avec des &eacute;conomies limit&eacute;es, cet &eacute;cart peut faire la diff&eacute;rence entre acheter d&egrave;s l&rsquo;arriv&eacute;e ou louer plusieurs ann&eacute;es de plus.
      </p>

      <WizardCta />

      <h2>Le Programme d&rsquo;immigration au Canada atlantique (PICA)</h2>
      <p>
        Le <a href="https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/immigration-atlantique.html" target="_blank" rel="noopener noreferrer">Programme d&rsquo;immigration au Canada atlantique</a> (PICA, ou Atlantic Immigration Program en anglais) est devenu permanent et vise environ <strong>4&nbsp;000 nouveaux r&eacute;sidents permanents par ann&eacute;e</strong> selon le Plan des niveaux d&rsquo;immigration 2026-2028, avec une priorit&eacute; accord&eacute;e aux secteurs de la sant&eacute;, des m&eacute;tiers sp&eacute;cialis&eacute;s, de la construction et aux candidats francophones. Contrairement &agrave; un programme provincial classique, le PICA repose enti&egrave;rement sur un <strong>employeur d&eacute;sign&eacute;</strong>&nbsp;: aucune candidature n&rsquo;est possible sans offre d&rsquo;emploi valide d&rsquo;une entreprise accr&eacute;dit&eacute;e dans l&rsquo;une des quatre provinces atlantiques.
      </p>
      <ul>
        <li><strong>Volet travailleur qualifi&eacute;</strong> &mdash; pour les candidats ayant une exp&eacute;rience de travail pertinente et une offre d&rsquo;un employeur d&eacute;sign&eacute;.</li>
        <li><strong>Volet dipl&ocirc;m&eacute; international</strong> &mdash; pour les personnes ayant termin&eacute; un programme d&rsquo;&eacute;tudes d&rsquo;au moins deux ans dans un &eacute;tablissement postsecondaire atlantique.</li>
      </ul>
      <p>
        Un point important pour planifier votre dossier hypoth&eacute;caire&nbsp;: les d&eacute;lais de traitement du PICA se sont consid&eacute;rablement allong&eacute;s ces derniers mois, IRCC affichant un d&eacute;lai m&eacute;dian de plusieurs dizaines de mois pour la r&eacute;sidence permanente. Concr&egrave;tement, la majorit&eacute; des acheteurs arrivent avec un permis de travail temporaire li&eacute; &agrave; leur offre d&rsquo;emploi bien avant d&rsquo;obtenir leur statut de r&eacute;sident permanent &mdash; consultez notre guide sur l&rsquo;<InternalLink slug="hypotheque-travailleur-temporaire-5pourcent">hypoth&egrave;que avec permis de travail temporaire</InternalLink> pour savoir comment b&acirc;tir un dossier solide d&egrave;s maintenant, sans attendre la RP. Une nomination ou une offre valid&eacute;e sous le PICA renforce la stabilit&eacute; per&ccedil;ue du dossier, mais ne remplace pas les crit&egrave;res financiers habituels des pr&ecirc;teurs (revenu, cr&eacute;dit, mise de fonds) &mdash; voyez ce qui change vraiment au <InternalLink slug="hypotheque-nouveau-resident-permanent-guide-complet">passage au statut de r&eacute;sident permanent</InternalLink>.
      </p>

      <h2>La taxe de transfert de propri&eacute;t&eacute;&nbsp;: municipale, et provinciale pour les non-r&eacute;sidents</h2>
      <p>
        En Nouvelle-&Eacute;cosse, les frais de transfert varient selon deux paliers bien distincts&nbsp;:
      </p>
      <ul>
        <li><strong>Taxe municipale de transfert (Deed Transfer Tax) :</strong> per&ccedil;ue par chaque municipalit&eacute; et g&eacute;n&eacute;ralement comprise entre 0,5&nbsp;% et 1,5&nbsp;% de la valeur d&rsquo;achat &mdash; par exemple 1,5&nbsp;% dans la municipalit&eacute; r&eacute;gionale d&rsquo;Halifax.</li>
        <li><strong>Taxe provinciale de transfert pour non-r&eacute;sidents :</strong> une taxe distincte de <strong>10&nbsp;%</strong> de la valeur de la propri&eacute;t&eacute; (port&eacute;e de 5&nbsp;% &agrave; 10&nbsp;% en avril 2025), applicable aux acheteurs d&rsquo;un immeuble r&eacute;sidentiel de trois logements ou moins qui ne sont <strong>pas ordinairement r&eacute;sidents</strong> de la Nouvelle-&Eacute;cosse au moment de l&rsquo;achat.</li>
      </ul>
      <p>
        Ce dernier point m&eacute;rite d&rsquo;&ecirc;tre clarifi&eacute;&nbsp;: cette taxe cible les acheteurs qui n&rsquo;ont pas l&rsquo;intention de s&rsquo;&eacute;tablir dans la province (r&eacute;sidences secondaires, investissement &agrave; distance), pas les immigrants qui d&eacute;m&eacute;nagent r&eacute;ellement pour y vivre. Depuis des changements annonc&eacute;s en ao&ucirc;t 2026, le gouvernement provincial a <strong>assoupli les r&egrave;gles pour les nouveaux arrivants</strong>&nbsp;: le d&eacute;lai pour fournir une preuve de r&eacute;sidence et &ecirc;tre exempt&eacute; de la taxe est pass&eacute; de 6 mois &agrave; <strong>1 an</strong> apr&egrave;s la transaction, et le d&eacute;lai pour demander un remboursement est pass&eacute; de 1 &agrave; <strong>2 ans</strong>. Concr&egrave;tement, un immigrant qui ach&egrave;te en pr&eacute;vision de son d&eacute;m&eacute;nagement dispose maintenant de beaucoup plus de temps pour prouver son &eacute;tablissement r&eacute;el dans la province et &eacute;viter cette taxe &mdash; ou en obtenir le remboursement si elle a &eacute;t&eacute; pay&eacute;e par pr&eacute;caution.
      </p>
      <p>
        Cette taxe provinciale est distincte de l&rsquo;<InternalLink slug="hypotheque-taxe-acheteur-etranger-exemption">interdiction f&eacute;d&eacute;rale d&rsquo;achat pour non-Canadiens</InternalLink>, qui s&rsquo;applique &agrave; l&rsquo;ensemble du pays selon un crit&egrave;re de citoyennet&eacute;/statut plut&ocirc;t que de r&eacute;sidence provinciale. Les deux r&eacute;gimes peuvent s&rsquo;appliquer simultan&eacute;ment&nbsp;: consultez notre guide sur la <InternalLink slug="revision-interdiction-achat-non-canadien-2027-nouvelles-regles">r&eacute;vision 2026 de l&rsquo;interdiction f&eacute;d&eacute;rale</InternalLink> pour voir qui est exempt&eacute; selon votre statut d&rsquo;immigration.
      </p>

      <WizardCta variant="dark" />

      <h2>Programmes f&eacute;d&eacute;raux qui s&rsquo;appliquent aussi au Canada atlantique</h2>
      <p>
        Les incitatifs f&eacute;d&eacute;raux s&rsquo;appliquent int&eacute;gralement dans les quatre provinces atlantiques, comme partout ailleurs au pays&nbsp;: le <InternalLink slug="hypotheque-reer-rap-immigrant-premier-achat">R&eacute;gime d&rsquo;accession &agrave; la propri&eacute;t&eacute; (RAP) et le CELIAPP</InternalLink>, le <InternalLink slug="programme-schl-nouveaux-arrivants-guide-complet">programme SCHL Nouveaux Arrivants</InternalLink> pour les immigrants au Canada depuis cinq ans ou moins sans historique de cr&eacute;dit canadien &eacute;tabli, et le nouveau <InternalLink slug="rabais-tps-premier-acheteur-maison-neuve-2026-immigrant">rabais f&eacute;d&eacute;ral sur la TPS/TVH pour premiers acheteurs de maisons neuves</InternalLink>. Ce dernier compte particuli&egrave;rement en Nouvelle-&Eacute;cosse, o&ugrave; la TVH atteint <strong>15&nbsp;%</strong> &mdash; l&rsquo;&eacute;limination de la portion f&eacute;d&eacute;rale sur une maison neuve de moins de 1&nbsp;000&nbsp;000&nbsp;$ repr&eacute;sente une &eacute;conomie substantielle, cumulable avec le rabais provincial pour premiers acheteurs sur les maisons neuves (jusqu&rsquo;&agrave; 3&nbsp;000&nbsp;$).
      </p>

      <h2>&Agrave; retenir avant d&rsquo;acheter au Canada atlantique</h2>
      <ul>
        <li><strong>March&eacute;s parmi les plus abordables &agrave; l&rsquo;est du pays</strong> &mdash; une mise de fonds de 5&nbsp;% reste accessible m&ecirc;me &agrave; Halifax, et encore plus &agrave; Moncton ou St. John&rsquo;s.</li>
        <li><strong>Le PICA d&eacute;pend d&rsquo;une offre d&rsquo;emploi</strong> &mdash; pr&eacute;voyez d&rsquo;acheter comme travailleur temporaire avant d&rsquo;obtenir la RP, vu l&rsquo;allongement des d&eacute;lais de traitement.</li>
        <li><strong>Confirmez votre statut de r&eacute;sident</strong> aupr&egrave;s de votre notaire ou avocat avant la cl&ocirc;ture pour &eacute;viter la taxe provinciale de 10&nbsp;% sur les non-r&eacute;sidents &mdash; le nouveau d&eacute;lai d&rsquo;un an pour prouver votre &eacute;tablissement r&eacute;el vous prot&egrave;ge davantage qu&rsquo;avant.</li>
        <li><strong>Moins de succursales sp&eacute;cialis&eacute;es &laquo;&nbsp;nouveaux arrivants&nbsp;&raquo;</strong> dans les march&eacute;s secondaires &mdash; un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire</InternalLink> ind&eacute;pendant permet souvent de comparer davantage d&rsquo;options qu&rsquo;en succursale.</li>
      </ul>
      <p>
        Comparez aussi avec d&rsquo;autres march&eacute;s abordables dot&eacute;s de programmes provinciaux actifs, comme la <InternalLink slug="hypotheque-saskatchewan-immigrants-regina-saskatoon">Saskatchewan</InternalLink> et le <InternalLink slug="hypotheque-manitoba-immigrants-winnipeg">Manitoba</InternalLink>, pour situer le Canada atlantique parmi vos options.
      </p>
      <p>
        Sources officielles&nbsp;: <a href="https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/immigration-atlantique.html" target="_blank" rel="noopener noreferrer">IRCC &mdash; Programme d&rsquo;immigration au Canada atlantique</a>, <a href="https://www.novascotia.ca/finance/en/home/taxation/tax101/non-resident-deed-transfer-tax.html" target="_blank" rel="noopener noreferrer">Gouvernement de la Nouvelle-&Eacute;cosse &mdash; Taxe de transfert pour non-r&eacute;sidents</a> et <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer">SCHL</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  // ====================================================
  // ARTICLE 55: OFFRE D'ACHAT, CONDITIONS ET INSPECTION
  // ====================================================
  "offre-achat-conditions-inspection-preachat-immigrant": (
    <>
      <p>
        Vous avez votre <InternalLink slug="preapprobation-hypotheque-immigrant">pr&eacute;approbation hypoth&eacute;caire</InternalLink> et vous avez rep&eacute;r&eacute; une propri&eacute;t&eacute; : reste l&rsquo;&eacute;tape o&ugrave; les nouveaux arrivants commettent le plus d&rsquo;erreurs co&ucirc;teuses, l&rsquo;<strong>offre d&rsquo;achat</strong>. Dans un march&eacute; que vous connaissez encore mal, ce document engage votre d&eacute;p&ocirc;t et fixe vos protections. Voici comment le lire, le r&eacute;diger et le n&eacute;gocier.
      </p>

      <h2>Ce qu&rsquo;est une offre d&rsquo;achat (et ce qu&rsquo;elle engage)</h2>
      <p>
        Une offre d&rsquo;achat est un contrat &eacute;crit dans lequel vous proposez un prix, une date de prise de possession et des conditions. Une fois accept&eacute;e sans modification par le vendeur, elle devient <strong>juridiquement contraignante</strong> : si vous vous retirez sans qu&rsquo;une condition le permette, vous risquez de perdre votre d&eacute;p&ocirc;t, voire d&rsquo;&ecirc;tre poursuivi.
      </p>
      <ul>
        <li><strong>Hors Qu&eacute;bec :</strong> on parle d&rsquo;<em>offer to purchase</em> ou d&rsquo;<em>agreement of purchase and sale</em>, habituellement r&eacute;dig&eacute; par votre courtier immobilier sur un formulaire standardis&eacute; de l&rsquo;association immobili&egrave;re provinciale.</li>
        <li><strong>Au Qu&eacute;bec :</strong> le document s&rsquo;appelle la <strong>promesse d&rsquo;achat</strong>, ses formulaires sont encadr&eacute;s par l&rsquo;OACIQ, et elle prend effet d&egrave;s son acceptation par le vendeur, m&ecirc;me avant la signature chez le notaire.</li>
      </ul>
      <p>
        Faites-vous expliquer chaque clause avant de signer, dans la langue o&ugrave; vous la comprenez le mieux. Un courtier immobilier a l&rsquo;obligation de vous conseiller, et vous pouvez faire relire l&rsquo;offre par un avocat ou un notaire avant de la soumettre.
      </p>

      <h2>Les &eacute;l&eacute;ments essentiels d&rsquo;une offre solide</h2>
      <table>
        <thead>
          <tr>
            <th>&Eacute;l&eacute;ment</th>
            <th>&Agrave; v&eacute;rifier</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Prix</strong></td>
            <td>Coh&eacute;rent avec les ventes comparables r&eacute;centes de votre courtier, pas seulement avec le prix demand&eacute;.</td>
          </tr>
          <tr>
            <td><strong>D&eacute;p&ocirc;t</strong></td>
            <td>Montant, d&eacute;lai de versement et fiducie qui le d&eacute;tient. Il s&rsquo;impute ensuite sur votre mise de fonds.</td>
          </tr>
          <tr>
            <td><strong>Dates</strong></td>
            <td>Date de cl&ocirc;ture et de prise de possession r&eacute;alistes, compatibles avec le d&eacute;lai de votre pr&ecirc;teur.</td>
          </tr>
          <tr>
            <td><strong>Inclusions et exclusions</strong></td>
            <td>&Eacute;lectrom&eacute;nagers, luminaires, chauffe-eau lou&eacute; ou non : tout ce qui n&rsquo;est pas &eacute;crit peut &ecirc;tre retir&eacute;.</td>
          </tr>
          <tr>
            <td><strong>Conditions</strong></td>
            <td>Financement, inspection, documents du vendeur, assurance. Chacune a une &eacute;ch&eacute;ance pr&eacute;cise.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le d&eacute;p&ocirc;t doit provenir de fonds que vous pouvez documenter. Si votre argent vient de l&rsquo;&eacute;tranger, anticipez les d&eacute;lais &mdash; voyez notre guide sur le <InternalLink slug="transferer-mise-de-fonds-etranger-canada">transfert de la mise de fonds vers le Canada</InternalLink> avant de fixer l&rsquo;&eacute;ch&eacute;ance de versement.
      </p>

      <WizardCta />

      <h2>La condition de financement : votre filet de s&eacute;curit&eacute;</h2>
      <p>
        La <strong>condition de financement</strong> stipule que l&rsquo;offre est valide seulement si vous obtenez votre hypoth&egrave;que selon des modalit&eacute;s d&eacute;finies. Elle est particuli&egrave;rement importante pour un immigrant, dont le dossier (statut temporaire, cr&eacute;dit r&eacute;cent, revenus &agrave; documenter) peut demander une r&eacute;vision approfondie du pr&ecirc;teur.
      </p>
      <ul>
        <li><strong>Une pr&eacute;approbation n&rsquo;est pas une approbation finale.</strong> Le pr&ecirc;teur doit encore valider la propri&eacute;t&eacute; (&eacute;valuation) et l&rsquo;ensemble de vos documents.</li>
        <li><strong>Pr&eacute;voyez un d&eacute;lai r&eacute;aliste</strong> pour la condition, souvent de quelques jours &agrave; deux semaines selon le march&eacute; et le type de dossier. Un d&eacute;lai trop court est un risque pour vous, pas pour le vendeur.</li>
        <li><strong>Pour un bien assur&eacute; par la SCHL</strong> (mise de fonds inf&eacute;rieure &agrave; 20&nbsp;%), l&rsquo;assureur intervient aussi dans l&rsquo;approbation &mdash; voyez notre guide sur l&rsquo;<InternalLink slug="assurance-hypothecaire-schl-primes-guide-2026">assurance hypoth&eacute;caire et ses primes</InternalLink>.</li>
        <li><strong>Renoncer &agrave; cette condition</strong> pour rendre votre offre plus attrayante dans un march&eacute; comp&eacute;titif est une strat&eacute;gie risqu&eacute;e. Si vous ne pouvez plus obtenir le financement, votre d&eacute;p&ocirc;t est en jeu.</li>
      </ul>
      <p>
        Une fois l&rsquo;offre accept&eacute;e, la suite du processus &mdash; d&eacute;lais du pr&ecirc;teur, avocat ou notaire, cl&ocirc;ture &mdash; est d&eacute;taill&eacute;e dans notre article sur le <InternalLink slug="hypotheque-timeline-fermeture-immigrant">calendrier de fermeture d&rsquo;une hypoth&egrave;que</InternalLink>.
      </p>

      <h2>L&rsquo;inspection pr&eacute;achat : ne la sautez pas</h2>
      <p>
        Les crit&egrave;res de construction, de chauffage, de plomberie et d&rsquo;isolation diff&egrave;rent parfois beaucoup de ce que vous connaissez dans votre pays d&rsquo;origine. Une <strong>inspection pr&eacute;achat</strong> par un inspecteur ind&eacute;pendant co&ucirc;te g&eacute;n&eacute;ralement quelques centaines de dollars, soit une fraction infime du prix d&rsquo;une r&eacute;paration majeure d&eacute;couverte apr&egrave;s la vente. Elle fait partie des <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">frais &agrave; pr&eacute;voir lors de l&rsquo;achat</InternalLink>.
      </p>
      <ul>
        <li><strong>Choisissez votre propre inspecteur</strong>, membre d&rsquo;une association professionnelle reconnue dans votre province, jamais celui recommand&eacute; par le vendeur.</li>
        <li><strong>Assistez &agrave; l&rsquo;inspection</strong> si possible : c&rsquo;est le meilleur moment pour poser des questions sur la toiture, la fondation, l&rsquo;&eacute;lectricit&eacute;, la plomberie et le chauffage.</li>
        <li><strong>Points de vigilance courants :</strong> infiltrations d&rsquo;eau au sous-sol, &acirc;ge de la toiture et de la fournaise, filage d&rsquo;aluminium ou panneau &eacute;lectrique d&eacute;suet dans les maisons plus anciennes, isolation insuffisante.</li>
        <li><strong>Pour un condo</strong>, l&rsquo;inspection de l&rsquo;unit&eacute; ne suffit pas : demandez et faites relire les documents de la copropri&eacute;t&eacute; (fonds de pr&eacute;voyance, proc&egrave;s-verbaux, hausses de charges pr&eacute;vues). Voyez aussi notre comparatif <InternalLink slug="hypotheque-maison-vs-condo-immigrant">maison ou condo pour un immigrant</InternalLink>.</li>
      </ul>
      <p>
        Le rapport peut servir &agrave; ren&eacute;gocier le prix, &agrave; exiger des r&eacute;parations avant la cl&ocirc;ture ou, si les d&eacute;fauts sont graves, &agrave; vous retirer de la transaction sans p&eacute;nalit&eacute; &mdash; &agrave; condition que l&rsquo;offre comporte une condition d&rsquo;inspection avec une &eacute;ch&eacute;ance suffisante.
      </p>

      <WizardCta variant="dark" />

      <h2>Erreurs fr&eacute;quentes des nouveaux arrivants</h2>
      <ul>
        <li><strong>Signer sans comprendre la langue du contrat.</strong> Demandez une explication d&eacute;taill&eacute;e ou une r&eacute;vision juridique avant d&rsquo;apposer votre signature.</li>
        <li><strong>Offrir un d&eacute;p&ocirc;t trop &eacute;lev&eacute; ou verser des fonds hors fiducie</strong> : le d&eacute;p&ocirc;t doit &ecirc;tre d&eacute;tenu selon les r&egrave;gles de la province.</li>
        <li><strong>Oublier les frais de cl&ocirc;ture</strong> (droits de mutation, notaire ou avocat, ajustements de taxes) &mdash; comparez-les selon votre province dans notre guide sur les <InternalLink slug="droits-mutation-immobiliere-province-rabais-premier-acheteur">droits de mutation immobili&egrave;re</InternalLink>.</li>
        <li><strong>N&eacute;gliger votre statut de r&eacute;sidence.</strong> Selon votre statut, l&rsquo;<InternalLink slug="hypotheque-taxe-acheteur-etranger-exemption">interdiction d&rsquo;achat pour non-Canadiens</InternalLink> peut s&rsquo;appliquer : v&eacute;rifiez votre exemption avant de d&eacute;poser une offre, pas apr&egrave;s.</li>
        <li><strong>Modifier votre situation financi&egrave;re</strong> (nouvelle carte de cr&eacute;dit, achat d&rsquo;un v&eacute;hicule, changement d&rsquo;emploi) entre l&rsquo;offre et la cl&ocirc;ture, ce qui peut faire &eacute;chouer l&rsquo;approbation finale.</li>
      </ul>

      <h2>&Agrave; retenir</h2>
      <ul>
        <li>Une offre accept&eacute;e est un contrat : chaque clause compte, surtout si le fran&ccedil;ais ou l&rsquo;anglais n&rsquo;est pas votre langue premi&egrave;re.</li>
        <li>Gardez la condition de financement et la condition d&rsquo;inspection, avec des d&eacute;lais r&eacute;alistes.</li>
        <li>Faites inspecter la propri&eacute;t&eacute; par un professionnel ind&eacute;pendant que vous choisissez vous-m&ecirc;me.</li>
        <li>Coordonnez d&egrave;s le d&eacute;but votre courtier immobilier, votre <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire</InternalLink> et votre notaire ou avocat.</li>
      </ul>
      <p>
        Sources officielles&nbsp;: <a href="https://www.oaciq.com" target="_blank" rel="noopener noreferrer">OACIQ</a> (Qu&eacute;bec), <a href="https://www.fcac-acfc.gc.ca/fr/consommateurs/hypotheques" target="_blank" rel="noopener noreferrer">Agence de la consommation en mati&egrave;re financi&egrave;re du Canada &mdash; Hypoth&egrave;ques</a> et <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer">SCHL</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "preteurs-alternatifs-b-lenders-prives-immigrant-guide": (
    <>
      <p>
        Les grandes banques disent non, ou exigent des preuves que vous ne pouvez pas encore fournir : revenus de travail autonome difficiles &agrave; documenter, cr&eacute;dit canadien trop r&eacute;cent, statut temporaire, ant&eacute;c&eacute;dents de paiement en retard. Il existe alors une deuxi&egrave;me voie, celle des <strong>pr&ecirc;teurs alternatifs</strong> et des <strong>pr&ecirc;teurs priv&eacute;s</strong>. Elle peut d&eacute;bloquer un achat, mais elle co&ucirc;te plus cher et demande un plan de sortie. Voici comment la comparer honn&ecirc;tement.
      </p>

      <h2>Banque, pr&ecirc;teur B, pr&ecirc;teur priv&eacute; : trois niveaux distincts</h2>
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Profil typique</th>
            <th>Co&ucirc;t relatif</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Banque / pr&ecirc;teur A</strong></td>
            <td>Revenus et cr&eacute;dit faciles &agrave; v&eacute;rifier, dossier standard.</td>
            <td>Taux les plus bas du march&eacute;.</td>
          </tr>
          <tr>
            <td><strong>Pr&ecirc;teur alternatif (B)</strong></td>
            <td>Revenus atypiques, cr&eacute;dit imparfait ou r&eacute;cent, dossier hors normes bancaires mais solide dans l&rsquo;ensemble.</td>
            <td>Taux g&eacute;n&eacute;ralement plus &eacute;lev&eacute;s d&rsquo;un ou deux points de pourcentage, plus des frais de pr&ecirc;teur.</td>
          </tr>
          <tr>
            <td><strong>Pr&ecirc;teur priv&eacute;</strong></td>
            <td>Cas urgent ou tr&egrave;s complexe, cr&eacute;dit s&eacute;v&egrave;rement atteint, financement de court terme.</td>
            <td>Taux nettement plus &eacute;lev&eacute;s, frais d&rsquo;&eacute;tablissement, terme court.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les montants exacts changent selon le march&eacute; et le dossier : demandez toujours une soumission &eacute;crite, avec le taux, les frais et le co&ucirc;t total sur la dur&eacute;e du terme. Pour comparer les circuits d&rsquo;acc&egrave;s, voyez notre article <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire ou banque</InternalLink> : les pr&ecirc;teurs alternatifs passent presque toujours par un courtier.
      </p>

      <h2>Quand un pr&ecirc;teur alternatif a du sens pour un immigrant</h2>
      <ul>
        <li><strong>Revenus de travail autonome ou de multiples sources</strong> que la banque ne reconnait pas pleinement &mdash; voyez notre guide pour le <InternalLink slug="hypotheque-travailleur-autonome-freelance">travailleur autonome et freelance</InternalLink>.</li>
        <li><strong>Cr&eacute;dit canadien tr&egrave;s r&eacute;cent ou endommag&eacute;</strong> par des retards de paiement ou une proc&eacute;dure d&rsquo;insolvabilit&eacute; : le pr&ecirc;teur B regarde l&rsquo;ensemble du dossier plut&ocirc;t qu&rsquo;un pointage seul. Consultez notre guide sur l&rsquo;<InternalLink slug="hypotheque-apres-faillite-mauvais-credit-immigrant">hypoth&egrave;que apr&egrave;s faillite ou avec mauvais cr&eacute;dit</InternalLink>.</li>
        <li><strong>Mise de fonds importante mais d&eacute;lais serr&eacute;s</strong> : un pr&ecirc;teur priv&eacute; peut parfois conclure plus vite qu&rsquo;une banque, par exemple pour un d&eacute;lai de cl&ocirc;ture d&eacute;j&agrave; fix&eacute;.</li>
        <li><strong>Refus bancaire sur un seul crit&egrave;re</strong> (ratio d&rsquo;endettement l&eacute;g&egrave;rement trop &eacute;lev&eacute;, anciennet&eacute; d&rsquo;emploi) alors que le reste du dossier est solide.</li>
      </ul>
      <p>
        &Agrave; l&rsquo;inverse, si votre refus vient simplement d&rsquo;un dossier incomplet ou d&rsquo;un manque de pr&eacute;paration, corrigez d&rsquo;abord le dossier : c&rsquo;est presque toujours moins cher que de payer une prime de risque.
      </p>

      <WizardCta />

      <h2>Ce que &ccedil;a co&ucirc;te vraiment</h2>
      <p>
        Le taux n&rsquo;est qu&rsquo;une partie de la facture. Avant de comparer, additionnez tous les postes :
      </p>
      <ul>
        <li><strong>Frais de pr&ecirc;teur ou d&rsquo;&eacute;tablissement</strong>, souvent calcul&eacute;s en pourcentage du pr&ecirc;t et d&eacute;duits des fonds d&eacute;caiss&eacute;s.</li>
        <li><strong>Frais de courtage</strong>, parfois pay&eacute;s par le pr&ecirc;teur, parfois par vous : exigez qu&rsquo;ils soient divulgu&eacute;s par &eacute;crit.</li>
        <li><strong>Frais juridiques et d&rsquo;&eacute;valuation</strong>, g&eacute;n&eacute;ralement plus &eacute;lev&eacute;s qu&rsquo;avec une banque. Comparez avec les autres <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">frais &agrave; pr&eacute;voir &agrave; l&rsquo;achat</InternalLink>.</li>
        <li><strong>P&eacute;nalit&eacute;s de remboursement anticip&eacute;</strong> et frais de renouvellement ou de prolongation si votre sortie prend plus de temps que pr&eacute;vu.</li>
      </ul>
      <p>
        Un pr&ecirc;t priv&eacute; n&rsquo;est en g&eacute;n&eacute;ral pas assur&eacute; par la SCHL : attendez-vous &agrave; une mise de fonds plus &eacute;lev&eacute;e que le minimum de 5&nbsp;% d&rsquo;un pr&ecirc;t assur&eacute;. Pour comprendre cette diff&eacute;rence, lisez notre guide sur l&rsquo;<InternalLink slug="assurance-hypothecaire-schl-primes-guide-2026">assurance hypoth&eacute;caire et ses primes</InternalLink>. Les pr&ecirc;teurs B et priv&eacute;s sont aussi moins souples sur le <InternalLink slug="stress-test-hypothecaire-canada-immigrant-guide">test de r&eacute;sistance</InternalLink> dans certains cas, mais cela ne remplace pas votre propre calcul de capacit&eacute; de paiement.
      </p>

      <h2>Le plan de sortie : la vraie condition de r&eacute;ussite</h2>
      <p>
        Un pr&ecirc;t alternatif est con&ccedil;u comme un <strong>pont</strong>, pas comme une solution permanente. Les termes sont souvent courts, de six mois &agrave; quelques ann&eacute;es. Sans plan de sortie, le renouvellement se fait &agrave; des conditions que le pr&ecirc;teur choisit.
      </p>
      <ol>
        <li><strong>Fixez l&rsquo;objectif de retour vers une banque</strong> d&egrave;s le premier jour : date vis&eacute;e, crit&egrave;res &agrave; remplir (anciennet&eacute; d&rsquo;emploi, deux ans de d&eacute;clarations de revenus, cr&eacute;dit r&eacute;tabli).</li>
        <li><strong>Reconstruisez votre dossier de cr&eacute;dit</strong> pendant le terme, en suivant notre guide pour <InternalLink slug="construire-credit-canadien-6-mois-immigrant">construire votre cr&eacute;dit canadien</InternalLink> et en surveillant vos <InternalLink slug="rapport-credit-equifax-transunion-immigrant-canada">rapports Equifax et TransUnion</InternalLink>.</li>
        <li><strong>Pr&eacute;voyez le renouvellement</strong> : v&eacute;rifiez la p&eacute;nalit&eacute; de sortie et la possibilit&eacute; de refinancer. Notre article sur le <InternalLink slug="hypotheque-refinancement-renouvellement-immigrant">refinancement et le renouvellement</InternalLink> d&eacute;taille la d&eacute;marche.</li>
        <li><strong>Gardez une r&eacute;serve</strong> pour couvrir quelques mois de paiements plus &eacute;lev&eacute;s si le refinancement tarde.</li>
      </ol>

      <WizardCta variant="dark" />

      <h2>Pr&eacute;cautions avant de signer</h2>
      <ul>
        <li><strong>Passez par un courtier hypoth&eacute;caire</strong> titulaire d&rsquo;un permis dans votre province, et v&eacute;rifiez-le aupr&egrave;s de l&rsquo;organisme de r&eacute;glementation provincial.</li>
        <li><strong>Ne versez jamais de frais &agrave; l&rsquo;avance</strong> &agrave; un intervenant qui garantit une approbation sans examiner votre dossier : c&rsquo;est un signal d&rsquo;alerte courant de fraude.</li>
        <li><strong>Faites relire le contrat par un avocat ou un notaire</strong> ind&eacute;pendant, dans la langue que vous ma&icirc;trisez le mieux, surtout les clauses de d&eacute;faut, de p&eacute;nalit&eacute; et de renouvellement.</li>
        <li><strong>Calculez le co&ucirc;t total</strong> (int&eacute;r&ecirc;ts + frais) sur la dur&eacute;e r&eacute;elle pr&eacute;vue, pas seulement le paiement mensuel.</li>
        <li><strong>Comparez au moins deux soumissions</strong>, y compris une option bancaire si votre dossier peut devenir admissible dans quelques mois.</li>
      </ul>

      <h2>&Agrave; retenir</h2>
      <ul>
        <li>Les pr&ecirc;teurs B et priv&eacute;s servent les dossiers que les banques ne peuvent pas traiter, au prix d&rsquo;un co&ucirc;t plus &eacute;lev&eacute;.</li>
        <li>Additionnez taux, frais, p&eacute;nalit&eacute;s et frais juridiques avant de comparer.</li>
        <li>Pensez le pr&ecirc;t comme une &eacute;tape : sans plan de sortie, le co&ucirc;t s&rsquo;accumule.</li>
        <li>Un courtier agr&eacute;&eacute; et une relecture juridique ind&eacute;pendante sont vos meilleures protections.</li>
      </ul>
      <p>
        Sources officielles&nbsp;: <a href="https://www.fcac-acfc.gc.ca/fr/consommateurs/hypotheques" target="_blank" rel="noopener noreferrer">Agence de la consommation en mati&egrave;re financi&egrave;re du Canada &mdash; Hypoth&egrave;ques</a>, <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer">SCHL</a> et <a href="https://www.bankofcanada.ca/rates/" target="_blank" rel="noopener noreferrer">Banque du Canada &mdash; Taux</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "notaire-vs-avocat-cloture-immobiliere-immigrant-guide": (
    <>
      <p>
        &Agrave; la fin de votre processus d&rsquo;achat, un professionnel du droit prend en charge le transfert de propri&eacute;t&eacute; et l&rsquo;inscription de votre hypoth&egrave;que. Selon la province, ce sera un <strong>notaire</strong> ou un <strong>avocat</strong> &mdash; et pour un nouvel arrivant, la diff&eacute;rence de r&ocirc;le prend plusieurs formes inattendues. Voici comment s&rsquo;y retrouver, quoi demander et quels pi&egrave;ges &eacute;viter.
      </p>

      <h2>Notaire ou avocat : qui fait quoi selon la province</h2>
      <table>
        <thead>
          <tr>
            <th>Province</th>
            <th>Qui conclut la transaction</th>
            <th>Particularit&eacute;</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Qu&eacute;bec</strong></td>
            <td>Notaire</td>
            <td>L&rsquo;acte de vente et l&rsquo;acte d&rsquo;hypoth&egrave;que sont sign&eacute;s devant notaire. Le notaire est un juriste impartial qui conseille les deux parties.</td>
          </tr>
          <tr>
            <td><strong>Ontario et la plupart des autres provinces</strong></td>
            <td>Avocat</td>
            <td>L&rsquo;avocat repr&eacute;sente vos int&eacute;r&ecirc;ts et, tr&egrave;s souvent, ceux du pr&ecirc;teur aussi.</td>
          </tr>
          <tr>
            <td><strong>Colombie-Britannique</strong></td>
            <td>Notaire public ou avocat</td>
            <td>Les deux professions peuvent conclure un transfert r&eacute;sidentiel ; v&eacute;rifiez les services inclus.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les pratiques exactes varient selon le pr&ecirc;teur et le type de transaction : demandez toujours &agrave; votre courtier ou &agrave; votre pr&ecirc;teur qui est accept&eacute; pour votre dossier. Pour situer cette &eacute;tape dans le calendrier global, consultez notre <InternalLink slug="hypotheque-timeline-fermeture-immigrant">chronologie jusqu&rsquo;&agrave; la cl&ocirc;ture</InternalLink>.
      </p>

      <h2>Ce que fait concr&egrave;tement le professionnel du droit</h2>
      <ul>
        <li><strong>Recherche de titre</strong> : il v&eacute;rifie que le vendeur est bien propri&eacute;taire et que la maison n&rsquo;est pas grev&eacute;e d&rsquo;hypoth&egrave;ques, de servitudes ou de dettes impay&eacute;es.</li>
        <li><strong>Revue du contrat</strong> : promesse d&rsquo;achat, conditions et ajustements. Voyez aussi notre guide sur l&rsquo;<InternalLink slug="offre-achat-conditions-inspection-preachat-immigrant">offre d&rsquo;achat et ses conditions</InternalLink>.</li>
        <li><strong>Pr&eacute;paration et signature</strong> des actes, inscription de la vente et de l&rsquo;hypoth&egrave;que aux registres publics.</li>
        <li><strong>Gestion des fonds</strong> : il re&ccedil;oit votre mise de fonds et les fonds du pr&ecirc;teur, paie le vendeur, puis les taxes et ajustements.</li>
        <li><strong>Calcul des ajustements</strong> (taxes municipales, frais de copropri&eacute;t&eacute;) et, selon la province, des taxes de transfert &mdash; voyez notre article sur les <InternalLink slug="droits-mutation-immobiliere-province-rabais-premier-acheteur">droits de mutation et rabais premier acheteur</InternalLink>.</li>
      </ul>

      <WizardCta />

      <h2>Les points d&rsquo;attention propres aux immigrants</h2>
      <ul>
        <li><strong>Preuve de l&rsquo;origine des fonds</strong> : la loi oblige les professionnels du droit &agrave; v&eacute;rifier l&rsquo;identit&eacute; de leurs clients et &agrave; documenter la provenance de la mise de fonds. Gardez les relev&eacute;s bancaires, les preuves de vente d&rsquo;un bien &agrave; l&rsquo;&eacute;tranger et les confirmations de virement. Notre guide sur le <InternalLink slug="transferer-mise-de-fonds-etranger-canada">transfert de la mise de fonds depuis l&rsquo;&eacute;tranger</InternalLink> d&eacute;taille cette pr&eacute;paration.</li>
        <li><strong>Statut et restrictions d&rsquo;achat</strong> : le professionnel peut vous demander une preuve de statut. Si vous n&rsquo;&ecirc;tes ni citoyen ni r&eacute;sident permanent, lisez d&rsquo;abord l&rsquo;article sur l&rsquo;<InternalLink slug="interdiction-achat-non-canadien-exemptions-2027">interdiction d&rsquo;achat pour non-Canadiens et ses exemptions</InternalLink>.</li>
        <li><strong>Langue</strong> : vous pouvez demander un professionnel qui travaille dans la langue que vous ma&icirc;trisez le mieux, ou &ecirc;tre accompagn&eacute; d&rsquo;un interpr&egrave;te de confiance lors de la signature. Ne signez jamais un acte que vous ne comprenez pas.</li>
        <li><strong>NAS et identit&eacute;</strong> : pr&eacute;parez deux pi&egrave;ces d&rsquo;identit&eacute; valides et votre <InternalLink slug="numero-assurance-sociale-nas-hypotheque-immigrant">num&eacute;ro d&rsquo;assurance sociale</InternalLink> si on vous le demande.</li>
      </ul>

      <h2>Combien &ccedil;a co&ucirc;te</h2>
      <p>
        Les honoraires d&rsquo;un notaire ou d&rsquo;un avocat pour un achat r&eacute;sidentiel se chiffrent habituellement en centaines, voire en un peu plus d&rsquo;un millier de dollars, auxquels s&rsquo;ajoutent les d&eacute;bours&eacute;s (registres, recherches, certificats). Le co&ucirc;t d&eacute;pend de la province, de la complexit&eacute; du dossier et de la pr&eacute;sence d&rsquo;un pr&ecirc;t. Demandez une <strong>estimation &eacute;crite et d&eacute;taill&eacute;e</strong> avant de vous engager et ajoutez-la &agrave; votre budget de cl&ocirc;ture, avec les autres <InternalLink slug="frais-caches-achat-maison-immigrant-checklist">frais cach&eacute;s de l&rsquo;achat</InternalLink>.
      </p>
      <p>
        Dans certaines provinces, l&rsquo;<strong>assurance titres</strong> peut compl&eacute;ter ou remplacer certaines v&eacute;rifications. Demandez &agrave; votre professionnel ce qu&rsquo;elle couvre, ce qu&rsquo;elle exclut et si elle est exig&eacute;e par votre pr&ecirc;teur.
      </p>

      <h2>Comment choisir le bon professionnel</h2>
      <ol>
        <li><strong>Demandez d&rsquo;abord &agrave; votre courtier ou pr&ecirc;teur</strong> : certains imposent une liste de professionnels approuv&eacute;s. Si vous passez par un courtier, voyez notre comparatif <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier ou banque</InternalLink>.</li>
        <li><strong>V&eacute;rifiez le droit de pratique</strong> aupr&egrave;s de l&rsquo;ordre professionnel de la province (Chambre des notaires, barreau ou &eacute;quivalent).</li>
        <li><strong>Contactez-le t&ocirc;t</strong>, id&eacute;alement d&egrave;s l&rsquo;acceptation de l&rsquo;offre, pour ne pas manquer le d&eacute;lai de cl&ocirc;ture.</li>
        <li><strong>Posez vos questions sur les d&eacute;lais, les honoraires et la gestion de vos fonds</strong> avant de signer le mandat.</li>
      </ol>

      <WizardCta variant="dark" />

      <h2>Pi&egrave;ges &agrave; &eacute;viter</h2>
      <ul>
        <li>Verser des fonds &agrave; une personne qui n&rsquo;est pas v&eacute;rifiable : la fraude par courriel qui imite un professionnel est r&eacute;pandue. Confirmez toujours les coordonn&eacute;es de virement par t&eacute;l&eacute;phone aupr&egrave;s de l&rsquo;&eacute;tude.</li>
        <li>Attendre la derni&egrave;re semaine pour fournir les documents : l&rsquo;origine des fonds est souvent ce qui retarde les cl&ocirc;tures.</li>
        <li>Ne pas relire les montants finaux (ajustements, frais) avant la signature : exigez un d&eacute;compte quelques jours &agrave; l&rsquo;avance.</li>
        <li>Choisir uniquement selon le prix le plus bas sans v&eacute;rifier ce qui est inclus.</li>
      </ul>

      <h2>&Agrave; retenir</h2>
      <ul>
        <li>Au Qu&eacute;bec, c&rsquo;est un notaire ; ailleurs, le plus souvent un avocat, avec des exceptions comme la Colombie-Britannique.</li>
        <li>Pr&eacute;parez t&ocirc;t les preuves d&rsquo;identit&eacute;, de statut et d&rsquo;origine des fonds.</li>
        <li>Obtenez une estimation &eacute;crite des honoraires et des d&eacute;bours&eacute;s.</li>
        <li>Confirmez les coordonn&eacute;es de virement par t&eacute;l&eacute;phone avant d&rsquo;envoyer des fonds.</li>
      </ul>
      <p>
        Sources officielles&nbsp;: <a href="https://www.cnq.org" target="_blank" rel="noopener noreferrer">Chambre des notaires du Qu&eacute;bec</a>, <a href="https://www.fcac-acfc.gc.ca/fr/consommateurs/hypotheques" target="_blank" rel="noopener noreferrer">Agence de la consommation en mati&egrave;re financi&egrave;re du Canada</a> et <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer">SCHL</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

  "assurance-vie-hypothecaire-vs-individuelle-immigrant-guide": (
    <>
      <p>
        Au moment de signer votre hypoth&egrave;que, votre pr&ecirc;teur vous proposera presque toujours une <strong>assurance vie hypoth&eacute;caire</strong>. Pratique et rapide, elle n&rsquo;est pourtant pas la seule fa&ccedil;on de prot&eacute;ger votre famille si un d&eacute;c&egrave;s ou une maladie grave survenait. Voici comment comparer cette offre avec une <strong>assurance vie individuelle</strong>, et ce qu&rsquo;il faut v&eacute;rifier quand on est nouvel arrivant.
      </p>

      <h2>Ne confondez pas : assurance hypoth&eacute;caire SCHL et assurance vie</h2>
      <p>
        L&rsquo;<strong>assurance prêt hypoth&eacute;caire</strong> (SCHL, Sagen, Canada Guaranty) prot&egrave;ge le <em>pr&ecirc;teur</em> en cas de d&eacute;faut et est obligatoire quand la mise de fonds est inf&eacute;rieure &agrave; 20&nbsp;%. L&rsquo;<strong>assurance vie hypoth&eacute;caire</strong>, elle, prot&egrave;ge <em>votre famille</em> et est g&eacute;n&eacute;ralement facultative. Pour la premi&egrave;re, voyez notre guide sur les <InternalLink slug="assurance-hypothecaire-schl-primes-guide-2026">primes d&rsquo;assurance hypoth&eacute;caire</InternalLink>.
      </p>

      <h2>Comment fonctionne l&rsquo;assurance vie hypoth&eacute;caire du pr&ecirc;teur</h2>
      <ul>
        <li><strong>Le pr&ecirc;teur est le b&eacute;n&eacute;ficiaire</strong> : en cas de d&eacute;c&egrave;s, l&rsquo;indemnit&eacute; sert &agrave; rembourser le solde de l&rsquo;hypoth&egrave;que, pas &agrave; aider votre famille.</li>
        <li><strong>Le capital assur&eacute; diminue</strong> avec le solde du pr&ecirc;t, alors que la prime reste souvent la m&ecirc;me.</li>
        <li><strong>La souscription peut se faire apr&egrave;s la r&eacute;clamation</strong> : certains produits ne v&eacute;rifient votre dossier m&eacute;dical qu&rsquo;au moment d&rsquo;un sinistre, ce qui peut mener &agrave; un refus. Posez la question pr&eacute;cis&eacute;ment.</li>
        <li><strong>Elle est li&eacute;e au pr&ecirc;t</strong> : si vous changez de pr&ecirc;teur &agrave; l&rsquo;&eacute;ch&eacute;ance, la protection peut prendre fin ou devoir &ecirc;tre refaite, parfois avec un &acirc;ge et un &eacute;tat de sant&eacute; diff&eacute;rents.</li>
      </ul>

      <WizardCta />

      <h2>Comment fonctionne l&rsquo;assurance vie individuelle</h2>
      <ul>
        <li><strong>Vous choisissez le b&eacute;n&eacute;ficiaire</strong> (conjoint, enfants) qui re&ccedil;oit un capital libre d&rsquo;utilisation : rembourser l&rsquo;hypoth&egrave;que, mais aussi couvrir les &eacute;tudes ou le co&ucirc;t de la vie.</li>
        <li><strong>Le capital reste g&eacute;n&eacute;ralement fixe</strong> pour la dur&eacute;e du terme choisi (10, 20, 30 ans).</li>
        <li><strong>La souscription se fait au d&eacute;part</strong> : une fois la police &eacute;mise, elle ne d&eacute;pend plus de votre pr&ecirc;teur.</li>
        <li><strong>Elle suit votre vie</strong> : changement de banque, renouvellement ou refinancement n&rsquo;affectent pas la protection.</li>
      </ul>

      <h2>Tableau comparatif</h2>
      <table>
        <thead>
          <tr>
            <th>Crit&egrave;re</th>
            <th>Assurance du pr&ecirc;teur</th>
            <th>Assurance individuelle</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>B&eacute;n&eacute;ficiaire</strong></td><td>Le pr&ecirc;teur</td><td>La personne de votre choix</td></tr>
          <tr><td><strong>Capital</strong></td><td>Diminue avec le solde</td><td>Fixe (selon le contrat)</td></tr>
          <tr><td><strong>Portabilit&eacute;</strong></td><td>Li&eacute;e au pr&ecirc;t</td><td>Ind&eacute;pendante du pr&ecirc;teur</td></tr>
          <tr><td><strong>Souscription</strong></td><td>Parfois apr&egrave;s r&eacute;clamation</td><td>Au d&eacute;part</td></tr>
          <tr><td><strong>Simplicit&eacute;</strong></td><td>Tr&egrave;s rapide &agrave; la signature</td><td>Demande m&eacute;dicale possible</td></tr>
        </tbody>
      </table>
      <p>
        Les produits varient d&rsquo;un assureur &agrave; l&rsquo;autre : comparez toujours les conditions &eacute;crites plut&ocirc;t que les moyennes g&eacute;n&eacute;rales.
      </p>

      <h2>Points d&rsquo;attention pour les nouveaux arrivants</h2>
      <ul>
        <li><strong>Couverture existante</strong> : v&eacute;rifiez si votre employeur offre d&eacute;j&agrave; une assurance vie collective. Elle prend toutefois fin si vous perdez cet emploi &mdash; un risque r&eacute;el avec un <InternalLink slug="hypotheque-travailleur-temporaire-5pourcent">permis de travail temporaire</InternalLink>.</li>
        <li><strong>Assurance &eacute;trang&egrave;re</strong> : une police souscrite dans votre pays d&rsquo;origine ne couvre pas toujours un d&eacute;c&egrave;s survenu au Canada ni ne se verse facilement &agrave; un b&eacute;n&eacute;ficiaire ici. Faites-la valider.</li>
        <li><strong>Dossier m&eacute;dical</strong> : les ant&eacute;c&eacute;dents d&eacute;clar&eacute;s doivent l&rsquo;&ecirc;tre fid&egrave;lement ; une d&eacute;claration inexacte peut annuler la protection.</li>
        <li><strong>Famille dans un autre pays</strong> : pr&eacute;cisez qui sera b&eacute;n&eacute;ficiaire et comment il sera trouv&eacute; et pay&eacute;.</li>
      </ul>

      <h2>Questions &agrave; poser avant de signer</h2>
      <ol>
        <li>Qui est le b&eacute;n&eacute;ficiaire et le capital diminue-t-il ?</li>
        <li>La souscription est-elle faite maintenant ou seulement au moment d&rsquo;une r&eacute;clamation ?</li>
        <li>La protection survit-elle si je change de pr&ecirc;teur &agrave; l&rsquo;<InternalLink slug="renouvellement-hypothecaire-guide-eviter-choc-paiement">&eacute;ch&eacute;ance de mon terme</InternalLink> ?</li>
        <li>Quel est le co&ucirc;t total sur la dur&eacute;e, compar&eacute; &agrave; une police individuelle ?</li>
        <li>Puis-je refuser sans que cela affecte mon taux ou mon approbation ? (En g&eacute;n&eacute;ral, oui : l&rsquo;assurance du pr&ecirc;teur est facultative.)</li>
      </ol>
      <p>
        Un <InternalLink slug="courtier-hypothecaire-vs-banque-immigrant">courtier hypoth&eacute;caire</InternalLink> peut vous orienter, mais pour une analyse compl&egrave;te de votre protection, consultez un conseiller en assurance de personnes titulaire d&rsquo;un permis. Pensez aussi &agrave; votre <InternalLink slug="assurance-habitation-immigrant-guide">assurance habitation</InternalLink>, obligatoire pour la plupart des pr&ecirc;teurs, et &agrave; vos <InternalLink slug="notaire-vs-avocat-cloture-immobiliere-immigrant-guide">rendez-vous de cl&ocirc;ture</InternalLink> : mieux vaut d&eacute;cider avant, pas sous pression le jour de la signature.
      </p>

      <WizardCta variant="dark" />

      <h2>&Agrave; retenir</h2>
      <ul>
        <li>L&rsquo;assurance vie hypoth&eacute;caire est facultative et prot&egrave;ge d&rsquo;abord le pr&ecirc;teur.</li>
        <li>Une assurance individuelle offre un b&eacute;n&eacute;ficiaire libre, un capital stable et une portabilit&eacute; accrue.</li>
        <li>V&eacute;rifiez toujours le moment de la souscription et les exclusions.</li>
        <li>Ne signez pas sous pression : vous pouvez comparer apr&egrave;s l&rsquo;approbation du pr&ecirc;t.</li>
      </ul>
      <p>
        Sources officielles&nbsp;: <a href="https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/hypotheques.html" target="_blank" rel="noopener noreferrer">Agence de la consommation en mati&egrave;re financi&egrave;re du Canada</a>, <a href="https://www.cmhc-schl.gc.ca" target="_blank" rel="noopener noreferrer">SCHL</a> et <a href="https://www.clhia.ca/web/clhia_lp/web/clhia_fr" target="_blank" rel="noopener noreferrer">Association canadienne des compagnies d&rsquo;assurances de personnes</a>.
      </p>

      <WizardCta variant="dark" />
    </>
  ),

};
