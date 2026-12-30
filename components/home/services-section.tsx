"use client"

import { ArrowRightIcon } from "lucide-react"
import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ServiceIllustration } from "@/components/home/service-illustrations"
import {
  EditorialPhotoPlaceholder,
  useHomeVisualMode,
} from "@/components/home/visual-mode-provider"
import { getLocalized } from "@/data/catalog"
import { ENGINEERING_SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"

const SERVICE_IMAGES: Partial<Record<string, string>> = {
  installation: "/images/solar_service_installation.png",
  consultation: "/images/solar_service_consultation.png",
  maintenance: "/images/solar_service_maintenance.png",
  upgrading: "/images/solar_service_upgrading.png",
  dismantling: "/images/solar_service_dismantling.png",
}

export function ServicesSection() {
  const t = useTranslations("home")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const { mode } = useHomeVisualMode()

  return (
    <section
      style={{ backgroundColor: "var(--solar-soft-bg)" }}
      className="ssp-deferred-section w-full overflow-x-clip text-[var(--solar-ink)]"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <h2 className="text-[30px] leading-[1.06] font-semibold tracking-[-0.04em] text-[var(--solar-ink)] sm:text-[38px] lg:text-[42px] rtl:font-[family-name:var(--font-urdu)] rtl:leading-[1.35] rtl:tracking-normal">
            {t("servicesTitle")}
          </h2>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
            <CalBookingButton
              label={tCommon("bookConsultation")}
              size="default"
              fit="mobileFull"
              className="h-11 sm:h-10"
            />
            <Link
              href="/services"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--solar-ink)]/[0.06] px-4 text-sm font-semibold text-[var(--solar-ink)] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--solar-ink)]/[0.11] active:scale-[0.97] sm:h-10 sm:w-auto"
            >
              <span>{tCommon("viewAll")}</span>
              <ArrowRightIcon
                className="size-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {ENGINEERING_SERVICES.map((service, idx) => {
            const serviceImage = SERVICE_IMAGES[service.slug]

            return (
              <article
                key={service.slug}
                className="ssp-service-card group relative flex h-full flex-col gap-4"
              >
                <div
                  className={
                    mode === "illustrations"
                      ? "ssp-editorial-card relative aspect-square w-full overflow-hidden rounded-2xl bg-[var(--solar-canvas)]/70 p-3 transition-transform duration-200 group-hover:-translate-y-0.5"
                      : "relative aspect-square w-full overflow-hidden rounded-2xl bg-muted/30 p-0"
                  }
                >
                  {mode === "illustrations" ? (
                    <ServiceIllustration
                      slug={service.slug}
                      className="size-full"
                    />
                  ) : serviceImage ? (
                    <Image
                      src={serviceImage}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="scale-[1.04] object-cover transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.08] motion-reduce:transition-none motion-reduce:group-hover:scale-[1.04]"
                    />
                  ) : (
                    <EditorialPhotoPlaceholder
                      tone={idx % 2 === 0 ? "yellow" : "neutral"}
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-1.5">
                  <h3 className="flex items-center justify-between gap-2 text-lg font-semibold tracking-[-0.02em] text-[var(--solar-ink)] rtl:font-[family-name:var(--font-urdu)] rtl:tracking-normal">
                    <Link
                      href={`/services/${service.slug}`}
                      className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                    >
                      {getLocalized(service.shortTitle, locale)}
                    </Link>
                    <ArrowRightIcon
                      className="size-4 shrink-0 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[var(--solar-ink)]/85">
                    {getLocalized(service.summary, locale)}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
