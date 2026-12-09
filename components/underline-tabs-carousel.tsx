"use client"

import * as React from "react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { useFeedback } from "@/hooks/use-feedback"
import { cn } from "@/lib/utils"

export interface UnderlineTabItem {
  value: string
  label: string
  content: React.ReactNode
}

export function UnderlineTabsCarousel({
  items,
  ariaLabel,
  className,
}: {
  items: UnderlineTabItem[]
  ariaLabel: string
  className?: string
}) {
  const feedback = useFeedback("tick")
  const [activeIndex, setActiveIndex] = React.useState(0)

  const safeIndex = Math.min(activeIndex, Math.max(0, items.length - 1))
  const activeValue = items[safeIndex]?.value ?? ""

  return (
    <Tabs
      value={activeValue}
      onValueChange={(nextValue) => {
        const idx = items.findIndex((item) => item.value === nextValue)
        if (idx >= 0 && idx !== safeIndex) {
          feedback("tick")
          setActiveIndex(idx)
        }
      }}
      className={cn("w-full", className)}
    >
      <div className="border-b border-border/70 pb-1">
        <TabsList variant="line" aria-label={ariaLabel} className="gap-2 p-0">
          {items.map((item) => (
            <TabsTrigger
              key={item.value}
              value={item.value}
              className="after:hidden"
            >
              {item.label}
            </TabsTrigger>
          ))}
          <TabsIndicator />
        </TabsList>
      </div>

      <Carousel
        aria-label={ariaLabel}
        page={safeIndex + 1}
        onPageChange={(nextPage, details) => {
          const nextIdx = nextPage - 1
          if (nextIdx >= 0 && nextIdx < items.length && nextIdx !== safeIndex) {
            if (details.reason !== "content-resize") {
              feedback("tick")
            }
            setActiveIndex(nextIdx)
          }
        }}
        align="start"
        className="mt-6 w-full"
      >
        <CarouselContent className="items-start">
          {items.map((item) => (
            <CarouselItem key={item.value} aria-label={item.label}>
              {item.content}
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Tabs>
  )
}
