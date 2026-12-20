import { createHash } from "node:crypto"
import { type NextRequest, NextResponse } from "next/server"
import { pool } from "@/lib/db"

// Numeros de WhatsApp que reciben las cotizaciones (formato internacional sin +)
const WHATSAPP_NUMBERS = ["573108677635", "573106998224"]

const LIMITS = {
  perIpShort: { max: 3, window: "10 minutes" },
  perIpDay: { max: 10, window: "24 hours" },
  globalHour: { max: 60, window: "1 hour" },
}

interface QuotePayload {
  fecha: string
  pasajeros: number
  maletas: number
  origen: string
  destino: string
  nombre: string
  telefono: string
  observaciones: string
}

function cleanText(value: unknown, max: number, required: boolean): string | null {
  if (value === undefined || value === null || value === "") return required ? null : ""
  if (typeof value !== "string") return null
  const text = value.trim()
  if ((required && text.length === 0) || text.length > max) return null
  return text
}

function cleanInt(value: unknown, min: number, max: number): number | null {
  const n = typeof value === "string" && value.trim() !== "" ? Number(value) : value
  if (typeof n !== "number" || !Number.isInteger(n) || n < min || n > max) return null
  return n
}

function parsePayload(raw: unknown): QuotePayload | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null
  const body = raw as Record<string, unknown>

  const fecha = cleanText(body.fecha, 10, true)
  const pasajeros = cleanInt(body.pasajeros, 1, 60)
  const maletas = cleanInt(body.maletas ?? 0, 0, 100)
  const origen = cleanText(body.origen, 150, true)
  const destino = cleanText(body.destino, 150, true)
  const nombre = cleanText(body.nombre, 100, true)
  const telefono = cleanText(body.telefono, 25, true)
  const observaciones = cleanText(body.observaciones, 1000, false)

  if (
    fecha === null || !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
    pasajeros === null || maletas === null ||
    origen === null || destino === null || nombre === null ||
    telefono === null || !/^\+?[\d\s()-]{6,25}$/.test(telefono) ||
    observaciones === null
  ) {
    return null
  }

  return { fecha, pasajeros, maletas, origen, destino, nombre, telefono, observaciones }
}

function clientIpHash(req: NextRequest): string {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown"
  return createHash("sha256").update(`cotizacion:${ip}`).digest("hex")
}

// Inserting before counting means concurrent requests always see each other,
// so a burst can't slip past the limit.
async function isRateLimited(ipHash: string): Promise<boolean> {
  const client = await pool.connect()
  try {
    await client.query("DELETE FROM quote_attempts WHERE created_at < now() - interval '2 days'")
    await client.query("INSERT INTO quote_attempts (ip_hash) VALUES ($1)", [ipHash])
    const { rows } = await client.query(
      `SELECT
         count(*) FILTER (WHERE ip_hash = $1 AND created_at > now() - $2::interval) AS ip_short,
         count(*) FILTER (WHERE ip_hash = $1 AND created_at > now() - $3::interval) AS ip_day,
         count(*) FILTER (WHERE created_at > now() - $4::interval) AS global_hour
       FROM quote_attempts
       WHERE created_at > now() - interval '24 hours'`,
      [ipHash, LIMITS.perIpShort.window, LIMITS.perIpDay.window, LIMITS.globalHour.window],
    )
    const counts = rows[0]
    return (
      Number(counts.ip_short) > LIMITS.perIpShort.max ||
      Number(counts.ip_day) > LIMITS.perIpDay.max ||
      Number(counts.global_hour) > LIMITS.globalHour.max
    )
  } finally {
    client.release()
  }
}

function buildMessage(data: QuotePayload): string {
  return (
    `*Nueva Solicitud de Cotizacion BogotourVIP*\n\n` +
    `*Fecha:* ${data.fecha || "-"}\n` +
    `*Pasajeros:* ${data.pasajeros ?? "-"}\n` +
    `*Maletas:* ${data.maletas ?? "-"}\n` +
    `*Origen:* ${data.origen || "-"}\n` +
    `*Destino:* ${data.destino || "-"}\n\n` +
    `*Nombre:* ${data.nombre || "-"}\n` +
    `*Telefono:* ${data.telefono || "-"}\n\n` +
    `*Observaciones:* ${data.observaciones || "Ninguna"}`
  )
}

export async function POST(req: NextRequest) {
  let raw: unknown

  try {
    raw = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 })
  }

  // Honeypot: real visitors never see or fill the hidden "website" field.
  // Bots get a fake success so they don't retry.
  if (raw && typeof raw === "object" && typeof (raw as Record<string, unknown>).website === "string" &&
      ((raw as Record<string, unknown>).website as string).trim() !== "") {
    return NextResponse.json({ ok: true, configured: true })
  }

  const data = parsePayload(raw)
  if (!data) {
    return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400 })
  }

  const token = process.env.WHATSAPP_TOKEN
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME

  // Si faltan credenciales, respondemos que NO esta configurado para que el
  // frontend haga fallback al metodo manual (abrir wa.me).
  if (!token || !phoneNumberId) {
    return NextResponse.json({ ok: true, configured: false })
  }

  // Fail closed: if the limit can't be checked, nothing is sent through the paid API.
  // The form then falls back to opening WhatsApp on the visitor's own phone.
  try {
    if (await isRateLimited(clientIpHash(req))) {
      return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 })
    }
  } catch {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 })
  }

  const message = buildMessage(data)
  const endpoint = `https://graph.facebook.com/v23.0/${phoneNumberId}/messages`

  const results = await Promise.allSettled(
    WHATSAPP_NUMBERS.map(async (to) => {
      // Si hay una plantilla aprobada, la usamos (permite enviar fuera de la ventana de 24h).
      // Si no, intentamos texto libre (solo funciona dentro de la ventana de 24h).
      const body = templateName
        ? {
            messaging_product: "whatsapp",
            to,
            type: "template",
            template: {
              name: templateName,
              language: { code: "es" },
              components: [
                {
                  type: "body",
                  parameters: [{ type: "text", text: message }],
                },
              ],
            },
          }
        : {
            messaging_product: "whatsapp",
            to,
            type: "text",
            text: { body: message },
          }

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const errText = await res.text()
        throw new Error(`WhatsApp API ${res.status}: ${errText}`)
      }

      return res.json()
    }),
  )

  const allSent = results.every((r) => r.status === "fulfilled")

  if (!allSent) {
    console.log("[v0] Error enviando cotizacion por WhatsApp:", results)
  }

  return NextResponse.json({ ok: allSent, configured: true })
}
