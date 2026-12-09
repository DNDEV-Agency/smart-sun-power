"use client"

import * as React from "react"
import { Separator as SeparatorPrimitive } from "@ui-sdk/react/separator"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const separatorVariants = cva(
  "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px",
  {
    variants: {
      size: {
        stretch: "data-vertical:self-stretch",
        sm: "data-vertical:h-3.5 data-vertical:self-center",
        md: "data-vertical:h-5 data-vertical:self-center",
      },
    },
    defaultVariants: {
      size: "stretch",
    },
  }
)

function Separator({
  className,
  orientation = "horizontal",
  size = "stretch",
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive> &
  VariantProps<typeof separatorVariants>) {
  return (
    <SeparatorPrimitive
      orientation={orientation}
      className={cn(separatorVariants({ size }), className)}
      {...props}
    />
  )
}

export { Separator }
