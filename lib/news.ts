import { generateText, Output } from "ai"
import { XMLParser } from "fast-xml-parser"
import { desc, eq, gt, inArray } from "drizzle-orm"
import { z } from "zod"
import { db } from "@/lib/db"
import { newsPosts, type NewsPost } from "@/lib/db/schema"
import type { BlogPost } from "@/lib/blog"

const NEWS_FEED_URL =
  "https://news.google.com/rss/search?q=" +
  encodeURIComponent('turismo (Bogotá OR Cundinamarca OR Zipaquirá OR Guatavita OR "Villa de Leyva") when:7d') +
  "&hl=es-419&gl=CO&ceid=CO:es-419"

const NEWS_MODEL = "anthropic/claude-sonnet-5.5"
const NEWS_HERO_IMAGE = "/images/bogota-skyline.jpg"
const MAX_CANDIDATES = 10
const MIN_HOURS_BETWEEN_POSTS = 20

interface NewsCandidate {
  title: string
  sourceName: string | null
  url: string
  snippet: string
  publishedAt: Date | null
}

const articleSchema = z.object({
  chosenIndex: z
    .number()
    .int()
    .describe("Índice de la noticia elegida, o -1 si ninguna trata realmente sobre turismo en Bogotá o sus alrededores"),
  title: z.string().describe("Título del artículo en español, máximo 90 caracteres"),
  excerpt: z.string().describe("Resumen de 1 a 2 frases"),
  metaTitle: z.string().describe("Título SEO, máximo 60 caracteres"),
  metaDescription: z.string().describe("Descripción SEO, máximo 155 caracteres"),
  keywords: z.array(z.string()).describe("Entre 4 y 8 palabras clave de turismo en Bogotá"),
  sections: z
    .array(
      z.object({
        heading: z.string(),
        paragraphs: z.array(z.string()),
      }),
    )
    .describe("Entre 3 y 4 secciones con 1 a 3 párrafos cada una"),
})

function toText(value: unknown): string {
  if (typeof value === "string") return value
  if (value && typeof value === "object" && "#text" in value) return String((value as { "#text": unknown })["#text"])
  return value == null ? "" : String(value)
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim()
}

async function fetchNewsCandidates(): Promise<NewsCandidate[]> {
  const response = await fetch(NEWS_FEED_URL, { cache: "no-store" })
  if (!response.ok) throw new Error(`Google News respondió ${response.status}`)

  const parser = new XMLParser({ ignoreAttributes: false })
  const feed = parser.parse(await response.text())
  const rawItems = feed?.rss?.channel?.item ?? []
  const items: Record<string, unknown>[] = Array.isArray(rawItems) ? rawItems : [rawItems]

  return items
    .map((item) => {
      const sourceName = toText(item.source) || null
      let title = toText(item.title)
      if (sourceName && title.endsWith(` - ${sourceName}`)) {
        title = title.slice(0, -(sourceName.length + 3))
      }
      const pubDate = toText(item.pubDate)
      return {
        title: title.trim(),
        sourceName,
        url: toText(item.link).trim(),
        snippet: stripHtml(toText(item.description)).slice(0, 400),
        publishedAt: pubDate ? new Date(pubDate) : null,
      }
    })
    .filter((item) => item.title && item.url.startsWith("https://"))
}

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "")
}

function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Bogota",
  })
}

function readTime(post: Pick<NewsPost, "excerpt" | "content">): string {
  const words = [post.excerpt, ...post.content.flatMap((s) => [s.heading ?? "", ...s.paragraphs])]
    .join(" ")
    .split(/\s+/).length
  return `${Math.max(2, Math.round(words / 200))} min`
}

function toBlogPost(post: NewsPost): BlogPost {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    heroImage: NEWS_HERO_IMAGE,
    author: "Equipo BogotourVIP",
    date: post.publishedAt.toISOString(),
    displayDate: formatDisplayDate(post.publishedAt),
    readTime: readTime(post),
    content: post.content,
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
    keywords: post.keywords,
    source: { title: post.sourceTitle, name: post.sourceName, url: post.sourceUrl },
  }
}

export async function getNewsPosts(limit = 30): Promise<BlogPost[]> {
  try {
    const rows = await db.select().from(newsPosts).orderBy(desc(newsPosts.publishedAt)).limit(limit)
    return rows.map(toBlogPost)
  } catch (error) {
    console.error("No se pudieron cargar las noticias del blog:", error)
    return []
  }
}

export async function getNewsPostBySlug(slug: string): Promise<BlogPost | undefined> {
  try {
    const [row] = await db.select().from(newsPosts).where(eq(newsPosts.slug, slug)).limit(1)
    return row ? toBlogPost(row) : undefined
  } catch (error) {
    console.error("No se pudo cargar la noticia:", error)
    return undefined
  }
}

export type PublishResult =
  | { status: "published"; slug: string; title: string }
  | { status: "skipped"; reason: string }

export async function publishDailyNewsPost(): Promise<PublishResult> {
  const since = new Date(Date.now() - MIN_HOURS_BETWEEN_POSTS * 60 * 60 * 1000)
  const [recent] = await db
    .select({ id: newsPosts.id })
    .from(newsPosts)
    .where(gt(newsPosts.publishedAt, since))
    .limit(1)
  if (recent) return { status: "skipped", reason: "Ya se publicó una noticia en las últimas horas" }

  const fetched = await fetchNewsCandidates()
  if (fetched.length === 0) return { status: "skipped", reason: "No hay noticias nuevas en el feed" }

  const used = await db
    .select({ url: newsPosts.sourceUrl })
    .from(newsPosts)
    .where(
      inArray(
        newsPosts.sourceUrl,
        fetched.map((c) => c.url),
      ),
    )
  const usedUrls = new Set(used.map((u) => u.url))
  const candidates = fetched.filter((c) => !usedUrls.has(c.url)).slice(0, MAX_CANDIDATES)
  if (candidates.length === 0) return { status: "skipped", reason: "Todas las noticias recientes ya fueron publicadas" }

  const candidateList = candidates
    .map(
      (c, i) =>
        `[${i}] Titular: ${c.title}\nMedio: ${c.sourceName ?? "desconocido"}\nFecha: ${
          c.publishedAt?.toISOString().slice(0, 10) ?? "sin fecha"
        }\nExtracto: ${c.snippet || "sin extracto"}`,
    )
    .join("\n\n")

  const { output } = await generateText({
    model: NEWS_MODEL,
    output: Output.object({ schema: articleSchema }),
    system: [
      "Eres el redactor del blog de BogotourVIP, una empresa de tours privados y transporte turístico en Bogotá y sus alrededores.",
      "Escribes en español de Colombia, con tono cercano, útil y profesional.",
      "Reglas estrictas:",
      "- Sobre la noticia, afirma SOLO lo que aparece en el titular y el extracto. No inventes cifras, fechas, nombres, citas ni detalles.",
      "- Si la información es limitada, dilo con naturalidad e invita a leer la fuente original.",
      "- Puedes añadir contexto general y bien conocido sobre turismo en Bogotá y alrededores (La Candelaria, Monserrate, Zipaquirá, Guatavita, Villa de Leyva) y consejos prácticos para el viajero.",
      "- La última sección debe explicar cómo aprovechar la noticia como viajero y mencionar de forma breve que BogotourVIP ofrece tours privados con conductor bilingüe.",
      "- No menciones que eres una IA. No uses emojis.",
    ].join("\n"),
    prompt: `Elige la noticia más relevante para viajeros que visitan Bogotá o sus alrededores y escribe un artículo corto basado en ella.\n\n${candidateList}`,
  })

  if (output.chosenIndex < 0 || output.chosenIndex >= candidates.length) {
    return { status: "skipped", reason: "Ninguna noticia era relevante para turismo en Bogotá" }
  }

  const chosen = candidates[output.chosenIndex]
  const now = new Date()
  const slug = `${slugify(output.title) || "noticia-turismo-bogota"}-${now.toISOString().slice(0, 10)}`
  const sections = output.sections
    .map((s) => ({ heading: s.heading.trim(), paragraphs: s.paragraphs.map((p) => p.trim()).filter(Boolean) }))
    .filter((s) => s.paragraphs.length > 0)
    .slice(0, 5)

  const inserted = await db
    .insert(newsPosts)
    .values({
      slug,
      title: output.title.slice(0, 140),
      excerpt: output.excerpt.slice(0, 400),
      content: sections,
      metaTitle: output.metaTitle.slice(0, 70),
      metaDescription: output.metaDescription.slice(0, 170),
      keywords: output.keywords.slice(0, 8),
      sourceTitle: chosen.title,
      sourceName: chosen.sourceName,
      sourceUrl: chosen.url,
      sourcePublishedAt: chosen.publishedAt && !Number.isNaN(chosen.publishedAt.getTime()) ? chosen.publishedAt : null,
      publishedAt: now,
    })
    .onConflictDoNothing()
    .returning({ slug: newsPosts.slug, title: newsPosts.title })

  if (inserted.length === 0) return { status: "skipped", reason: "La noticia ya estaba publicada" }
  return { status: "published", ...inserted[0] }
}
