import type { Metadata } from "next";
import { Suspense } from "react";
import { Info } from "lucide-react";
import { CatalogClient } from "@/components/catalog/CatalogClient";

export const metadata: Metadata = {
  title: "Nos produits",
  description:
    "Explorez le catalogue HABIBI MTC : électroménager, énergie, équipements électriques, mobilier et décoration.",
};

export default function CataloguePage() {
  return (
    <div className="bg-[#FDFCFC] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-bold tracking-wider text-[#DB2932] uppercase">
            Catalogue
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#050404] sm:text-4xl">
            Nos produits &amp; équipements
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#050404]/70">
            Recherchez et filtrez nos différentes catégories et marques partenaires.
            Contactez-nous sur WhatsApp ou par téléphone pour connaître les
            modèles exactement disponibles en boutique.
          </p>
          <div className="mt-4 inline-flex items-start gap-2.5 rounded-xl border border-[#FAA027]/40 bg-[#FAA027]/10 px-4 py-3 text-xs leading-relaxed text-[#050404]/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9a5c00]" />
            <span>
              <strong>Information :</strong> les photos présentées sont des
              illustrations représentatives de chaque famille de produits. Aucun
              prix ni stock fictif n&apos;est affiché.
            </span>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="rounded-2xl border border-[#E5E7F0] bg-[#F5F5FA] p-12 text-center text-sm text-[#050404]/65">
              Chargement du catalogue...
            </div>
          }
        >
          <CatalogClient />
        </Suspense>
      </div>
    </div>
  );
}
