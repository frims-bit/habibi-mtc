import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { storeConfig } from "@/config/store";

export function StoreLocationMap() {
  const mapsUrl = storeConfig.googleMapsUrl;

  return (
    <section
      id="localisation"
      className="overflow-hidden rounded-3xl border border-[#E5E7F0] bg-[#FDFCFC] shadow-sm"
    >
      <div className="grid lg:grid-cols-12">
        {/* Colonne présentation */}
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
          <p className="text-xs font-bold tracking-wider text-[#DB2932] uppercase">
            Notre localisation
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#050404]">
            Retrouvez-nous
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#050404]/72 sm:text-base">
            Rendez-vous directement chez <strong>{storeConfig.name}</strong> pour
            découvrir nos équipements et échanger avec notre équipe. Ouvrez la
            destination officielle sur Google Maps pour afficher la carte et
            calculer votre itinéraire en temps réel.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1E1F89] px-5 py-3 text-sm font-semibold text-[#FDFCFC] shadow-md transition hover:bg-[#141566] active:scale-[0.98]"
            >
              <MapPin className="h-4 w-4 text-[#FAA027]" />
              Ouvrir dans Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#1E1F89]/25 bg-[#FDFCFC] px-5 py-3 text-sm font-semibold text-[#1E1F89] transition hover:border-[#1E1F89] hover:bg-[#1E1F89]/5"
            >
              <Navigation className="h-4 w-4" />
              Obtenir l&apos;itinéraire
            </a>
          </div>
        </div>

        {/* Colonne visuel de repère Maps propre (aucune fausse coordonnée GPS) */}
        <div className="relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1E1F89] via-[#17186d] to-[#0F103D] p-8 text-center text-[#FDFCFC] lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(250,160,39,0.22),transparent_45%),radial-gradient(circle_at_75%_75%,rgba(243,92,82,0.24),transparent_45%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <span className="animate-float-slow flex h-16 w-16 items-center justify-center rounded-full bg-[#DB2932] text-[#FDFCFC] shadow-xl ring-8 ring-[#FDFCFC]/15">
              <MapPin className="h-8 w-8" />
            </span>
            <p className="mt-5 font-display text-xl font-extrabold">
              {storeConfig.name}
            </p>
            <p className="mt-1 text-sm text-[#FDFCFC]/78">
              Position officielle sur Google Maps
            </p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#FAA027] px-5 py-2.5 text-xs font-bold text-[#050404] transition hover:brightness-105"
            >
              Accéder à l&apos;emplacement officiel
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
