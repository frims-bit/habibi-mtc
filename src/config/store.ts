/**
 * Configuration officielle centralisée de HABIBI MTC.
 * Les numéros de téléphone, le lien WhatsApp, les logos et le lien Google Maps
 * correspondent exactement aux informations officielles communiquées.
 * Aucune adresse e-mail ni coordonnée GPS fictive n'est renseignée.
 */

export interface StoreConfig {
  name: string;
  parentGroup: string;
  parentSlogan: string;
  tagline: string;
  description: string;
  country: string;
  city: string;
  /** Adresse physique textuelle (null tant que non confirmée textuellement). */
  address: string | null;
  /** Numéro WhatsApp officiel (affichable) */
  whatsappDisplay: string;
  /** Numéro WhatsApp au format international sans '+' ni espaces */
  whatsappNumber: string;
  /** Second numéro de téléphone officiel (affichable) */
  phoneDisplay: string;
  /** Second numéro pour lien tel: */
  phoneHref: string;
  /** Adresse e-mail officielle (null : ne pas inventer d'e-mail). */
  email: string | null;
  /** Horaires d'ouverture (null tant que non confirmés). */
  openingHours: string | null;
  /** Lien officiel Google Maps fourni */
  googleMapsUrl: string;
  /** Liens réseaux sociaux confirmés (laisser null tant que non fournis). */
  socialLinks: {
    facebook: string | null;
    instagram: string | null;
    tiktok: string | null;
    linkedin: string | null;
  };
  /**
   * Mode d'affichage tarifaire.
   * Par défaut : 'on_request' (« Informations sur demande »).
   */
  pricingDisplayMode: "on_request" | "show_when_available";
  /** Logo officiel HABIBI MTC */
  logoPath: string;
  /** Logo officiel MTC (Moumine Trade Center) */
  mtcLogoPath: string;
  /** Endpoint API/service de formulaire externe optionnel (ex: Formspree) */
  contactFormEndpoint: string | null;
}

export const storeConfig: StoreConfig = {
  name: "HABIBI MTC",
  parentGroup: "Moumine Trade Center",
  parentSlogan: "MTC, c'est la confiance !",
  tagline: "Électroménager, énergie & équipements importés",
  description:
    "HABIBI MTC vous accompagne dans vos besoins en électroménager, équipements électriques et produits importés, avec une offre diversifiée pour les particuliers et les professionnels.",
  country: "Togo",
  city: process.env.NEXT_PUBLIC_STORE_CITY || "Togo",
  address: process.env.NEXT_PUBLIC_STORE_ADDRESS || null,
  whatsappDisplay: "+228 96 94 94 45",
  whatsappNumber: "22896949445",
  phoneDisplay: "+228 70 28 94 00",
  phoneHref: "tel:+22870289400",
  email: process.env.NEXT_PUBLIC_STORE_EMAIL || null,
  openingHours: process.env.NEXT_PUBLIC_STORE_HOURS || null,
  googleMapsUrl: "https://maps.app.goo.gl/FaAFqcWdWzkWkmKH9?g_st=ic",
  socialLinks: {
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || null,
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || null,
    tiktok: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK || null,
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || null,
  },
  pricingDisplayMode: "on_request",
  logoPath: "/images/habibi-mtc-logo.jpg",
  mtcLogoPath: "/brands/mtc.jpg",
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || null,
};

export function getGeneralWhatsAppMessage(): string {
  return "Bonjour HABIBI MTC, je vous contacte depuis votre site web et souhaiterais obtenir des informations sur vos produits.";
}

export function getProductWhatsAppMessage(productName: string): string {
  return `Bonjour HABIBI MTC, je vous contacte depuis votre site web et souhaiterais obtenir des informations sur le produit : ${productName}.`;
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = storeConfig.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
