import { MailIcon, MapPinIcon, PhoneIcon, SunIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { Separator } from "@/components/ui/separator"
import { CATEGORIES, getLocalized } from "@/data/catalog"
import { SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { SITE_CONFIG } from "@/lib/site-config"

export function SiteFooter() {
  const t = useTranslations("footer")
  const tNav = useTranslations("nav")
  const locale = useLocale() as AppLocale
  const primaryOffices = SITE_CONFIG.offices.slice(0, 2)

  return (
    <footer className="border-t bg-background pb-16 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Link
              href="/"
              className="flex w-fit items-center gap-2 text-base font-semibold tracking-tight text-foreground"
            >
              <SunIcon className="size-4 shrink-0" />
              <span>
                {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                Facebook
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                YouTube
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-2">
            <h3 className="text-sm font-medium text-foreground">
              {t("shopHeading")}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/shop"
                  className="transition-colors hover:text-foreground"
                >
                  {tNav("shop")}
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop/${cat.slug}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {getLocalized(cat.name, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-2">
            <h3 className="text-sm font-medium text-foreground">
              {t("servicesHeading")}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {getLocalized(service.shortTitle, locale)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/calculator"
                  className="transition-colors hover:text-foreground"
                >
                  {tNav("calculator")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <h3 className="text-sm font-medium text-foreground">
              {t("contactHeading")}
            </h3>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground">
              {primaryOffices.map((office) => (
                <div key={office.id} className="flex flex-col gap-1">
                  <span className="font-medium text-foreground">
                    {locale === "ur" ? office.cityUr : office.cityEn}
                  </span>
                  <span className="flex items-start gap-2 text-xs leading-relaxed">
                    <MapPinIcon className="mt-0.5 size-3.5 shrink-0" />
                    <span>
                      {locale === "ur" ? office.addressUr : office.addressEn}
                    </span>
                  </span>
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, "")}`}
                    dir="ltr"
                    className="flex w-fit items-center gap-2 font-mono text-xs transition-colors hover:text-foreground"
                  >
                    <PhoneIcon className="size-3.5 shrink-0" />
                    {office.phone}
                  </a>
                </div>
              ))}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex w-fit items-center gap-2 text-xs transition-colors hover:text-foreground"
              >
                <MailIcon className="size-3.5 shrink-0" />
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{t("copyright", { year: 2026 })}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="hover:text-foreground">
              {tNav("about")}
            </Link>
            <Link href="/reviews" className="hover:text-foreground">
              {tNav("reviews")}
            </Link>
            <Link href="/blog" className="hover:text-foreground">
              {tNav("blog")}
            </Link>
            <Link href="/consultation" className="hover:text-foreground">
              {tNav("consultation")}
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              {tNav("contact")}
            </Link>
            <a
              href="/llms.txt"
              className="font-mono hover:text-foreground"
              title={t("agentReady")}
            >
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
