import type { MetadataRoute } from "next"
import { CATEGORIES, PRODUCTS } from "@/data/catalog"
import { BLOG_POSTS } from "@/data/content"
import { SERVICES } from "@/data/services"
import { buildLocaleUrl } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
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
    ...CATEGORIES.map((c) => `/shop/${c.slug}`),
    ...PRODUCTS.map((p) => `/products/${p.slug}`),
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
