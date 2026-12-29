import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/catalog";
import { getBrandById } from "@/data/brands";
import { getCategoryById } from "@/data/categories";
import { cn, formatPrice } from "@/lib/utils";
import { CategoryIcon } from "@/components/ui/CategoryIcon";

const accentBorder = {
  royal: "hover:border-[#1E1F89]/35",
  coral: "hover:border-[#F35C52]/45",
  red: "hover:border-[#DB2932]/40",
  orange: "hover:border-[#FAA027]/55",
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryById(product.categoryId);
  const brand = getBrandById(product.brandId);
  const accent = product.visualAccent ?? category?.accent ?? "royal";
  const priceLabel = formatPrice(product.price);
  const coverImage = product.images[0] ?? category?.image;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7F0] bg-[#FDFCFC] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#1E1F89]/10",
        accentBorder[accent]
      )}
    >
      {/* Image haute qualité avec léger zoom au survol */}
      <Link
        href={`/produits/${product.slug}`}
        className={cn(
          "relative block aspect-[4/3] w-full overflow-hidden",
          (product.imageFit ?? category?.imageFit) === "contain"
            ? "bg-white p-4"
            : "bg-[#F5F6FA]"
        )}
      >
        {coverImage ? (
          <Image
            src={coverImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={cn(
              "transition-transform duration-500 ease-out group-hover:scale-105",
              (product.imageFit ?? category?.imageFit) === "contain"
                ? "object-contain p-3"
                : "object-cover"
            )}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#F5F6FA]">
            <CategoryIcon
              name={category?.iconName ?? "Refrigerator"}
              className="h-12 w-12 text-[#1E1F89]/40"
            />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050404]/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {brand && (
          <span className="absolute top-3 left-3 rounded-full bg-[#FDFCFC]/95 px-3 py-1 text-[11px] font-bold tracking-wide text-[#1E1F89] shadow-sm backdrop-blur-sm">
            {brand.name}
          </span>
        )}
      </Link>

      {/* Contenu */}
      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-semibold text-[#DB2932]">
          {category?.name ?? "Catalogue"}
        </span>

        <Link href={`/produits/${product.slug}`} className="mt-1.5 block">
          <h3 className="font-display text-lg font-bold leading-snug text-[#050404] transition-colors group-hover:text-[#1E1F89]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#050404]/68">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E5E7F0] pt-4">
          <span className="text-xs font-semibold text-[#050404]/60">
            {priceLabel}
          </span>
          <Link
            href={`/produits/${product.slug}`}
            className="inline-flex items-center gap-1 rounded-full bg-[#1E1F89]/8 px-3.5 py-1.5 text-xs font-semibold text-[#1E1F89] transition-all duration-200 group-hover:bg-[#1E1F89] group-hover:text-[#FDFCFC] active:scale-[0.97]"
          >
            Voir le produit
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
