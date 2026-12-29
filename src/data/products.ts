import type { Product } from "@/types/catalog";

/**
 * Catalogue vitrine HABIBI MTC enrichi avec les visuels modernes fournis.
 * Aucun prix ni stock fictif n'est affiché (« Informations sur demande »).
 */
export const products: Product[] = [
  {
    id: "prod-refrigerateur",
    slug: "refrigerateurs-multi-portes-et-combines",
    name: "Réfrigérateurs modernes",
    brandId: "neon",
    categoryId: "refrigerateurs",
    shortDescription:
      "Réfrigérateurs multi-portes, américains et combinés 2 portes en inox ou finition noire.",
    description:
      "HABIBI MTC propose une gamme variée de réfrigérateurs modernes (4 portes, américain avec distributeur, combiné 2 portes). Contactez notre équipe pour connaître les modèles, capacités et finitions disponibles en boutique.",
    specifications: [
      { label: "Catégorie", value: "Réfrigérateurs" },
      { label: "Formats", value: "Multi-portes, américain, combiné 2 portes" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: [
      "/products/frigo-4-portes.jpg",
      "/products/frigo-americain.jpg",
      "/products/frigo-combine-inox.jpg",
    ],
    imageFit: "contain",
    isIllustrative: true,
    featured: true,
    visualAccent: "royal",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-congelateur",
    slug: "congelateurs-coffres-et-armoires",
    name: "Congélateurs coffres modernes",
    brandId: "roch",
    categoryId: "congelateurs",
    shortDescription:
      "Congélateurs coffres compacts et double porte grande capacité pour maison et commerces.",
    description:
      "Découvrez nos congélateurs conçus pour la conservation longue durée : modèles compacts simple couvercle ou grands coffres double porte. Demandez les références et disponibilités actuelles directement auprès de HABIBI MTC.",
    specifications: [
      { label: "Catégorie", value: "Congélateurs" },
      { label: "Formats", value: "Compact simple porte & double porte" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: [
      "/products/congelateur-double-gris.jpg",
      "/products/congelateur-double-blanc.jpg",
      "/products/congelateur-compact.jpg",
    ],
    imageFit: "contain",
    isIllustrative: true,
    featured: true,
    visualAccent: "coral",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-cuisiniere",
    slug: "cuisinieres-et-fours-modernes",
    name: "Cuisinière inox avec four",
    brandId: "sampra",
    categoryId: "cuisinieres-fours",
    shortDescription:
      "Cuisinière inox moderne multi-feux avec four vitré et couvercle de protection.",
    description:
      "Cuisinières et fours pensés pour un usage quotidien fiable et une cuisine moderne. Contactez HABIBI MTC sur WhatsApp ou par téléphone pour obtenir les détails techniques des modèles disponibles.",
    specifications: [
      { label: "Catégorie", value: "Cuisinières et fours" },
      { label: "Finition illustrée", value: "Acier inoxydable & porte vitrée noire" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/cuisiniere-inox.jpg"],
    imageFit: "contain",
    isIllustrative: true,
    featured: true,
    visualAccent: "red",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-lave-linge",
    slug: "machines-a-laver-modernes",
    name: "Machines à laver modernes",
    brandId: "smart-technology",
    categoryId: "machines-a-laver",
    shortDescription:
      "Lave-linge double bac, à chargement frontal ou par le dessus adaptés à tous les foyers.",
    description:
      "HABIBI MTC met à disposition plusieurs gammes de machines à laver pratiques et robustes. Renseignez-vous auprès de la boutique sur les capacités et modèles disponibles.",
    specifications: [
      { label: "Catégorie", value: "Machines à laver" },
      { label: "Marque associée", value: "SMART TECHNOLOGY (et autres marques)" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/lave-linge-moderne.jpg"],
    imageFit: "contain",
    isIllustrative: true,
    featured: true,
    visualAccent: "royal",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-climatiseur",
    slug: "climatiseurs-muraux-split",
    name: "Climatiseurs split modernes",
    brandId: "sharp",
    categoryId: "climatiseurs",
    shortDescription:
      "Climatiseurs muraux split Dual Inverter avec unité extérieure et télécommande.",
    description:
      "Gardez vos espaces frais et confortables grâce à notre offre en climatisation split moderne. Contactez-nous pour connaître les puissances, marques et modèles disponibles en boutique.",
    specifications: [
      { label: "Catégorie", value: "Climatiseurs" },
      { label: "Type", value: "Split mural / Dual Inverter" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: [
      "/products/climatiseur-dual-inverter.jpg",
      "/products/climatiseur-mural.jpg",
    ],
    imageFit: "contain",
    isIllustrative: true,
    featured: true,
    visualAccent: "orange",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-televiseur",
    slug: "televiseurs-smart-tv",
    name: "Smart TV & Téléviseurs 43\"",
    brandId: "nexon",
    categoryId: "televiseurs",
    shortDescription:
      "Téléviseurs Smart TV haute définition avec connectivité complète pour salon et bureau.",
    description:
      "Une offre variée de téléviseurs Smart TV disponibles chez HABIBI MTC. Contactez notre équipe pour vérifier les diagonales, fonctionnalités et références en stock.",
    specifications: [
      { label: "Catégorie", value: "Téléviseurs" },
      { label: "Marque associée", value: "NEXON (et autres marques disponibles)" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/televiseur-smart.jpg"],
    imageFit: "contain",
    isIllustrative: true,
    featured: true,
    visualAccent: "royal",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-sanitaire-evier",
    slug: "eviers-modernes-wc-et-sanitaire",
    name: "Éviers design, WC & Sanitaire",
    brandId: null,
    categoryId: "wc-sanitaire",
    shortDescription:
      "Éviers cascade et double bac en acier noir, robinetterie moderne, WC et équipements sanitaires.",
    description:
      "Découvrez notre gamme WC et sanitaire : éviers multifonctions modernes avec robinetterie intégrée, chauffe-eau et équipements sanitaires pour habitations, bureaux et projets immobiliers.",
    specifications: [
      { label: "Catégorie", value: "WC et sanitaire" },
      { label: "Équipements", value: "Éviers cascade, double bac, robinetterie, WC, chauffe-eau" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: [
      "/products/wc-sanitaire.jpg",
      "/products/evier-cascade-noir.jpg",
      "/products/evier-double-noir.jpg",
      "/products/chauffe-eau.jpg",
    ],
    imageFit: "cover",
    isIllustrative: true,
    featured: false,
    visualAccent: "coral",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-lave-vaisselle",
    slug: "lave-vaisselle-inox-et-comptoir",
    name: "Lave-vaisselle inox & comptoir",
    brandId: "sampra",
    categoryId: "cuisinieres-fours",
    shortDescription:
      "Lave-vaisselle compacts de comptoir et modèles pose libre en acier inoxydable.",
    description:
      "Équipez votre cuisine avec des lave-vaisselle modernes adaptés aussi bien aux petits espaces qu'aux grandes familles. Demandez les références disponibles chez HABIBI MTC.",
    specifications: [
      { label: "Catégorie", value: "Électroménager cuisine" },
      { label: "Formats", value: "Comptoir compact & pose libre inox" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: [
      "/products/lave-vaisselle-comptoir.jpg",
      "/products/lave-vaisselle-inox.jpg",
    ],
    imageFit: "contain",
    isIllustrative: true,
    featured: false,
    visualAccent: "royal",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-hotte",
    slug: "hotte-aspirante-moderne-led",
    name: "Hotte aspirante noire LED",
    brandId: "neon",
    categoryId: "cuisinieres-fours",
    shortDescription:
      "Hotte aspirante murale noire tactile avec éclairage LED intégré pour cuisine moderne.",
    description:
      "Hotte aspirante au design contemporain avec panneau tactile et éclairage LED, idéale pour accompagner nos cuisinières modernes.",
    specifications: [
      { label: "Catégorie", value: "Cuisinières et fours (ventilation cuisine)" },
      { label: "Commandes", value: "Panneau tactile & éclairage LED" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/hotte-aspirante.jpg"],
    imageFit: "contain",
    isIllustrative: true,
    featured: false,
    visualAccent: "red",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-blender",
    slug: "blender-haute-puissance",
    name: "Blender haute puissance",
    brandId: "smart-technology",
    categoryId: "cuisinieres-fours",
    shortDescription:
      "Blender multi-vitesses robuste pour smoothies, jus et préparations culinaires.",
    description:
      "Blender performant avec bol grande capacité et variateur de vitesse, conçu pour un usage domestique ou professionnel (bars, restaurants).",
    specifications: [
      { label: "Catégorie", value: "Petit électroménager cuisine" },
      { label: "Commandes", value: "Variateur de vitesse & fonction Pulse" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/blender-pro.jpg"],
    imageFit: "contain",
    isIllustrative: true,
    featured: false,
    visualAccent: "red",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-air-fryer",
    slug: "friteuse-sans-huile-air-fryer",
    name: "Friteuse sans huile (Air Fryer)",
    brandId: "smart-technology",
    categoryId: "cuisinieres-fours",
    shortDescription:
      "Friteuse à air chaud digitale au design noir moderne pour une cuisson pratique au quotidien.",
    description:
      "Préparez facilement vos plats du quotidien avec nos friteuses sans huile à commandes digitales. Contactez HABIBI MTC pour connaître les capacités, marques et tarifs disponibles.",
    specifications: [
      { label: "Catégorie", value: "Cuisinières et fours (petit électroménager)" },
      { label: "Commandes", value: "Panneau tactile digital" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/air-fryer.jpg"],
    imageFit: "contain",
    isIllustrative: true,
    featured: false,
    visualAccent: "red",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-aspirateur",
    slug: "aspirateurs-balai-et-traineau",
    name: "Aspirateurs balai & traîneau",
    brandId: "nexon",
    categoryId: "decoration-accessoires",
    shortDescription:
      "Aspirateurs modernes maniables pour l'entretien quotidien de la maison et des bureaux.",
    description:
      "Retrouvez différents formats d'aspirateurs — modèles balais compacts ou traîneaux performants — pour un nettoyage rapide et efficace. Demandez nos disponibilités en boutique.",
    specifications: [
      { label: "Catégorie", value: "Décoration et accessoires (entretien maison)" },
      { label: "Formats", value: "Aspirateur balai & aspirateur traîneau" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: [
      "/products/aspirateur-traineau.jpg",
      "/products/aspirateur-balai.jpg",
    ],
    imageFit: "contain",
    isIllustrative: true,
    featured: false,
    visualAccent: "royal",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-bouilloire",
    slug: "bouilloire-electrique-inox",
    name: "Bouilloire électrique inox",
    brandId: "neon",
    categoryId: "cuisinieres-fours",
    shortDescription:
      "Bouilloire électrique sans fil en acier inoxydable avec base pivotante.",
    description:
      "Pratique et rapide pour la cuisine ou le bureau, la bouilloire électrique en inox fait partie des petits équipements importés proposés par HABIBI MTC.",
    specifications: [
      { label: "Catégorie", value: "Petit électroménager cuisine" },
      { label: "Finition", value: "Acier inoxydable & socle noir" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/bouilloire-inox.jpg"],
    imageFit: "contain",
    isIllustrative: true,
    featured: false,
    visualAccent: "orange",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-chauffe-eau",
    slug: "chauffe-eau-electrique-mural",
    name: "Chauffe-eau électrique mural",
    brandId: null,
    categoryId: "wc-sanitaire",
    shortDescription:
      "Chauffe-eau mural compact et moderne pour salles de bain domestiques et professionnelles.",
    description:
      "Solutions d'eau chaude sanitaire électrique adaptées aux habitations et locaux professionnels. Contactez HABIBI MTC pour connaître les capacités disponibles.",
    specifications: [
      { label: "Catégorie", value: "WC et sanitaire / Équipements électriques" },
      { label: "Installation", value: "Mural vertical" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/chauffe-eau.jpg"],
    imageFit: "contain",
    isIllustrative: true,
    featured: false,
    visualAccent: "coral",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-bureau",
    slug: "equipements-et-mobilier-de-bureau",
    name: "Bureau & Mobilier de bureau",
    brandId: null,
    categoryId: "mobilier-bureau",
    shortDescription:
      "Bureaux, fauteuils, tables de réunion et équipements professionnels pour entreprises.",
    description:
      "Aménagez vos locaux professionnels avec nos gammes de mobilier de bureau et équipements adaptés (écrans, climatisation, fontaines, mobilier). Contactez HABIBI MTC pour un devis.",
    specifications: [
      { label: "Catégorie", value: "Bureau & Mobilier de bureau" },
      { label: "Usage", value: "Entreprises, administrations et télétravail" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/mobilier-bureau.webp", "/products/bureau-equipe.jpg"],
    imageFit: "cover",
    isIllustrative: true,
    featured: false,
    visualAccent: "royal",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-stabilisateur",
    slug: "stabilisateurs-et-equipements-electriques",
    name: "Stabilisateurs & Équipements électriques",
    brandId: "mtc",
    categoryId: "equipements-electriques",
    shortDescription:
      "Régulateurs et stabilisateurs de tension 220V pour protéger vos appareils électriques.",
    description:
      "Protégez vos équipements électroménagers et professionnels contre les variations de tension grâce à nos stabilisateurs et matériels électriques.",
    specifications: [
      { label: "Catégorie", value: "Équipements électriques" },
      { label: "Tension", value: "220V — Protection & régulation" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/stabilisateur-electrique.jpg"],
    imageFit: "cover",
    isIllustrative: true,
    featured: false,
    visualAccent: "red",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-generateur",
    slug: "groupes-electrogenes-capotes-et-portables",
    name: "Groupes électrogènes Diesel",
    brandId: "fizzen",
    categoryId: "groupes-electrogenes",
    shortDescription:
      "Groupes électrogènes diesel silencieux pour particuliers, boutiques et entreprises.",
    description:
      "Des groupes électrogènes adaptés à différents besoins d'alimentation. Demandez conseil à HABIBI MTC pour identifier la puissance adaptée à votre usage.",
    specifications: [
      { label: "Catégorie", value: "Groupes électrogènes" },
      { label: "Marque associée", value: "FIZZEN / MTC (et autres marques)" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/groupe-electrogene.jpg"],
    imageFit: "contain",
    isIllustrative: true,
    featured: false,
    visualAccent: "orange",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
  {
    id: "prod-mobilier",
    slug: "mobilier-chaises-et-tables",
    name: "Mobilier — Chaises & tables",
    brandId: null,
    categoryId: "mobilier",
    shortDescription:
      "Chaises, tables et mobilier fonctionnel pour aménager vos espaces.",
    description:
      "Découvrez notre sélection de mobilier importé pour les habitations, bureaux et espaces professionnels. Informations et disponibilités sur simple demande.",
    specifications: [
      { label: "Catégorie", value: "Mobilier" },
      { label: "Tarifs & disponibilité", value: "Informations sur demande" },
    ],
    images: ["/products/cat-mobilier.png"],
    imageFit: "cover",
    isIllustrative: true,
    featured: false,
    visualAccent: "coral",
    price: { amount: null, currency: "XOF", displayMode: "on_request" },
    availability: "unknown",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getProductsByBrand(brandId: string): Product[] {
  return products.filter((p) => p.brandId === brandId);
}

export function getSimilarProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.categoryId === product.categoryId
  );
  const others = products.filter(
    (p) => p.id !== product.id && p.categoryId !== product.categoryId
  );
  return [...sameCategory, ...others].slice(0, limit);
}
