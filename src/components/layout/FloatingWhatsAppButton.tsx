"use client";

import { MessageCircle } from "lucide-react";
import {
  buildWhatsAppUrl,
  getGeneralWhatsAppMessage,
  storeConfig,
} from "@/config/store";

export function FloatingWhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl(getGeneralWhatsAppMessage());

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contacter ${storeConfig.name} sur WhatsApp au ${storeConfig.whatsappDisplay}`}
      title={`Écrire sur WhatsApp (${storeConfig.whatsappDisplay})`}
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-[#050404] shadow-lg shadow-[#25D366]/30 transition duration-200 hover:scale-[1.05] hover:brightness-95 active:scale-[0.98] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
