"use client"

import Image from "next/image"
import * as React from "react"
import { SkeletonBox } from "skullet/react"

import { cn } from "@/lib/utils"

interface ProductImageProps {
  src: string
  alt: string
  sizes?: string
  priority?: boolean
  className?: string
  imageClassName?: string
}

export function ProductImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  className,
  imageClassName,
}: ProductImageProps) {
  const [loaded, setLoaded] = React.useState(false)

  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {!loaded && (
        <SkeletonBox className="pointer-events-none absolute inset-0 size-full rounded-none" />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        onLoad={() => setLoaded(true)}
        className={cn(
          "object-cover transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
          imageClassName
        )}
      />
    </div>
  )
}
