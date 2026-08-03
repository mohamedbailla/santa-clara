"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/language-store";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV_ITEMS = [
  { key: "inicio" as const, href: "#inicio" },
  { key: "menu" as const, href: "#menu" },
  { key: "galeria" as const, href: "#galeria" },
  { key: "reservas" as const, href: "#reservas" },
  { key: "opiniones" as const, href: "#opiniones" },
  { key: "ubicacion" as const, href: "#ubicacion" },
  { key: "contacto" as const, href: "#contacto" },
] as const;

// Tiny inline leaf SVG for the reserve button accent
function LeafAccent({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 1C4 1 1 5 1 9c0 3 2 5 5 6 0-3 1-5 2-7 1 2 2 4 2 7 3-1 5-3 5-6 0-4-3-8-7-8z" />
    </svg>
  );
}

export function Navbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? "bg-[#FBF9F2]/95 backdrop-blur-md shadow-sm border-b border-[#B5C9A1]/40 py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            {/* Logo */}
            <button onClick={() => scrollTo("#inicio")} className="flex items-center focus:outline-none">
              <img
                src="/logo.png"
                alt="Santa Clara Playa-bar"
                className="h-10 w-auto transition-all duration-300"
                style={scrolled ? {} : { filter: "brightness(0) invert(1)" }}
              />
            </button>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.key}
                  onClick={() => scrollTo(item.href)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    scrolled
                      ? "text-[#2D4A2D]/80 hover:text-[#2D4A2D] hover:bg-[#B5C9A1]/30"
                      : "text-white/90 hover:text-white hover:bg-white/15"
                  }`}
                >
                  {t.nav[item.key]}
                </button>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <div className="hidden md:block">
                <LanguageSwitcher />
              </div>
              <button
                onClick={() => scrollTo("#reservas")}
                className={`hidden sm:flex items-center gap-1.5 px-4 py-2 text-sm font-semibold transition-all active:scale-95 ${
                  scrolled
                    ? "bg-[#2D4A2D] hover:bg-[#3D6B3D] text-white shadow-md"
                    : "bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/40 text-white"
                }`}
                style={{ borderRadius: "2rem 0.75rem 2rem 0.75rem" }}
              >
                <LeafAccent className="w-3.5 h-3.5" />
                {t.nav.reservar}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-2 rounded-lg transition-colors ${
                  scrolled ? "text-[#2D4A2D] hover:bg-[#B5C9A1]/30" : "text-white hover:bg-white/20"
                }`}
                aria-label="Toggle menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setIsOpen(false)}>
          <div className="absolute inset-0 bg-[#1A2E1A]/40 backdrop-blur-sm" />
        </div>
      )}

      {/* Mobile drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 shadow-2xl transform transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background: "linear-gradient(160deg, #1A2E1A 0%, #2D4A2D 60%, #3D5C30 100%)",
        }}
      >
        {/* Decorative leaves in drawer */}
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
          <svg viewBox="0 0 120 120" fill="white">
            <path d="M60 10C30 10 10 40 10 65c0 20 12 35 30 40 0-15 5-28 10-40 5 12 10 25 10 40 18-5 30-20 30-40C90 40 90 10 60 10z" />
          </svg>
        </div>
        <div className="p-6 pt-16 relative">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="mb-6">
            <img src="/logo.png" alt="Santa Clara Playa-bar" className="h-9 w-auto brightness-0 invert" />
          </div>
          <nav className="space-y-1 mb-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => scrollTo(item.href)}
                className="w-full text-left px-4 py-3 rounded-xl text-white/80 font-medium hover:text-white hover:bg-white/10 transition-colors"
              >
                {t.nav[item.key]}
              </button>
            ))}
          </nav>
          <button
            onClick={() => scrollTo("#reservas")}
            className="w-full flex items-center justify-center gap-2 bg-[#7A9E50] hover:bg-[#8AB560] text-white py-3 font-semibold transition-colors mb-4"
            style={{ borderRadius: "2rem 0.75rem 2rem 0.75rem" }}
          >
            <LeafAccent className="w-4 h-4" />
            {t.nav.reservar}
          </button>
          <div className="flex justify-center">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </>
  );
}
