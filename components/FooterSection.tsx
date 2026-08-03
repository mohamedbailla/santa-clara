"use client";

import { useLanguage } from "@/lib/language-store";
import { RESTAURANT } from "@/lib/config";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Instagram, Facebook, MessageCircle, Lock } from "lucide-react";

const NAV_ITEMS = [
  { key: "inicio" as const, href: "#inicio" },
  { key: "menu" as const, href: "#menu" },
  { key: "galeria" as const, href: "#galeria" },
  { key: "reservas" as const, href: "#reservas" },
  { key: "opiniones" as const, href: "#opiniones" },
  { key: "ubicacion" as const, href: "#ubicacion" },
  { key: "contacto" as const, href: "#contacto" },
] as const;

export function FooterSection() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1A2E1A] text-white" aria-label="Footer">
      {/* Reserve CTA banner */}
      <div className="bg-[#3D6B3D] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display text-xl font-semibold text-white">
              ¿Lista para disfrutar del Mediterráneo?
            </div>
            <div className="text-white/80 text-sm mt-1">{t.footer.description}</div>
          </div>
          <button
            onClick={() => scrollTo("#reservas")}
            className="flex-shrink-0 bg-white text-[#7A9E50] hover:bg-[#D4E3C6] px-7 py-3 rounded-full font-semibold transition-colors shadow-md"
          >
            {t.footer.reserve_cta}
          </button>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img
                src="/logo.png"
                alt="Santa Clara Playa-bar"
                className="h-12 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-5">
              {t.footer.description}
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a
                href={RESTAURANT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 bg-white/8 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              {RESTAURANT.facebook ? (
                <a
                  href={RESTAURANT.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 bg-white/8 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              ) : (
                <div className="w-9 h-9 bg-white/5 rounded-full flex items-center justify-center opacity-40" title="Facebook — pendiente">
                  <Facebook className="w-4 h-4" />
                </div>
              )}
              {RESTAURANT.whatsapp && (
                <a
                  href={`https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 bg-emerald-600/70 hover:bg-emerald-600 rounded-full flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t.footer.nav_title}
            </h3>
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="group relative flex items-center gap-2 text-white/70 hover:text-white text-sm py-1.5 transition-all duration-200 w-full text-left"
                  >
                    {/* Animated left bar */}
                    <span
                      className="flex-shrink-0 h-3.5 w-0.5 rounded-full bg-[#7A9E50] opacity-0 scale-y-50 group-hover:opacity-100 group-hover:scale-y-100 transition-all duration-300"
                    />
                    {/* Label with underline grow */}
                    <span className="relative">
                      {t.nav[item.key]}
                      <span className="absolute left-0 -bottom-0.5 h-px bg-[#7A9E50] w-0 group-hover:w-full transition-all duration-300" />
                    </span>
                    {/* Arrow nudge */}
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0 transition-all duration-200 text-[#7A9E50]"
                    >
                      <path d="M2 6h8M6 2l4 4-4 4" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t.footer.contact_title}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>{RESTAURANT.address}</li>
              <li>{RESTAURANT.postalCode} {RESTAURANT.city}</li>
              <li>
                <a href={`tel:${RESTAURANT.phone}`} className="hover:text-white transition-colors">
                  {RESTAURANT.phone}
                </a>
              </li>
              <li>
                {RESTAURANT.email ? (
                  <a href={`mailto:${RESTAURANT.email}`} className="hover:text-white transition-colors">
                    {RESTAURANT.email}
                  </a>
                ) : (
                  <span className="italic opacity-50">Email — pendiente</span>
                )}
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t.footer.hours_title}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>{t.footer.hours_weekdays}</li>
              <li>{t.footer.hours_weekend}</li>
              <li>{t.footer.hours_sunday}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-white/60 text-xs text-center sm:text-left">
            © {year} {RESTAURANT.name}. {t.footer.copyright}
          </div>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="text-white/60 hover:text-[#B5C9A1] text-xs transition-colors underline-offset-2 hover:underline">
              {t.footer.privacy}
            </a>
            <span className="text-white/20">·</span>
            <a href="/cookies" className="text-white/60 hover:text-[#B5C9A1] text-xs transition-colors underline-offset-2 hover:underline">
              {t.footer.cookies}
            </a>
            <LanguageSwitcher compact />
            <a
              href="/admin"
              aria-label="Panel de administración"
              title="Acceso administrador"
              className="w-7 h-7 flex items-center justify-center rounded-full text-white/30 hover:text-white/70 hover:bg-white/10 transition-all duration-200"
            >
              <Lock className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
