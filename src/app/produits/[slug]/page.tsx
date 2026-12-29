import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ChevronRight,
  Info,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  getProductBySlug,
  getSimilarProducts,
  products,
} from "@/data/products";
import { getBrandById } from "@/data/brands";
import { getCategoryById } from "@/data/categories";
import {
  buildWhatsAppUrl,
  getProductWhatsAppMessage,
  storeConfig,
} from "@/config/store";
import { formatPrice, getAvailabilityLabel } from "@/lib/utils";
import { ProductMediaGallery } from "@/components/catalog/ProductMediaGallery";
import { ProductCard } from "@/components/catalog/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Produit introuvable" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryById(product.categoryId);
  const brand = getBrandById(product.brandId);
  const similarProducts = getSimilarProducts(product, 3);
  const priceLabel = formatPrice(product.price);
  const availabilityLabel = getAvailabilityLabel(product.availability);
  const whatsappUrl = buildWhatsAppUrl(getProductWhatsAppMessage(product.name));

  return (
    <div className="bg-[#FDFCFC] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Fil d'Ariane */}
        <nav
          aria-label="Fil d'Ariane"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#050404]/60"
        >
          <Link href="/" className="hover:text-[#1E1F89]">
            Accueil
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/catalogue" className="hover:text-[#1E1F89]">
            Nos produits
          </Link>
          {category && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link
                href={`/catalogue?category=${category.slug}`}
                className="hover:text-[#1E1F89]"
              >
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#050404]">{product.name}</span>
        </nav>

        <Link
          href="/catalogue"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E1F89] hover:text-[#DB2932]"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au catalogue
        </Link>

        {/* Contenu principal */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Galerie photo */}
          <div className="lg:col-span-7">
            <ProductMediaGallery product={product} />
          </div>

          {/* Fiche produit */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E5E7F0] bg-[#FDFCFC] p-6 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                {category && (
                  <Link
                    href={`/catalogue?category=${category.slug}`}
                    className="rounded-full bg-[#1E1F89]/8 px-3 py-1 text-xs font-semibold text-[#1E1F89]"
                  >
                    {category.name}
                  </Link>
                )}
                {brand && (
                  <Link
                    href={`/catalogue?brand=${brand.slug}`}
                    className="rounded-full bg-[#F5F5FA] px-3 py-1 text-xs font-semibold text-[#050404]/75"
                  >
                    Marque : {brand.name}
                  </Link>
                )}
              </div>

              <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#050404] sm:text-3xl">
                {product.name}
              </h1>

              {product.isIllustrative && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#FAA027]/45 bg-[#FAA027]/10 px-3.5 py-2.5 text-xs text-[#050404]/80">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9a5c00]" />
                  <span>
                    Illustration représentative de la catégorie. Contactez-nous
                    pour connaître les modèles exactement disponibles en boutique.
                  </span>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3 border-y border-[#E5E7F0] py-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#050404]/50 uppercase">
                    Tarif &amp; disponibilité
                  </p>
                  <p className="mt-0.5 font-display text-xl font-bold text-[#1E1F89]">
                    {priceLabel}
                  </p>
                </div>
                {availabilityLabel && (
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {availabilityLabel}
                  </span>
                )}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#050404]/75">
                {product.description}
              </p>

              {/* Boutons de contact */}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#050404] shadow-sm transition hover:brightness-95 active:scale-[0.99]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Demander sur WhatsApp ({storeConfig.whatsappDisplay})
                </a>
                <a
                  href={storeConfig.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1F89] px-5 py-3 text-sm font-semibold text-[#FDFCFC] transition hover:bg-[#141566]"
                >
                  <Phone className="h-4 w-4" />
                  Appeler : {storeConfig.phoneDisplay}
                </a>
                <Link
                  href={`/contact?sujet=${encodeURIComponent(`Renseignement — ${product.name}`)}#formulaire`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1E1F89]/25 bg-[#FDFCFC] px-5 py-3 text-sm font-semibold text-[#1E1F89] transition hover:border-[#1E1F89] hover:bg-[#1E1F89]/5"
                >
                  <Mail className="h-4 w-4" />
                  Envoyer une demande écrite
                </Link>
              </div>

              {/* Caractéristiques */}
              {product.specifications.length > 0 && (
                <div className="mt-7">
                  <h2 className="font-display text-base font-bold text-[#050404]">
                    Informations générales
                  </h2>
                  <dl className="mt-3 divide-y divide-[#E5E7F0] rounded-2xl border border-[#E5E7F0] bg-[#F5F5FA]/60">
                    {product.specifications.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex flex-col gap-0.5 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <dt className="font-medium text-[#050404]/60">
                          {spec.label}
                        </dt>
                        <dd className="font-semibold text-[#050404] sm:text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Autres produits */}
        {similarProducts.length > 0 && (
          <section className="mt-16 border-t border-[#E5E7F0] pt-12">
            <h2 className="font-display text-2xl font-extrabold text-[#050404]">
              Autres catégories à découvrir
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similarProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
