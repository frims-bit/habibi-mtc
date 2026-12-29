import type { Metadata } from "next";
import { storeConfig } from "@/config/store";

export const metadata: Metadata = {
  title: "Mentions légales",
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-extrabold text-[#050404]">
        Mentions légales
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#050404]/75">
        <p>
          Éditeur du site : <strong>{storeConfig.name}</strong> ({storeConfig.country}).
        </p>
        <p>
          Les informations légales complètes (raison sociale, immatriculation RCCM,
          siège social, directeur de publication, hébergeur et coordonnées
          officielles) doivent être complétées avant la mise en production finale.
        </p>
        <p>
          Les visuels 3D marqués « Modèle de démonstration » ainsi que les fiches
          catalogue marquées « Démo » sont fournis à titre illustratif et ne
          constituent pas des offres commerciales contractuelles.
        </p>
      </div>
    </div>
  );
}
