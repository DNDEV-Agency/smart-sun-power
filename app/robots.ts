import type { MetadataRoute } from "next"
import { SITE_CONFIG } from "@/lib/site-config"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/account",
          "/ur/account",
          "/checkout",
          "/ur/checkout",
          "/order-confirmed",
          "/ur/order-confirmed",
        ],
      },
      {
        userAgent: ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"],
        allow: ["/", "/llms.txt", "/llms-full.txt"],
        disallow: [
          "/account",
          "/ur/account",
          "/checkout",
          "/ur/checkout",
          "/order-confirmed",
          "/ur/order-confirmed",
        ],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  }
}
