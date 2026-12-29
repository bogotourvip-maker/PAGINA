export const SOCIAL_LINKS = {
  instagram: { url: "https://www.instagram.com/bogotour_vip", handle: "@bogotour_vip", label: "Instagram" },
  facebook: { url: "https://www.facebook.com/bogotourvip", handle: "/bogotourvip", label: "Facebook" },
  tiktok: { url: "https://www.tiktok.com/@bogotourvip", handle: "@bogotourvip", label: "TikTok" },
  tripadvisor: {
    url: "https://www.tripadvisor.co/Attraction_Review-g294074-d25572583-Reviews-BogotourVIP-Bogota.html",
    label: "TripAdvisor",
  },
  googleMaps: {
    url: "https://www.google.com/maps/place/BOGOTOURVIP/@4.6482976,-147.935932,3z/data=!4m12!1m3!11m2!2sLhtcL98gvYDVlWnd-w_r7G-b9Y_l3g!3e1!3m7!1s0xa1fae1a87065e3f7:0xb3b30918c4d4deeb!8m2!3d4.6482976!4d-74.107807!9m1!1b1!16s%2Fg%2F11wwp4lysv?authuser=0&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    label: "Google Maps",
  },
  googleWriteReview: { url: "https://g.page/r/Ceve1MQYCbOzEBM/review", label: "Google" },
} as const

export const SOCIAL_PROFILE_URLS = [
  SOCIAL_LINKS.instagram.url,
  SOCIAL_LINKS.facebook.url,
  SOCIAL_LINKS.tiktok.url,
  SOCIAL_LINKS.tripadvisor.url,
  SOCIAL_LINKS.googleMaps.url,
]
