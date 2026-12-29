/** @type {import('next').NextConfig} */
const nextConfig = {
  // proxy.ts strips trailing slashes itself so legacy URLs like "/home/" redirect in one hop.
  skipTrailingSlashRedirect: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    // AVIF ofrece mejor compresion que WebP; WebP queda como respaldo para navegadores antiguos.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1536],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Calidades permitidas (Next.js 16). Cubre los valores usados en todo el sitio.
    qualities: [20, 70, 72, 75, 80, 85, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    dangerouslyAllowSVG: false,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  redirects: async () => [
    { source: "/home", destination: "/", permanent: true },
    { source: "/tours/city-tour-bogota", destination: "/tours/bogota-city-tour-vip", permanent: true },
    { source: "/city-tour", destination: "/tours/bogota-city-tour-vip", permanent: true },
    { source: "/en/tours/city-tour-bogota", destination: "/en/tours/bogota-private-city-tour", permanent: true },
    { source: "/en/tours/bogota-city-tour-vip", destination: "/en/tours/bogota-private-city-tour", permanent: true },
    { source: "/en/tours/la-candelaria", destination: "/en/tours/la-candelaria-walking-tour", permanent: true },
    { source: "/en/tours/monserrate", destination: "/en/tours/monserrate-tour", permanent: true },
    { source: "/en/tours/laguna-de-guatavita", destination: "/en/tours/guatavita-lagoon-tour", permanent: true },
    { source: "/en/tours/catedral-de-sal-zipaquira", destination: "/en/tours/zipaquira-salt-cathedral-tour", permanent: true },
    { source: "/en/tours/villa-de-leyva", destination: "/en/tours/villa-de-leyva-tour", permanent: true },
    { source: "/en/tours/parque-jaime-duque", destination: "/en/tours/jaime-duque-park-tour", permanent: true },
    { source: "/en/tours/traslado-aeropuerto", destination: "/en/tours/el-dorado-airport-transfer", permanent: true },
    { source: "/zipaquira", destination: "/tours/catedral-de-sal-zipaquira", permanent: true },
    { source: "/monserrate", destination: "/tours/monserrate", permanent: true },
    { source: "/candelaria", destination: "/tours/la-candelaria", permanent: true },
    { source: "/la-candelaria", destination: "/tours/la-candelaria", permanent: true },
    { source: "/guatavita", destination: "/tours/laguna-de-guatavita", permanent: true },
    { source: "/villa-de-leyva", destination: "/tours/villa-de-leyva", permanent: true },
    { source: "/tour-villa-de-leiva", destination: "/tours/villa-de-leyva", permanent: true },
    { source: "/tour-villa-de-leyva", destination: "/tours/villa-de-leyva", permanent: true },
    { source: "/tours/villa-de-leiva", destination: "/tours/villa-de-leyva", permanent: true },
    { source: "/tour-parque-jaime-duque", destination: "/tours/parque-jaime-duque", permanent: true },
    { source: "/parque-jaime-duque", destination: "/tours/parque-jaime-duque", permanent: true },
    { source: "/jaime-duque", destination: "/tours/parque-jaime-duque", permanent: true },
    { source: "/servicios/aeropuerto-y-eventos", destination: "/servicios/traslado-aeropuerto-el-dorado", permanent: true },
    { source: "/traslados-aeropuerto", destination: "/servicios/traslado-aeropuerto-el-dorado", permanent: true },
    { source: "/aeropuerto", destination: "/servicios/traslado-aeropuerto-el-dorado", permanent: true },
  ],
  headers: async () => [
    {
      source: "/:file((?:.*/)?[^/]+\\.(?:svg|jpg|jpeg|png|webp|avif|gif|ico|mp4|webm))",
      headers: [
        // Files in public/ keep their names when replaced, so browsers only hold them for a day.
        // The Vercel CDN keeps them longer because each deploy purges it.
        {
          key: "Cache-Control",
          value: "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=604800",
        },
      ],
    },
  ],
}

export default nextConfig
