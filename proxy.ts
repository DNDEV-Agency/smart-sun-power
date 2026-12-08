import createMiddleware from "next-intl/middleware"
import { NextResponse, type NextRequest } from "next/server"
import { routing } from "./i18n/routing"

const handleI18nRouting = createMiddleware(routing)

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const accept = request.headers.get("accept") ?? ""

  const wantsMarkdown =
    pathname.endsWith(".md") ||
    (accept.includes("text/markdown") && !accept.includes("text/html"))

  if (wantsMarkdown && !pathname.startsWith("/api/")) {
    const cleanPath = pathname.endsWith(".md")
      ? pathname.slice(0, -3) || "/"
      : pathname
    const targetUrl = new URL(
      `/api/markdown?path=${encodeURIComponent(cleanPath)}`,
      request.url
    )
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set("x-markdown-path", cleanPath)
    return NextResponse.rewrite(targetUrl, {
      request: { headers: requestHeaders },
    })
  }

  return handleI18nRouting(request)
}

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|llms\\.txt|llms-full\\.txt|sitemap\\.xml|robots\\.txt|.*\\.(?:ico|png|jpg|jpeg|svg|webp|avif|woff2?|css|js|json|xml|txt)).*)",
  ],
}
