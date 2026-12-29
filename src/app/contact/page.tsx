import type { Metadata } from "next";
import { Suspense } from "react";
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  buildWhatsAppUrl,
  getGeneralWhatsAppMessage,
  storeConfig,
} from "@/config/store";
import { ContactForm } from "@/components/contact/ContactForm";
import { StoreLocationMap } from "@/components/contact/StoreLocationMap";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez HABIBI MTC au +228 96 94 94 45 (WhatsApp) ou au +228 70 28 94 00, et retrouvez notre localisation sur Google Maps.",
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(getGeneralWhatsAppMessage());

  return (
    <div className="bg-[#FDFCFC] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-wider text-[#DB2932] uppercase">
            Contact
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#050404] sm:text-4xl">
            Contacter HABIBI MTC
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#050404]/70">
            Une question sur un produit ou besoin d&apos;un renseignement ? Notre
            équipe est joignable par WhatsApp, par téléphone ou via Google Maps.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Coordonnées officielles */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-[#E5E7F0] bg-[#F5F5FA]/70 p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#050404]">
                Nos coordonnées officielles
              </h2>
              <ul className="mt-5 space-y-5 text-sm">
                <li id="whatsapp" className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-[#050404]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#050404]">WhatsApp officiel</p>
                    <p className="mt-0.5 text-base font-semibold text-[#1E1F89]">
                      {storeConfig.whatsappDisplay}
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-1.5 text-xs font-bold text-[#050404] transition hover:brightness-95"
                    >
                      Ouvrir la discussion WhatsApp
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1E1F89] text-[#FDFCFC]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#050404]">
                      Numéro de téléphone
                    </p>
                    <a
                      href={storeConfig.phoneHref}
                      className="mt-0.5 block text-base font-semibold text-[#1E1F89] hover:underline"
                    >
                      {storeConfig.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DB2932] text-[#FDFCFC]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#050404]">Localisation</p>
                    <a
                      href={storeConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 font-semibold text-[#1E1F89] hover:underline"
                    >
                      Ouvrir dans Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-[#E5E7F0] bg-[#F5F5FA] p-10 text-center text-sm text-[#050404]/60">
                  Chargement du formulaire...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>

        {/* Localisation Google Maps */}
        <div className="mt-10">
          <StoreLocationMap />
        </div>
      </div>
    </div>
  );
}
