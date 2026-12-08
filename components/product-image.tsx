import { cn } from "@/lib/utils"

export type MediaKind =
  | "hero"
  | "packages"
  | "panels"
  | "inverters"
  | "batteries"
  | "accessories"
  | "service"
  | "guide"
  | "review"

const TONE_CLASSES = [
  "bg-muted",
  "bg-muted/75",
  "bg-secondary",
  "bg-accent/70",
] as const

interface ProductImageProps {
  src?: string
  alt: string
  kind?: MediaKind
  toneIndex?: number
  caption?: string
  sizes?: string
  priority?: boolean
  fit?: "cover" | "contain"
  className?: string
  imageClassName?: string
}

export function ProductImage({
  alt,
  toneIndex = 0,
  caption,
  className,
}: ProductImageProps) {
  const toneClass = TONE_CLASSES[toneIndex % TONE_CLASSES.length]

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative flex size-full items-end justify-end transition-colors duration-200",
        toneClass,
        className
      )}
    >
      {caption && (
        <span className="pointer-events-none m-2.5 text-[11px] font-medium text-muted-foreground">
          {caption}
        </span>
      )}
    </div>
  )
}
