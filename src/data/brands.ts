import type { Brand } from "@/types/catalog";

/**
 * Marques partenaires officielles de HABIBI MTC (incluant MTC — Moumine Trade Center).
 * Tous les logos proviennent directement des ressources officielles fournies.
 */
export const brands: Brand[] = [
  {
    id: "mtc",
    slug: "mtc",
    name: "MTC",
    logoUrl: "/brands/mtc.jpg",
    surfaceBg: "#FFFFFF",
    tagline: "Moumine Trade Center — MTC, c'est la confiance !",
    description:
      "Marque partenaire de référence dans la distribution et l'importation d'équipements.",
  },
  {
    id: "neon",
    slug: "neon",
    name: "NEON",
    logoUrl: "/brands/neon.png",
    surfaceBg: "#FFFFFF",
    description: "Équipements électroménagers et solutions pratiques pour le quotidien.",
  },
  {
    id: "smart-technology",
    slug: "smart-technology",
    name: "SMART TECHNOLOGY",
    logoUrl: "/brands/smart-technology.jpg",
    surfaceBg: "#E61B23",
    description: "Appareils électroménagers et électroniques modernes.",
  },
  {
    id: "nexon",
    slug: "nexon",
    name: "NEXON",
    logoUrl: "/brands/nexon.jpg",
    surfaceBg: "#FFFFFF",
    tagline: "Technology for next generation",
    description: "Solutions technologiques et équipements domestiques.",
  },
  {
    id: "sampra",
    slug: "sampra",
    name: "SAMPRA",
    logoUrl: "/brands/sampra.jpg",
    surfaceBg: "#2E1C16",
    tagline: "Apporte du luxe à votre vie...",
    description: "Équipements au design soigné pour la maison.",
  },
  {
    id: "fizzen",
    slug: "fizzen",
    name: "FIZZEN",
    logoUrl: "/brands/fizzen.jpg",
    surfaceBg: "#FFFFFF",
    description: "Gamme d'équipements distribués dans l'offre HABIBI MTC.",
  },
  {
    id: "roch",
    slug: "roch",
    name: "ROCH",
    logoUrl: "/brands/roch.jpg",
    surfaceBg: "#491F5A",
    tagline: "Live smarter — Le meilleur choix pour vous !",
    description: "Électroménager conçu pour le confort de la maison.",
  },
  {
    id: "sharp",
    slug: "sharp",
    name: "SHARP",
    logoUrl: "/brands/sharp.jpg",
    surfaceBg: "#E52421",
    tagline: "In step with your future",
    description: "Équipements électroniques et électroménagers.",
  },
];

export function getBrandById(id: string | null): Brand | undefined {
  if (!id) return undefined;
  return brands.find((brand) => brand.id === id);
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((brand) => brand.slug === slug);
}
