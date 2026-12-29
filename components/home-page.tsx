"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import dynamic from "next/dynamic"
import { useRouter } from "next/navigation"
import { rememberLanguage } from "@/components/lang-toggle"
import { LANGUAGES, loadTranslations, type Language, type Translations } from "@/lib/i18n"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { MarqueeSection } from "@/components/marquee-section"
import { ServicesSection } from "@/components/services-section"
import { ScrollProgress } from "@/components/scroll-progress"
import { TrustBar } from "@/components/trust-bar"
import { SocialProofSection } from "@/components/google-reviews-section"
import { FaqSection } from "@/components/faq-section"
import { RegionTourismSection } from "@/components/region-tourism-section"
import { Reveal } from "@/components/reveal"

// SSR habilitado: el HTML de estas secciones se renderiza en el servidor
// (mejor SEO y sin parpadeo). Se aplica code-splitting para aligerar el bundle inicial.
const FleetSection = dynamic(() => import("@/components/fleet-section").then(m => ({ default: m.FleetSection })))
const InteractiveDestinations = dynamic(() => import("@/components/interactive-destinations").then(m => ({ default: m.InteractiveDestinations })))
const AboutBogotaSection = dynamic(() => import("@/components/about-bogota-section").then(m => ({ default: m.AboutBogotaSection })))
const BogotaVideoSection = dynamic(() => import("@/components/bogota-video-section").then(m => ({ default: m.BogotaVideoSection })))
const GallerySection = dynamic(() => import("@/components/gallery-section").then(m => ({ default: m.GallerySection })))
const GoogleReviewsWidget = dynamic(() => import("@/components/google-reviews-widget").then(m => ({ default: m.GoogleReviewsWidget })))
const QuoteForm2Step = dynamic(() => import("@/components/quote-form-2-step").then(m => ({ default: m.QuoteForm2Step })))
const RecommendationsSection = dynamic(() => import("@/components/recommendations-section").then(m => ({ default: m.RecommendationsSection })))
const SocialSection = dynamic(() => import("@/components/social-section").then(m => ({ default: m.SocialSection })))
const Chatbot = dynamic(() => import("@/components/chatbot"), { ssr: false })
const Footer = dynamic(() => import("@/components/footer").then(m => ({ default: m.Footer })))

const WHATSAPP_LINK =
  "https://wa.me/573108677635?text=Hola%20BogotourVIP%2C%20quiero%20cotizar%20tu%20servicio.%20%C2%BFMe%20pueden%20ayudar%20con%20la%20informacion%20y%20el%20precio%3F"

type HomeLanguage = Language

export function HomePage({
  initialLanguage = "es",
  initialTranslations,
}: {
  initialLanguage?: HomeLanguage
  initialTranslations: Translations
}) {
  const [language, setLanguage] = useState<HomeLanguage>(initialLanguage)
  const [t, setT] = useState<Translations>(initialTranslations)
  const requestedLanguage = useRef<HomeLanguage>(initialLanguage)

  const applyLanguage = (lang: HomeLanguage) => {
    requestedLanguage.current = lang
    loadTranslations(lang).then((next) => {
      if (requestedLanguage.current !== lang) return
      setT(next)
      setLanguage(lang)
    })
  }
  const [showChatbot, setShowChatbot] = useState(false)
  const router = useRouter()

  // Detecta el idioma del navegador la primera vez que un visitante entra
  // (un extranjero con el navegador en ingles vera la pagina en ingles automaticamente).
  // Si ya eligio un idioma manualmente antes, se respeta esa eleccion.
  // En /en el idioma lo define la URL, para que Google y el visitante vean la misma version.
  useEffect(() => {
    if (initialLanguage !== "es") return
    const supported = LANGUAGES
    const saved = localStorage.getItem("preferredLanguage") as HomeLanguage | null
    const browserLang = navigator.language.slice(0, 2).toLowerCase() as HomeLanguage
    const detected = saved && supported.includes(saved) ? saved : supported.includes(browserLang) ? browserLang : null
    if (!detected) return
    // English has its own indexable URL; never auto-redirect to it, the visitor uses the ES/EN switch.
    if (detected === "en") return
    if (detected === initialLanguage) return
    applyLanguage(detected)
  }, [initialLanguage])

  const handleSetLanguage = (lang: HomeLanguage) => {
    rememberLanguage(lang)
    if (lang === "en" && initialLanguage !== "en") {
      router.push("/en")
      return
    }
    if (lang !== "en" && initialLanguage === "en") {
      router.push("/")
      return
    }
    applyLanguage(lang)
  }

  const scrollToCotizacion = (e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (e) e.preventDefault()
    const cotizacionSection = document.getElementById("cotizacion")
    if (cotizacionSection) {
      cotizacionSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  // Carga el chatbot solo cuando el navegador esta libre o tras la primera interaccion,
  // para no bloquear el render inicial.
  useEffect(() => {
    let triggered = false
    const load = () => {
      if (triggered) return
      triggered = true
      setShowChatbot(true)
    }

    const idle = "requestIdleCallback" in window
      ? (window as any).requestIdleCallback(load, { timeout: 4000 })
      : setTimeout(load, 3000)

    const events = ["scroll", "pointerdown", "keydown", "touchstart"]
    events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }))

    return () => {
      events.forEach((e) => window.removeEventListener(e, load))
      if ("cancelIdleCallback" in window) (window as any).cancelIdleCallback(idle)
      else clearTimeout(idle as ReturnType<typeof setTimeout>)
    }
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      {/* Removed duplicate banner, it's now in Header */}
      <Header
        translations={t}
        language={language}
        setLanguage={handleSetLanguage}
        scrollToCotizacion={scrollToCotizacion}
        // Pass other props if Header needs them, e.g., mobileMenuOpen, setMobileMenuOpen
      />

      {/* Use HeroSection component */}
      <HeroSection translations={t} scrollToCotizacion={scrollToCotizacion} WHATSAPP_LINK={WHATSAPP_LINK} language={language} />

      {/* Prueba social justo despues del hero: foto con Falcao, testimonios clave y widgets oficiales */}
      <SocialProofSection translations={t} language={language} />

      {/* Trust signals right below the hero */}
      <TrustBar translations={t} />

      {/* Marquee */}
      <MarqueeSection />

      {/* Use ServicesSection component */}
      <Reveal>
        <ServicesSection translations={t} scrollToCotizacion={scrollToCotizacion} language={language} />
      </Reveal>

      {/* Fleet Section */}
      <Reveal>
        <FleetSection translations={t} language={language} />
      </Reveal>

      {/* Interactive Destinations Map (incluye guias + destinos) */}
      <Reveal>
        <InteractiveDestinations translations={t} language={language} />
      </Reveal>

      {/* Editorial content about Bogota tourism */}
      <Reveal>
        <AboutBogotaSection translations={t} />
      </Reveal>

      {/* Video aereo de Bogota con carga diferida (facade) */}
      <Reveal>
        <BogotaVideoSection translations={t} />
      </Reveal>

      {/* Use GallerySection component */}
      <Reveal>
        <GallerySection translations={t} language={language} />
      </Reveal>

      {/* Add GoogleReviewsWidget */}
      <Reveal>
        <GoogleReviewsWidget translations={t} />
      </Reveal>

      {/* Recommendations Section */}
      <Reveal>
        <RecommendationsSection translations={t} />
      </Reveal>

      <Reveal
        as="section"
        id="cotizacion"
        className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-900 to-black"
      >
        <QuoteForm2Step translations={t} WHATSAPP_LINK={WHATSAPP_LINK} />
      </Reveal>

      {/* SEO: FAQ con schema FAQPage para resultados enriquecidos en Google */}
      <Reveal>
        <RegionTourismSection language={language} />
        <FaqSection language={language} />
      </Reveal>

      <Reveal>
        <SocialSection translations={t} />
      </Reveal>

      <Footer language={language} />

      {showChatbot && <Chatbot />}
    </div>
  )
}
