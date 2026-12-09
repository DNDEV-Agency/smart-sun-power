"use client"

import Cal, { getCalApi } from "@calcom/embed-react"
import type { VariantProps } from "class-variance-authority"
import { CalendarIcon } from "lucide-react"
import * as React from "react"

import { Button, type buttonVariants } from "@/components/ui/button"
import { useFeedback } from "@/hooks/use-feedback"
import { SITE_CONFIG } from "@/lib/site-config"

const CAL_CONFIG =
  '{"layout":"month_view","useSlotsViewOnSmallScreen":"true","theme":"auto"}' as const

let calApiPromise: Promise<void> | null = null

function ensureCalApi() {
  if (!calApiPromise) {
    calApiPromise = getCalApi({ namespace: SITE_CONFIG.calNamespace })
      .then((cal) => {
        cal("ui", {
          hideEventTypeDetails: false,
          layout: "month_view",
        })
      })
      .catch(() => {
        calApiPromise = null
      })
  }
  return calApiPromise
}

export function CalBookingButton({
  label,
  variant = "default",
  size = "default",
  fit = "auto",
  className,
}: {
  label: string
  variant?: VariantProps<typeof buttonVariants>["variant"]
  size?: VariantProps<typeof buttonVariants>["size"]
  fit?: VariantProps<typeof buttonVariants>["fit"]
  className?: string
}) {
  const feedback = useFeedback("open")

  React.useEffect(() => {
    void ensureCalApi()
  }, [])

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      fit={fit}
      className={className}
      data-cal-namespace={SITE_CONFIG.calNamespace}
      data-cal-link={SITE_CONFIG.calLink}
      data-cal-config={CAL_CONFIG}
      onClick={() => feedback("open")}
    >
      <CalendarIcon data-icon="inline-start" />
      {label}
    </Button>
  )
}

export function CalInlineEmbed() {
  React.useEffect(() => {
    void ensureCalApi()
  }, [])

  return (
    <div className="min-h-[560px] w-full overflow-hidden border border-border bg-card">
      <Cal
        namespace={SITE_CONFIG.calNamespace}
        calLink={SITE_CONFIG.calLink}
        style={{ width: "100%", height: "100%", minHeight: "560px" }}
        config={{
          layout: "month_view",
          theme: "auto",
        }}
      />
    </div>
  )
}
