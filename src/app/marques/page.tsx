import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { brands } from "@/data/brands";
import { getProductsByBrand } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Nos marques",
  description:
    "Découvrez les marques partenaires distribuées par HABIBI MTC : NEON, SMART TECHNOLOGY, NEXON, SAMPRA, FIZZEN, ROCH et SHARP.",
};

export default function MarquesPage() {
  return (
    <div className="bg-[#FDFCFC] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-wider text-[#F35C52] uppercase">
            Nos marques &amp; partenaires
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#050404] sm:text-4xl">
            Nos marques et partenaires
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#050404]/70">
            Découvrez les logos officiels des marques présentes dans l&apos;offre
            HABIBI MTC. Sélectionnez une marque pour accéder aux produits associés.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand, idx) => {
            const count = getProductsByBrand(brand.id).length;
            return (
              <Reveal key={brand.id} delay={idx * 0.04}>
                <div className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7F0] bg-[#FDFCFC] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1E1F89]/35 hover:shadow-xl">
                  <div>
                    <div
                      className="flex h-40 items-center justify-center border-b border-[#E5E7F0] p-6"
                      style={{ backgroundColor: brand.surfaceBg }}
                    >
                      <Image
                        src={brand.logoUrl}
                        alt={`Logo ${brand.name}`}
                        width={220}
                        height={110}
                        className="max-h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <h2 className="font-display text-xl font-bold text-[#050404]">
                        {brand.name}
                      </h2>
                      {brand.tagline && (
                        <p className="mt-1 text-xs font-semibold text-[#1E1F89]">
                          {brand.tagline}
                        </p>
                      )}
                      {brand.description && (
                        <p className="mt-2.5 text-sm leading-relaxed text-[#050404]/70">
                          {brand.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#E5E7F0] px-6 py-4">
                    <span className="text-xs font-medium text-[#050404]/55">
                      {count > 0
                        ? `${count} ${count > 1 ? "catégories associées" : "catégorie associée"}`
                        : "Catalogue extensible"}
                    </span>
                    <Link
                      href={`/catalogue?brand=${brand.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#1E1F89] hover:text-[#DB2932]"
                    >
                      Voir les produits
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
