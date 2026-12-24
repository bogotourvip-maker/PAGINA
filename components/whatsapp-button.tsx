"use client"

import { usePathname } from "next/navigation"
import { MessageCircle } from "lucide-react"
import { QUOTE_MESSAGE, WHATSAPP_NUMBER, whatsappLinkTo } from "@/lib/tours"

const EN_QUOTE_MESSAGE = "Hi BogotourVIP, I'd like a quote for your service. Could you help me with details and pricing?"

// Detail pages render TourMobileBookingBar fixed to the bottom on mobile; the button sits above it there.
const BOOKING_BAR_ROUTE = /^\/(en\/)?(tours|servicios)\/[^/]+\/?$/

export function WhatsAppButton() {
  const pathname = usePathname() ?? "/"
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/")
  const hasBookingBar = BOOKING_BAR_ROUTE.test(pathname)

  const href = whatsappLinkTo(WHATSAPP_NUMBER, isEnglish ? EN_QUOTE_MESSAGE : QUOTE_MESSAGE)
  const label = isEnglish ? "Chat with us on WhatsApp" : "Escríbenos por WhatsApp"
  const position = hasBookingBar ? "bottom-24 lg:bottom-8" : "bottom-4 sm:bottom-6 md:bottom-8"

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={`fixed right-4 z-50 flex items-center justify-center rounded-full bg-green-500 p-3 text-white shadow-2xl transition-transform duration-300 hover:scale-110 hover:bg-green-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300 active:scale-95 animate-whatsapp-pulse sm:right-6 sm:p-3.5 md:right-8 md:p-4 ${position}`}
    >
      <MessageCircle className="h-6 w-6 md:h-7 md:w-7" aria-hidden="true" />
    </a>
  )
}
