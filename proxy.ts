import { NextResponse, type NextRequest } from "next/server"

export const SITE_LANG_HEADER = "x-site-lang"

// Old home page URLs that must land on "/" in a single redirect hop.
const LEGACY_HOME_PATHS = new Set(["/home"])

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // next.config sets skipTrailingSlashRedirect so this single step can strip the slash and
  // resolve legacy URLs at once; otherwise "/home/" would chain "/home/" -> "/home" -> "/".
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const stripped = pathname.replace(/\/+$/, "") || "/"
    // A plain URL is used because NextURL re-appends the original trailing slash when serialized.
    const url = new URL(request.url)
    url.pathname = LEGACY_HOME_PATHS.has(stripped) ? "/" : stripped
    return NextResponse.redirect(url, 308)
  }

  // Each language lives at its own URL and is never auto-redirected, so Google and visitors
  // can open "/" and "/en" directly. This only tells the root layout to emit lang="en".
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const headers = new Headers(request.headers)
    headers.set(SITE_LANG_HEADER, "en")
    return NextResponse.next({ request: { headers } })
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)"],
}
