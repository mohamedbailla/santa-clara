"use client";

import { useLanguage } from "@/lib/language-store";
import { OpeningHoursStatus } from "./OpeningHoursStatus";

export function AboutSection() {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="nosotros" className="py-20 relative overflow-hidden" style={{ background: "#F7F3E8" }} aria-labelledby="about-heading">
      {/* Subtle forest texture blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#B5C9A1]/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#7A9E50]/10 blur-2xl pointer-events-none" />

      {/* Corner branch decoration */}
      <div className="absolute top-8 right-8 opacity-10 pointer-events-none">
        <svg viewBox="0 0 120 120" fill="#5A7A3A" className="w-28 h-28">
          <path d="M20 100 Q60 60 100 20" stroke="#5A7A3A" strokeWidth="3" fill="none" />
          <path d="M60 60 Q80 30 100 10" stroke="#5A7A3A" strokeWidth="2" fill="none" />
          <ellipse cx="85" cy="25" rx="12" ry="18" transform="rotate(-30 85 25)" />
          <ellipse cx="100" cy="12" rx="10" ry="15" transform="rotate(-45 100 12)" />
          <ellipse cx="70" cy="45" rx="10" ry="15" transform="rotate(-20 70 45)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div
              className="relative overflow-hidden max-w-md mx-auto lg:max-w-none shadow-2xl aspect-[4/5]"
              style={{ borderRadius: "40% 20% 40% 20% / 30% 40% 30% 40%" }}
            >
              <img
                src="/about-terrace.jpg"
                alt="Terraza de Santa Clara Playa-bar al atardecer en Almería"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Forest-toned overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A2E1A]/35 to-transparent" />
            </div>

            {/* Leaf frame accent */}
            <div className="absolute -bottom-4 -left-4 opacity-25 pointer-events-none leaf-sway">
              <svg viewBox="0 0 80 100" fill="#5A7A3A" className="w-16 h-20">
                <path d="M40 5C20 5 5 28 5 50c0 20 12 38 35 48 23-10 35-28 35-48C75 28 60 5 40 5z" />
                <line x1="40" y1="5" x2="40" y2="98" stroke="#3D6B3D" strokeWidth="1.5" opacity="0.6" />
              </svg>
            </div>

            {/* Floating rating card */}
            <div
              className="absolute bottom-6 right-2 lg:-right-6 shadow-xl p-4 max-w-[170px]"
              style={{
                background: "linear-gradient(135deg, #FBF9F2 0%, #EDE5D0 100%)",
                borderRadius: "1.5rem 0.75rem 1.5rem 0.75rem",
                border: "1px solid rgba(181,201,161,0.5)",
              }}
            >
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-[#C8882A]" viewBox="0 0 20 20">
                    <path d="M10 1l2.39 4.84 5.34.78-3.86 3.77.91 5.31L10 13.27l-4.78 2.51.91-5.31L2.27 6.62l5.34-.78z" />
                  </svg>
                ))}
              </div>
              <div className="text-[#2D4A2D] font-bold text-base">4.9 / 5</div>
              <div className="text-xs text-[#5A7A3A]">+1.138 opiniones</div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-[#5A7A3A] text-sm font-semibold tracking-widest uppercase mb-4">
              <svg viewBox="0 0 16 16" fill="#5A7A3A" className="w-4 h-4 leaf-float">
                <path d="M8 1C5 1 2 5 2 8.5c0 3.5 2.5 6 6 7.5 0-3 1-5 2-7.5 1 2.5 2 4.5 2 7.5 3.5-1.5 6-4 6-7.5C14 5 11 1 8 1z" />
              </svg>
              {t.about.label}
            </div>
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1A2E1A] leading-tight mb-6"
            >
              {t.about.heading}
            </h2>
            <p className="text-[#2D4A2D] text-lg leading-relaxed mb-8">
              {t.about.body}
            </p>

            {/* Feature chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              {["🌊 Frente al mar", "🍹 Cócteles", "🥘 Tapas", "☀️ Terraza", "🌙 Hasta tarde"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="text-sm px-3 py-1.5 font-medium text-[#2D4A2D]"
                    style={{
                      background: "linear-gradient(135deg, #D4E3C6 0%, #B5C9A1 100%)",
                      borderRadius: "1.5rem 0.5rem 1.5rem 0.5rem",
                      border: "1px solid rgba(90,122,58,0.2)",
                    }}
                  >
                    {chip}
                  </span>
                )
              )}
            </div>

            {/* Opening hours */}
            <div
              className="p-5 mb-8 shadow-sm"
              style={{
                background: "linear-gradient(135deg, #FBF9F2 0%, #EDE5D0 100%)",
                border: "1px solid rgba(181,201,161,0.5)",
                borderRadius: "1.5rem 0.75rem 1.5rem 0.75rem",
              }}
            >
              <h3 className="font-semibold text-[#2D4A2D] mb-3 flex items-center gap-2">
                <svg viewBox="0 0 20 20" fill="#5A7A3A" className="w-4 h-4">
                  <path d="M10 2a8 8 0 1 0 0 16A8 8 0 0 0 10 2zm.75 4.5v4.25l3 1.75-.5.87-3.5-2V6.5h1z" />
                </svg>
                {t.about.hours_title}
              </h3>
              <OpeningHoursStatus />
            </div>

            <button
              onClick={() => scrollTo("reservas")}
              className="btn-leaf inline-flex items-center gap-2"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                <path d="M8 1C5 1 2 5 2 8.5c0 3.5 2.5 6 6 7.5 0-3 1-5 2-7.5 1 2.5 2 4.5 2 7.5 3.5-1.5 6-4 6-7.5C14 5 11 1 8 1z" />
              </svg>
              {t.about.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
