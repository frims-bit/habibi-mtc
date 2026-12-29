import Image from "next/image";
import { cn } from "@/lib/utils";

interface AnimatedBackdropProps {
  variant?: "hero" | "dark" | "light";
  className?: string;
}

/**
 * Arrière-plan graphique animé en CSS pur :
 * - En mode "hero" : image d'équipement moderne subtilement estompée en filigrane,
 *   halos lumineux aux couleurs de la marque, anneaux rotatifs lents et particules douces.
 * - En mode "dark" / "light" : halos et formes géométriques flottantes.
 * Aucun WebGL. Respecte prefers-reduced-motion.
 */
export function AnimatedBackdrop({
  variant = "hero",
  className,
}: AnimatedBackdropProps) {
  if (variant === "dark") {
    return (
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div className="animate-pulse-ring absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#F35C52]/25 blur-3xl" />
        <div className="animate-float-slow absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#FAA027]/20 blur-3xl" />
        <div className="animate-spin-very-slow absolute top-1/4 right-1/4 h-72 w-72 rounded-full border border-dashed border-[#FDFCFC]/15" />
        <div className="animate-float-reverse absolute bottom-1/4 left-1/3 h-40 w-40 rounded-full border border-[#FAA027]/15" />
      </div>
    );
  }

  if (variant === "light") {
    return (
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div className="animate-float-slow absolute -top-20 left-1/5 h-72 w-72 rounded-full bg-[#1E1F89]/6 blur-3xl" />
        <div className="animate-float-reverse absolute -bottom-20 right-1/5 h-72 w-72 rounded-full bg-[#FAA027]/9 blur-3xl" />
        <div className="animate-pulse-ring absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F35C52]/4 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {/* Arrière-plan vitrine électronique / équipement très subtil et lumineux */}
      <div className="absolute inset-0 opacity-[0.06]">
        <Image
          src="/products/hero-appliances.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center blur-[2px] scale-105"
        />
      </div>

      {/* Halos lumineux flottants */}
      <div className="animate-pulse-ring absolute -top-32 right-[4%] h-[30rem] w-[30rem] rounded-full bg-[#1E1F89]/12 blur-3xl" />
      <div className="animate-float-slow absolute top-[18%] -left-24 h-80 w-80 rounded-full bg-[#F35C52]/11 blur-3xl" />
      <div className="animate-float-reverse absolute bottom-[-4rem] right-[26%] h-72 w-72 rounded-full bg-[#FAA027]/14 blur-3xl" />

      {/* Anneaux concentriques élégants à rotation lente */}
      <div className="animate-spin-very-slow absolute top-12 right-[10%] hidden h-64 w-64 rounded-full border border-dashed border-[#1E1F89]/15 lg:block" />
      <div className="animate-float-reverse absolute top-24 right-[14%] hidden h-40 w-40 rounded-full border border-[#DB2932]/15 lg:block" />

      {/* Particules discrètes */}
      <span className="animate-float-slow absolute top-28 left-[12%] hidden h-3 w-3 rounded-full bg-[#FAA027]/70 sm:block" />
      <span className="animate-float-reverse absolute bottom-24 left-[8%] hidden h-2.5 w-2.5 rounded-full bg-[#F35C52]/65 sm:block" />
      <span className="animate-float-slow absolute top-[62%] right-[6%] hidden h-3.5 w-3.5 rounded-full bg-[#1E1F89]/40 lg:block" />
      <span className="animate-float-reverse absolute top-[18%] left-[44%] hidden h-2 w-2 rounded-full bg-[#1E1F89]/35 lg:block" />
    </div>
  );
}
