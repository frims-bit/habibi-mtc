"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { ProductCard } from "@/components/catalog/ProductCard";

type SortOption = "featured" | "name_asc" | "name_desc";

export function CatalogClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";
  const initialBrand = searchParams.get("brand") ?? "all";

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [visibleCount, setVisibleCount] = useState(9);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = products.filter((product) => {
      if (selectedCategory !== "all" && product.categoryId !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== "all" && product.brandId !== selectedBrand) {
        return false;
      }
      if (q) {
        const haystack = `${product.name} ${product.shortDescription} ${product.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "name_asc":
          return a.name.localeCompare(b.name, "fr");
        case "name_desc":
          return b.name.localeCompare(a.name, "fr");
        case "featured":
        default:
          return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
    });
  }, [query, selectedBrand, selectedCategory, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasFilters =
    query.trim().length > 0 ||
    selectedCategory !== "all" ||
    selectedBrand !== "all";

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedBrand("all");
    setSortBy("featured");
    setVisibleCount(9);
  };

  return (
    <div>
      {/* Bandeau de recherche et filtres */}
      <div className="rounded-2xl border border-[#E5E7F0] bg-[#FDFCFC] p-4 shadow-sm sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#050404]/45" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(9);
              }}
              placeholder="Rechercher un produit ou une catégorie..."
              aria-label="Rechercher un produit"
              className="w-full rounded-xl border border-[#E5E7F0] bg-[#F5F5FA]/70 py-2.5 pr-4 pl-10 text-sm text-[#050404] placeholder:text-[#050404]/45 focus:border-[#1E1F89] focus:bg-[#FDFCFC] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setVisibleCount(9);
              }}
              aria-label="Filtrer par catégorie"
              className="w-full rounded-xl border border-[#E5E7F0] bg-[#F5F5FA]/70 px-3.5 py-2.5 text-sm text-[#050404] focus:border-[#1E1F89] focus:bg-[#FDFCFC] focus:outline-none"
            >
              <option value="all">Toutes les catégories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
                setVisibleCount(9);
              }}
              aria-label="Filtrer par marque"
              className="w-full rounded-xl border border-[#E5E7F0] bg-[#F5F5FA]/70 px-3.5 py-2.5 text-sm text-[#050404] focus:border-[#1E1F89] focus:bg-[#FDFCFC] focus:outline-none"
            >
              <option value="all">Toutes marques</option>
              {brands.map((brand) => (
                <option key={brand.id} value={brand.slug}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Trier les produits"
              className="w-full rounded-xl border border-[#E5E7F0] bg-[#F5F5FA]/70 px-3.5 py-2.5 text-sm text-[#050404] focus:border-[#1E1F89] focus:bg-[#FDFCFC] focus:outline-none"
            >
              <option value="featured">Sélection</option>
              <option value="name_asc">Nom (A → Z)</option>
              <option value="name_desc">Nom (Z → A)</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7F0] pt-3.5">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#050404]/60">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {filteredProducts.length}{" "}
            {filteredProducts.length > 1 ? "produits affichés" : "produit affiché"}
          </p>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#DB2932] transition hover:bg-[#DB2932]/8"
            >
              <X className="h-3.5 w-3.5" />
              Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      {/* Grille produits */}
      {visibleProducts.length > 0 ? (
        <>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {visibleCount < filteredProducts.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="inline-flex items-center gap-2 rounded-full border border-[#1E1F89]/25 bg-[#FDFCFC] px-6 py-3 text-sm font-semibold text-[#1E1F89] transition hover:bg-[#1E1F89] hover:text-[#FDFCFC]"
              >
                Afficher plus de produits
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-[#E5E7F0] bg-[#F5F5FA]/70 px-6 py-16 text-center">
          <p className="font-display text-lg font-bold text-[#050404]">
            Aucun produit ne correspond à votre recherche
          </p>
          <p className="mt-2 text-sm text-[#050404]/65">
            Essayez de modifier vos filtres ou réinitialisez la recherche.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1E1F89] px-5 py-2.5 text-sm font-semibold text-[#FDFCFC] hover:bg-[#141566]"
          >
            Voir tout le catalogue
          </button>
        </div>
      )}
    </div>
  );
}
