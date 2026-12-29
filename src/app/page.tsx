import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  Handshake,
  Layers,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { getFeaturedProducts } from "@/data/products";
import {
  buildWhatsAppUrl,
  getGeneralWhatsAppMessage,
  storeConfig,
} from "@/config/store";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedBackdrop } from "@/components/ui/AnimatedBackdrop";
import { PartnersMarquee } from "@/components/ui/PartnersMarquee";
import { StoreLocationMap } from "@/components/contact/StoreLocationMap";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const whatsappUrl = buildWhatsAppUrl(getGeneralWhatsAppMessage());

  const pillars = [
    {
      icon: ShoppingBag,
      title: "Vente de produits",
      description:
        "Une sélection d'équipements domestiques et professionnels accessibles dans notre boutique et sur catalogue.",
      accent: "bg-[#1E1F89] text-[#FDFCFC]",
    },
    {
      icon: Globe2,
      title: "Importation",
      description:
        "Une activité d'importation orientée vers l'approvisionnement en équipements variés et actuels.",
      accent: "bg-[#F35C52] text-[#FDFCFC]",
    },
    {
      icon: Layers,
      title: "Diversité des équipements",
      description:
        "Électroménager, groupes électrogènes, matériel électrique, mobilier et articles de décoration.",
      accent: "bg-[#FAA027] text-[#050404]",
    },
    {
      icon: Handshake,
      title: "Particuliers & professionnels",
      description:
        "Un accompagnement direct pour répondre aussi bien aux besoins des foyers qu'à ceux des entreprises.",
      accent: "bg-[#DB2932] text-[#FDFCFC]",
    },
  ];

  return (
    <div className="bg-[#FDFCFC]">
      {/* B. HERO SECTION */}
      <section className="relative overflow-hidden bg-brand-animated-gradient pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-70" />
        <AnimatedBackdrop variant="hero" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Colonne texte */}
            <div className="lg:col-span-6">
              <Reveal y={14}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1E1F89]/15 bg-[#FDFCFC]/90 px-4 py-1.5 text-xs font-semibold text-[#1E1F89] shadow-sm backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-[#FAA027]" />
                  {storeConfig.name} • {storeConfig.parentGroup}
                </span>
              </Reveal>

              <Reveal delay={0.06} y={18}>
                <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#050404] sm:text-5xl lg:text-[3.4rem]">
                  Tout l&apos;équipement qu&apos;il vous faut,{" "}
                  <span className="text-[#1E1F89]">au même endroit.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.12} y={18}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#050404]/74 sm:text-lg">
                  HABIBI MTC vous accompagne dans vos besoins en électroménager,
                  équipements électriques et produits importés, avec une offre
                  diversifiée pour les particuliers et les professionnels.
                </p>
              </Reveal>

              <Reveal delay={0.18} y={16}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/catalogue"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1E1F89] px-6 py-3.5 text-sm font-semibold text-[#FDFCFC] shadow-lg shadow-[#1E1F89]/22 transition hover:-translate-y-0.5 hover:bg-[#141566] active:scale-[0.98]"
                  >
                    Découvrir nos produits
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#1E1F89]/25 bg-[#FDFCFC]/90 px-6 py-3.5 text-sm font-semibold text-[#1E1F89] backdrop-blur-sm transition hover:border-[#1E1F89] hover:bg-[#1E1F89]/5 active:scale-[0.98]"
                  >
                    Contacter HABIBI MTC
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.24} y={12}>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#050404]/62">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#1E1F89]" />
                    {storeConfig.parentSlogan}
                  </span>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1E1F89] hover:text-[#DB2932]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    WhatsApp : {storeConfig.whatsappDisplay}
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Colonne composition visuelle */}
            <div className="lg:col-span-6">
              <Reveal delay={0.12} y={24}>
                <div className="relative">
                  {/* Cadre décoratif arrière */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#1E1F89]/12 via-[#F35C52]/10 to-[#FAA027]/14 blur-sm"
                  />

                  <div className="relative overflow-hidden rounded-[1.75rem] border border-[#E5E7F0] bg-[#FDFCFC] p-2.5 shadow-2xl shadow-[#1E1F89]/12">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
                      <Image
                        src="/products/hero-appliances.jpg"
                        alt="Sélection d'équipements électroménagers modernes"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-contain p-4"
                      />
                    </div>

                    {/* Bandeau d'information épuré */}
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 px-2.5 pb-1">
                      <div>
                        <p className="font-display text-sm font-bold text-[#050404]">
                          Électroménager, Énergie &amp; Mobilier
                        </p>
                        <p className="text-xs text-[#050404]/60">
                          {brands.length} marques partenaires représentées
                        </p>
                      </div>
                      <Link
                        href="/catalogue"
                        className="inline-flex items-center gap-1 rounded-full bg-[#FAA027]/18 px-3.5 py-1.5 text-xs font-bold text-[#8a5200] transition hover:bg-[#FAA027] hover:text-[#050404]"
                      >
                        Explorer
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* C. PRÉSENTATION RAPIDE */}
      <section className="relative border-y border-[#E5E7F0] bg-[#F5F5FA] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="group flex h-full flex-col rounded-2xl border border-[#E5E7F0] bg-[#FDFCFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1E1F89]/25 hover:shadow-lg hover:shadow-[#1E1F89]/6">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105 ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-display text-lg font-bold text-[#050404]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#050404]/68">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. CATÉGORIES PRINCIPALES */}
      <section className="relative py-16 sm:py-24">
        <AnimatedBackdrop variant="light" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#DB2932] uppercase">
                  Nos univers
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#050404] sm:text-4xl">
                  Explorez nos catégories
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#050404]/70 sm:text-base">
                  Parcourez nos {categories.length} catégories principales — électroménager,
                  WC &amp; sanitaire, bureau, mobilier de bureau, énergie et décoration.
                </p>
              </div>
              <Link
                href="/catalogue"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1E1F89] hover:text-[#DB2932]"
              >
                Tout le catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 0.03}>
                <Link
                  href={`/catalogue?category=${cat.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7F0] bg-[#FDFCFC] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1E1F89]/35 hover:shadow-xl hover:shadow-[#1E1F89]/8"
                >
                  <div
                    className={
                      cat.imageFit === "contain"
                        ? "relative aspect-[4/3] w-full overflow-hidden bg-white"
                        : "relative aspect-[4/3] w-full overflow-hidden bg-[#F5F6FA]"
                    }
                  >
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      className={
                        cat.imageFit === "contain"
                          ? "object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-105"
                          : "object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                      }
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-base font-bold text-[#050404] transition-colors group-hover:text-[#1E1F89]">
                      {cat.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#050404]/65">
                      {cat.shortDescription}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-[#1E1F89]">
                      Voir la catégorie
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. PRODUITS MIS EN AVANT */}
      <section className="border-t border-[#E5E7F0] bg-[#F5F5FA]/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#1E1F89] uppercase">
                  Sélection
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#050404] sm:text-4xl">
                  Découvrez nos produits
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#050404]/70 sm:text-base">
                  Visuels illustratifs représentatifs de nos principales familles
                  d&apos;équipements. Tarifs et disponibilités sur simple demande.
                </p>
              </div>
              <Link
                href="/catalogue"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1E1F89] px-5 py-2.5 text-sm font-semibold text-[#FDFCFC] transition hover:bg-[#141566]"
              >
                Voir tous les produits
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.05}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. NOS MARQUES PARTENAIRES */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#F35C52] uppercase">
                  Partenaires officiels
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#050404] sm:text-4xl">
                  Nos marques partenaires
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#050404]/70">
                  Retrouvez les marques distribuées et représentées dans l&apos;offre
                  HABIBI MTC.
                </p>
              </div>
              <Link
                href="/marques"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1E1F89] hover:text-[#DB2932]"
              >
                Voir toutes les marques
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10">
            <PartnersMarquee brands={brands} />
          </div>
        </div>
      </section>

      {/* G. SECTION IMPORTATION */}
      <section className="relative overflow-hidden bg-[#1E1F89] py-20 text-[#FDFCFC] sm:py-24">
        <AnimatedBackdrop variant="dark" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="overflow-hidden rounded-3xl border border-[#FDFCFC]/15 bg-[#FDFCFC]/10 p-2 shadow-2xl backdrop-blur-sm">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    <Image
                      src="/products/import-logistics.png"
                      alt="Logistique internationale et importation de produits"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <Reveal delay={0.08}>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FDFCFC]/12 px-3.5 py-1.5 text-xs font-semibold text-[#FAA027]">
                  <Globe2 className="h-4 w-4" />
                  Commerce &amp; importation
                </span>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  Des équipements variés, une ouverture sur le monde.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#FDFCFC]/82">
                  HABIBI MTC développe une activité d&apos;importation et de
                  distribution permettant de réunir une grande diversité de produits :
                  électroménager, solutions énergétiques, équipements électriques,
                  mobilier et articles pour la maison.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/a-propos"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FAA027] px-6 py-3 text-sm font-bold text-[#050404] transition hover:brightness-105"
                  >
                    Découvrir notre entreprise
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* LOCALISATION */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <StoreLocationMap />
          </Reveal>
        </div>
      </section>

      {/* H. SECTION CONTACT FINALE */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-[#E5E7F0] bg-[#FDFCFC] px-6 py-12 text-center shadow-xl shadow-[#1E1F89]/8 sm:px-12 sm:py-16">
              <span className="inline-flex h-1.5 w-20 rounded-full bg-gradient-to-r from-[#1E1F89] via-[#DB2932] to-[#FAA027]" />
              <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-[#050404] sm:text-4xl">
                Un produit vous intéresse ? Parlons-en.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-[#050404]/70">
                Besoin d&apos;informations sur un équipement ou d&apos;un renseignement ?
                L&apos;équipe HABIBI MTC est à votre disposition.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-[#050404] shadow-md transition hover:-translate-y-0.5 hover:brightness-95"
                >
                  <MessageCircle className="h-5 w-5" />
                  Nous contacter sur WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1E1F89]/25 bg-[#FDFCFC] px-7 py-3.5 text-sm font-semibold text-[#1E1F89] transition hover:border-[#1E1F89] hover:bg-[#1E1F89]/5"
                >
                  Voir tous les contacts
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
