import type { NextRequest } from "next/server"
import { getCategoryBySlug } from "@/data/catalog"
import { BLOG_POSTS, getBlogBySlug, REVIEWS } from "@/data/content"
import {
  getSeedProductReviews,
  getSeedProductStats,
} from "@/data/product-reviews"
import { getServiceBySlug, SERVICES } from "@/data/services"
import { formatPkr, SITE_CONFIG } from "@/lib/site-config"
import { getCatalogSafe } from "@/lib/storefront"

export async function GET(request: NextRequest) {
  const { products, categories } = await getCatalogSafe()
  const rawPath =
    request.headers.get("x-markdown-path") ??
    request.nextUrl.searchParams.get("path") ??
    "/"
  const stripped = rawPath.replace(/^\/(en|ur)(?=\/|$)/, "") || "/"

  const productMatch = stripped.match(/^\/products\/([^/]+)$/)
  if (productMatch) {
    const product = products.find((p) => p.slug === productMatch[1])
    if (product) {
      const stats = getSeedProductStats(product.id)
      const productReviews = getSeedProductReviews(product.id)
      const md = [
        `# ${product.name.en}`,
        `Urdu: ${product.name.ur}`,
        "",
        `- Price: **${formatPkr(product.pricePkr)}**`,
        `- Brand: ${product.brand}`,
        `- Capacity: ${product.capacityLabel}`,
        `- Warranty: ${product.warranty.en}`,
        `- Availability: ${product.inStock ? "In Stock" : "Out of Stock"}`,
        `- Rating: ${
          stats.count > 0
            ? `${stats.average}/5 (${stats.count} verified reviews)`
            : "No reviews yet"
        }`,
        "",
        `## Overview`,
        product.description.en,
        "",
        `## Highlights`,
        ...product.highlights.map((h) => `- ${h.en}`),
        "",
        `## Specifications`,
        ...product.specs.map((s) => `- **${s.label.en}**: ${s.value.en}`),
        ...(productReviews.length > 0
          ? [
              "",
              `## Verified Customer Reviews`,
              ...productReviews.map(
                (r) =>
                  `- **${r.rating}/5: ${r.title.en}** (${r.authorName}, ${r.city.en}, ${r.date}): ${r.comment.en}`
              ),
            ]
          : []),
        "",
        `## Order or Consult`,
        `- Web Shop URL: ${SITE_CONFIG.url}/products/${product.slug}`,
        `- Payment Methods: COD, Bank Transfer (IBFT), JazzCash, EasyPaisa`,
        `- Sales WhatsApp: ${SITE_CONFIG.phoneKarachi}`,
      ].join("\n")

      return new Response(md, {
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          Vary: "Accept",
        },
      })
    }
  }

  const serviceMatch = stripped.match(/^\/services\/([^/]+)$/)
  if (serviceMatch) {
    const service = getServiceBySlug(serviceMatch[1])
    if (service) {
      const md = [
        `# ${service.title.en}`,
        "",
        `- Starting Price: ${service.startingPricePkr === 0 ? "Free" : formatPkr(service.startingPricePkr)}`,
        `- Turnaround: ${service.turnaround.en}`,
        "",
        service.description.en,
        "",
        `## What's Included`,
        service.includedMarkdown.en,
        "",
        `## Process`,
        ...service.steps.map((s, idx) => `${idx + 1}. **${s.title.en}**: ${s.detail.en}`),
        "",
        `## FAQs`,
        ...service.faqs.map((f) => `- **${f.q.en}**: ${f.a.en}`),
      ].join("\n")

      return new Response(md, {
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          Vary: "Accept",
        },
      })
    }
  }

  const blogMatch = stripped.match(/^\/blog\/([^/]+)$/)
  if (blogMatch) {
    const article = getBlogBySlug(blogMatch[1])
    if (article) {
      const md = [
        `# ${article.title.en}`,
        `*${article.author} · ${article.publishedAt} · ${article.readTimeMin} min read*`,
        "",
        article.excerpt.en,
        "",
        ...article.sections.flatMap((s) => [
          `## ${s.heading.en}`,
          ...s.paragraphs.map((p) => p.en),
          ...(s.bullets ? s.bullets.map((b) => `- ${b.en}`) : []),
          "",
        ]),
      ].join("\n")

      return new Response(md, {
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          Vary: "Accept",
        },
      })
    }
  }

  const catMatch = stripped.match(/^\/shop\/([^/]+)$/)
  if (catMatch) {
    const cat = getCategoryBySlug(catMatch[1])
    if (cat) {
      const items = products.filter((p) => p.category === cat.slug)
      const md = [
        `# ${cat.name.en} | ${SITE_CONFIG.name}`,
        "",
        cat.description.en,
        "",
        ...items.map(
          (p) =>
            `- **${p.name.en}** (${formatPkr(p.pricePkr)}, ${p.capacityLabel}): ${SITE_CONFIG.url}/products/${p.slug}`
        ),
      ].join("\n")
      return new Response(md, {
        headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" },
      })
    }
  }

  const summary = [
    `# ${SITE_CONFIG.name} (${stripped})`,
    "",
    SITE_CONFIG.tagline,
    "",
    `## Quick Index`,
    `- Full LLM Knowledge Base: ${SITE_CONFIG.url}/llms-full.txt`,
    `- Categories (${categories.length}): ${categories.map((c) => c.name.en).join(", ")}`,
    `- Products (${products.length}): ${products.slice(0, 6).map((p) => `${p.name.en} (${formatPkr(p.pricePkr)})`).join("; ")}`,
    `- Services (${SERVICES.length}): ${SERVICES.map((s) => s.shortTitle.en).join(", ")}`,
    `- Reviews (${REVIEWS.length}) · Guides (${BLOG_POSTS.length})`,
    `- Contact: ${SITE_CONFIG.phoneSales} | ${SITE_CONFIG.email} | ${SITE_CONFIG.offices[0].addressEn}`,
  ].join("\n")

  return new Response(summary, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
    },
  })
}
