"use client";

import { useLanguage } from "@/lib/language-store";
import { RESTAURANT } from "@/lib/config";
import { MapPin, Phone, MessageCircle, Navigation } from "lucide-react";

export function LocationSection() {
  const { t } = useLanguage();

  // Exact verified coordinates for Santa Clara Playa-bar
  const LAT = 36.8254682;
  const LNG = -2.4487155;

  // "Cómo llegar" — opens Google Maps directions FROM the user's current location TO the restaurant
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}&travelmode=driving`;
  const appleMapsUrl = `https://maps.apple.com/?daddr=${LAT},${LNG}&dirflg=d`;

  return (
    <section id="ubicacion" className="py-20 bg-[#EDE5D0]/50" aria-labelledby="location-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[#5A7A3A] text-sm font-semibold tracking-widest uppercase mb-4">
            <div className="w-8 h-px bg-[#7A9E50]" />
            {t.location.title}
            <div className="w-8 h-px bg-[#7A9E50]" />
          </div>
          <h2
            id="location-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1A2E1A] mb-3"
          >
            {t.location.title}
          </h2>
          <p className="text-[#2D4A2D] text-lg">{t.location.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Map */}
          <div className="lg:col-span-3 rounded-3xl overflow-hidden shadow-xl border border-[#B5C9A1]/50" style={{ height: "420px" }}>
            <iframe
              title="Ubicación de Santa Clara Playa-bar"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=-2.4557%2C36.8215%2C-2.4417%2C36.8295&layer=mapnik&marker=${LAT}%2C${LNG}`}
              className="w-full h-full"
              loading="lazy"
              aria-label="Mapa de ubicación"
            />
          </div>

          {/* Info card */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-6 shadow-sm" style={{ background: "linear-gradient(135deg, #FBF9F2, #EDE5D0)", border: "1px solid rgba(181,201,161,0.5)", borderRadius: "1.5rem 0.75rem 1.5rem 0.75rem" }}>
              <h3 className="font-display text-xl font-semibold text-[#1A2E1A] mb-4">
                {RESTAURANT.name}
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#5A7A3A] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#1A2E1A] font-medium text-sm">{RESTAURANT.address}</div>
                    <div className="text-[#2D4A2D] text-sm">{RESTAURANT.postalCode} {RESTAURANT.city}, {RESTAURANT.country}</div>
                    <div className="text-[#5A7A3A] text-xs mt-0.5">Plus Code: {RESTAURANT.plusCode}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#5A7A3A] flex-shrink-0" />
                  <a href={`tel:${RESTAURANT.phone}`} className="text-[#1A2E1A] hover:text-[#5A7A3A] font-medium text-sm transition-colors">
                    {RESTAURANT.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-1 gap-3">
              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 text-white py-3.5 font-semibold transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
                style={{ background: "linear-gradient(135deg, #3D6B3D, #2D4A2D)", borderRadius: "2rem 0.75rem 2rem 0.75rem" }}
              >
                <Navigation className="w-5 h-5" />
                {t.location.directions}
              </a>
              <a
                href={`tel:${RESTAURANT.phone}`}
                className="flex items-center justify-center gap-3 py-3.5 font-semibold transition-all shadow-sm"
                style={{ background: "rgba(181,201,161,0.4)", border: "1px solid rgba(90,122,58,0.3)", color: "#1A2E1A", borderRadius: "2rem 0.75rem 2rem 0.75rem" }}
              >
                <Phone className="w-5 h-5" />
                {t.location.call}
              </a>
              {RESTAURANT.whatsapp ? (
                <a
                  href={`https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 font-semibold transition-all shadow-md"
                  style={{ borderRadius: "2rem 0.75rem 2rem 0.75rem" }}
                >
                  <MessageCircle className="w-5 h-5" />
                  {t.location.whatsapp}
                </a>
              ) : (
                <div className="flex items-center justify-center gap-3 py-3.5 font-semibold border-dashed text-sm" style={{ background: "rgba(181,201,161,0.15)", border: "1px dashed rgba(90,122,58,0.3)", color: "#2D4A2D", opacity: 0.5, borderRadius: "2rem 0.75rem 2rem 0.75rem" }}>
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp — {t.contact.pending}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
