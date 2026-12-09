"use client"

import { ArrowRightIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { Reveal } from "@/components/motion-primitives"
import { ProductImage } from "@/components/product-image"
import { ActionGroup, Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  createCarouselController,
} from "@/components/ui/carousel"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { getLocalized } from "@/data/catalog"
import { ENGINEERING_SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"

export function ServicesCarousel({
  heading,
}: {
  heading: string
}) {
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const [controller] = React.useState(createCarouselController)

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
      <Reveal>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[26px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[32px] lg:text-[36px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
            {heading}
          </h2>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 lg:hidden">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <CarouselPrevious
                      controller={controller}
                      placement="inline"
                      aria-label={locale === "ur" ? "پچھلی سروس" : "Previous service"}
                    />
                  }
                />
                <TooltipContent>
                  {locale === "ur" ? "پچھلا" : "Previous"}
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <CarouselNext
                      controller={controller}
                      placement="inline"
                      aria-label={locale === "ur" ? "اگلی سروس" : "Next service"}
                    />
                  }
                />
                <TooltipContent>
                  {locale === "ur" ? "اگلا" : "Next"}
                </TooltipContent>
              </Tooltip>
            </div>

            <div className="hidden items-center gap-2.5 sm:flex">
              <CalBookingButton
                label={tCommon("bookConsultation")}
                size="default"
              />
              <Button
                variant="outline"
                size="default"
                render={<Link href="/services" />}
              >
                {tCommon("viewAll")}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
        </div>
      </Reveal>

      <Carousel
        aria-label={heading}
        controller={controller}
        align="start"
        slidesPerPage={1}
        className="w-full"
      >
        <CarouselContent className="-me-5">
          {ENGINEERING_SERVICES.map((service, idx) => (
            <CarouselItem
              key={service.slug}
              className="basis-[82%] pe-5 sm:basis-[46%] md:basis-[34%] lg:basis-1/5"
            >
              <article className="group relative flex h-full min-w-0 flex-col">
                <div className="relative aspect-square w-full overflow-hidden bg-muted">
                  <ProductImage
                    src={service.image}
                    alt={getLocalized(service.title, locale)}
                    kind="service"
                    fit="cover"
                    sizes="(max-width: 640px) 82vw, (max-width: 1024px) 34vw, 20vw"
                    toneIndex={idx % 3}
                    className="size-full"
                    imageClassName="group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 pt-3.5 pb-2">
                  <span className="truncate text-xs font-medium text-muted-foreground">
                    {getLocalized(service.turnaround, locale)}
                  </span>
                  <h3 className="line-clamp-2 text-[15px] font-medium leading-snug text-foreground sm:text-base">
                    <Link
                      href={`/services/${service.slug}`}
                      className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                    >
                      {getLocalized(service.shortTitle, locale)}
                    </Link>
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {getLocalized(service.summary, locale)}
                  </p>
                  <div className="mt-auto inline-flex w-fit items-center gap-1.5 pt-2 text-base font-semibold tracking-[-0.015em] tabular-nums text-foreground sm:text-lg">
                    <span>
                      {service.startingPricePkr === 0
                        ? tCommon("free")
                        : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, locale)}`}
                    </span>
                    <ArrowRightIcon
                      className="size-4 text-foreground transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <ActionGroup className="sm:hidden">
        <CalBookingButton
          label={tCommon("bookConsultation")}
          size="lg"
          fit="adaptive"
        />
        <Button
          variant="outline"
          size="lg"
          fit="adaptive"
          render={<Link href="/services" />}
        >
          {tCommon("viewAll")}
          <ArrowRightIcon
            data-icon="inline-end"
            className="rtl:rotate-180"
            aria-hidden="true"
          />
        </Button>
      </ActionGroup>
    </section>
  )
}
