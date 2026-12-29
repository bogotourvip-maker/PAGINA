import type { Metadata } from "next"
import { HomePage } from "@/components/home-page"
import { en } from "@/lib/i18n/en"

export const metadata: Metadata = {
  title: "Bogotá Private Tours & Airport Transfer | Bilingual Guides",
  description:
    "Private tours in Bogotá with bilingual guides: City Tour, Monserrate, La Candelaria, Guatavita Lake, Zipaquirá Salt Cathedral, Villa de Leyva and El Dorado airport transfers.",
  keywords: [
    "bogota private tours",
    "bogota city tour",
    "monserrate tour",
    "salt cathedral tour",
    "guatavita tour",
    "bogota airport transfer",
    "things to do in bogota",
    "english speaking guide bogota",
    "day trips from bogota",
    "zipaquira and guatavita day trip",
    "bogota layover tour",
    "gold museum bogota",
    "things to do in bogota in one day",
  ],
  alternates: {
    canonical: "https://bogotourvip.com/en",
    languages: {
      es: "https://bogotourvip.com",
      en: "https://bogotourvip.com/en",
      "x-default": "https://bogotourvip.com",
    },
  },
  openGraph: {
    title: "Bogotá Private Tours & Airport Transfer | BogotourVip",
    description:
      "Private tours in Bogotá with bilingual guides and private transport: City Tour, Monserrate, Guatavita, Salt Cathedral and airport transfers.",
    url: "https://bogotourvip.com/en",
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_CO"],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": "https://bogotourvip.com/en#travelagency",
  name: "BogotourVip",
  url: "https://bogotourvip.com/en",
  image: "https://bogotourvip.com/logo.png",
  telephone: "+573108677635",
  inLanguage: "en",
  description:
    "Private tours in Bogotá and day trips to Zipaquirá, Guatavita and Villa de Leyva, with private transport and El Dorado airport transfers.",
  areaServed: [
    { "@type": "City", name: "Bogotá" },
    { "@type": "City", name: "Zipaquirá" },
    { "@type": "City", name: "Guatavita" },
    { "@type": "City", name: "Villa de Leyva" },
  ],
  knowsLanguage: ["es", "en"],
}

export default function EnglishHomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomePage initialLanguage="en" initialTranslations={en} />
    </>
  )
}
