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

interface ProductImageProps {
  src?: string
  alt: string
  kind?: MediaKind
  sizes?: string
  priority?: boolean
  fit?: "cover" | "contain"
  className?: string
  imageClassName?: string
}

export function ProductImage({ alt, className }: ProductImageProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "size-full bg-muted transition-colors duration-200",
        className
      )}
    />
  )
}
