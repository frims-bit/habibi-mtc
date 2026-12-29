import Link from "next/link";
import Image from "next/image";
import { MapPin, MessageCircle, Phone, ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import {
  buildWhatsAppUrl,
  getGeneralWhatsAppMessage,
  storeConfig,
} from "@/config/store";

export function Footer() {
  const year = new Date().getFullYear();
  const topCategories = categories.slice(0, 6);
  const previewBrands = brands.slice(0, 5);
  const whatsappUrl = buildWhatsAppUrl(getGeneralWhatsAppMessage());

  return (
    <footer className="border-t border-[#E5E7F0] bg-[#12134A] text-[#FDFCFC]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Colonne marque */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo onDark size="lg" />
            </Link>
            <p className="text-sm leading-relaxed text-[#FDFCFC]/78">
              Entreprise togolaise spécialisée dans la vente et l&apos;importation
              d&apos;électroménager, d&apos;équipements électriques, de mobilier et
              d&apos;articles variés pour particuliers et professionnels.
            </p>
            <div className="flex items-center gap-3 rounded-2xl bg-[#FDFCFC]/95 px-3 py-2 w-fit">
              <Image
                src={storeConfig.mtcLogoPath}
                alt={`${storeConfig.parentGroup} — ${storeConfig.parentSlogan}`}
                width={80}
                height={48}
                className="h-9 w-auto object-contain"
              />
              <div className="text-[11px] leading-tight text-[#050404]/75">
                <p className="font-bold text-[#1E1F89]">{storeConfig.parentGroup}</p>
                <p className="italic">{storeConfig.parentSlogan}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-[#FAA027] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FDFCFC]/82">
              <li>
                <Link href="/" className="transition hover:text-[#FDFCFC]">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/catalogue" className="transition hover:text-[#FDFCFC]">
                  Nos produits
                </Link>
              </li>
              <li>
                <Link href="/marques" className="transition hover:text-[#FDFCFC]">
                  Nos marques
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="transition hover:text-[#FDFCFC]">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#FDFCFC]">
                  Contact &amp; localisation
                </Link>
              </li>
            </ul>
          </div>

          {/* Catégories */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-[#FAA027] uppercase">
              Catégories principales
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FDFCFC]/82">
              {topCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/catalogue?category=${cat.slug}`}
                    className="transition hover:text-[#FDFCFC]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordonnées officielles */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-[#FAA027] uppercase">
              Contact &amp; localisation
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FDFCFC]/85">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition hover:text-[#25D366]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" />
                  <span>{storeConfig.whatsappDisplay} (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={storeConfig.phoneHref}
                  className="flex items-center gap-2.5 transition hover:text-[#FAA027]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F35C52]" />
                  <span>{storeConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={storeConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition hover:text-[#FAA027]"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#FAA027]" />
                  <span className="inline-flex items-center gap-1">
                    Ouvrir dans Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bandeau logos partenaires */}
        <div className="mt-10 border-t border-[#FDFCFC]/12 pt-8">
          <p className="mb-4 text-xs font-semibold tracking-wider text-[#FDFCFC]/55 uppercase">
            Quelques marques partenaires
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {previewBrands.map((brand) => (
              <Link
                key={brand.id}
                href={`/catalogue?brand=${brand.slug}`}
                style={{ backgroundColor: brand.surfaceBg }}
                className="flex h-11 items-center justify-center rounded-xl px-3 py-1.5 opacity-90 transition hover:scale-105 hover:opacity-100"
              >
                <Image
                  src={brand.logoUrl}
                  alt={brand.name}
                  width={90}
                  height={36}
                  className="max-h-7 w-auto object-contain"
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[#FDFCFC]/15 pt-6 text-xs text-[#FDFCFC]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {storeConfig.name} — {storeConfig.parentGroup}. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/mentions-legales" className="transition hover:text-[#FDFCFC]">
              Mentions légales
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className="transition hover:text-[#FDFCFC]"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
