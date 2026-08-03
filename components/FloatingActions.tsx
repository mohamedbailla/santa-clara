"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/language-store";
import { RESTAURANT } from "@/lib/config";
import { Phone, MessageCircle, CalendarCheck, X } from "lucide-react";

/* ── Logo icon for FAB ── */
function LogoIcon() {
  return (
    <img
      src="/logo-circle.png"
      alt="Santa Clara"
      className="object-contain absolute"
      style={{ width: "85%", height: "85%", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
      draggable={false}
    />
  );
}

/* ── Individual action pill ── */
function ActionButton({
  label,
  href,
  onClick,
  colorStyle,
  icon,
  delay,
  visible,
}: {
  label: string;
  href?: string;
  onClick?: () => void;
  colorStyle: React.CSSProperties;
  icon: React.ReactNode;
  delay: number;
  visible: boolean;
}) {
  const baseStyle: React.CSSProperties = {
    ...colorStyle,
    borderRadius: "2rem 0.75rem 2rem 0.75rem",
    boxShadow: "0 6px 20px rgba(45,74,45,0.4)",
    opacity: visible ? 1 : 0,
    transform: visible ? "translateX(0) scale(1)" : "translateX(40px) scale(0.85)",
    transition: `opacity 0.35s ease ${delay}ms, transform 0.4s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms`,
    pointerEvents: visible ? "auto" : "none",
  };

  const cls =
    "flex items-center gap-3 text-white pl-4 pr-5 py-3 text-sm font-semibold active:scale-95 hover:brightness-110";

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("tel:") ? undefined : "_blank"}
        rel="noopener noreferrer"
        className={cls}
        style={baseStyle}
      >
        {icon}
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button onClick={onClick} className={cls} style={baseStyle}>
      {icon}
      <span>{label}</span>
    </button>
  );
}

/* ── Main component ── */
export function FloatingActions() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false); // controls stagger

  // Tiny delay so CSS transition fires after mount
  useEffect(() => {
    if (open) {
      // wait one frame then show
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    } else {
      setVisible(false);
    }
  }, [open]);

  const scrollToReservation = () => {
    setOpen(false);
    document.getElementById("reservas")?.scrollIntoView({ behavior: "smooth" });
  };

  const actions = [
    {
      label: t.nav.reservar,
      onClick: scrollToReservation,
      colorStyle: { background: "linear-gradient(135deg, #8B6840, #6B4F30)" },
      icon: <CalendarCheck className="w-5 h-5" />,
      delay: 0,
    },
    ...(RESTAURANT.whatsapp
      ? [
          {
            label: "WhatsApp",
            href: `https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, "")}`,
            colorStyle: { background: "linear-gradient(135deg, #3D8B5C, #2D6B45)" },
            icon: <MessageCircle className="w-5 h-5" />,
            delay: 60,
          },
        ]
      : []),
    {
      label: t.contact.cta_call,
      href: `tel:${RESTAURANT.phone}`,
      colorStyle: { background: "linear-gradient(135deg, #3D6B3D, #2D4A2D)" },
      icon: <Phone className="w-5 h-5" />,
      delay: 120,
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Action pills — always in DOM so transition works */}
      <div className="flex flex-col items-end gap-2 mb-1">
        {actions.map((a, i) => (
          <ActionButton key={i} visible={visible} {...a} />
        ))}
      </div>

      {/* Toggle FAB */}
      <div className="relative">
        {/* Pulsing ring — only when closed */}
        {!open && (
          <>
            <span
              className="absolute inset-0 rounded-full"
              style={{
                background: "rgba(122,158,80,0.35)",
                animation: "fabPulse 2s ease-out infinite",
              }}
            />
            <span
              className="absolute inset-0 rounded-full"
              style={{
                background: "rgba(122,158,80,0.2)",
                animation: "fabPulse 2s ease-out 0.6s infinite",
              }}
            />
          </>
        )}

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar acciones rápidas" : "Abrir acciones rápidas"}
          aria-expanded={open}
          className="relative w-14 h-14 rounded-full text-white flex items-center justify-center overflow-hidden"
          style={{
            background: open
              ? "linear-gradient(135deg, #3D6B3D, #2D4A2D)"
              : "linear-gradient(135deg, #7A9E50, #5A7A3A)",
            boxShadow: open
              ? "0 4px 20px rgba(45,74,45,0.5)"
              : "0 6px 28px rgba(45,74,45,0.45)",
            transition: "background 0.4s ease, box-shadow 0.4s ease, transform 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.12)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          {open ? (
            <X
              className="w-6 h-6"
              style={{ transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)", transform: "rotate(0deg)" }}
            />
          ) : (
            <LogoIcon />
          )}
        </button>
      </div>

      {/* Keyframe for pulse ring */}
      <style>{`
        @keyframes fabPulse {
          0%   { transform: scale(1);   opacity: 0.8; }
          70%  { transform: scale(1.9); opacity: 0;   }
          100% { transform: scale(1.9); opacity: 0;   }
        }
      `}</style>
    </div>
  );
}
