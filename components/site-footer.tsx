import { ArrowUpRightIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  XTwitterIcon,
  YouTubeIcon,
} from "@/components/brand-icons"
import { PaymentBadges } from "@/components/payment-badges"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CATEGORIES, getLocalized } from "@/data/catalog"
import { SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config"

export function SiteFooter() {
  const t = useTranslations("footer")
  const tNav = useTranslations("nav")
  const locale = useLocale() as AppLocale
  const primaryOffices = SITE_CONFIG.offices.slice(0, 2)

  const socials = [
    { href: SITE_CONFIG.socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: SITE_CONFIG.socials.x, label: "X", Icon: XTwitterIcon },
    { href: SITE_CONFIG.socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: SITE_CONFIG.socials.youtube, label: "YouTube", Icon: YouTubeIcon },
    { href: SITE_CONFIG.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    {
      href: buildWhatsAppUrl("Assalam-o-Alaikum Smart Sun Power"),
      label: "WhatsApp",
      Icon: WhatsAppIcon,
    },
  ]

  return (
    <footer className="border-t bg-background pb-[calc(4rem+env(safe-area-inset-bottom,0px))] md:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 pt-12 pb-6 sm:px-6 lg:px-8 lg:pt-14 lg:pb-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="flex flex-col gap-5 md:col-span-4">
            <div className="flex flex-col gap-1.5">
              <Link
                href="/"
                className="w-fit text-[17px] font-semibold tracking-[-0.02em] text-foreground"
              >
                <span translate="no">
                  {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
                </span>
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="w-fit text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <Tooltip key={label}>
                  <TooltipTrigger
                    render={
                      <Button
                        variant="outline-invert"
                        size="icon-sm"
                        aria-label={label}
                        render={
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      />
                    }
                  >
                    <Icon />
                  </TooltipTrigger>
                  <TooltipContent>{label}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div className="flex flex-col gap-3.5">
              <h3 className="text-sm font-medium tracking-[-0.01em] text-foreground">
                {t("shopHeading")}
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm text-foreground/75">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/shop/${cat.slug}`}
                      className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                    >
                      {getLocalized(cat.name, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3.5">
              <h3 className="text-sm font-medium tracking-[-0.01em] text-foreground">
                {t("servicesHeading")}
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm text-foreground/75">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                    >
                      {getLocalized(service.shortTitle, locale)}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/calculator"
                    className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                  >
                    {tNav("calculator")}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
              <h3 className="text-sm font-medium tracking-[-0.01em] text-foreground">
                {t("contactHeading")}
              </h3>
              {primaryOffices.map((office) => (
                <div
                  key={office.id}
                  className="flex flex-col gap-1 text-sm text-foreground/75"
                >
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1 font-semibold text-foreground hover:underline underline-offset-4"
                  >
                    <span>
                      {locale === "ur" ? office.cityUr : office.cityEn}
                    </span>
                    <ArrowUpRightIcon
                      className="size-3.5 text-foreground"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, "")}`}
                    dir="ltr"
                    className="w-fit font-medium tabular-nums transition-colors hover:text-foreground"
                  >
                    {office.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-border/70 pt-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-foreground/75">
              <Link
                href="/track-order"
                className="transition-colors hover:text-foreground"
              >
                {tNav("trackOrder")}
              </Link>
              <Link
                href="/account"
                className="transition-colors hover:text-foreground"
              >
                {tNav("account")}
              </Link>
              <Link
                href="/about"
                className="transition-colors hover:text-foreground"
              >
                {tNav("about")}
              </Link>
              <Link
                href="/reviews"
                className="transition-colors hover:text-foreground"
              >
                {tNav("reviews")}
              </Link>
              <Link
                href="/blog"
                className="transition-colors hover:text-foreground"
              >
                {tNav("blog")}
              </Link>
              <Link
                href="/contact"
                className="transition-colors hover:text-foreground"
              >
                {tNav("contact")}
              </Link>
              <a
                href="/llms.txt"
                className="font-mono transition-colors hover:text-foreground"
                title={t("agentReady")}
              >
                llms.txt
              </a>
            </div>
            <PaymentBadges locale={locale} />
          </div>

          <p className="text-xs text-muted-foreground">
            {t("copyright", { year: 2026 })}
          </p>
        </div>
      </div>
    </footer>
  )
}
