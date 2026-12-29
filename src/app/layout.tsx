import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsAppButton } from "@/components/layout/FloatingWhatsAppButton";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { storeConfig } from "@/config/store";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${storeConfig.name} — Électroménager, énergie & équipements importés`,
    template: `%s | ${storeConfig.name}`,
  },
  description: storeConfig.description,
  keywords: [
    "HABIBI MTC",
    "Moumine Trade Center",
    "Togo",
    "électroménager",
    "importation",
    "réfrigérateur",
    "congélateur",
    "groupe électrogène",
    "équipements électriques",
    "NEON",
    "SMART TECHNOLOGY",
    "SHARP",
    "ROCH",
    "NEXON",
    "SAMPRA",
    "FIZZEN",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${plusJakarta.variable} ${outfit.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#FDFCFC] font-sans text-[#050404] antialiased">
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
