import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import localFont from "next/font/local"
import Script from "next/script"
import { headers } from "next/headers"
import "./globals.css"

const _geist = Geist({
  subsets: ["latin"],
  display: "swap",
  preload: true,
})
// Self-hosted: Google's current Playfair Display response breaks the Turbopack build in Next 16.0.10.
const _playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/playfair-display-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://bogotourvip.com"),
  title: {
    default: "Turismo en Bogotá y alrededores | Tours privados y traslado aeropuerto - BogotourVip",
    template: "%s | BogotourVip",
  },
  description:
    "Turismo en Bogotá y sus alrededores con transporte privado y guías bilingües: city tour, Monserrate, La Candelaria, Catedral de Sal de Zipaquirá, Laguna de Guatavita, Villa de Leyva y traslado aeropuerto El Dorado. Reserva por WhatsApp.",
  keywords: [
    // Español - turismo regional
    "turismo en bogotá",
    "turismo en bogotá y alrededores",
    "qué visitar cerca de bogotá",
    "lugares turísticos cerca de bogotá",
    "planes cerca de bogotá",
    "pueblos cerca de bogotá",
    "escapadas desde bogotá",
    "paseos de un día desde bogotá",
    "turismo en cundinamarca",
    "tours por la sabana de bogotá",
    "agencia de turismo en bogotá",
    "transporte privado para turistas en bogotá",
    // Español - alta intención
    "tours en bogotá",
    "city tour bogotá",
    "tour privado bogotá",
    "qué hacer en bogotá",
    "traslado aeropuerto bogotá",
    "tour monserrate",
    "tour la candelaria",
    "tour laguna de guatavita",
    "tour catedral de sal zipaquirá",
    "tour de café bogotá",
    "guía turístico bogotá",
    "transporte turístico bogotá",
    "tour villa de leyva",
    "excursiones desde bogotá",
    "qué hacer en bogotá en un día",
    "tour zipaquirá y guatavita en un día",
    "tour museo del oro bogotá",
    "tour gastronómico bogotá",
    "plaza de bolívar y chorro de quevedo",
    "tour parque jaime duque",
    "layover tour bogotá",
    // English - turistas extranjeros
    "bogota tours",
    "bogota city tour",
    "private tour bogota",
    "things to do in bogota",
    "bogota airport transfer",
    "monserrate tour",
    "graffiti tour bogota",
    "guatavita lake tour",
    "salt cathedral zipaquira tour",
    "bogota coffee tour",
    "english speaking guide bogota",
    "bogota layover tour",
    "day trips from bogota",
    "zipaquira and guatavita day trip",
    "gold museum bogota tour",
    "bogota food tour",
    "best things to do in bogota",
    "bogota tourism",
    "places to visit near bogota",
    "tours around bogota",
    "bogota private driver",
  ],
  alternates: {
    canonical: "https://bogotourvip.com",
  },
  openGraph: {
    title: "Turismo en Bogotá y alrededores | Tours privados - BogotourVip",
    description:
      "Tours privados en Bogotá y sus alrededores con guías bilingües: Monserrate, La Candelaria, Catedral de Sal, Guatavita, Villa de Leyva y traslado aeropuerto.",
    url: "https://bogotourvip.com",
    siteName: "BogotourVip",
    type: "website",
    locale: "es_CO",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/images/bogota-skyline-panorama.webp",
        width: 1200,
        height: 630,
        alt: "Tours turísticos en Bogotá - BogotourVip",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tours en Bogotá | BogotourVip",
    description:
      "Tours privados, City tour, Monserrate, Guatavita, Catedral de Sal y traslado aeropuerto en Bogotá. Guías bilingües.",
    images: ["/images/bogota-skyline-panorama.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const lang = (await headers()).get("x-site-lang") === "en" ? "en" : "es"
  return (
    <html lang={lang} className="bg-background">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://wa.me" />
        <link rel="dns-prefetch" href="https://maps.app.goo.gl" />
        <script src="https://analytics.ahrefs.com/analytics.js" data-key="8UM4HZNjjBdtQRWYrVUabA" async></script>
        <meta name="google-site-verification" content="Iqtjf6WKXA1AJqpEtoJt00N4a3EtIIfUEjqTQkoYuWQ" />

        <Script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TouristInformationCenter",
              name: "BogotourVip",
              image: "https://bogotourvip.com/logo.png",
              "@id": "https://bogotourvip.com",
              url: "https://bogotourvip.com",
              telephone: "+573108677635",
              priceRange: "$$",
              description:
                "Turismo en Bogotá y sus alrededores: tours privados, transporte turístico y traslado aeropuerto con conductores bilingües.",
              areaServed: [
                { "@type": "City", name: "Bogotá" },
                { "@type": "City", name: "Zipaquirá" },
                { "@type": "City", name: "Guatavita" },
                { "@type": "City", name: "Tocancipá" },
                { "@type": "City", name: "Villa de Leyva" },
                { "@type": "AdministrativeArea", name: "Cundinamarca" },
                { "@type": "AdministrativeArea", name: "Boyacá" },
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Bogotá",
                addressLocality: "Bogotá",
                postalCode: "110111",
                addressCountry: "CO",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 4.711,
                longitude: -74.0721,
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                opens: "00:00",
                closes: "23:59",
              },
              sameAs: [
                "https://www.instagram.com/bogotour_vip",
                "https://www.tiktok.com/@bogotourvip",
                "https://www.tripadvisor.co/Attraction_Review-g294074-d25572583-Reviews-BogotourVIP-Bogota.html",
                "https://maps.app.goo.gl/5FJWqr7cSnTa4UGG6",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Tours y Transporte Turistico en Bogota",
                itemListElement: [
                  { "@type": "Offer", name: "City Tour Bogota" },
                  { "@type": "Offer", name: "Tour Monserrate" },
                  { "@type": "Offer", name: "Tour La Candelaria y Graffiti Tour" },
                  { "@type": "Offer", name: "Tour Laguna de Guatavita" },
                  { "@type": "Offer", name: "Tour Catedral de Sal de Zipaquira" },
                  { "@type": "Offer", name: "Tour de Cafe" },
                  { "@type": "Offer", name: "Tour Villa de Leyva" },
                  { "@type": "Offer", name: "Traslado Aeropuerto El Dorado" },
                ],
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                bestRating: "5",
                worstRating: "1",
                ratingCount: "205",
                reviewCount: "205",
              },
              review: [
                {
                  "@type": "Review",
                  author: { "@type": "Person", name: "Enzo Vito Bello" },
                  datePublished: "2024-11-18",
                  reviewRating: {
                    "@type": "Rating",
                    ratingValue: "5",
                    bestRating: "5",
                    worstRating: "1",
                  },
                  reviewBody:
                    "Una esperienza magnifica, William e stato semplicemente fantastico! Gentile, disponibile e sempre col sorriso. Grazie!",
                },
                {
                  "@type": "Review",
                  author: { "@type": "Person", name: "Cliente VIP" },
                  datePublished: "2024-09-05",
                  reviewRating: {
                    "@type": "Rating",
                    ratingValue: "5",
                    bestRating: "5",
                    worstRating: "1",
                  },
                  reviewBody:
                    "Excelente servicio de tours privados en Bogota. Guias bilingues, puntuales y muy profesionales. Recomiendo BogotourVip totalmente.",
                },
                {
                  "@type": "Review",
                  author: { "@type": "Person", name: "Grupo de Turistas" },
                  datePublished: "2024-07-22",
                  reviewRating: {
                    "@type": "Rating",
                    ratingValue: "5",
                    bestRating: "5",
                    worstRating: "1",
                  },
                  reviewBody:
                    "A wonderful private city tour in Bogota. Great English speaking guide, comfortable transport and unforgettable views from Monserrate.",
                },
              ],
            }),
          }}
        />

        {/* Google Analytics - replace G-XXXXXXXXXX with your real ID */}
        {/* <Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX', {
              page_path: window.location.pathname,
            });
            window.trackEvent = function(eventName, params) {
              gtag('event', eventName, params);
            };
          `}
        </Script> */}

        {/* Facebook Pixel - replace YOUR_PIXEL_ID_HERE with your real ID */}
        {/* <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID_HERE');
            fbq('track', 'PageView');
            window.trackFBEvent = function(eventName, params) {
              fbq('track', eventName, params);
            };
          `}
        </Script> */}
      </head>
      <body
        className={`font-sans antialiased`}
        style={{ "--playfair": _playfair.style.fontFamily } as React.CSSProperties}
      >
        {children}
      </body>
    </html>
  )
}
