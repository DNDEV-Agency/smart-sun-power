import { CATEGORIES, PRODUCTS } from "@/data/catalog"
import { BLOG_POSTS } from "@/data/content"
import { SERVICES } from "@/data/services"
import { formatPkr, SITE_CONFIG } from "@/lib/site-config"

export function GET() {
  const lines = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.tagline}. Serving Islamabad, Bahria Town Karachi, Rawalpindi, Lahore, and nationwide across Pakistan in English and Urdu (RTL).`,
    "",
    `## Machine-Readable Endpoints`,
    `- Full catalog & guides: ${SITE_CONFIG.url}/llms-full.txt`,
    `- Markdown content negotiation: Send \`Accept: text/markdown\` or append \`.md\` to any page URL (e.g. \`/shop.md\`, \`/products/10kw-ongrid-net-metering-package.md\`).`,
    `- Sitemap: ${SITE_CONFIG.url}/sitemap.xml`,
    "",
    `## Core Pages`,
    `- [Home](${SITE_CONFIG.url}/): Storefront, featured equipment, sizing estimator & engineering services`,
    `- [Shop](${SITE_CONFIG.url}/shop): Full PKR catalog (${PRODUCTS.length} items across ${CATEGORIES.length} categories)`,
    `- [Solar Calculator](${SITE_CONFIG.url}/calculator): kW capacity & PKR payback estimator`,
    `- [Book a Free Call](${SITE_CONFIG.url}/consultation): Schedule a 20-minute engineering call or site survey`,
    `- [Customer Reviews](${SITE_CONFIG.url}/reviews): Completed installations with before/after electricity bills`,
    `- [Track Order](${SITE_CONFIG.url}/track-order): Live order dispatch, insured cargo, and warranty lookup by order reference`,
    `- [About SmartSunPower](${SITE_CONFIG.url}/about): Engineering standards & equipment brands`,
    `- [Contact & Offices](${SITE_CONFIG.url}/contact): Islamabad PWD Office, Bahria Town Karachi Office, and Lahore dispatch`,
    "",
    `## Ordering & Payments (Pakistan)`,
    `- Currency: Pakistani Rupee (PKR)`,
    `- Payment Methods: Cash on Delivery (COD), Bank Transfer (IBFT / Meezan / HBL), JazzCash Mobile Account, EasyPaisa Mobile Account, WhatsApp Sales Confirmation`,
    `- Guest Checkout: Supported without account; optional Phone OTP account saves addresses, payment preferences, and warranty certificates`,
    `- Verified Reviews: Only verified buyers who ordered a product can submit a product review`,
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
        `- [${s.title.en}](${SITE_CONFIG.url}/services/${s.slug}) (${s.startingPricePkr === 0 ? "Free" : `From ${formatPkr(s.startingPricePkr)}`}): ${s.summary.en}`
    ),
    "",
    `## Products & Packages`,
    ...PRODUCTS.map(
      (p) =>
        `- [${p.name.en}](${SITE_CONFIG.url}/products/${p.slug}) (${formatPkr(p.pricePkr)}, ${p.capacityLabel}): ${p.shortDescription.en}`
    ),
    "",
    `## Guides`,
    ...BLOG_POSTS.map(
      (b) =>
        `- [${b.title.en}](${SITE_CONFIG.url}/blog/${b.slug}): ${b.excerpt.en}`
    ),
    "",
    `## Contact`,
    `- Islamabad / WhatsApp: ${SITE_CONFIG.phoneSales}`,
    `- Karachi Office: ${SITE_CONFIG.phoneKarachi}`,
    `- Email: ${SITE_CONFIG.email}`,
    ...SITE_CONFIG.offices.map((o) => `- ${o.cityEn}: ${o.addressEn}`),
  ]

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
