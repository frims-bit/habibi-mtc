"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/catalogue", label: "Nos produits" },
  { href: "/marques", label: "Nos marques" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-[#E5E7F0] bg-[#FDFCFC]/95 py-2.5 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-[#FDFCFC]/90 py-4 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 focus-visible:rounded-lg" aria-label="Accueil HABIBI MTC">
          <BrandLogo size={scrolled ? "sm" : "md"} />
        </Link>

        {/* Navigation desktop */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-[#1E1F89]"
                    : "text-[#050404]/75 hover:bg-[#1E1F89]/5 hover:text-[#1E1F89]"
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#DB2932]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action principale desktop */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#1E1F89] px-5 py-2.5 text-sm font-semibold text-[#FDFCFC] shadow-sm transition hover:bg-[#141566] active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" />
            Nous contacter
          </Link>
        </div>

        {/* Bouton menu mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7F0] text-[#1E1F89] transition hover:bg-[#1E1F89]/5 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#E5E7F0] bg-[#FDFCFC] md:hidden"
          >
            <nav
              aria-label="Navigation mobile"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4"
            >
              {navItems.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-xl px-4 py-3 text-base font-medium transition",
                      active
                        ? "bg-[#1E1F89]/8 text-[#1E1F89]"
                        : "text-[#050404]/80 hover:bg-[#F5F5FA]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#1E1F89] px-5 py-3 text-sm font-semibold text-[#FDFCFC]"
              >
                <Phone className="h-4 w-4" />
                Nous contacter
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
