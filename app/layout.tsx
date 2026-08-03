import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { AgentationGuard } from "@/components/AgentationGuard";
import { HappySeedsWatermark } from "@/components/HappySeedsWatermark";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Santa Clara Playa-bar | Bar y restaurante frente al mar en Almería",
  description:
    "Santa Clara Playa-bar en Almería. Disfruta de gastronomía mediterránea, bebidas y ambiente frente al mar. Consulta el menú, horarios y reserva tu mesa.",
  keywords:
    "Santa Clara Playa-bar, restaurante Almería, beach bar Almería, chiringuito Almería, restaurante frente al mar Almería, tapas Almería, bar playa Almería",
  openGraph: {
    title: "Santa Clara Playa-bar | Bar y restaurante frente al mar en Almería",
    description:
      "Santa Clara Playa-bar en Almería. Disfruta de gastronomía mediterránea, bebidas y ambiente frente al mar.",
    type: "website",
    locale: "es_ES",
    siteName: "Santa Clara Playa-bar",
  },
  other: {
    "geo.region": "ES-AN",
    "geo.placename": "Almería",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {process.env.NODE_ENV === "production" && (
          <Script
            async
            src={process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL}
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
          />
        )}
        {/* Local Business structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Restaurant", "LocalBusiness"],
              name: "Santa Clara Playa-bar",
              description:
                "Bar y restaurante mediterráneo frente al mar en Almería, España.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "P.º Marítimo Carmen de Burgos, 108",
                addressLocality: "Almería",
                postalCode: "04007",
                addressCountry: "ES",
              },
              telephone: "+34 950 78 16 82",
              priceRange: "€",
              servesCuisine: ["Mediterranean", "Spanish"],
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Sunday"],
                  opens: "09:00",
                  closes: "01:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Friday", "Saturday"],
                  opens: "09:00",
                  closes: "02:00",
                },
              ],
              sameAs: ["https://www.instagram.com/santaclaraplayabar/"],
              hasMenu: "https://santaclara.v3coctel.es/",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.0",
                reviewCount: "1138",
                bestRating: "5",
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">
        {children}
        <HappySeedsWatermark />
        <AgentationGuard />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
