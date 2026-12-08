import {
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
  SunIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { Separator } from "@/components/ui/separator"
import { CATEGORIES, getLocalized } from "@/data/catalog"
import { SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config"

export function SiteFooter() {
  const t = useTranslations("footer")
  const tNav = useTranslations("nav")
  const locale = useLocale() as AppLocale
  const hq = SITE_CONFIG.offices[0]

  return (
    <footer className="border-t bg-muted/30 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-base font-semibold tracking-tight"
            >
              <span className="inline-flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <SunIcon className="size-4" />
              </span>
              <span>
                {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                Facebook
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                YouTube
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold">{t("shopHeading")}</h3>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/shop" className="hover:text-foreground">
                  {tNav("shop")}
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop/${cat.slug}`}
                    className="hover:text-foreground"
                  >
                    {getLocalized(cat.name, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold">{t("servicesHeading")}</h3>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-foreground"
                  >
                    {getLocalized(service.shortTitle, locale)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/calculator" className="hover:text-foreground">
                  {tNav("calculator")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold">{t("contactHeading")}</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 size-4 shrink-0" />
                <span>{locale === "ur" ? hq.addressUr : hq.addressEn}</span>
              </li>
              <li className="flex items-center gap-2">
                <PhoneIcon className="size-4 shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phoneSales.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="hover:text-foreground"
                >
                  {SITE_CONFIG.phoneSales}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircleIcon className="size-4 shrink-0" />
                <a
                  href={buildWhatsAppUrl("Hi SmartSunPower")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  WhatsApp Sales
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MailIcon className="size-4 shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-foreground"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{t("copyright", { year: 2026 })}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="hover:text-foreground">
              {tNav("about")}
            </Link>
            <Link href="/reviews" className="hover:text-foreground">
              {tNav("reviews")}
            </Link>
            <Link href="/blog" className="hover:text-foreground">
              {tNav("blog")}
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              {tNav("contact")}
            </Link>
            <a
              href="/llms.txt"
              className="font-mono hover:text-foreground"
              title={t("agentReady")}
            >
              /llms.txt
            </a>
            <a href="/llms-full.txt" className="font-mono hover:text-foreground">
              /llms-full.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
