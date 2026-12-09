import Image from "next/image"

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

const STUDIO_KINDS = new Set<MediaKind>([
  "packages",
  "panels",
  "inverters",
  "batteries",
  "accessories",
])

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
  src,
  alt,
  kind,
  toneIndex = 0,
  caption,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  priority = false,
  fit,
  className,
  imageClassName,
}: ProductImageProps) {
  const toneClass = TONE_CLASSES[toneIndex % TONE_CLASSES.length]
  const isScenePhoto = Boolean(
    src && /\/(scene-|hero-|project-|live-scene-)/.test(src)
  )
  const isStudioAsset = Boolean(
    src && /\/(prod-|live\/(fox-|sungrow-))/.test(src)
  )
  const resolvedFit =
    fit ??
    (isScenePhoto
      ? "cover"
      : isStudioAsset || (kind && STUDIO_KINDS.has(kind))
        ? "contain"
        : "cover")

  const isLocalPath = Boolean(src && src.startsWith("/"))
  const isAllowedRemote = Boolean(
    src && /^https:\/\/images\.unsplash\.com\//.test(src)
  )
  const safeSrc = isLocalPath || isAllowedRemote ? src : undefined

  if (!safeSrc) {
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

  return (
    <div
      className={cn(
        "relative flex size-full items-center justify-center overflow-hidden",
        resolvedFit === "contain"
          ? "bg-white dark:bg-white/95"
          : toneClass,
        className
      )}
    >
      <Image
        src={safeSrc}
        alt={alt}
        fill
        sizes={sizes}
        preload={priority}
        className={cn(
          "transition-transform duration-300 ease-[var(--ease-out)]",
          resolvedFit === "contain"
            ? "object-contain p-3 sm:p-4"
            : "object-cover",
          imageClassName
        )}
      />
      {caption && (
        <span className="pointer-events-none absolute end-2.5 bottom-2.5 z-10 bg-background/85 px-2 py-0.5 text-[11px] font-medium text-foreground backdrop-blur-xs">
          {caption}
        </span>
      )}
    </div>
  )
}
