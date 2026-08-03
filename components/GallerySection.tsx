"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/language-store";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Real Santa Clara photos
const GALLERY_IMAGES = [
  {
    src: "/gallery-neon.jpg",
    alt: "Letrero neon 'Ni tan Santa Ni tan Clara' con iluminación morada",
    category: "Ambiente",
  },
  {
    src: "/gallery-interior.jpg",
    alt: "Interior tropical con murales de selva y lámparas de bambú",
    category: "Interior",
  },
];

export function GallerySection() {
  const { t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length));
  const nextImage = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % GALLERY_IMAGES.length));

  const activeImage = lightboxIndex !== null ? GALLERY_IMAGES[lightboxIndex] : null;

  return (
    <>
      <section id="galeria" className="py-20 relative overflow-hidden" style={{ background: "#EDE5D0" }} aria-labelledby="gallery-heading">
        {/* Subtle texture */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%232D4A2D' fill-opacity='1'%3E%3Cpath d='M30 5C18 5 8 18 8 30s10 25 22 25 22-13 22-25S42 5 30 5zm0 8c8 0 14 8 14 17s-6 17-14 17-14-8-14-17 6-17 14-17z'/%3E%3C/g%3E%3C/svg%3E")` }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-[#5A7A3A] text-sm font-semibold tracking-widest uppercase mb-4">
              <div className="w-8 h-px bg-[#7A9E50]" />
              {t.gallery.title}
              <div className="w-8 h-px bg-[#7A9E50]" />
            </div>
            <h2
              id="gallery-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1A2E1A] mb-3"
            >
              {t.gallery.title}
            </h2>
            <p className="text-[#2D4A2D] text-lg">{t.gallery.subtitle}</p>
          </div>

          {/* Two-column real photo grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {GALLERY_IMAGES.map((image, i) => (
              <div
                key={i}
                className="overflow-hidden cursor-pointer group relative shadow-md hover:shadow-2xl transition-all duration-500"
                style={{ borderRadius: i === 0 ? "2rem 0.75rem 2rem 0.75rem" : "0.75rem 2rem 0.75rem 2rem" }}
                onClick={() => openLightbox(i)}
                role="button"
                tabIndex={0}
                aria-label={`Ver imagen: ${image.alt}`}
                onKeyDown={(e) => e.key === "Enter" && openLightbox(i)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1F0F]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5">
                  <span className="text-white text-sm font-semibold tracking-wide">{image.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {activeImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Visor de imágenes"
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            onClick={closeLightbox}
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            aria-label="Imagen siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="absolute bottom-4 left-0 right-0 text-center text-white/60 text-sm">
            {activeImage.alt} · {(lightboxIndex ?? 0) + 1} / {GALLERY_IMAGES.length}
          </div>
        </div>
      )}
    </>
  );
}
