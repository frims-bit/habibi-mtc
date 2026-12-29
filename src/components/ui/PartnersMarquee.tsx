"use client";

import Image from "next/image";
import Link from "next/link";
import type { Brand } from "@/types/catalog";

interface PartnersMarqueeProps {
  brands: Brand[];
}

/**
 * Ruban animé de défilement continu des marques partenaires.
 * - Défilement fluide en boucle infinie.
 * - Se met en pause au survol pour faciliter le clic.
 * - Respecte prefers-reduced-motion (repli en flex wrap statique).
 */
export function PartnersMarquee({ brands }: PartnersMarqueeProps) {
  const duplicated = [...brands, ...brands];

  return (
    <div className="relative overflow-hidden py-3">
      {/* Dégradés latéraux pour adoucir l'entrée et la sortie */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FDFCFC] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FDFCFC] to-transparent sm:w-28"
      />

      <div className="animate-marquee gap-5 motion-reduce:flex-wrap motion-reduce:w-auto motion-reduce:justify-center">
        {duplicated.map((brand, idx) => (
          <Link
            key={`${brand.id}-${idx}`}
            href={`/catalogue?brand=${brand.slug}`}
            aria-label={`Découvrir les produits ${brand.name}`}
            aria-hidden={idx >= brands.length}
            tabIndex={idx >= brands.length ? -1 : undefined}
            className="group flex h-28 w-48 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#E5E7F0] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1E1F89]/40 hover:shadow-lg sm:w-56"
            style={{ backgroundColor: brand.surfaceBg }}
          >
            <Image
              src={brand.logoUrl}
              alt={`Logo ${brand.name}`}
              width={180}
              height={90}
              className="max-h-18 w-auto object-contain transition-transform duration-300 group-hover:scale-108"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
