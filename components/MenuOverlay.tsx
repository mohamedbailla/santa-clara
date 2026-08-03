"use client";

import { useState, useEffect, useRef } from "react";
import { X, Search, ExternalLink } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/lib/menu-data";
import { RESTAURANT } from "@/lib/config";

/* ── Types ── */
type Category = (typeof MENU_CATEGORIES)[number];

/* ── Allergen badge ── */
const ALLERGEN_LABELS: Record<string, string> = {
  gluten: "Gluten",
  lacteos: "Lácteos",
  huevo: "Huevo",
  pescado: "Pescado",
  moluscos: "Moluscos",
  crustaceos: "Crustáceos",
  cacahuetes: "Cacahuetes",
  frutos_secos: "Frutos secos",
  soja: "Soja",
  apio: "Apio",
  mostaza: "Mostaza",
  sesamo: "Sésamo",
  sulfitos: "Sulfitos",
  altramuces: "Altramuces",
};

function AllergenTag({ a }: { a: string }) {
  return (
    <span
      className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
      style={{ background: "rgba(200,136,42,0.18)", color: "#8B6133" }}
    >
      {ALLERGEN_LABELS[a] ?? a}
    </span>
  );
}

/* ── Single item card ── */
function ItemCard({ item }: { item: (typeof MENU_ITEMS)[number] }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <div
      className="flex gap-3 p-3 rounded-2xl transition-all hover:scale-[1.01]"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(122,158,80,0.12)",
      }}
    >
      {imgOk && item.image ? (
        <img
          src={item.image}
          alt={item.name}
          onError={() => setImgOk(false)}
          className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
          loading="lazy"
        />
      ) : (
        <div
          className="w-16 h-16 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl"
          style={{ background: "rgba(90,122,58,0.15)" }}
        >
          {MENU_CATEGORIES.find((c) => c.id === item.category)?.emoji ?? "🍽️"}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <span className="font-semibold text-[#F7F3E8] text-sm leading-tight">{item.name}</span>
          {item.price > 0 && (
            <span className="flex-shrink-0 text-sm font-bold text-[#C8882A]">
              {item.price.toFixed(2)} €
            </span>
          )}
        </div>
        {item.description ? (
          <p className="text-[#B5C9A1] text-xs mt-1 leading-snug line-clamp-2">{item.description}</p>
        ) : null}
        {item.allergens && item.allergens.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1.5">
            {item.allergens.map((a) => (
              <AllergenTag key={a} a={a} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main overlay ── */
export function MenuOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeCategory, setActiveCategory] = useState<string>(MENU_CATEGORIES[0].id);
  const [query, setQuery] = useState("");
  const tabsRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock body scroll while open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Scroll content to top when category changes
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeCategory]);

  // Scroll active tab into view
  const handleCategoryClick = (id: string) => {
    setActiveCategory(id);
    setQuery("");
    const tab = tabsRef.current?.querySelector(`[data-cat="${id}"]`) as HTMLElement | null;
    tab?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  const q = query.trim().toLowerCase();
  const filteredItems = q
    ? MENU_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q)
      )
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const currentCat = MENU_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <>
      {/* Backdrop — fade in/out */}
      <div
        className="fixed inset-0 z-50"
        style={{
          background: "rgba(10,18,10,0.82)",
          backdropFilter: "blur(6px)",
          opacity: isOpen ? 1 : 0,
          transition: "opacity 300ms ease",
        }}
        onClick={onClose}
        aria-hidden
      />

      {/* Panel — slide up from bottom on enter, slide down on exit */}
      <div
        className="fixed inset-x-0 bottom-0 top-0 sm:top-[3vh] sm:bottom-[3vh] sm:left-[3vw] sm:right-[3vw] z-50 flex flex-col overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #0F1F0F 0%, #1A2E1A 60%, #0F1A0F 100%)",
          borderRadius: "clamp(0px, 2vw, 24px)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(122,158,80,0.15)",
          transform: isOpen ? "translateY(0) scale(1)" : "translateY(48px) scale(0.97)",
          opacity: isOpen ? 1 : 0,
          transition: "transform 320ms cubic-bezier(0.22,1,0.36,1), opacity 280ms ease",
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Carta completa de Santa Clara Playa-bar"
      >
        {/* ── Header ── */}
        <div
          className="flex items-center gap-4 px-5 pt-5 pb-4 flex-shrink-0"
          style={{ borderBottom: "1px solid rgba(122,158,80,0.15)" }}
        >
          {/* Logo leaf */}
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(122,158,80,0.18)" }}
          >
            <svg viewBox="0 0 24 24" fill="#7A9E50" className="w-5 h-5">
              <path d="M12 3C7 3 3 8 3 13c0 4.5 3 8 7.5 9.5 0-4 1.5-7 1.5-7s1.5 3 1.5 7C18 21 21 17.5 21 13c0-5-4-10-9-10z" />
            </svg>
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="font-display text-lg sm:text-xl font-semibold text-[#F7F3E8] leading-tight">
              Nuestra Carta
            </h2>
            <p className="text-[#7A9E50] text-xs tracking-widest uppercase">Santa Clara Playa-bar</p>
          </div>

          {/* Search */}
          <div
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(122,158,80,0.2)" }}
          >
            <Search className="w-3.5 h-3.5 text-[#7A9E50] flex-shrink-0" />
            <input
              type="text"
              placeholder="Buscar..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-transparent text-[#F7F3E8] text-sm outline-none placeholder-[#7A9E50]/50 w-28"
            />
          </div>

          {/* External link */}
          <a
            href={RESTAURANT.externalMenuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-xs text-[#B5C9A1] hover:text-[#7A9E50] transition-colors flex-shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Web oficial
          </a>

          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Cerrar carta"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#B5C9A1] hover:text-white hover:bg-white/10 transition-all flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile search */}
        <div
          className="sm:hidden px-4 py-2 flex-shrink-0"
          style={{ borderBottom: "1px solid rgba(122,158,80,0.1)" }}
        >
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(122,158,80,0.2)" }}
          >
            <Search className="w-3.5 h-3.5 text-[#7A9E50] flex-shrink-0" />
            <input
              type="text"
              placeholder="Buscar en la carta..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-transparent text-[#F7F3E8] text-sm outline-none placeholder-[#7A9E50]/50 flex-1"
            />
          </div>
        </div>

        {/* ── Category tabs ── */}
        {!q && (
          <div
            ref={tabsRef}
            className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide flex-shrink-0"
            style={{ borderBottom: "1px solid rgba(122,158,80,0.1)" }}
          >
            {MENU_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  data-cat={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex-shrink-0"
                  style={
                    active
                      ? {
                          background: "linear-gradient(135deg, #7A9E50, #5A7A3A)",
                          color: "#fff",
                          boxShadow: "0 4px 14px rgba(90,122,58,0.4)",
                        }
                      : {
                          background: "rgba(255,255,255,0.05)",
                          color: "#B5C9A1",
                          border: "1px solid rgba(122,158,80,0.15)",
                        }
                  }
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* ── Items grid ── */}
        <div ref={contentRef} className="flex-1 overflow-y-auto px-4 py-4">
          {/* Category heading */}
          {!q && currentCat && (
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{currentCat.emoji}</span>
              <h3 className="font-display text-xl text-[#F7F3E8] font-semibold">{currentCat.label}</h3>
              <span className="text-xs text-[#7A9E50] ml-1">
                ({filteredItems.length} {filteredItems.length === 1 ? "artículo" : "artículos"})
              </span>
            </div>
          )}
          {q && (
            <div className="flex items-center gap-2 mb-4">
              <Search className="w-4 h-4 text-[#7A9E50]" />
              <span className="text-[#B5C9A1] text-sm">
                {filteredItems.length} resultado{filteredItems.length !== 1 ? "s" : ""} para &ldquo;{query}&rdquo;
              </span>
            </div>
          )}

          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="text-4xl mb-3">🍃</span>
              <p className="text-[#7A9E50] font-medium">Sin resultados</p>
              <p className="text-[#B5C9A1] text-sm mt-1">Prueba con otra búsqueda</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 pb-6">
              {filteredItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* ── Footer bar ── */}
        <div
          className="flex items-center justify-between px-5 py-3 flex-shrink-0"
          style={{ borderTop: "1px solid rgba(122,158,80,0.12)" }}
        >
          <span className="text-[#7A9E50]/60 text-xs">
            {MENU_ITEMS.length} artículos · {MENU_CATEGORIES.length} categorías
          </span>
          <a
            href={RESTAURANT.externalMenuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[#7A9E50] hover:text-[#B5C9A1] transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            Carta web oficial
          </a>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  );
}
