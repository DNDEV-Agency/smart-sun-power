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
  fit?: "cover" | "contain"
  className?: string
  imageClassName?: string
}

export function ProductImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  fit = "cover",
  className,
  imageClassName,
}: ProductImageProps) {
  const [loaded, setLoaded] = React.useState(priority)

  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)}>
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
          fit === "contain" ? "object-contain" : "object-cover",
          !priority && "transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
          imageClassName
        )}
      />
    </div>
  )
}
