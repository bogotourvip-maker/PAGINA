import { timingSafeEqual } from "node:crypto"
import { revalidatePath } from "next/cache"
import { publishDailyNewsPost } from "@/lib/news"

export const maxDuration = 120

function isAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  const provided = Buffer.from(request.headers.get("authorization") ?? "")
  const expected = Buffer.from(`Bearer ${secret}`)
  return provided.length === expected.length && timingSafeEqual(provided, expected)
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const result = await publishDailyNewsPost()
    if (result.status === "published") {
      revalidatePath("/blog")
      revalidatePath(`/blog/${result.slug}`)
      revalidatePath("/sitemap.xml")
    }
    return Response.json(result)
  } catch (error) {
    console.error("Error en la automatización de noticias:", error)
    return Response.json({ error: "No se pudo publicar la noticia" }, { status: 500 })
  }
}
