import { CATEGORIES, PRODUCTS } from "@/data/catalog"
import { BLOG_POSTS, REVIEWS } from "@/data/content"
import { SERVICES } from "@/data/services"
import { formatPkr, SITE_CONFIG } from "@/lib/site-config"

export function GET() {
  const parts: string[] = [
    `# ${SITE_CONFIG.name} — Complete Store & Engineering Knowledge Base`,
    "",
    `Website: ${SITE_CONFIG.url}`,
    `Languages: English (/), Urdu RTL (/ur)`,
    `Currency: Pakistani Rupee (PKR)`,
    `Sales & WhatsApp: ${SITE_CONFIG.phoneSales}`,
    `Support: ${SITE_CONFIG.phoneSupport}`,
    `Email: ${SITE_CONFIG.email}`,
    "",
    `## Offices`,
    ...SITE_CONFIG.offices.map(
      (o) => `- **${o.cityEn}**: ${o.addressEn} | ${o.phone} | ${o.hoursEn}`
    ),
    "",
    `## Product Catalog (${PRODUCTS.length} items)`,
  ]

  for (const cat of CATEGORIES) {
    parts.push("", `### ${cat.name.en} (${SITE_CONFIG.url}/shop/${cat.slug})`)
    const items = PRODUCTS.filter((p) => p.category === cat.slug)
    for (const p of items) {
      parts.push(
        `#### ${p.name.en} (${p.name.ur})`,
        `- URL: ${SITE_CONFIG.url}/products/${p.slug}`,
        `- Price: ${formatPkr(p.pricePkr)}${p.compareAtPkr ? ` (was ${formatPkr(p.compareAtPkr)})` : ""}`,
        `- Brand: ${p.brand} | Capacity: ${p.capacityLabel} | Rating: ${p.rating}/5 (${p.reviewCount} reviews) | Stock: ${p.inStock ? "In Stock" : "Out of Stock"}`,
        `- Warranty: ${p.warranty.en}`,
        `- Description: ${p.description.en}`,
        ...p.specs.map((s) => `  - ${s.label.en}: ${s.value.en}`)
      )
    }
  }

  parts.push("", `## Services (${SERVICES.length})`)
  for (const s of SERVICES) {
    parts.push(
      "",
      `### ${s.title.en} (${SITE_CONFIG.url}/services/${s.slug})`,
      `- Starting Price: ${s.startingPricePkr === 0 ? "Free" : formatPkr(s.startingPricePkr)} | Turnaround: ${s.turnaround.en}`,
      `- Summary: ${s.description.en}`,
      `- Deliverables: ${s.deliverables.map((d) => d.en).join("; ")}`
    )
  }

  parts.push("", `## Verified Pakistani Customer Reviews (${REVIEWS.length})`)
  for (const r of REVIEWS) {
    parts.push(
      `- **${r.customerName}** (${r.city.en}) — ${r.systemInstalled.en}: Before ${formatPkr(r.beforeBillPkr)}/mo → After ${r.afterBillPkr < 0 ? `${formatPkr(Math.abs(r.afterBillPkr))} credit` : `${formatPkr(r.afterBillPkr)}/mo`}. "${r.quote.en}"`
    )
  }

  parts.push("", `## Solar Guides`)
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
