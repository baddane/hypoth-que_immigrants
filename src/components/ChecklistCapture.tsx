import LeadMagnetForm from "./LeadMagnetForm";

// Encart de capture e-mail (checklist PDF gratuite) posé en bas des articles et
// des outils. Repris de LCF : c'est la liste e-mail qui convertit, pas la page.
export default function ChecklistCapture({ source }: { source: string }) {
  return (
    <aside
      className="my-12 grid md:grid-cols-2 gap-6 items-center bg-cream border border-sand rounded-3xl p-6 md:p-8"
      aria-label="Checklist gratuite"
    >
      <div>
        <p className="eyebrow mb-2 block">Gratuit · PDF</p>
        <h2 className="text-2xl md:text-3xl leading-tight text-ink mb-3">
          La checklist des <span className="italic text-gold">documents hypothécaires</span> pour nouvel arrivant
        </h2>
        <ul className="space-y-1.5 text-base text-grey">
          <li>✓ Les pièces que la banque ou le courtier vous demandera</li>
          <li>✓ Les preuves de crédit acceptées sans historique canadien</li>
          <li>✓ Reçue par e-mail, avec les guides utiles pour démarrer</li>
        </ul>
      </div>
      <LeadMagnetForm source={source} />
    </aside>
  );
}
