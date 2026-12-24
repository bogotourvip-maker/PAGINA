export const SOCIAL_LINKS = {
  instagram: { url: "https://www.instagram.com/bogotour_vip", handle: "@bogotour_vip", label: "Instagram" },
  facebook: { url: "https://www.facebook.com/bogotourvip", handle: "/bogotourvip", label: "Facebook" },
  tiktok: { url: "https://www.tiktok.com/@bogotourvip", handle: "@bogotourvip", label: "TikTok" },
  tripadvisor: {
    url: "https://www.tripadvisor.co/Attraction_Review-g294074-d25572583-Reviews-BogotourVIP-Bogota.html",
    label: "TripAdvisor",
  },
  googleMaps: { url: "https://maps.app.goo.gl/5FJWqr7cSnTa4UGG6", label: "Google Maps" },
  googleWriteReview: { url: "https://g.page/r/Ceve1MQYCbOzECE/review", label: "Google" },
} as const

export const SOCIAL_PROFILE_URLS = [
  SOCIAL_LINKS.instagram.url,
  SOCIAL_LINKS.facebook.url,
  SOCIAL_LINKS.tiktok.url,
  SOCIAL_LINKS.tripadvisor.url,
  SOCIAL_LINKS.googleMaps.url,
]
