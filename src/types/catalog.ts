export type CategoryGroup =
  | "electromenager"
  | "energie"
  | "sanitaire"
  | "bureau"
  | "autres";

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  group: CategoryGroup;
  iconName:
    | "Refrigerator"
    | "Snowflake"
    | "Flame"
    | "WashingMachine"
    | "Wind"
    | "Tv"
    | "Zap"
    | "Plug"
    | "Armchair"
    | "Lamp"
    | "Droplets"
    | "Briefcase"
    | "Monitor";
  accent: "royal" | "coral" | "red" | "orange";
  /** Photographie représentative de la catégorie */
  image: string;
  /** Mode d'affichage de l'image ("contain" pour studio fond blanc, "cover" pour scène plein cadre) */
  imageFit?: "contain" | "cover";
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  /** Chemin du logo officiel dans /public/brands/ */
  logoUrl: string;
  /** Couleur de fond adaptée au logo afin de préserver son contraste d'origine */
  surfaceBg: string;
  description: string | null;
  tagline?: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductPrice {
  amount: number | null;
  currency: string;
  displayMode: "on_request" | "fixed";
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Identifiant de marque optionnel (null si produit multimarque ou non attribué) */
  brandId: string | null;
  categoryId: string;
  shortDescription: string;
  description: string;
  specifications: ProductSpecification[];
  /** Chemins d'images illustratives ou officielles */
  images: string[];
  /** Mode d'affichage de l'image ("contain" pour studio fond blanc, "cover" pour scène plein cadre) */
  imageFit?: "contain" | "cover";
  /** Indique s'il s'agit d'une illustration représentative de catégorie */
  isIllustrative: boolean;
  /** Mise en avant sur la page d'accueil */
  featured?: boolean;
  price: ProductPrice;
  /** Disponibilité si renseignée (ne jamais inventer) */
  availability: "in_stock" | "on_order" | "unknown";
  visualAccent?: "royal" | "coral" | "red" | "orange";
}
