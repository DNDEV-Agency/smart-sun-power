import type { AppLocale } from "@/i18n/routing"

export const SITE_CONFIG = {
  name: "Smart Sun Power",
  nameUr: "اسمارٹ سن پاور",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://smartsunpower.pk",
  tagline: "Solar Energy Solutions & Engineering in Pakistan",
  taglineUr: "پاکستان میں سولر انرجی سولوشنز اور انجینئرنگ سروسز",
  phoneSales: "+92 331 1118325",
  phoneKarachi: "+92 300 0300636",
  phoneSupport: "+92 331 1118325",
  whatsappNumber: "923000300636",
  email: "info@smartsunpower.pk",
  emailIslamabad: "sales.isb@smartsunpower.pk",
  calNamespace: "smartsunpower-consultation",
  calLink: process.env.NEXT_PUBLIC_CAL_LINK ?? "noobships/reacherx-demo",
  socials: {
    facebook: "https://facebook.com/smartsunpowerpk",
    x: "https://x.com/smartsunpower",
    instagram: "https://www.instagram.com/smart_sunpower/",
    youtube: "https://youtube.com/@smartsunpowerpk",
    linkedin: "https://www.linkedin.com/company/smart-sun-power/",
  },
  offices: [
    {
      id: "islamabad-office",
      cityEn: "Islamabad Office",
      cityUr: "اسلام آباد آفس",
      addressEn:
        "622 Street 42, Sector C, PWD Housing Society, Islamabad, 48000",
      addressUr: "622 گلی نمبر 42، سیکٹر C، پی ڈبلیو ڈی ہاؤسنگ سوسائٹی، اسلام آباد",
      phone: "+92 331 1118325",
      hoursEn: "Mon to Sat, 9:30 AM to 7:00 PM",
      hoursUr: "پیر تا ہفتہ، صبح 9:30 تا شام 7:00 بجے",
      mapUrl:
        "https://maps.google.com/?q=PWD+Housing+Society+Sector+C+Islamabad+Pakistan",
    },
    {
      id: "karachi-office",
      cityEn: "Bahria Town Karachi Office",
      cityUr: "بحریہ ٹاؤن کراچی آفس",
      addressEn:
        "Shop 8, Ground Floor, Building THEME 1, near Malik Square, Precinct 4, Bahria Town Karachi, 75340",
      addressUr:
        "دکان نمبر 8، گراؤنڈ فلور، بلڈنگ THEME 1، نزدیک ملک اسکوائر، پریسنکٹ 4، بحریہ ٹاؤن کراچی",
      phone: "+92 300 0300636",
      hoursEn: "Mon to Sat, 10:00 AM to 7:30 PM",
      hoursUr: "پیر تا ہفتہ، صبح 10:00 تا شام 7:30 بجے",
      mapUrl:
        "https://maps.google.com/?q=Precinct+4+Bahria+Town+Karachi+Pakistan",
    },
    {
      id: "lahore-desk",
      cityEn: "Lahore & Punjab Dispatch",
      cityUr: "لاہور اور پنجاب سروس ڈیسک",
      addressEn: "Main Boulevard, DHA Phase 5, Lahore, Pakistan",
      addressUr: "مین بلیوارڈ، ڈی ایچ اے فیز 5، لاہور",
      phone: "+92 331 1118325",
      hoursEn: "Mon to Sat, 10:00 AM to 6:30 PM",
      hoursUr: "پیر تا ہفتہ، صبح 10:00 تا شام 6:30 بجے",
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
