"use client"

import {
  CheckCircle2Icon,
  ClipboardCheckIcon,
  PackageCheckIcon,
  TruckIcon,
} from "lucide-react"
import { useTranslations } from "next-intl"

import type { OrderStatus } from "@/components/cart-provider"
import { cn } from "@/lib/utils"

const STATUS_INDEX: Record<OrderStatus, number> = {
  placed: 0,
  confirmed: 1,
  dispatched: 2,
  delivered: 3,
}

export function OrderStatusTimeline({
  status = "confirmed",
  compact = false,
}: {
  status?: OrderStatus
  compact?: boolean
}) {
  const t = useTranslations("trackOrder")
  const activeIdx = STATUS_INDEX[status] ?? 1

  const steps = [
    {
      key: "placed",
      label: t("stepPlaced"),
      desc: t("stepPlacedDesc"),
      Icon: ClipboardCheckIcon,
    },
    {
      key: "confirmed",
      label: t("stepConfirmed"),
      desc: t("stepConfirmedDesc"),
      Icon: CheckCircle2Icon,
    },
    {
      key: "dispatched",
      label: t("stepDispatched"),
      desc: t("stepDispatchedDesc"),
      Icon: TruckIcon,
    },
    {
      key: "delivered",
      label: t("stepDelivered"),
      desc: t("stepDeliveredDesc"),
      Icon: PackageCheckIcon,
    },
  ] as const

  return (
    <ol aria-label="Order progress" className="w-full">
      {/* Mobile vertical timeline with real connecting line */}
      <div className="flex flex-col sm:hidden">
        {steps.map((step, idx) => {
          const done = idx <= activeIdx
          const isCurrent = idx === activeIdx
          const isLast = idx === steps.length - 1
          const Icon = step.Icon

          return (
            <li key={step.key} className="flex items-stretch gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                    done
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground",
                    isCurrent && "ring-4 ring-foreground/15"
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </div>
                {!isLast && (
                  <div
                    className={cn(
                      "my-1 w-px flex-1 min-h-4",
                      idx < activeIdx ? "bg-foreground" : "bg-border"
                    )}
                    aria-hidden="true"
                  />
                )}
              </div>

              <div
                className={cn(
                  "flex min-w-0 flex-1 flex-col gap-0.5 pt-1",
                  !isLast && "pb-4",
                  !done && "opacity-50"
                )}
              >
                <span className="text-sm font-medium leading-snug text-foreground">
                  {step.label}
                </span>
                {!compact && (
                  <span className="text-xs leading-snug text-muted-foreground">
                    {step.desc}
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </div>

      {/* Desktop / tablet horizontal 4-column stepper */}
      <div className="hidden grid-cols-4 gap-4 sm:grid">
        {steps.map((step, idx) => {
          const done = idx <= activeIdx
          const isCurrent = idx === activeIdx
          const Icon = step.Icon

          return (
            <li
              key={step.key}
              className={cn(
                "flex flex-col gap-2.5",
                !done && "opacity-45"
              )}
            >
              <div className="flex w-full items-center gap-2">
                <div
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors",
                    done
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground",
                    isCurrent && "ring-4 ring-foreground/15"
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </div>
                {idx < steps.length - 1 && (
                  <div
                    className={cn(
                      "h-px flex-1",
                      idx < activeIdx ? "bg-foreground" : "bg-border"
                    )}
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="flex min-w-0 flex-col gap-0.5 pe-2">
                <span className="text-sm font-medium text-foreground">
                  {step.label}
                </span>
                {!compact && (
                  <span className="text-xs leading-snug text-muted-foreground">
                    {step.desc}
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </div>
    </ol>
  )
}
