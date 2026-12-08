import { CATEGORIES, PRODUCTS } from "@/data/catalog"
import { BLOG_POSTS } from "@/data/content"
import { SERVICES } from "@/data/services"
import { formatPkr, SITE_CONFIG } from "@/lib/site-config"

export function GET() {
  const lines = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.tagline}. Serving Islamabad, Rawalpindi, Lahore, Karachi, and nationwide across Pakistan in English and Urdu (RTL).`,
    "",
    `## Agent & Machine-Readable Endpoints`,
    `- Full knowledge base: ${SITE_CONFIG.url}/llms-full.txt`,
    `- Markdown content negotiation: Send \`Accept: text/markdown\` or append \`.md\` to any page URL (e.g. \`/shop.md\`, \`/products/10kw-ongrid-net-metering-package.md\`).`,
    `- Sitemap: ${SITE_CONFIG.url}/sitemap.xml`,
    `- Interactive WebMCP UI controls available via \`@ui-sdk/react/agent\`.`,
    "",
    `## Core Pages`,
    `- [Home](${SITE_CONFIG.url}/): Storefront, featured packages, calculator preview & services`,
    `- [Solar Web Shop](${SITE_CONFIG.url}/shop): Full PKR catalog (${PRODUCTS.length} items across ${CATEGORIES.length} categories)`,
    `- [Solar Load & Bill Calculator](${SITE_CONFIG.url}/calculator): Instant kW sizing & PKR savings estimator`,
    `- [Book Free Consultation](${SITE_CONFIG.url}/consultation): Live Cal.com engineering scheduler`,
    `- [Customer Reviews & Projects](${SITE_CONFIG.url}/reviews): Verified installations with before/after WAPDA bills`,
    `- [About SmartSunPower](${SITE_CONFIG.url}/about): Engineering standards & Tier-1 brands`,
    `- [Contact & Offices](${SITE_CONFIG.url}/contact): Islamabad PWD HQ, Rawalpindi & Lahore desks`,
    "",
    `## Categories`,
    ...CATEGORIES.map(
      (c) =>
        `- [${c.name.en}](${SITE_CONFIG.url}/shop/${c.slug}): ${c.description.en}`
    ),
    "",
    `## Services (5)`,
    ...SERVICES.map(
      (s) =>
        `- [${s.title.en}](${SITE_CONFIG.url}/services/${s.slug}) — ${s.startingPricePkr === 0 ? "Free online" : `From ${formatPkr(s.startingPricePkr)}`}: ${s.summary.en}`
    ),
    "",
    `## Featured Products & Turnkey Packages`,
    ...PRODUCTS.map(
      (p) =>
        `- [${p.name.en}](${SITE_CONFIG.url}/products/${p.slug}) (${formatPkr(p.pricePkr)}, ${p.capacityLabel}): ${p.shortDescription.en}`
    ),
    "",
    `## Guides & Articles`,
    ...BLOG_POSTS.map(
      (b) =>
        `- [${b.title.en}](${SITE_CONFIG.url}/blog/${b.slug}): ${b.excerpt.en}`
    ),
    "",
    `## Contact`,
    `- Sales & WhatsApp: ${SITE_CONFIG.phoneSales}`,
    `- Technical Support: ${SITE_CONFIG.phoneSupport}`,
    `- Email: ${SITE_CONFIG.email}`,
    `- Head Office: ${SITE_CONFIG.offices[0].addressEn}`,
  ]

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
