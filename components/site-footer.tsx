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
import { FooterReveal } from "@/components/home/footer-reveal"
import { PaymentBadges } from "@/components/payment-badges"
import { SiteLogo } from "@/components/site-logo"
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
    <footer
      style={{ backgroundColor: "var(--solar-footer-bg)" }}
      className="ssp-site-footer z-0 text-[var(--solar-ink)] pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] md:sticky md:bottom-0"
    >
      <FooterReveal className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6 lg:px-8 lg:pt-16 lg:pb-8">
        <div className="flex flex-col gap-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-5 md:col-span-4">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                aria-label={SITE_CONFIG.name}
                className="inline-flex w-fit items-center transition-opacity hover:opacity-80"
              >
                <SiteLogo className="h-9 w-auto text-[var(--solar-ink)]" />
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="w-fit text-sm font-semibold text-[var(--solar-ink)] transition-opacity hover:opacity-75"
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
                        className="border-[var(--solar-ink)] bg-transparent text-[var(--solar-ink)] hover:border-[var(--solar-cta)] hover:bg-[var(--solar-cta)] hover:text-[var(--solar-cta-ink)]"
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

          <div className="grid min-w-0 grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div className="flex flex-col gap-3.5">
              <h3 className="text-sm font-semibold tracking-[-0.01em] text-[var(--solar-ink)]">
                {t("servicesHeading")}
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm font-medium text-[var(--solar-ink)]">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="underline-offset-4 transition-opacity hover:underline hover:opacity-70"
                    >
                      {getLocalized(service.shortTitle, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3.5">
              <h3 className="text-sm font-semibold tracking-[-0.01em] text-[var(--solar-ink)]">
                {t("shopHeading")}
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm font-medium text-[var(--solar-ink)]">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/shop/${cat.slug}`}
                      className="underline-offset-4 transition-opacity hover:underline hover:opacity-70"
                    >
                      {getLocalized(cat.name, locale)}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/calculator"
                    className="underline-offset-4 transition-opacity hover:underline hover:opacity-70"
                  >
                    {tNav("calculator")}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
              <h3 className="text-sm font-semibold tracking-[-0.01em] text-[var(--solar-ink)]">
                {t("contactHeading")}
              </h3>
              {primaryOffices.map((office) => (
                <div
                  key={office.id}
                  className="flex flex-col gap-1 text-sm text-[var(--solar-ink)]"
                >
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1 font-semibold text-[var(--solar-ink)] underline-offset-4 hover:underline"
                  >
                    <span>
                      {locale === "ur" ? office.cityUr : office.cityEn}
                    </span>
                    <ArrowUpRightIcon
                      className="size-3.5 text-[var(--solar-orange)]"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, "")}`}
                    dir="ltr"
                    className="w-fit font-medium tabular-nums transition-opacity hover:opacity-70"
                  >
                    {office.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-[var(--solar-ink)] pt-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[var(--solar-ink)]">
              <Link
                href="/track-order"
                className="transition-opacity hover:opacity-70"
              >
                {tNav("trackOrder")}
              </Link>
              <Link
                href="/account"
                className="transition-opacity hover:opacity-70"
              >
                {tNav("account")}
              </Link>
              <Link
                href="/about"
                className="transition-opacity hover:opacity-70"
              >
                {tNav("about")}
              </Link>
              <Link
                href="/reviews"
                className="transition-opacity hover:opacity-70"
              >
                {tNav("reviews")}
              </Link>
              <Link
                href="/blog"
                className="transition-opacity hover:opacity-70"
              >
                {tNav("blog")}
              </Link>
              <Link
                href="/contact"
                className="transition-opacity hover:opacity-70"
              >
                {tNav("contact")}
              </Link>
              <a
                href="/llms.txt"
                className="font-mono transition-opacity hover:opacity-70"
                title={t("agentReady")}
              >
                llms.txt
              </a>
            </div>
            <PaymentBadges locale={locale} />
          </div>

          <p className="text-xs font-semibold text-[var(--solar-ink)]">
            {t("copyright", { year: 2026 })}
          </p>
        </div>
        </div>
      </FooterReveal>
    </footer>
  )
}
