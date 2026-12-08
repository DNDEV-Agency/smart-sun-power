import type { AppLocale } from "@/i18n/routing"

export const SITE_CONFIG = {
  name: "SmartSunPower",
  nameUr: "اسمارٹ سن پاور",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://smartsunpower.pk",
  tagline: "Tier-1 Solar Equipment & Engineering Across Pakistan",
  taglineUr: "پاکستان بھر میں ٹیر-1 سولر آلات اور انجینئرنگ سروسز",
  phoneSales: "+92 331 1118325",
  phoneSupport: "+92 331 1118327",
  whatsappNumber: "923311118325",
  email: "info@smartsunpower.pk",
  calNamespace: "smartsunpower-consultation",
  calLink: process.env.NEXT_PUBLIC_CAL_LINK ?? "noobships/reacherx-demo",
  socials: {
    facebook: "https://facebook.com/smartsunpowerpk",
    instagram: "https://instagram.com/smartsunpowerpk",
    youtube: "https://youtube.com/@smartsunpowerpk",
    linkedin: "https://linkedin.com/company/smartsunpower",
  },
  offices: [
    {
      id: "islamabad-hq",
      cityEn: "Islamabad (Head Office)",
      cityUr: "اسلام آباد (ہیڈ آفس)",
      addressEn:
        "Street 42, Sector C, PWD Housing Society, Islamabad, Pakistan",
      addressUr: "گلی نمبر 42، سیکٹر C، پی ڈبلیو ڈی ہاؤسنگ سوسائٹی، اسلام آباد",
      phone: "+92 331 1118325",
      hoursEn: "Mon – Sat: 9:30 AM – 7:00 PM PKT",
      hoursUr: "پیر تا ہفتہ: صبح 9:30 تا شام 7:00 بجے",
      mapUrl:
        "https://maps.google.com/?q=PWD+Housing+Society+Sector+C+Islamabad+Pakistan",
    },
    {
      id: "rawalpindi-desk",
      cityEn: "Rawalpindi & Bahria Engineering Hub",
      cityUr: "راولپنڈی اور بحریہ انجینئرنگ ہب",
      addressEn:
        "Civic Center Commercial, Phase 4, Bahria Town, Rawalpindi, Pakistan",
      addressUr: "سوک سینٹر کمرشل، فیز 4، بحریہ ٹاؤن، راولپنڈی",
      phone: "+92 331 1118327",
      hoursEn: "Mon – Sat: 10:00 AM – 7:30 PM PKT",
      hoursUr: "پیر تا ہفتہ: صبح 10:00 تا شام 7:30 بجے",
      mapUrl: "https://maps.google.com/?q=Bahria+Town+Phase+4+Rawalpindi",
    },
    {
      id: "lahore-desk",
      cityEn: "Lahore Regional Desk",
      cityUr: "لاہور ریجنل ڈیسک",
      addressEn: "Main Boulevard, DHA Phase 5, Lahore, Pakistan",
      addressUr: "مین بلیوارڈ، ڈی ایچ اے فیز 5، لاہور",
      phone: "+92 331 1118325",
      hoursEn: "Mon – Sat: 10:00 AM – 6:30 PM PKT",
      hoursUr: "پیر تا ہفتہ: صبح 10:00 تا شام 6:30 بجے",
      mapUrl: "https://maps.google.com/?q=DHA+Phase+5+Lahore+Pakistan",
    },
  ],
} as const

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`
}

export function formatPkr(amount: number, locale: AppLocale = "en"): string {
  const formatted = new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount))

  return locale === "ur" ? `روپے ${formatted}` : `PKR ${formatted}`
}
