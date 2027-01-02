import type { Metadata, Viewport } from "next"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { getMessages, setRequestLocale } from "next-intl/server"
import { Geist, Geist_Mono, Noto_Sans_Arabic } from "next/font/google"
import { notFound } from "next/navigation"

import "../globals.css"
import { Providers } from "@/components/providers"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { isRtlLocale, routing, type AppLocale } from "@/i18n/routing"
import { buildOrganizationJsonLd } from "@/lib/seo"
import { SITE_CONFIG } from "@/lib/site-config"
import { getCatalogSafe } from "@/lib/storefront"
import { cn } from "@/lib/utils"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

const notoUrdu = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-urdu",
  display: "swap",
})

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.tagline,
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const [messages, initialCatalog] = await Promise.all([
    getMessages(),
    getCatalogSafe(),
  ])
  const typedLocale = locale as AppLocale
  const dir = isRtlLocale(typedLocale) ? "rtl" : "ltr"
  const orgJsonLd = buildOrganizationJsonLd()

  return (
    <html
      lang={typedLocale}
      dir={dir}
      suppressHydrationWarning
      className={cn(
        "antialiased",
        geist.variable,
        fontMono.variable,
        notoUrdu.variable
      )}
    >
      <body className="min-h-dvh bg-background font-sans text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <Providers initialCatalog={initialCatalog}>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-lg focus:border focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground"
            >
              {typedLocale === "ur" ? "مواد پر جائیں" : "Skip to content"}
            </a>
            <div className="flex min-h-dvh flex-col overflow-x-clip">
              <SiteHeader />
              <main id="main-content" className="relative z-10 flex-1 bg-background">
                {children}
              </main>
              <SiteFooter />
            </div>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
