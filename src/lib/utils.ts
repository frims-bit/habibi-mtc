import type { ProductPrice } from "@/types/catalog";
import { storeConfig } from "@/config/store";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: ProductPrice): string {
  if (
    storeConfig.pricingDisplayMode === "on_request" ||
    price.displayMode === "on_request" ||
    price.amount === null
  ) {
    return "Informations sur demande";
  }
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: price.currency,
    maximumFractionDigits: 0,
  }).format(price.amount);
}

export function getAvailabilityLabel(
  availability: "in_stock" | "on_order" | "unknown"
): string | null {
  switch (availability) {
    case "in_stock":
      return "Disponible";
    case "on_order":
      return "Sur commande";
    case "unknown":
    default:
      return null;
  }
}
