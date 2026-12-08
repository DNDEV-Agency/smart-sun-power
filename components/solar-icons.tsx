import {
  BatteryChargingIcon,
  CalendarIcon,
  CpuIcon,
  LayersIcon,
  PackageOpenIcon,
  ShieldCheckIcon,
  SunIcon,
  TrendingUpIcon,
  WrenchIcon,
} from "lucide-react"

import type { ProductCategorySlug } from "@/data/catalog"
import type { ServiceSlug } from "@/data/services"

export function CategoryIcon({
  slug,
  className,
}: {
  slug: ProductCategorySlug
  className?: string
}) {
  switch (slug) {
    case "packages":
      return <LayersIcon className={className} aria-hidden="true" />
    case "panels":
      return <SunIcon className={className} aria-hidden="true" />
    case "inverters":
      return <CpuIcon className={className} aria-hidden="true" />
    case "batteries":
      return <BatteryChargingIcon className={className} aria-hidden="true" />
    case "accessories":
      return <ShieldCheckIcon className={className} aria-hidden="true" />
  }
}

export function ServiceIcon({
  slug,
  className,
}: {
  slug: ServiceSlug
  className?: string
}) {
  switch (slug) {
    case "installation":
      return <WrenchIcon className={className} aria-hidden="true" />
    case "consultation":
      return <CalendarIcon className={className} aria-hidden="true" />
    case "maintenance":
      return <ShieldCheckIcon className={className} aria-hidden="true" />
    case "upgrading":
      return <TrendingUpIcon className={className} aria-hidden="true" />
    case "dismantling":
      return <PackageOpenIcon className={className} aria-hidden="true" />
  }
}
