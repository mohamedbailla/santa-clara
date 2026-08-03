"use client";

import { useLanguage } from "@/lib/language-store";
import { MapPin, Star, Clock, ChevronDown } from "lucide-react";

// Floating leaf particle component
function FloatingLeaf({ style, delay }: { style: React.CSSProperties; delay: string }) {
  return (
    <div
      className="absolute pointer-events-none opacity-0"
      style={{
        ...style,
        animation: `leafDrift 12s ease-in ${delay} infinite`,
      }}
    >
      <svg viewBox="0 0 24 24" fill="rgba(122,158,80,0.6)" className="w-5 h-5 drop-shadow-sm">
        <path d="M12 2C7 2 2 7 2 12.5c0 4.5 3 7.5 7 9 0-4 1.5-7 3-10 1.5 3 3 6 3 10 4-1.5 7-4.5 7-9C22 7 17 2 12 2z" />
      </svg>
    </div>
  );
}

const LEAVES = [
  { style: { top: "10%", left: "8%"  }, delay: "0s"  },
  { style: { top: "5%",  left: "25%" }, delay: "2s"  },
  { style: { top: "15%", left: "60%" }, delay: "4s"  },
  { style: { top: "8%",  left: "80%" }, delay: "1s"  },
  { style: { top: "20%", left: "45%" }, delay: "6s"  },
  { style: { top: "3%",  left: "92%" }, delay: "3s"  },
];

export function HeroSection() {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/hero-bg.png')` }}
        role="img"
        aria-label="Interior de Santa Clara Playa-bar en Almería"
      />

      {/* Dark overlay — neutral, lets the photo breathe */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />

      {/* Subtle sunray effect from top-left */}
      <div
        className="absolute inset-0 pointer-events-none sunray-anim"
        style={{
          background:
            "conic-gradient(from 220deg at 15% 0%, rgba(200,136,42,0.15) 0deg, transparent 35deg, transparent 360deg)",
        }}
      />

      {/* Vine border top — subtle warm */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Floating leaves */}
      {LEAVES.map((l, i) => (
        <FloatingLeaf key={i} style={l.style} delay={l.delay} />
      ))}

      {/* Corner leaf decorations */}
      <div className="absolute top-20 left-4 opacity-20 pointer-events-none leaf-sway">
        <svg viewBox="0 0 80 120" fill="#7A9E50" className="w-12 h-16">
          <path d="M40 5C20 5 5 30 5 55c0 25 15 50 35 60 20-10 35-35 35-60C75 30 60 5 40 5z" />
          <line x1="40" y1="5" x2="40" y2="115" stroke="#5A7A3A" strokeWidth="1.5" opacity="0.5" />
        </svg>
      </div>
      <div className="absolute top-20 right-4 opacity-20 pointer-events-none leaf-sway" style={{ animationDelay: "1.5s" }}>
        <svg viewBox="0 0 80 120" fill="#7A9E50" className="w-10 h-14" style={{ transform: "scaleX(-1)" }}>
          <path d="M40 5C20 5 5 30 5 55c0 25 15 50 35 60 20-10 35-35 35-60C75 30 60 5 40 5z" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-20">
        {/* Location badge */}
        <div className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-sm border border-white/20 text-white text-sm px-4 py-1.5 rounded-full mb-8">
          <svg viewBox="0 0 16 16" fill="white" className="w-3.5 h-3.5 opacity-80">
            <path d="M8 1C5 1 2 5 2 8.5c0 4.5 6 10.5 6 10.5s6-6 6-10.5C14 5 11 1 8 1zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
          </svg>
          <span className="font-medium">Almería · España</span>
        </div>

        {/* Logo headline */}
        <h1 className="mb-6">
          <img
            src="/logo.png"
            alt="Santa Clara Playa-bar"
            className="mx-auto w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
            style={{ mixBlendMode: "screen", filter: "invert(1) brightness(2)" }}
          />
        </h1>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-white/40" />
          <svg viewBox="0 0 20 20" fill="rgba(255,255,255,0.6)" className="w-4 h-4 leaf-float">
            <path d="M10 2C6 2 2 6 2 10.5c0 3.5 2.5 6 6 7.5 0-3 1-5.5 2-8 1 2.5 2 5 2 8 3.5-1.5 6-4 6-7.5C18 6 14 2 10 2z" />
          </svg>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-white/40" />
        </div>

        {/* Subheadline */}
        <p className="text-white/90 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          {t.hero.subheadline}
        </p>

        {/* CTA buttons — Reservar Mesa left, Ver Menú right */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
          <button
            onClick={() => scrollTo("reservas")}
            className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white px-8 py-3.5 rounded-full font-semibold text-base transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 opacity-80">
              <path d="M6 2a1 1 0 0 0-1 1v1H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1V3a1 1 0 1 0-2 0v1H7V3a1 1 0 0 0-1-1zM4 8h12v8H4V8z"/>
            </svg>
            {t.hero.cta1}
          </button>
          <button
            onClick={() => scrollTo("menu")}
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white/80 px-8 py-3.5 rounded-full font-medium text-base transition-all"
          >
            {t.hero.cta2}
          </button>
        </div>

        {/* Info badges */}
        <div className="flex flex-wrap justify-center gap-3">
          {[
            { icon: <MapPin className="w-4 h-4 text-[#7A9E50]" />, text: t.hero.badge_location },
            { icon: <Star className="w-4 h-4 text-[#C8882A]" />, text: t.hero.badge_rating },
            { icon: <span className="font-bold text-sm text-[#7A9E50]">€</span>, text: t.hero.badge_price },
            { icon: <Clock className="w-4 h-4 text-[#7A9E50]" />, text: t.hero.badge_hours },
          ].map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-2 bg-black/30 backdrop-blur-sm border border-white/20 text-white text-sm px-4 py-2 rounded-full"
            >
              {badge.icon}
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom organic divider */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 40C180 75 360 10 540 45C720 80 900 15 1080 50C1260 80 1350 30 1440 50V80H0V40Z" fill="#F7F3E8" />
        </svg>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => scrollTo("nosotros")}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[#B5C9A1]/70 hover:text-[#B5C9A1] transition-colors animate-bounce z-10"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-7 h-7" />
      </button>
    </section>
  );
}
