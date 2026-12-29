"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/types/catalog";
import { getCategoryById } from "@/data/categories";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { cn } from "@/lib/utils";

interface ProductMediaGalleryProps {
  product: Product;
}

export function ProductMediaGallery({ product }: ProductMediaGalleryProps) {
  const category = getCategoryById(product.categoryId);
  const galleryImages =
    product.images.length > 0
      ? product.images
      : category?.image
        ? [category.image]
        : [];
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (galleryImages.length === 0) {
    return (
      <div className="flex min-h-[380px] flex-col items-center justify-center rounded-3xl border border-[#E5E7F0] bg-[#F5F6FA] p-10 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#1E1F89] text-[#FDFCFC] shadow-lg">
          <CategoryIcon
            name={category?.iconName ?? "Refrigerator"}
            className="h-10 w-10"
          />
        </div>
        <p className="mt-5 font-display text-lg font-bold text-[#050404]">
          Visuel bientôt disponible
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        className={cn(
          "group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E5E7F0] shadow-sm",
          (product.imageFit ?? category?.imageFit) === "contain"
            ? "bg-white"
            : "bg-[#F5F6FA]"
        )}
      >
        <Image
          src={galleryImages[selectedIndex] ?? galleryImages[0]}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className={cn(
            "transition-transform duration-700 ease-out group-hover:scale-[1.03]",
            (product.imageFit ?? category?.imageFit) === "contain"
              ? "object-contain p-6"
              : "object-cover"
          )}
        />
        {product.isIllustrative && (
          <span className="absolute bottom-3 left-3 rounded-full bg-[#050404]/70 px-3 py-1 text-[11px] font-medium text-[#FDFCFC] backdrop-blur-sm">
            Illustration représentative de la catégorie
          </span>
        )}
      </div>

      {galleryImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {galleryImages.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Afficher l'image ${idx + 1}`}
              className={cn(
                "relative aspect-square overflow-hidden rounded-xl border transition",
                selectedIndex === idx
                  ? "border-[#1E1F89] ring-2 ring-[#1E1F89]/25"
                  : "border-[#E5E7F0] opacity-75 hover:opacity-100"
              )}
            >
              <Image
                src={img}
                alt={`${product.name} vignette ${idx + 1}`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
