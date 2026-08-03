"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/language-store";
import { RESTAURANT } from "@/lib/config";
import { MenuOverlay } from "./MenuOverlay";

const HIGHLIGHTS = [
  { emoji: "🍹", label: "Cócteles" },
  { emoji: "🫒", label: "Tapas" },
  { emoji: "🍺", label: "Cervezas" },
  { emoji: "🍷", label: "Vinos & Vermut" },
  { emoji: "🥪", label: "Picoteo" },
  { emoji: "☕", label: "Cafés & Tés" },
  { emoji: "🍰", label: "Postres" },
  { emoji: "🥤", label: "Smoothies" },
];

export function MenuSection() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);

  // Mount first, then open (lets the overlay animate in)
  const openMenu = () => {
    setMenuMounted(true);
    // small tick so the overlay's useEffect fires after mount
    requestAnimationFrame(() => setMenuOpen(true));
  };

  // Signal overlay to animate out; it calls this after its exit animation
  const closeMenu = () => {
    setMenuOpen(false);
    setTimeout(() => setMenuMounted(false), 340);
  };

  return (
    <>
      <section id="menu" className="relative py-0 overflow-hidden" aria-labelledby="menu-heading">
        {/* Real photo background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('/menu-bg.jpg')` }}
        />

        {/* Dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-[#0D1F0D]/82" />

        {/* Subtle vignette edges */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none" />

        {/* Bottom organic divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7A9E50]/30 to-transparent" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="w-10 h-px bg-[#7A9E50]/60" />
            <svg viewBox="0 0 16 16" fill="#7A9E50" className="w-4 h-4 leaf-float">
              <path d="M8 1C5 1 2 5 2 8.5c0 3.5 2.5 6 6 7.5 0-3 1-5 2-7.5 1 2.5 2 4.5 2 7.5 3.5-1.5 6-4 6-7.5C14 5 11 1 8 1z" />
            </svg>
            <span className="text-[#7A9E50] text-xs font-bold tracking-[0.2em] uppercase">{t.menu.title}</span>
            <svg viewBox="0 0 16 16" fill="#7A9E50" className="w-4 h-4 leaf-float" style={{ animationDelay: "1s", transform: "scaleX(-1)" }}>
              <path d="M8 1C5 1 2 5 2 8.5c0 3.5 2.5 6 6 7.5 0-3 1-5 2-7.5 1 2.5 2 4.5 2 7.5 3.5-1.5 6-4 6-7.5C14 5 11 1 8 1z" />
            </svg>
            <div className="w-10 h-px bg-[#7A9E50]/60" />
          </div>

          {/* Heading */}
          <h2
            id="menu-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F7F3E8] mb-4 leading-tight"
          >
            Nuestra Carta
          </h2>
          <p className="text-[#D4E3C6] text-lg mb-14 max-w-md mx-auto leading-relaxed">
            Del desayuno al último cóctel frente al mar — todo en nuestra carta.
          </p>

          {/* Category chips */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {HIGHLIGHTS.map(({ emoji, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 text-[#D4E3C6] text-sm px-4 py-2 transition-all cursor-default"
                style={{
                  background: "rgba(90,122,58,0.15)",
                  border: "1px solid rgba(122,158,80,0.25)",
                  backdropFilter: "blur(8px)",
                  borderRadius: "2rem 0.5rem 2rem 0.5rem",
                }}
              >
                <span>{emoji}</span>
                {label}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Primary — animated open overlay */}
            <div className="relative inline-flex items-center justify-center">
              {/* Pulse glow */}
              <span
                className="absolute rounded-full pointer-events-none"
                style={{
                  inset: "-6px",
                  background: "rgba(122,158,80,0.18)",
                  animation: "btnGlowPulse 2.4s ease-in-out infinite",
                }}
              />
              <button
                onClick={() => openMenu()}
                className="relative inline-flex items-center gap-3 text-white font-semibold text-lg px-8 py-4 rounded-full overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #8B6840 0%, #6B4F30 50%, #8B6840 100%)",
                  backgroundSize: "200% 200%",
                  boxShadow: "0 8px 30px rgba(139,104,64,0.5), inset 0 1px 0 rgba(255,255,255,0.15)",
                  animation: "btnShimmer 3s ease infinite",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.07)";
                  e.currentTarget.style.boxShadow = "0 12px 40px rgba(139,104,64,0.65), inset 0 1px 0 rgba(255,255,255,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(139,104,64,0.5), inset 0 1px 0 rgba(255,255,255,0.15)";
                }}
              >
                {/* Shimmer sweep */}
                <span
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)",
                    animation: "btnSweep 2.8s ease-in-out infinite",
                  }}
                />
                {/* Menu icon */}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5 relative">
                  <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
                </svg>
                <span className="relative">Ver carta completa</span>
                {/* Arrow that slides on hover */}
                <span
                  className="relative flex items-center justify-center w-7 h-7 rounded-full"
                  style={{ background: "rgba(255,255,255,0.18)" }}
                >
                  <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </span>
              </button>
            </div>


          </div>

          <style>{`
            @keyframes btnGlowPulse {
              0%, 100% { opacity: 0.6; transform: scale(1); }
              50%       { opacity: 1;   transform: scale(1.08); }
            }
            @keyframes btnShimmer {
              0%   { background-position: 0% 50%; }
              50%  { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
            @keyframes btnSweep {
              0%   { transform: translateX(-100%); }
              60%  { transform: translateX(100%); }
              100% { transform: translateX(100%); }
            }
          `}</style>

          <p className="mt-8 text-[#B5C9A1] text-xs tracking-wide">
            299 artículos · 18 categorías · Santa Clara Playa-bar
          </p>
        </div>
      </section>

      {/* Full-screen menu overlay — stays mounted during exit animation */}
      {menuMounted && <MenuOverlay isOpen={menuOpen} onClose={closeMenu} />}
    </>
  );
}
