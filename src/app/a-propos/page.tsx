import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  Handshake,
  Layers,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import { categoryGroups } from "@/data/categories";
import { storeConfig } from "@/config/store";
import { AnimatedBackdrop } from "@/components/ui/AnimatedBackdrop";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez HABIBI MTC (Moumine Trade Center) : vente et importation d'électroménager, d'équipements électriques et de produits variés.",
};

export default function AProposPage() {
  return (
    <div className="bg-[#FDFCFC]">
      {/* En-tête */}
      <section className="relative overflow-hidden border-b border-[#E5E7F0] bg-brand-animated-gradient py-14 sm:py-20">
        <AnimatedBackdrop variant="light" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-wider text-[#DB2932] uppercase">
                À propos de nous
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#050404] sm:text-5xl">
                {storeConfig.name}, votre partenaire équipement et importation.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#050404]/72 sm:text-lg">
                HABIBI MTC accompagne les particuliers et les professionnels dans
                la recherche d&apos;équipements variés : électroménager, solutions
                énergétiques, matériel électrique, mobilier et articles de
                décoration.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-col items-center justify-center rounded-3xl border border-[#E5E7F0] bg-[#FDFCFC] p-8 text-center shadow-lg">
                <Image
                  src={storeConfig.mtcLogoPath}
                  alt={storeConfig.parentGroup}
                  width={260}
                  height={160}
                  className="max-h-36 w-auto object-contain"
                />
                <p className="mt-3 text-sm font-semibold text-[#1E1F89]">
                  {storeConfig.parentGroup}
                </p>
                <p className="text-xs italic text-[#050404]/65">
                  {storeConfig.parentSlogan}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Piliers */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShoppingBag,
                title: "Vente d'électroménager",
                text: "Commercialisation d'équipements domestiques et professionnels destinés au confort quotidien.",
              },
              {
                icon: Globe2,
                title: "Importation",
                text: "Une offre construite autour de l'importation permettant d'élargir et renouveler nos gammes.",
              },
              {
                icon: Layers,
                title: "Diversité des équipements",
                text: "Froid, cuisson, lavage, climatisation, énergie, mobilier et articles de décoration.",
              },
              {
                icon: Handshake,
                title: "Engagement client",
                text: "Un contact direct et transparent pour informer chaque visiteur sur les références disponibles.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-[#E5E7F0] bg-[#FDFCFC] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E1F89] text-[#FDFCFC]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-display text-lg font-bold text-[#050404]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#050404]/70">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pôles d'activité */}
      <section className="border-y border-[#E5E7F0] bg-[#F5F5FA] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#1E1F89]">
            <Wrench className="h-5 w-5" />
            <span className="text-xs font-bold tracking-wider uppercase">
              Domaines d&apos;intervention
            </span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#050404]">
            Nos grands pôles d&apos;activité
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {categoryGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-[#E5E7F0] bg-[#FDFCFC] p-6"
              >
                <h3 className="font-display text-xl font-bold text-[#1E1F89]">
                  {group.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#050404]/70">
                  {group.description}
                </p>
                <Link
                  href="/catalogue"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#DB2932] hover:underline"
                >
                  Explorer le catalogue
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-[#050404] sm:text-3xl">
            Besoin d&apos;informations complémentaires ?
          </h2>
          <p className="mt-3 text-base text-[#050404]/70">
            Contactez directement l&apos;équipe HABIBI MTC par WhatsApp, par
            téléphone ou rendez-vous en boutique.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1E1F89] px-6 py-3 text-sm font-semibold text-[#FDFCFC] hover:bg-[#141566]"
            >
              Contacter HABIBI MTC
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/catalogue"
              className="inline-flex items-center gap-2 rounded-full border border-[#1E1F89]/25 px-6 py-3 text-sm font-semibold text-[#1E1F89] hover:bg-[#1E1F89]/5"
            >
              Voir nos produits
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
