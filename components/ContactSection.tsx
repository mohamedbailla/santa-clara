"use client";

import { useLanguage } from "@/lib/language-store";
import { RESTAURANT } from "@/lib/config";
import { Phone, Mail, MessageCircle, Instagram, Facebook, MapPin } from "lucide-react";

type ContactBtn = {
  label: string;
  value: string;
  href: string;
  icon: React.ReactNode;
  gradient: string;
  shadow: string;
  iconBg: string;
};

export function ContactSection() {
  const { t } = useLanguage();

  const buttons: ContactBtn[] = [
    {
      label: t.contact.address,
      value: `${RESTAURANT.address}, ${RESTAURANT.city}`,
      href: `https://www.google.com/maps/dir/?api=1&destination=36.8254682,-2.4487155`,
      icon: <MapPin className="w-6 h-6" />,
      gradient: "linear-gradient(135deg, #3D6B3D 0%, #5A7A3A 50%, #3D6B3D 100%)",
      shadow: "rgba(61,107,61,0.45)",
      iconBg: "rgba(255,255,255,0.18)",
    },
    {
      label: t.contact.phone,
      value: RESTAURANT.phone,
      href: `tel:${RESTAURANT.phone}`,
      icon: <Phone className="w-6 h-6" />,
      gradient: "linear-gradient(135deg, #2D5A8E 0%, #4A7BB5 50%, #2D5A8E 100%)",
      shadow: "rgba(45,90,142,0.45)",
      iconBg: "rgba(255,255,255,0.18)",
    },
    {
      label: t.contact.email,
      value: RESTAURANT.email || t.contact.pending,
      href: RESTAURANT.email ? `mailto:${RESTAURANT.email}` : "#",
      icon: <Mail className="w-6 h-6" />,
      gradient: "linear-gradient(135deg, #8B4513 0%, #C8882A 50%, #8B4513 100%)",
      shadow: "rgba(139,69,19,0.45)",
      iconBg: "rgba(255,255,255,0.18)",
    },
    {
      label: "WhatsApp",
      value: RESTAURANT.whatsapp || t.contact.pending,
      href: RESTAURANT.whatsapp
        ? `https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, "")}`
        : "#",
      icon: <MessageCircle className="w-6 h-6" />,
      gradient: "linear-gradient(135deg, #128C3E 0%, #25D366 50%, #128C3E 100%)",
      shadow: "rgba(18,140,62,0.45)",
      iconBg: "rgba(255,255,255,0.18)",
    },
    {
      label: "Instagram",
      value: "@santaclaraplayabar",
      href: RESTAURANT.instagram,
      icon: <Instagram className="w-6 h-6" />,
      gradient: "linear-gradient(135deg, #833AB4 0%, #E1306C 50%, #F77737 100%)",
      shadow: "rgba(225,48,108,0.45)",
      iconBg: "rgba(255,255,255,0.18)",
    },
    {
      label: "Facebook",
      value: "Santa Clara Playa-bar",
      href: RESTAURANT.facebook || "#",
      icon: <Facebook className="w-6 h-6" />,
      gradient: "linear-gradient(135deg, #0A3880 0%, #1877F2 50%, #0A3880 100%)",
      shadow: "rgba(24,119,242,0.45)",
      iconBg: "rgba(255,255,255,0.18)",
    },
  ];

  return (
    <section
      id="contacto"
      className="py-20 relative overflow-hidden"
      style={{ background: "#F7F3E8" }}
      aria-labelledby="contact-heading"
    >
      {/* Ambient blobs */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#B5C9A1]/25 blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-60 h-60 rounded-full bg-[#7A9E50]/10 blur-2xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[#5A7A3A] text-sm font-semibold tracking-widest uppercase mb-4">
            <div className="w-8 h-px bg-[#7A9E50]" />
            {t.contact.title}
            <div className="w-8 h-px bg-[#7A9E50]" />
          </div>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1A2E1A] mb-3"
          >
            {t.contact.title}
          </h2>
          <p className="text-[#2D4A2D] text-lg">{t.contact.subtitle}</p>
        </div>

        {/* Animated contact buttons grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {buttons.map((btn, i) => (
            <a
              key={i}
              href={btn.href}
              target={btn.href.startsWith("http") ? "_blank" : undefined}
              rel={btn.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group relative flex items-center gap-4 px-5 py-4 rounded-2xl text-white overflow-hidden"
              style={{
                background: btn.gradient,
                backgroundSize: "200% 200%",
                boxShadow: `0 6px 24px ${btn.shadow}, inset 0 1px 0 rgba(255,255,255,0.15)`,
                animation: `contactShimmer${i} 4s ease ${i * 0.4}s infinite`,
                transition: "transform 0.2s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
                e.currentTarget.style.boxShadow = `0 14px 36px ${btn.shadow}, inset 0 1px 0 rgba(255,255,255,0.2)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = `0 6px 24px ${btn.shadow}, inset 0 1px 0 rgba(255,255,255,0.15)`;
              }}
            >
              {/* Shimmer sweep */}
              <span
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100"
                style={{
                  background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)",
                  transition: "opacity 0.3s ease",
                  animation: "contactSweep 2s ease-in-out infinite",
                }}
              />

              {/* Icon circle */}
              <span
                className="relative flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl"
                style={{
                  background: btn.iconBg,
                  backdropFilter: "blur(4px)",
                  transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                }}
              >
                {btn.icon}
              </span>

              {/* Text */}
              <div className="relative min-w-0">
                <div className="text-white/70 text-xs font-bold tracking-widest uppercase mb-0.5">
                  {btn.label}
                </div>
                <div className="text-white font-semibold text-sm truncate leading-tight">
                  {btn.value}
                </div>
              </div>

              {/* Arrow */}
              <span className="relative ml-auto flex-shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes contactSweep {
          0%   { transform: translateX(-100%); }
          60%  { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
        ${buttons.map((_, i) => `
        @keyframes contactShimmer${i} {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }`).join("")}
      `}</style>
    </section>
  );
}
