import type { MetadataRoute } from "next"
import { BLOG_POSTS } from "@/data/content"
import { SERVICES } from "@/data/services"
import { buildLocaleUrl } from "@/lib/seo"
import { getCatalogSafe } from "@/lib/storefront"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, categories } = await getCatalogSafe()
  const staticPaths = [
    "/",
    "/shop",
    "/services",
    "/consultation",
    "/calculator",
    "/reviews",
    "/track-order",
    "/blog",
    "/about",
    "/contact",
  ]

  const allPaths = [
    ...staticPaths,
    ...categories.map((c) => `/shop/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...BLOG_POSTS.map((b) => `/blog/${b.slug}`),
  ]

  const now = new Date()

  return allPaths.flatMap((path) => [
    {
      url: buildLocaleUrl(path, "en"),
      lastModified: now,
      changeFrequency: path === "/" || path === "/shop" ? "daily" : "weekly",
      priority: path === "/" ? 1 : path.startsWith("/products/") ? 0.9 : 0.8,
      alternates: {
        languages: {
          "en-PK": buildLocaleUrl(path, "en"),
          "ur-PK": buildLocaleUrl(path, "ur"),
        },
      },
    },
    {
      url: buildLocaleUrl(path, "ur"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: path === "/" ? 0.9 : 0.7,
    },
  ])
}
