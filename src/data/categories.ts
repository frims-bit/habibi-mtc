import type { Category } from "@/types/catalog";

/**
 * Catégories principales du catalogue HABIBI MTC.
 * Inclut l'électroménager, l'énergie, WC & sanitaire, bureau, mobilier de bureau et décoration.
 */
export const categories: Category[] = [
  {
    id: "refrigerateurs",
    slug: "refrigerateurs",
    name: "Réfrigérateurs",
    shortDescription:
      "Modèles combinés, américains et multi-portes modernes pour la maison et les pros.",
    group: "electromenager",
    iconName: "Refrigerator",
    accent: "royal",
    image: "/products/frigo-4-portes.jpg",
    imageFit: "contain",
  },
  {
    id: "congelateurs",
    slug: "congelateurs",
    name: "Congélateurs",
    shortDescription:
      "Congélateurs coffres simple ou double porte pour la conservation longue durée.",
    group: "electromenager",
    iconName: "Snowflake",
    accent: "coral",
    image: "/products/congelateur-double-gris.jpg",
    imageFit: "contain",
  },
  {
    id: "cuisinieres-fours",
    slug: "cuisinieres-fours",
    name: "Cuisinières et fours",
    shortDescription:
      "Cuisinières inox, hottes aspirantes, lave-vaisselle et appareils de cuisine.",
    group: "electromenager",
    iconName: "Flame",
    accent: "red",
    image: "/products/cuisiniere-inox.jpg",
    imageFit: "contain",
  },
  {
    id: "machines-a-laver",
    slug: "machines-a-laver",
    name: "Machines à laver",
    shortDescription:
      "Lave-linge double bac, à chargement frontal ou par le dessus adaptés à vos besoins.",
    group: "electromenager",
    iconName: "WashingMachine",
    accent: "royal",
    image: "/products/lave-linge-moderne.jpg",
    imageFit: "contain",
  },
  {
    id: "climatiseurs",
    slug: "climatiseurs",
    name: "Climatiseurs",
    shortDescription:
      "Climatiseurs muraux split Dual Inverter et solutions de rafraîchissement.",
    group: "electromenager",
    iconName: "Wind",
    accent: "orange",
    image: "/products/climatiseur-dual-inverter.jpg",
    imageFit: "contain",
  },
  {
    id: "televiseurs",
    slug: "televiseurs",
    name: "Téléviseurs",
    shortDescription:
      "Smart TV et écrans plats modernes pour le salon, les bureaux et salles d'accueil.",
    group: "electromenager",
    iconName: "Tv",
    accent: "royal",
    image: "/products/televiseur-smart.jpg",
    imageFit: "contain",
  },
  {
    id: "wc-sanitaire",
    slug: "wc-sanitaire",
    name: "WC et sanitaire",
    shortDescription:
      "WC modernes, lavabos, éviers design, robinetterie, chauffe-eau et équipements sanitaires.",
    group: "sanitaire",
    iconName: "Droplets",
    accent: "coral",
    image: "/products/wc-sanitaire.jpg",
    imageFit: "cover",
  },
  {
    id: "groupes-electrogenes",
    slug: "groupes-electrogenes",
    name: "Groupes électrogènes",
    shortDescription:
      "Groupes électrogènes diesel silencieux et solutions d'alimentation de secours.",
    group: "energie",
    iconName: "Zap",
    accent: "orange",
    image: "/products/groupe-electrogene.jpg",
    imageFit: "contain",
  },
  {
    id: "equipements-electriques",
    slug: "equipements-electriques",
    name: "Équipements électriques",
    shortDescription:
      "Stabilisateurs de tension, régulateurs, matériel d'alimentation et accessoires.",
    group: "energie",
    iconName: "Plug",
    accent: "red",
    image: "/products/stabilisateur-electrique.jpg",
    imageFit: "cover",
  },
  {
    id: "bureau",
    slug: "bureau",
    name: "Équipements de bureau",
    shortDescription:
      "Postes de travail complets, écrans, confort climatique et solutions pour bureaux.",
    group: "bureau",
    iconName: "Monitor",
    accent: "royal",
    image: "/products/bureau-equipe.jpg",
    imageFit: "cover",
  },
  {
    id: "mobilier-bureau",
    slug: "mobilier-bureau",
    name: "Mobilier de bureau",
    shortDescription:
      "Bureaux de direction, caissons, fauteuils et tables de réunion professionnels.",
    group: "bureau",
    iconName: "Briefcase",
    accent: "coral",
    image: "/products/mobilier-bureau.webp",
    imageFit: "cover",
  },
  {
    id: "mobilier",
    slug: "mobilier",
    name: "Mobilier",
    shortDescription:
      "Chaises, tables et mobilier fonctionnel pour aménager vos espaces de vie.",
    group: "autres",
    iconName: "Armchair",
    accent: "coral",
    image: "/products/cat-mobilier.png",
    imageFit: "cover",
  },
  {
    id: "decoration-accessoires",
    slug: "decoration-accessoires",
    name: "Décoration et accessoires",
    shortDescription:
      "Petits équipements de maison, entretien, décoration et produits importés variés.",
    group: "autres",
    iconName: "Lamp",
    accent: "orange",
    image: "/products/aspirateur-balai.jpg",
    imageFit: "cover",
  },
];

export const categoryGroups = [
  {
    id: "electromenager" as const,
    label: "Électroménager",
    description:
      "Froid, cuisson, lavage, lave-vaisselle, climatisation, téléviseurs et petit électroménager.",
  },
  {
    id: "sanitaire" as const,
    label: "WC & sanitaire",
    description:
      "Éviers design, robinetterie, chauffe-eau, équipements WC et solutions sanitaires.",
  },
  {
    id: "bureau" as const,
    label: "Bureau & mobilier de bureau",
    description:
      "Équipements professionnels, mobilier de bureau, tables de réunion et fauteuils.",
  },
  {
    id: "energie" as const,
    label: "Énergie & équipements électriques",
    description:
      "Groupes électrogènes, matériel d'alimentation électrique et accessoires associés.",
  },
  {
    id: "autres" as const,
    label: "Mobilier & décoration",
    description:
      "Chaises, tables, entretien de la maison, décoration et produits importés.",
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((cat) => cat.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((cat) => cat.slug === slug);
}
