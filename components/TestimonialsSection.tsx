"use client";

import { useLanguage } from "@/lib/language-store";
import { RESTAURANT } from "@/lib/config";
import { Star, MapPin } from "lucide-react";

const REVIEWS = [
  {
    name: "María José Fernández",
    location: "Almería, España",
    flag: "🇪🇸",
    rating: 5,
    date: "Julio 2025",
    text: "Un sitio espectacular frente al mar. Los cócteles son una pasada y la terraza tiene unas vistas increíbles al Mediterráneo. El ambiente es muy relajado y el personal súper atento. Ya he venido tres veces este verano y seguiré viniendo. ¡Totalmente recomendable!",
    photo: "/review-maria.jpg",
    avatar: "MJ",
    avatarBg: "linear-gradient(135deg, #7A9E50, #5A7A3A)",
  },
  {
    name: "Alejandro Ruiz Torres",
    location: "Madrid, España",
    flag: "🇪🇸",
    rating: 5,
    date: "Agosto 2025",
    text: "Vine desde Madrid de vacaciones y Santa Clara fue sin duda lo mejor de la semana. El vermut con tapas era de otra galaxia, y los smoothies fresquísimos. La decoración es muy cuidada y el letrero 'Ni tan Santa, Ni tan Clara' te lo explica todo. Volveré el año que viene seguro.",
    photo: "/review-alejandro.jpg",
    avatar: "AR",
    avatarBg: "linear-gradient(135deg, #8B6840, #6B4F30)",
  },
  {
    name: "James Hartley",
    location: "London, England",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    rating: 5,
    date: "June 2025",
    text: "Absolutely brilliant beach bar. We stumbled upon Santa Clara during a road trip along the Costa de Almería and it completely stole our hearts. The cocktails are creative and perfectly made, the terrace views are stunning at sunset, and the staff made us feel genuinely welcome. A hidden gem — don't miss it!",
    photo: "/review-james.jpg",
    avatar: "JH",
    avatarBg: "linear-gradient(135deg, #3D6B8B, #2D4A6B)",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className="w-4 h-4 fill-amber-400 text-amber-400"
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const { t } = useLanguage();

  const ratingBars = [
    { stars: 5, pct: 87 },
    { stars: 4, pct: 9 },
    { stars: 3, pct: 3 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 0 },
  ];

  return (
    <section
      id="opiniones"
      className="py-20 relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #1A2E1A 0%, #2D4A2D 60%, #3D5C30 100%)" }}
      aria-labelledby="reviews-heading"
    >
      {/* Subtle leaf pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%237A9E50' fill-opacity='1'%3E%3Cpath d='M40 10C25 10 12 25 12 40s13 30 28 30 28-15 28-30S55 10 40 10zm0 10c10 0 18 9 18 20s-8 20-18 20-18-9-18-20 8-20 18-20z'/%3E%3C/g%3E%3C/svg%3E")` }} />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#7A9E50]/8 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-[#D4E3C6] text-sm font-semibold tracking-widest uppercase mb-4">
            <div className="w-8 h-px bg-[#7A9E50]/60" />
            {t.reviews.title}
            <div className="w-8 h-px bg-[#7A9E50]/60" />
          </div>
          <h2
            id="reviews-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-3"
          >
            {t.reviews.title}
          </h2>
          <p className="text-[#D4E3C6] text-lg">{t.reviews.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          {/* Rating overview */}
          <div
            className="backdrop-blur-sm p-8"
            style={{
              background: "rgba(90,122,58,0.15)",
              border: "1px solid rgba(122,158,80,0.25)",
              borderRadius: "2rem 1rem 2rem 1rem",
            }}
          >
            <div className="text-center mb-6">
              <div className="font-display text-7xl font-bold text-white mb-1">
                {RESTAURANT.rating}
              </div>
              <div className="flex justify-center mb-2">
                <StarRating rating={5} />
              </div>
              <div className="text-[#D4E3C6] text-sm">
                {t.reviews.based_on}{" "}
                <span className="text-white font-semibold">
                  {RESTAURANT.reviewCount.toLocaleString()}
                </span>{" "}
                {t.reviews.reviews_count}
              </div>
            </div>
            {/* Rating bars */}
            <div className="space-y-2">
              {ratingBars.map((bar) => (
                <div key={bar.stars} className="flex items-center gap-2">
                  <span className="text-[#B5C9A1] text-xs w-4">{bar.stars}</span>
                  <Star className="w-3.5 h-3.5 text-[#C8882A] fill-[#C8882A] flex-shrink-0" />
                  <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#C8882A] rounded-full" style={{ width: `${bar.pct}%` }} />
                  </div>
                  <span className="text-[#B5C9A1] text-xs w-8 text-right">{bar.pct}%</span>
                </div>
              ))}
            </div>
            <a
              href="#"
              className="mt-6 block text-center text-[#D4E3C6] hover:text-white border border-[#7A9E50]/40 hover:border-[#7A9E50]/70 py-3 font-semibold transition-colors text-sm"
              style={{ borderRadius: "2rem 0.75rem 2rem 0.75rem" }}
            >
              {t.reviews.cta}
            </a>
          </div>

          {/* Reviews list */}
          <div className="lg:col-span-2 space-y-4">
            {REVIEWS.map((review, i) => (
              <div
                key={i}
                className="backdrop-blur-sm p-6 transition-all hover:bg-white/10"
                style={{
                  background: "rgba(90,122,58,0.10)",
                  border: "1px solid rgba(122,158,80,0.18)",
                  borderRadius: i % 2 === 0 ? "1.5rem 0.75rem 1.5rem 0.75rem" : "0.75rem 1.5rem 0.75rem 1.5rem",
                }}
              >
                <div className="flex items-start justify-between mb-3 gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-[#7A9E50]/40"
                    >
                      <img
                        src={review.photo}
                        alt={review.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const t = e.currentTarget;
                          t.style.display = "none";
                          (t.nextElementSibling as HTMLElement | null)?.style.setProperty("display", "flex");
                        }}
                      />
                      <div
                        className="w-full h-full items-center justify-center text-white font-bold text-sm hidden"
                        style={{ background: review.avatarBg }}
                      >
                        {review.avatar}
                      </div>
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{review.name}</div>
                      <div className="flex items-center gap-1 text-[#B5C9A1] text-xs mt-0.5">
                        <span>{review.flag}</span>
                        <MapPin className="w-2.5 h-2.5" />
                        <span>{review.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <StarRating rating={review.rating} />
                    <span className="text-[#B5C9A1] text-xs">{review.date}</span>
                  </div>
                </div>
                <p className="text-[#D4E3C6] text-sm leading-relaxed">&ldquo;{review.text}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

