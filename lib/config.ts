// ============================================================
// Santa Clara Playa-bar — Centralized Restaurant Configuration
// ============================================================
// All restaurant data that changes without code updates lives here.
// Items marked [PENDING] will be filled in by the restaurant owner.

export const RESTAURANT = {
  name: "Santa Clara Playa-bar",
  tagline: "Sabores mediterráneos frente al mar.",
  description:
    "Disfruta de buena comida, bebidas y el ambiente mediterráneo de Almería frente al mar.",
  cuisine: "Española / Mediterránea / Cocina de playa",

  // Contact
  phone: "+34 950 78 16 82",
  email: null as string | null, // [PENDING]
  whatsapp: null as string | null, // [PENDING]

  // Address
  address: "P.º Marítimo Carmen de Burgos, 108",
  city: "Almería",
  postalCode: "04007",
  country: "Spain",
  plusCode: "RHG2+6G Almería",

  // Social
  instagram: "https://www.instagram.com/santaclaraplayabar/",
  facebook: null as string | null, // [PENDING]
  googleMapsUrl: null as string | null, // [PENDING]
  externalMenuUrl: "https://santaclara.v3coctel.es/",

  // Ratings
  rating: 4.9,
  reviewCount: 1138,
  priceRange: "€1–10",

  // Business
  timezone: "Europe/Madrid",
} as const;

export const OPENING_HOURS = [
  { day: "Lunes", dayEn: "Monday", dayFr: "Lundi", open: "09:00", close: "01:00", nextDay: true },
  { day: "Martes", dayEn: "Tuesday", dayFr: "Mardi", open: "09:00", close: "01:00", nextDay: true },
  { day: "Miércoles", dayEn: "Wednesday", dayFr: "Mercredi", open: "09:00", close: "01:00", nextDay: true },
  { day: "Jueves", dayEn: "Thursday", dayFr: "Jeudi", open: "09:00", close: "01:00", nextDay: true },
  { day: "Viernes", dayEn: "Friday", dayFr: "Vendredi", open: "09:00", close: "02:00", nextDay: true },
  { day: "Sábado", dayEn: "Saturday", dayFr: "Samedi", open: "09:00", close: "02:00", nextDay: true },
  { day: "Domingo", dayEn: "Sunday", dayFr: "Dimanche", open: "09:00", close: "01:00", nextDay: true },
] as const;

// Gallery — placeholders until real photos are provided
export const GALLERY_PLACEHOLDER_COUNT = 9;

// Testimonials — placeholders until real reviews are provided
export const TESTIMONIALS_PLACEHOLDER = true;
