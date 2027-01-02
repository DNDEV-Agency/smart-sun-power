import { BLOG_POSTS, COMPLETED_PROJECTS, REVIEWS } from "@/data/content"
import {
  getSeedProductReviews,
  getSeedProductStats,
} from "@/data/product-reviews"
import { SERVICES } from "@/data/services"
import { formatPkr, SITE_CONFIG } from "@/lib/site-config"
import { getCatalogSafe } from "@/lib/storefront"

export async function GET() {
  const { products, categories } = await getCatalogSafe()
  const parts: string[] = [
    `# ${SITE_CONFIG.name} Complete Solar Engineering & Equipment Knowledge Base`,
    "",
    `Website: ${SITE_CONFIG.url}`,
    `Languages: English (/), Urdu RTL (/ur)`,
    `Currency: Pakistani Rupee (PKR)`,
    `WhatsApp: ${SITE_CONFIG.phoneKarachi}`,
    `Islamabad Office: ${SITE_CONFIG.phoneSales}`,
    `Bahria Town Karachi Office: ${SITE_CONFIG.phoneKarachi}`,
    `Email: ${SITE_CONFIG.email}`,
    "",
    `## Offices`,
    ...SITE_CONFIG.offices.map(
      (o) => `- **${o.cityEn}**: ${o.addressEn} | ${o.phone} | ${o.hoursEn}`
    ),
    "",
    `## Solar Solutions & Engineering Services (${SERVICES.length})`,
  ]

  for (const s of SERVICES) {
    parts.push(
      "",
      `### ${s.title.en} (${SITE_CONFIG.url}/services/${s.slug})`,
      `- Category: ${s.group === "solutions" ? "Sector Solution" : "Engineering Service"}`,
      `- Starting Price: ${s.startingPricePkr === 0 ? "Free" : formatPkr(s.startingPricePkr)} | Turnaround: ${s.turnaround.en}`,
      `- Summary: ${s.description.en}`,
      "",
      s.includedMarkdown.en
    )
  }

  parts.push("", `## Completed Projects (${COMPLETED_PROJECTS.length})`)
  for (const proj of COMPLETED_PROJECTS) {
    parts.push(
      `- **${proj.title.en}** (${proj.location.en}, ${proj.capacityLabel}): ${proj.hardwareSummary.en} | Output: ${proj.monthlyOutput.en}`
    )
  }

  parts.push("", `## Product Catalog (${products.length} items)`)
  for (const cat of categories) {
    parts.push("", `### ${cat.name.en} (${SITE_CONFIG.url}/shop/${cat.slug})`)
    const items = products.filter((p) => p.category === cat.slug)
    for (const p of items) {
      const stats = getSeedProductStats(p.id)
      const productReviews = getSeedProductReviews(p.id)
      const ratingText =
        stats.count > 0
          ? `${stats.average}/5 (${stats.count} verified reviews)`
          : "New arrival (no reviews yet)"
      parts.push(
        `#### ${p.name.en} (${p.name.ur})`,
        `- URL: ${SITE_CONFIG.url}/products/${p.slug}`,
        `- Price: ${formatPkr(p.pricePkr)}${p.compareAtPkr ? ` (was ${formatPkr(p.compareAtPkr)})` : ""}`,
        `- Brand: ${p.brand} | Capacity: ${p.capacityLabel} | Rating: ${ratingText} | Stock: ${p.inStock ? "In Stock" : "Out of Stock"}`,
        `- Warranty: ${p.warranty.en}`,
        `- Description: ${p.description.en}`,
        ...p.specs.map((s) => `  - ${s.label.en}: ${s.value.en}`),
        ...(productReviews.length > 0
          ? [
              `- Top Buyer Reviews:`,
              ...productReviews
                .slice(0, 2)
                .map(
                  (r) =>
                    `  - ${r.rating}/5 by ${r.authorName} (${r.city.en}): "${r.title.en}". ${r.comment.en}`
                ),
            ]
          : [])
      )
    }
  }

  parts.push("", `## Customer Reviews (${REVIEWS.length})`)
  for (const r of REVIEWS) {
    parts.push(
      `- **${r.customerName}** (${r.city.en}), ${r.systemInstalled.en}: Before ${formatPkr(r.beforeBillPkr)}/mo, After ${r.afterBillPkr < 0 ? `${formatPkr(Math.abs(r.afterBillPkr))} credit` : `${formatPkr(r.afterBillPkr)}/mo`}. "${r.quote.en}"`
    )
  }

  parts.push("", `## Solar Guides (${BLOG_POSTS.length})`)
  for (const b of BLOG_POSTS) {
    parts.push(
      "",
      `### ${b.title.en} (${SITE_CONFIG.url}/blog/${b.slug})`,
      `${b.excerpt.en}`
    )
    for (const sec of b.sections) {
      parts.push(`#### ${sec.heading.en}`, ...sec.paragraphs.map((p) => p.en))
    }
  }

  return new Response(parts.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
