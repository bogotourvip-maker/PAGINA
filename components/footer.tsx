"use client"

import Image from "next/image"
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react"
import { SERVICES_INDEX_HREF, toSiteLang } from "@/lib/featured-tours"
import { SOCIAL_LINKS } from "@/lib/social-links"

const WHATSAPP_LINK = {
  es: "https://wa.me/573108677635?text=Hola%20BogotourVIP%2C%20quiero%20cotizar%20tu%20servicio.%20%C2%BFMe%20pueden%20ayudar%20con%20la%20informaci%C3%B3n%20y%20el%20precio%3F",
  en: "https://wa.me/573108677635?text=Hi%20BogotourVIP%2C%20I%27d%20like%20a%20quote%20for%20your%20service.%20Could%20you%20help%20me%20with%20details%20and%20pricing%3F",
}

const CONTACTS = [
  { name: "Jesús Contreras", display: "+57 310 699 8224", tel: "+573106998224" },
  { name: "William Aldana", display: "+57 310 867 7635", tel: "+573108677635" },
]

const COPY = {
  es: {
    ctaTitle: "Comienza a explorar",
    ctaTitle2: "Colombia hoy.",
    ctaText: "Únete a los viajeros que descubren Colombia con conductores bilingües y servicio privado.",
    ctaButton: "SOLICITAR COTIZACIÓN",
    tagline: "Transporte Turístico Premium",
    about: "Servicio de transporte turístico privado en Bogotá. Comodidad, seguridad y atención personalizada en cada viaje.",
    servicesTitle: "Servicios",
    navTitle: "Navegación",
    contactTitle: "Contacto",
    whatsapp: "Escríbenos por WhatsApp",
    whatsappNote: "Respondemos por WhatsApp todos los días",
    call: "Llamar a",
    at: "al",
    hours: "Reservas todos los días",
    hoursNote: "Horarios según el servicio",
    rights: "Todos los derechos reservados.",
    services: [
      { label: "Tours privados", href: "/servicios" },
      { label: "Traslado aeropuerto El Dorado", href: "/servicios/traslado-aeropuerto-el-dorado" },
      { label: "Eventos y grupos", href: "/servicios/transporte-eventos-y-grupos" },
      { label: "Tour Villa de Leyva", href: "/tours/villa-de-leyva" },
      { label: "Tour Guatavita", href: "/tours/laguna-de-guatavita" },
    ],
    links: [
      { label: "Inicio", href: "/" },
      { label: "Tours", href: SERVICES_INDEX_HREF.es },
      { label: "Blog", href: "/blog" },
      { label: "Galería", href: "/#galeria" },
      { label: "Cotización", href: "/#cotizacion" },
    ],
  },
  en: {
    ctaTitle: "Start exploring",
    ctaTitle2: "Colombia today.",
    ctaText: "Join the travelers discovering Colombia with bilingual drivers and private service.",
    ctaButton: "REQUEST A QUOTE",
    tagline: "Premium Tourist Transport",
    about: "Private tourist transport in Bogotá. Comfort, safety and personal attention on every trip.",
    servicesTitle: "Services",
    navTitle: "Navigation",
    contactTitle: "Contact",
    whatsapp: "Message us on WhatsApp",
    whatsappNote: "We reply on WhatsApp every day",
    call: "Call",
    at: "at",
    hours: "Bookings every day",
    hoursNote: "Schedules depend on the service",
    rights: "All rights reserved.",
    services: [
      { label: "Private tours", href: "/en/tours" },
      { label: "El Dorado airport transfer", href: "/en/tours/el-dorado-airport-transfer" },
      { label: "Events and groups", href: "/en#servicios" },
      { label: "Villa de Leyva tour", href: "/en/tours/villa-de-leyva-tour" },
      { label: "Guatavita tour", href: "/en/tours/guatavita-lagoon-tour" },
    ],
    links: [
      { label: "Home", href: "/en" },
      { label: "Tours", href: SERVICES_INDEX_HREF.en },
      { label: "Gallery", href: "/en#galeria" },
      { label: "Quote", href: "/en#cotizacion" },
    ],
  },
}

export function Footer({ language = "es" }: { language?: string }) {
  const lang = toSiteLang(language)
  const c = COPY[lang]
  const whatsapp = WHATSAPP_LINK[lang]
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black text-gray-300">
      <div className="border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1] text-balance">
            {c.ctaTitle}
            <br />
            <span className="text-white/50">{c.ctaTitle2}</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto mb-8 text-pretty">{c.ctaText}</p>
          <a
            href="#cotizacion"
            className="inline-flex items-center justify-center bg-white text-black font-medium px-8 py-4 rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105"
          >
            {c.ctaButton}
          </a>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo-bogotourvip.jpg"
                alt="BogotourVIP"
                width={42}
                height={48}
                className="rounded-lg"
                quality={80}
                loading="lazy"
              />
              <div>
                <p className="text-white font-bold text-lg leading-tight">BogotourVIP</p>
                <p className="text-xs text-[#d4af37]">{c.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">{c.about}</p>
            <div className="flex gap-3">
              <a
                href={SOCIAL_LINKS.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4af37] flex items-center justify-center transition-colors duration-300"
                aria-label={SOCIAL_LINKS.instagram.label}
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4af37] flex items-center justify-center transition-colors duration-300"
                aria-label={SOCIAL_LINKS.facebook.label}
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4af37] flex items-center justify-center transition-colors duration-300"
                aria-label={SOCIAL_LINKS.tiktok.label}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.tripadvisor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4af37] flex items-center justify-center transition-colors duration-300"
                aria-label={SOCIAL_LINKS.tripadvisor.label}
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-green-600 flex items-center justify-center transition-colors duration-300"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          <nav aria-label={c.servicesTitle}>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">{c.servicesTitle}</h3>
            <ul className="flex flex-col gap-2.5">
              {c.services.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm text-gray-400 hover:text-[#d4af37] transition-colors duration-200">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={c.navTitle}>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">{c.navTitle}</h3>
            <ul className="flex flex-col gap-2.5">
              {c.links.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm text-gray-400 hover:text-[#d4af37] transition-colors duration-200">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">{c.contactTitle}</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:text-[#d4af37] transition-colors"
                  >
                    {c.whatsapp}
                  </a>
                  <p className="text-xs text-gray-500">{c.whatsappNote}</p>
                </div>
              </li>
              {CONTACTS.map((contact) => (
                <li key={contact.tel} className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm text-white">{contact.name}</p>
                    <a
                      href={`tel:${contact.tel}`}
                      className="text-sm hover:text-[#d4af37] transition-colors"
                      aria-label={`${c.call} ${contact.name} ${c.at} ${contact.display}`}
                    >
                      {contact.display}
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <a href="mailto:info@bogotourvip.com" className="text-sm hover:text-[#d4af37] transition-colors">
                  info@bogotourvip.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm">Bogotá, Colombia</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm">{c.hours}</p>
                  <p className="text-xs text-gray-500">{c.hoursNote}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            {currentYear} BogotourVIP. {c.rights}
          </p>
          <p className="text-xs text-gray-500">Bogotá, Colombia</p>
        </div>
      </div>
    </footer>
  )
}
