"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { MessageCircle, ArrowRight, Pause, Play } from "lucide-react"
import { FEATURED_TOURS, toSiteLang, type FeaturedTour } from "@/lib/featured-tours"

interface HeroSectionProps {
  translations: any
  scrollToCotizacion: () => void
  WHATSAPP_LINK: string
  language?: string
}

const DESTINATIONS: FeaturedTour[] = [
  {
    id: "bogota",
    href: "/tours",
    enHref: "/en/tours",
    image: "/images/bogota-skyline-panorama.webp",
    name: { es: "City Tour Bogotá", en: "Bogotá City Tour" },
    tagline: { es: "La Candelaria, grafitis y el centro histórico", en: "La Candelaria, street art and the historic center" },
  },
  ...FEATURED_TOURS,
]

const HERO_VIDEO = "/videos/bogota-experiencia-vip.mp4"
const HERO_VIDEO_MOBILE = "/videos/bogota-experiencia-vip-mobile.mp4"
const HERO_POSTER = "/images/bogota-skyline-panorama.webp"

const COPY = {
  es: {
    eyebrow: "Tours privados · Guías bilingües",
    pick: "Elige tu destino",
    pause: "Pausar video",
    play: "Reproducir video",
  },
  en: {
    eyebrow: "Private tours · Bilingual guides",
    pick: "Pick your destination",
    pause: "Pause video",
    play: "Play video",
  },
}

export function HeroSection({ translations, scrollToCotizacion, WHATSAPP_LINK, language = "es" }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  const lang = toSiteLang(language)
  const copy = COPY[lang]

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause()
      setPlaying(false)
    }
  }, [])

  const toggleVideo = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pb-6 pt-28 sm:pb-8 lg:pt-44"
    >
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={HERO_VIDEO_MOBILE} type="video/mp4" media="(max-width: 767px)" />
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 sm:px-8">
        <p className="sr-only">
          Tours en Bogotá y transporte turístico privado: City Tour, Monserrate, La Candelaria, Laguna de Guatavita,
          Catedral de Sal de Zipaquirá, tour de café, tour Villa de Leyva y traslado al aeropuerto El Dorado. Guías que
          hablan español e inglés. Bogota private tours, city tour and airport transfer with English speaking guides.
        </p>

        <div className="flex max-w-3xl flex-col items-start gap-6">
          <span className="animate-slide-in-up flex items-center gap-2 rounded-full border border-ink-foreground/20 bg-ink-foreground/10 px-4 py-2 text-sm font-medium text-ink-foreground opacity-0 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald" />
            </span>
            {copy.eyebrow}
          </span>

          <h1
            className="animate-slide-in-up font-playfair text-4xl font-bold leading-[1.05] text-balance text-ink-foreground opacity-0 sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            {translations.heroTitlePre} <span className="italic text-accent">Bogotá</span>
            {/^[.。]/.test(translations.heroTitlePost) ? "" : " "}
            {translations.heroTitlePost}
          </h1>

          <p
            className="animate-slide-in-up max-w-xl text-lg leading-relaxed text-pretty text-ink-foreground/80 opacity-0 sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            {translations.heroSubtitle}
          </p>

          <div
            className="animate-slide-in-up flex flex-wrap items-center gap-3 opacity-0"
            style={{ animationDelay: "240ms" }}
          >
            <button
              type="button"
              onClick={scrollToCotizacion}
              className="group flex h-14 items-center gap-2 rounded-full bg-accent pl-7 pr-6 text-base font-semibold text-accent-foreground shadow-2xl transition-all hover:gap-3"
            >
              {translations.reserveNow}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center gap-2 rounded-full border border-ink-foreground/30 bg-ink-foreground/10 px-6 text-base font-semibold text-ink-foreground backdrop-blur-md transition-colors hover:bg-ink-foreground/20"
            >
              <MessageCircle className="h-5 w-5 text-emerald" />
              WhatsApp
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-foreground/70">
            <span>
              <strong className="text-base font-bold text-ink-foreground">500+</strong> {translations.statTours}
            </span>
            <span>
              <strong className="text-base font-bold text-ink-foreground">98%</strong> {translations.statSatisfaction}
            </span>
            <span>
              <strong className="text-base font-bold text-ink-foreground">7</strong> {translations.statLanguages}
            </span>
          </div>
        </div>

        <nav aria-label={copy.pick} className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{copy.pick}</span>
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={playing ? copy.pause : copy.play}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-foreground/25 bg-ink/40 text-ink-foreground backdrop-blur-md transition-colors hover:bg-ink-foreground/20"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </div>
          <ul className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-6">
            {DESTINATIONS.map((item) => (
              <li key={item.id} className="shrink-0 snap-start">
                <Link
                  href={lang === "en" ? item.enHref : item.href}
                  className="group relative flex w-44 items-center gap-3 overflow-hidden rounded-2xl border border-ink-foreground/15 bg-ink/40 p-2 pr-3 text-left backdrop-blur-md transition-all duration-300 hover:border-accent hover:bg-ink-foreground/10 sm:w-full"
                >
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </span>
                  <span className="truncate text-sm font-semibold leading-tight text-ink-foreground">
                    {item.name[lang]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
