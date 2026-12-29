import type { Metadata } from "next";
import { storeConfig } from "@/config/store";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-extrabold text-[#050404]">
        Politique de confidentialité
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#050404]/75">
        <p>
          Le site <strong>{storeConfig.name}</strong> est un site vitrine et
          catalogue interactif. Aucune création de compte client ni paiement en
          ligne n&apos;est requis.
        </p>
        <p>
          Lorsque le service de réception du formulaire de contact sera activé, les
          données saisies (nom, téléphone ou e-mail, sujet et message) seront
          uniquement utilisées pour répondre aux demandes de renseignements.
        </p>
        <p>
          La durée de conservation, le responsable du traitement et les modalités
          d&apos;exercice de vos droits devront être précisés avant la mise en
          production officielle.
        </p>
      </div>
    </div>
  );
}
