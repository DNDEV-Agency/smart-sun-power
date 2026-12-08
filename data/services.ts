import type { LocalizedText } from "@/data/catalog"

export type ServiceSlug =
  | "installation"
  | "consultation"
  | "maintenance"
  | "upgrading"
  | "dismantling"

export interface SolarService {
  slug: ServiceSlug
  iconName: "wrench" | "calendar" | "shield" | "trending" | "package"
  title: LocalizedText
  shortTitle: LocalizedText
  summary: LocalizedText
  description: LocalizedText
  startingPricePkr: number
  turnaround: LocalizedText
  image: string
  deliverables: LocalizedText[]
  steps: { title: LocalizedText; detail: LocalizedText }[]
  faqs: { q: LocalizedText; a: LocalizedText }[]
}

export const SERVICES: SolarService[] = [
  {
    slug: "installation",
    iconName: "wrench",
    title: {
      en: "Solar Installation & Net Metering",
      ur: "سولر انسٹالیشن اور نیٹ میٹرنگ",
    },
    shortTitle: { en: "Installation", ur: "انسٹالیشن" },
    summary: {
      en: "Residential and commercial installations with galvanized structures, AC/DC protection, earthing, and green-meter filing.",
      ur: "گھریلو اور کمرشل تنصیبات، گیلوانائزڈ فریم، اے سی/ڈی سی پروٹیکشن، ارتھنگ اور گرین میٹر فائلنگ کے ساتھ۔",
    },
    description: {
      en: "Our engineering teams install on-grid, hybrid, and off-grid solar systems from 5kW to 100kW across Karachi, Islamabad, Rawalpindi, and Lahore. We manage roof layout, galvanized framing, cable trays, copper earthing, inverter commissioning, and complete KE, IESCO, or LESCO net-metering paperwork.",
      ur: "ہماری انجینئرنگ ٹیمیں کراچی، اسلام آباد، راولپنڈی اور لاہور میں 5 کلو واٹ سے 100 کلو واٹ تک آن گرڈ اور ہائبرڈ سولر سسٹمز نصب کرتی ہیں۔ چھت کے ڈیزائن سے لے کر نیٹ میٹرنگ منظوری تک تمام مراحل ہم مکمل کرتے ہیں۔",
    },
    startingPricePkr: 65000,
    turnaround: { en: "2 to 4 Working Days", ur: "2 تا 4 کاروباری دن" },
    image: "/images/scene-solar-engineer.jpg",
    deliverables: [
      {
        en: "On-site roof measurement and shading layout",
        ur: "چھت کی پیمائش اور دھوپ و سائے کا جائزہ",
      },
      {
        en: "14-gauge hot-dip galvanized structure with waterproof anchoring",
        ur: "واٹر پروف اینکرنگ کے ساتھ 14 گیج ہاٹ ڈپ گیلوانائزڈ فریم",
      },
      {
        en: "AC/DC surge protection DB, copper earthing bores, and app setup",
        ur: "اے سی/ڈی سی پروٹیکشن باکس، کاپر ارتھنگ اور موبائل ایپ سیٹ اپ",
      },
      {
        en: "Complete DISCO green-meter application and inspection follow-up",
        ur: "واپڈا اور کے الیکٹرک نیٹ میٹرنگ درخواست اور معائنہ پراسیس",
      },
    ],
    steps: [
      {
        title: { en: "Site Survey & Bill Review", ur: "سائٹ سروے اور بل کا جائزہ" },
        detail: {
          en: "Check 12 months of electricity units, roof space, and backup needs.",
          ur: "سالانہ بجلی یونٹس، چھت کی جگہ اور بیک اپ ضروریات کا جائزہ۔",
        },
      },
      {
        title: { en: "Itemized PKR Proposal", ur: "تفصیلی روپے کوٹیشن" },
        detail: {
          en: "Clear breakdown of panels, inverter, structure, cable, and labor.",
          ur: "پینلز، انورٹر، فریم، کیبل اور لیبر کی واضح تفصیل۔",
        },
      },
      {
        title: { en: "2 to 3 Day Execution", ur: "2 تا 3 دن میں تنصیب" },
        detail: {
          en: "Clean installation, string voltage check, and full load testing.",
          ur: "معیاری تنصیب، وولٹیج چیک اور مکمل لوڈ ٹیسٹنگ۔",
        },
      },
      {
        title: { en: "Net Metering & Handover", ur: "نیٹ میٹرنگ اور حوالگی" },
        detail: {
          en: "Green-meter filing, app walkthrough, and warranty card handover.",
          ur: "گرین میٹر پراسیس، ایپ گائیڈ اور وارنٹی رجسٹریشن۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "How long does net metering take in Karachi, Islamabad, or Lahore?",
          ur: "کراچی، اسلام آباد یا لاہور میں نیٹ میٹرنگ میں کتنا وقت لگتا ہے؟",
        },
        a: {
          en: "Usually 30 to 45 days after installation, depending on green-meter availability with KE, IESCO, or LESCO.",
          ur: "عام طور پر 30 تا 45 دن لگتے ہیں، جس کا انحصار کے الیکٹرک، آئیسکو یا لیسکو میں میٹر کی دستیابی پر ہوتا ہے۔",
        },
      },
      {
        q: {
          en: "Can you install panels and an inverter I already purchased?",
          ur: "کیا آپ صارف کے اپنے خریدے ہوئے آلات بھی نصب کرتے ہیں؟",
        },
        a: {
          en: "Yes. We provide installation-only contracts using our own galvanized structures, DC cabling, and AC/DC protection boxes.",
          ur: "جی ہاں، ہم صرف انسٹالیشن اور پروٹیکشن کا مکمل معاہدہ بھی فراہم کرتے ہیں۔",
        },
      },
    ],
  },
  {
    slug: "consultation",
    iconName: "calendar",
    title: {
      en: "Solar Consultation & Site Survey",
      ur: "سولر مشاورت اور سائٹ سروے",
    },
    shortTitle: { en: "Consultation", ur: "مشاورت" },
    summary: {
      en: "Book a free 20-minute engineering call or roof survey to pick the right kW size before spending a rupee.",
      ur: "کوئی بھی رقم خرچ کرنے سے پہلے درست سسٹم سائز جاننے کے لیے مفت 20 منٹ کی کال یا سائٹ سروے بک کریں۔",
    },
    description: {
      en: "Deciding between 5kW and 10kW, hybrid vs on-grid, or lithium vs tubular storage is easier with real bill math. Our engineers review your last 12 months of WAPDA or K-Electric units, roof shading, and budget to give you a straightforward recommendation.",
      ur: "5 یا 10 کلو واٹ؟ ہائبرڈ یا آن گرڈ؟ ہمارے انجینئرز آپ کے گزشتہ 12 ماہ کے بجلی یونٹس، چھت کی جگہ اور بجٹ کو دیکھ کر واضح اور ایماندارانہ مشورہ دیتے ہیں۔",
    },
    startingPricePkr: 0,
    turnaround: { en: "Same-Day or Next-Day Slot", ur: "اسی دن یا اگلے دن" },
    image: "/images/hero-residential-solar.jpg",
    deliverables: [
      {
        en: "Free 20-minute phone or video call with a solar engineer",
        ur: "سولر انجینئر کے ساتھ مفت 20 منٹ فون یا ویڈیو کال",
      },
      {
        en: "Accurate kW sizing from your actual 12-month electricity history",
        ur: "12 ماہ کے بجلی بل کے مطابق درست کلو واٹ کا تعین",
      },
      {
        en: "Side-by-side hybrid vs on-grid PKR cost and payback comparison",
        ur: "ہائبرڈ اور آن گرڈ کی قیمت اور بچت کا موازنہ",
      },
    ],
    steps: [
      {
        title: { en: "Pick a Time Slot", ur: "اپنی سہولت کا وقت چنیں" },
        detail: {
          en: "Choose a call or an in-person site visit in Islamabad, Rawalpindi, or Karachi.",
          ur: "اسلام آباد، راولپنڈی یا کراچی میں آن لائن کال یا سائٹ وزٹ منتخب کریں۔",
        },
      },
      {
        title: { en: "Share Your Electricity Bill", ur: "بجلی کا بل بھیجیں" },
        detail: {
          en: "Send a clear photo of your latest bill on WhatsApp ahead of the call.",
          ur: "کال سے پہلے واٹس ایپ پر تازہ بجلی بل کی تصویر بھیجیں۔",
        },
      },
      {
        title: { en: "Get a Written Estimate", ur: "تحریری کوٹیشن حاصل کریں" },
        detail: {
          en: "Receive recommended kW capacity, hardware list, and honest PKR pricing.",
          ur: "تجویز کردہ کلو واٹ، آلات کی تفصیل اور شفاف روپے کوٹیشن حاصل کریں۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Is the initial engineering call free?",
          ur: "کیا ابتدائی انجینئرنگ کال مفت ہے؟",
        },
        a: {
          en: "Yes, phone and video sizing consultations are completely free with no obligation.",
          ur: "جی ہاں، فون یا ویڈیو مشاورت مکمل طور پر مفت ہے۔",
        },
      },
    ],
  },
  {
    slug: "maintenance",
    iconName: "shield",
    title: {
      en: "Maintenance, Cleaning & Diagnostics",
      ur: "مینٹیننس، صفائی اور فالٹ چیک اپ",
    },
    shortTitle: { en: "Maintenance", ur: "مینٹیننس" },
    summary: {
      en: "Recover 15% to 25% lost generation with proper panel washing, string testing, and inverter fault checks.",
      ur: "پینلز کی محفوظ صفائی، اسٹرنگ ٹیسٹنگ اور انورٹر چیک اپ سے کم ہوئی پیداوار بحال کریں۔",
    },
    description: {
      en: "City dust, bird droppings, loose MC4 plugs, and dry earthing pits quietly cut solar output across Pakistan. We offer single diagnostic visits as well as quarterly maintenance plans for homes and commercial roofs.",
      ur: "گرد و غبار، پرندوں کی بیٹ، ڈھیلے کنیکٹرز اور کمزور ارتھنگ سولر پیداوار کو نمایاں طور پر کم کر دیتے ہیں۔ ہم ون ٹائم وزٹ اور سہ ماہی مینٹیننس پیکج فراہم کرتے ہیں۔",
    },
    startingPricePkr: 5500,
    turnaround: { en: "Within 24 to 48 Hours", ur: "24 تا 48 گھنٹے" },
    image: "/images/scene-rooftop-modern.jpg",
    deliverables: [
      {
        en: "Scratch-free soft-brush panel wash during cool morning hours",
        ur: "صبح کے ٹھنڈے اوقات میں بغیر خراش پینلز کی صفائی",
      },
      {
        en: "String Voc/Isc measurement and loose connector inspection",
        ur: "اسٹرنگ وولٹیج، کرنٹ ٹیسٹ اور کنیکٹرز کا معائنہ",
      },
      {
        en: "Inverter fault-code troubleshooting, firmware check, and earthing test",
        ur: "انورٹر ایرر کوڈ حل، فرم ویئر چیک اور ارتھنگ ٹیسٹ",
      },
    ],
    steps: [
      {
        title: { en: "Quick Log Review", ur: "ایپ اور ایرر چیک" },
        detail: {
          en: "Share your inverter screen photo or app stats on WhatsApp first.",
          ur: "پہلے واٹس ایپ پر انورٹر اسکرین یا ایپ کی تصویر شیئر کریں۔",
        },
      },
      {
        title: { en: "Technician Visit", ur: "ٹیکنیشن کا دورہ" },
        detail: {
          en: "Our crew arrives with clamp meters, insulation testers, and wash tools.",
          ur: "ہماری ٹیم میٹرز اور کلیننگ آلات کے ساتھ سائٹ پر پہنچتی ہے۔",
        },
      },
      {
        title: { en: "Before & After Output Check", ur: "پیداوار کا موازنہ" },
        detail: {
          en: "We verify restored kW output and share a brief maintenance summary.",
          ur: "صفائی اور مرمت کے بعد بحال شدہ کلو واٹ پیداوار کی تصدیق۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Do you service systems installed by other solar contractors?",
          ur: "کیا آپ کسی اور کمپنی کا لگایا ہوا سسٹم بھی ٹھیک کرتے ہیں؟",
        },
        a: {
          en: "Yes. Most of our fault-finding and cleaning calls are for third-party residential and commercial installations.",
          ur: "جی ہاں، ہماری زیادہ تر مینٹیننس کالز دیگر کمپنیوں کے لگائے گئے سسٹمز کے لیے ہوتی ہیں۔",
        },
      },
    ],
  },
  {
    slug: "upgrading",
    iconName: "trending",
    title: {
      en: "System Upgrading & Lithium Retrofit",
      ur: "سسٹم اپ گریڈنگ اور لیتھیم ریٹروفٹ",
    },
    shortTitle: { en: "Upgrading", ur: "اپ گریڈنگ" },
    summary: {
      en: "Add extra solar panels, switch from tubular to lithium batteries, or upgrade to a larger hybrid inverter.",
      ur: "مزید پینلز لگوائیں، ٹیوبلر کی جگہ لیتھیم بیٹری شامل کریں یا بڑا ہائبرڈ انورٹر لگوائیں۔",
    },
    description: {
      en: "When household usage grows with new inverter ACs or EV chargers, you rarely need to replace your entire plant. We inspect your existing inverter capacity, string currents, and wiring to add kW or lithium storage safely.",
      ur: "گھر میں نئے اے سی یا بجلی کا استعمال بڑھنے پر پورا سسٹم بدلنے کی ضرورت نہیں۔ ہم موجودہ انورٹر اور وائرنگ کا جائزہ لے کر محفوظ طریقے سے پینلز یا لیتھیم بیٹری شامل کرتے ہیں۔",
    },
    startingPricePkr: 25000,
    turnaround: { en: "1 to 2 Working Days", ur: "1 تا 2 کاروباری دن" },
    image: "/images/prod-pkg-10kw-hybrid-lithium.png",
    deliverables: [
      {
        en: "String current-matching audit so new panels perform at full output",
        ur: "نئے پینلز کی درست اسٹرنگ میچنگ تاکہ کارکردگی متاثر نہ ہو",
      },
      {
        en: "Tubular-to-LiFePO4 battery retrofit with BMS cable and charge tuning",
        ur: "ٹیوبلر سے لیتھیم بیٹری منتقلی اور بی ایم ایس سیٹنگ",
      },
      {
        en: "Inverter capacity upgrade and net-metering load revision support",
        ur: "بڑے انورٹر کی تنصیب اور نیٹ میٹرنگ لوڈ میں توسیع",
      },
    ],
    steps: [
      {
        title: { en: "Compatibility Check", ur: "موجودہ سسٹم کا جائزہ" },
        detail: {
          en: "Verify panel specs, DC cable gauge, breaker limits, and roof framing.",
          ur: "موجودہ پینلز، کیبل گیج اور بریکر کی گنجائش کی جانچ۔",
        },
      },
      {
        title: { en: "Clean Retrofit", ur: "محفوظ اپ گریڈ" },
        detail: {
          en: "Hardware swap and wiring updates completed within 1 to 2 days.",
          ur: "کم سے کم بندش کے ساتھ 1 تا 2 دن میں اپ گریڈ مکمل۔",
        },
      },
      {
        title: { en: "Commissioning", ur: "ٹیسٹنگ اور سیٹنگ" },
        detail: {
          en: "Verify BMS communication, peak-shaving timers, and full load stability.",
          ur: "بی ایم ایس رابطہ، ٹائمر اور مکمل لوڈ ٹیسٹنگ۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can I add 590W panels to an older 540W array?",
          ur: "کیا پرانے 540 واٹ پینلز کے ساتھ 590 واٹ پینلز لگ سکتے ہیں؟",
        },
        a: {
          en: "Yes, on a separate MPPT string or after checking current specs so the older panels do not limit the new ones.",
          ur: "جی ہاں، الگ ایم پی پی ٹی اسٹرنگ یا کرنٹ میچنگ کے بعد تاکہ نئے پینلز کی پیداوار متاثر نہ ہو۔",
        },
      },
    ],
  },
  {
    slug: "dismantling",
    iconName: "package",
    title: {
      en: "Solar Dismantling & Relocation",
      ur: "سولر ڈس مینٹلنگ اور منتقلی",
    },
    shortTitle: { en: "Dismantling", ur: "ڈس مینٹلنگ" },
    summary: {
      en: "Moving homes or waterproofing your roof? Careful panel unmounting, labeled removal, and re-installation.",
      ur: "گھر تبدیل کر رہے ہیں یا چھت کی مرمت؟ بغیر نقصان پینلز اتارنا، پیکنگ اور نئی جگہ تنصیب۔",
    },
    description: {
      en: "Rushed dismantling causes hidden micro-cracks in glass modules and broken connectors. Our technicians isolate DC/AC power safely, label every cable, protect panels for transport, waterproof-seal old roof holes, and re-install at your new address.",
      ur: "غلط طریقے سے سسٹم اتارنے سے پینلز میں دراڑیں اور کنیکٹرز کو نقصان پہنچتا ہے۔ ہماری ٹیم مکمل سیفٹی، لیبلنگ، محفوظ پیکنگ اور پرانی چھت کی واٹر پروف سیلنگ کے ساتھ سسٹم منتقل کرتی ہے۔",
    },
    startingPricePkr: 18000,
    turnaround: { en: "1 Working Day", ur: "1 کاروباری دن" },
    image: "/images/prod-structure-l2.png",
    deliverables: [
      {
        en: "Safe AC/DC isolation and battery shutdown sequence",
        ur: "محفوظ اے سی/ڈی سی اور بیٹری شٹ ڈاؤن طریقہ کار",
      },
      {
        en: "Micro-crack-safe unmounting with corner-protected packing",
        ur: "بغیر خراش پینلز اتارنا اور محفوظ پیکنگ",
      },
      {
        en: "Waterproof sealing of every removed roof anchor hole",
        ur: "اسٹرکچر ہٹانے کے بعد چھت کے تمام سوراخوں کی واٹر پروف سیلنگ",
      },
      {
        en: "Optional transport and re-commissioning at your new residence",
        ur: "نئی جگہ منتقلی اور دوبارہ کمیشننگ کی سہولت",
      },
    ],
    steps: [
      {
        title: { en: "Power Isolation", ur: "سیفٹی شٹ ڈاؤن" },
        detail: {
          en: "Shut down grid feed, battery breaker, and DC strings safely.",
          ur: "گرڈ، بیٹری اور ڈی سی اسٹرنگز کو محفوظ طریقے سے بند کرنا۔",
        },
      },
      {
        title: { en: "Labeled Unmounting", ur: "لیبلنگ اور پیکنگ" },
        detail: {
          en: "Remove panels, inverter, DB box, and steel framing cleanly.",
          ur: "پینلز، انورٹر، ڈی بی باکس اور فریم کو ترتیب سے اتارنا۔",
        },
      },
      {
        title: { en: "Roof Sealing or Re-Install", ur: "چھت کی سیلنگ یا نئی تنصیب" },
        detail: {
          en: "Seal anchor points against rainwater and re-install at the new site if requested.",
          ur: "پرانی چھت کے سوراخ سیل کرنا اور نئے گھر پر مکمل تنصیب۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Do you seal the roof anchor holes after removing the frame?",
          ur: "کیا آپ ڈس مینٹلنگ کے بعد چھت کے سوراخ سیل کرتے ہیں؟",
        },
        a: {
          en: "Yes. Every anchor hole is cleaned and sealed with waterproof compound to prevent monsoon seepage.",
          ur: "جی ہاں، بارش کے پانی سے بچاؤ کے لیے ہر سوراخ کو واٹر پروف کمپاؤنڈ سے سیل کیا جاتا ہے۔",
        },
      },
    ],
  },
]

export function getServiceBySlug(slug: string): SolarService | undefined {
  return SERVICES.find((s) => s.slug === slug)
}
