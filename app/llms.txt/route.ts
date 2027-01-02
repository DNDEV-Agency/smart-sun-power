import { BLOG_POSTS, COMPLETED_PROJECTS } from "@/data/content"
import { ENGINEERING_SERVICES, SOLUTION_SERVICES } from "@/data/services"
import { formatPkr, SITE_CONFIG } from "@/lib/site-config"
import { getCatalogSafe } from "@/lib/storefront"

export async function GET() {
  const { products, categories } = await getCatalogSafe()
  const lines = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> Solar energy solutions, engineering, net metering, and verified Tier-1 equipment in Pakistan. Offices in Islamabad (PWD) and Bahria Town Karachi (Precinct 4), serving residential, commercial, industrial, and agricultural clients nationwide in English and Urdu (RTL).`,
    "",
    `## Machine-Readable Endpoints`,
    `- Full catalog, services & guides: ${SITE_CONFIG.url}/llms-full.txt`,
    `- Markdown content negotiation: Send \`Accept: text/markdown\` or append \`.md\` to any page URL (e.g. \`/services/residential-solar-solutions.md\`, \`/shop.md\`).`,
    `- Sitemap: ${SITE_CONFIG.url}/sitemap.xml`,
    "",
    `## Core Pages`,
    `- [Home](${SITE_CONFIG.url}/): Solar solutions company overview, residential/commercial/agricultural systems, Bahria Town & Islamabad projects, calculator, and curated equipment`,
    `- [Solar Solutions & Services](${SITE_CONFIG.url}/services): Sector solutions and engineering services`,
    `- [Book a Free Consultation](${SITE_CONFIG.url}/consultation): Schedule a 20-minute engineering call or on-site roof survey`,
    `- [Solar Calculator](${SITE_CONFIG.url}/calculator): kW capacity, panel count, and PKR payback estimator`,
    `- [Equipment Shop](${SITE_CONFIG.url}/shop): Full PKR catalog (${products.length} items across ${categories.length} categories)`,
    `- [Customer Reviews](${SITE_CONFIG.url}/reviews): Completed installations with before/after electricity bills`,
    `- [Solar Guides](${SITE_CONFIG.url}/blog): Practical engineering guides for Pakistan`,
    `- [About Smart Sun Power](${SITE_CONFIG.url}/about): Engineering standards & authorized equipment brands`,
    `- [Contact & Offices](${SITE_CONFIG.url}/contact): Islamabad PWD Office, Bahria Town Karachi Office, and Lahore dispatch`,
    "",
    `## Solar Solutions by Sector (${SOLUTION_SERVICES.length})`,
    ...SOLUTION_SERVICES.map(
      (s) =>
        `- [${s.title.en}](${SITE_CONFIG.url}/services/${s.slug}) (From ${formatPkr(s.startingPricePkr)}): ${s.summary.en}`
    ),
    "",
    `## Engineering Services (${ENGINEERING_SERVICES.length})`,
    ...ENGINEERING_SERVICES.map(
      (s) =>
        `- [${s.title.en}](${SITE_CONFIG.url}/services/${s.slug}) (${s.startingPricePkr === 0 ? "Free" : `From ${formatPkr(s.startingPricePkr)}`}): ${s.summary.en}`
    ),
    "",
    `## Completed Projects Proof (${COMPLETED_PROJECTS.length})`,
    ...COMPLETED_PROJECTS.map(
      (p) =>
        `- **${p.title.en}** (${p.location.en}, ${p.capacityLabel}): ${p.hardwareSummary.en} | ${p.monthlyOutput.en}`
    ),
    "",
    `## Equipment Categories`,
    ...categories.map(
      (c) =>
        `- [${c.name.en}](${SITE_CONFIG.url}/shop/${c.slug}): ${c.description.en}`
    ),
    "",
    `## Featured Equipment & Packages`,
    ...products.map(
      (p) =>
        `- [${p.name.en}](${SITE_CONFIG.url}/products/${p.slug}) (${formatPkr(p.pricePkr)}, ${p.capacityLabel}): ${p.shortDescription.en}`
    ),
    "",
    `## Solar Guides`,
    ...BLOG_POSTS.map(
      (b) =>
        `- [${b.title.en}](${SITE_CONFIG.url}/blog/${b.slug}): ${b.excerpt.en}`
    ),
    "",
    `## Contact`,
    `- WhatsApp: ${SITE_CONFIG.phoneKarachi}`,
    `- Islamabad Office: ${SITE_CONFIG.phoneSales}`,
    `- Bahria Town Karachi Office: ${SITE_CONFIG.phoneKarachi}`,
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
