import { partenairesPour } from "@/data/partenaires";

// Encart « Services utiles » sous un article ou un outil.
// Lien officiel tant que le programme d'affiliation n'a pas accepté le site ;
// lien suivi + mention de commission ensuite (voir src/data/partenaires.ts).
export default function PartnerBox({ cle }: { cle: string }) {
  const items = partenairesPour(cle);
  if (items.length === 0) return null;
  const avecCommission = items.some((p) => p.affiliateUrl);

  return (
    <aside className="my-12 not-prose" aria-label="Services utiles">
      <p className="eyebrow mb-3 block">Services utiles</p>
      <div className={`grid gap-4 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
        {items.map((p) => {
          const href = p.affiliateUrl ?? p.officialUrl;
          return (
            <div key={p.id} className="bg-white border border-sand rounded-2xl p-5 flex flex-col">
              <p className="text-sm font-semibold text-gold-dark mb-1">{p.categorie}</p>
              <p className="text-xl font-extrabold text-ink mb-2">{p.nom}</p>
              <p className="text-base text-grey leading-relaxed mb-3 flex-1">{p.pitch}</p>
              {p.provinces && (
                <p className="text-sm text-grey mb-3">Disponibilité : {p.provinces}.</p>
              )}
              <a
                href={href}
                target="_blank"
                rel={p.affiliateUrl ? "sponsored nofollow noopener noreferrer" : "nofollow noopener noreferrer"}
                className="self-start inline-block bg-gold text-ink px-5 py-2.5 rounded-full text-base font-medium hover:bg-gold-dark transition"
              >
                {p.cta} &rarr;
              </a>
              {p.affiliateUrl && (
                <p className="text-sm text-grey mt-2">Lien partenaire</p>
              )}
            </div>
          );
        })}
      </div>
      <p className="text-sm text-grey mt-3">
        {avecCommission
          ? "Certains liens sont des liens partenaires : nous pouvons recevoir une commission si vous ouvrez un compte, sans frais supplémentaires pour vous. Cela ne change ni notre sélection ni nos guides. Comparez toujours plusieurs offres."
          : "Sélection indépendante, sans lien commercial à ce jour. Comparez toujours plusieurs offres avant de choisir."}
      </p>
    </aside>
  );
}
