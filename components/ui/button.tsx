import * as React from "react"
import { Button as ButtonPrimitive } from "@ui-sdk/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-4xl border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[transform,color,background-color,border-color,box-shadow,opacity] duration-150 ease-[var(--ease-out)] outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:not-aria-[haspopup]:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg[data-icon=inline-end]]:transition-transform [&_svg[data-icon=inline-end]]:duration-150 hover:[&_svg[data-icon=inline-end]]:translate-x-0.5 rtl:hover:[&_svg[data-icon=inline-end]]:-translate-x-0.5",
  {
    variants: {
      variant: {
        default:
          "border-[var(--solar-ink)] bg-[var(--solar-cta)] text-[var(--solar-cta-ink)] shadow-[0_2px_0_0_var(--solar-ink)] hover:bg-[var(--solar-cta-hover)] active:translate-y-px active:shadow-none",
        outline:
          "border-foreground/25 bg-background text-foreground hover:border-foreground/50 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-foreground/25 dark:bg-transparent dark:hover:border-foreground/50 dark:hover:bg-input/30",
        "outline-invert":
          "border-foreground/25 bg-background text-foreground hover:border-foreground hover:bg-foreground hover:text-background hover:-translate-y-0.5 dark:border-foreground/25 dark:bg-transparent dark:hover:border-foreground dark:hover:bg-foreground dark:hover:text-background",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_6%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "text-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        "ghost-inverse":
          "text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground focus-visible:border-primary-foreground/50 focus-visible:ring-primary-foreground/30",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-[var(--solar-orange-ink)] underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-10 gap-2 px-4 text-sm font-medium has-data-[icon=inline-end]:pe-3.5 has-data-[icon=inline-start]:ps-3.5",
        xs: "h-7 gap-1 px-2.5 text-xs has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-9 gap-1.5 px-3.5 text-sm has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5",
        lg: "h-11 gap-2 px-5 text-[15px] font-medium has-data-[icon=inline-end]:pe-4 has-data-[icon=inline-start]:ps-4",
        xl: "h-12 gap-2.5 px-6 text-base font-medium has-data-[icon=inline-end]:pe-5 has-data-[icon=inline-start]:ps-5 [&_svg:not([class*='size-'])]:size-5",
        icon: "size-10",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-9",
        "icon-lg": "size-11",
        "icon-xl": "size-12 [&_svg:not([class*='size-'])]:size-5",
      },
      fit: {
        auto: "",
        full: "w-full",
        adaptive: "min-w-fit flex-1 @md/actions:flex-initial",
        bar: "min-w-fit flex-1 sm:flex-initial",
        mobileFull: "w-full sm:w-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      fit: "auto",
    },
  }
)

const actionGroupVariants = cva("flex flex-wrap items-center gap-3", {
  variants: {
    layout: {
      fluid: "@container/actions w-full",
      bar: "w-full sm:w-auto sm:shrink-0 sm:flex-nowrap sm:justify-end",
      split: "grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2",
    },
  },
  defaultVariants: {
    layout: "fluid",
  },
})

function Button({
  className,
  variant = "default",
  size = "default",
  fit = "auto",
  ...props
}: React.ComponentProps<typeof ButtonPrimitive> &
  VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ variant, size, fit, className }))}
      {...props}
    />
  )
}

function ActionGroup({
  className,
  layout = "fluid",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof actionGroupVariants>) {
  return (
    <div
      data-slot="action-group"
      className={cn(actionGroupVariants({ layout, className }))}
      {...props}
    />
  )
}

export { ActionGroup, actionGroupVariants, Button, buttonVariants }
