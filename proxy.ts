import { NextResponse, type NextRequest } from "next/server"

export const SITE_LANG_HEADER = "x-site-lang"

export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers)
  headers.set(SITE_LANG_HEADER, "en")
  return NextResponse.next({ request: { headers } })
}

// Each language lives at its own URL and is never auto-redirected, so Google and visitors
// can open "/" and "/en" directly. This proxy only tells the root layout to emit lang="en".
export const config = {
  matcher: ["/en", "/en/:path*"],
}
