import Image from "next/image";
import { storeConfig } from "@/config/store";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  /** Pour les fonds sombres (ex: footer), ajoute un écrin blanc arrondi afin de préserver les couleurs d'origine du logo */
  onDark?: boolean;
}

/**
 * Affiche exclusivement le logo officiel HABIBI MTC (`LOGO_Habibi`)
 * sans le redessiner ni le déformer.
 */
export function BrandLogo({
  className,
  size = "md",
  onDark = false,
}: BrandLogoProps) {
  const heightClass =
    size === "sm"
      ? "h-10"
      : size === "lg"
        ? "h-16"
        : "h-12";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center",
        onDark && "rounded-2xl bg-[#FDFCFC] px-2.5 py-1.5 shadow-md",
        className
      )}
    >
      <Image
        src={storeConfig.logoPath}
        alt="HABIBI MTC"
        width={120}
        height={160}
        priority
        className={cn("w-auto object-contain", heightClass)}
      />
    </span>
  );
}
