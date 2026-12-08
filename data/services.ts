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
      en: "Turnkey Solar Installation & Net Metering",
      ur: "مکمل سولر انسٹالیشن اور نیٹ میٹرنگ",
    },
    shortTitle: { en: "Installation", ur: "انسٹالیشن" },
    summary: {
      en: "PEC-compliant residential & commercial installations with clean cabling, dual earthing, and green meter filing.",
      ur: "پی ای سی معیار کے مطابق گھریلو اور کمرشل انسٹالیشن، معیاری وائرنگ، ڈبل ارتھنگ اور گرین میٹر سہولت۔",
    },
    description: {
      en: "Our certified engineering crews install on-grid, hybrid, and off-grid solar plants from 3kW to 100kW+ across Islamabad, Rawalpindi, Lahore, and nationwide. We handle 3D roof shading layout, galvanized structure erection, AC/DC protection, copper earthing, inverter commissioning, and complete IESCO/LESCO/KE net metering approvals.",
      ur: "ہماری مستند انجینئرنگ ٹیمیں اسلام آباد، راولپنڈی، لاہور اور ملک بھر میں 3 کلو واٹ سے 100 کلو واٹ تک آن گرڈ، ہائبرڈ اور آف گرڈ سولر سسٹمز نصب کرتی ہیں۔ شیڈنگ ڈیزائن سے لے کر نیٹ میٹرنگ منظوری تک تمام مراحل ہم سنبھالتے ہیں۔",
    },
    startingPricePkr: 65000,
    turnaround: { en: "2 – 4 Working Days", ur: "2 تا 4 کاروباری دن" },
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=75",
    deliverables: [
      {
        en: "On-site roof measurement, sun-path & shading analysis",
        ur: "چھت کی پیمائش اور دھوپ و سائے کا مکمل تجزیہ",
      },
      {
        en: "14-gauge hot-dip galvanized framing with waterproofing",
        ur: "واٹر پروفنگ کے ساتھ 14 گیج ہاٹ ڈپ گیلوانائزڈ فریم",
      },
      {
        en: "Dedicated AC/DC protection DB, earthing bore & app setup",
        ur: "اے سی/ڈی سی سیفٹی باکس، کاپر ارتھنگ اور موبائل ایپ سیٹ اپ",
      },
      {
        en: "End-to-end DISCO net metering application & inspection",
        ur: "واپڈا نیٹ میٹرنگ درخواست اور معائنہ کی مکمل سہولت",
      },
    ],
    steps: [
      {
        title: { en: "Site Survey & Bill Audit", ur: "سائٹ سروے اور بل آڈٹ" },
        detail: {
          en: "Review 12-month WAPDA units, roof space, and backup goals.",
          ur: "سالانہ بجلی بل، چھت کی جگہ اور بیک اپ ضروریات کا جائزہ۔",
        },
      },
      {
        title: { en: "Engineering Design & Quote", ur: "انجینئرنگ ڈیزائن اور کوٹیشن" },
        detail: {
          en: "Itemized PKR quotation with Tier-1 serial guarantees.",
          ur: "ٹیر-1 آلات اور شفاف قیمتوں کے ساتھ تفصیلی کوٹیشن۔",
        },
      },
      {
        title: { en: "Clean 2–3 Day Execution", ur: "2 تا 3 دن میں معیاری تنصیب" },
        detail: {
          en: "Structure, panels, inverter, cabling, earthing & full testing.",
          ur: "اسٹرکچر، پینلز، انورٹر، کیبلنگ، ارتھنگ اور مکمل ٹیسٹنگ۔",
        },
      },
      {
        title: { en: "Net Metering & Handover", ur: "نیٹ میٹرنگ اور حوالگی" },
        detail: {
          en: "Green meter filing, app walkthrough, and warranty registration.",
          ur: "گرین میٹر پراسیس، ایپ ٹریننگ اور وارنٹی رجسٹریشن۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "How long does net metering take in Islamabad or Lahore?",
          ur: "اسلام آباد یا لاہور میں نیٹ میٹرنگ میں کتنا وقت لگتا ہے؟",
        },
        a: {
          en: "Typically 30–45 days after installation depending on your local DISCO (IESCO/LESCO) green meter stock.",
          ur: "عام طور پر 30 تا 45 دن لگتے ہیں، جس کا انحصار متعلقہ ڈسکو میں گرین میٹر کی دستیابی پر ہوتا ہے۔",
        },
      },
      {
        q: {
          en: "Do you install customer-purchased panels and inverters?",
          ur: "کیا آپ صارف کے اپنے خریدے ہوئے آلات بھی نصب کرتے ہیں؟",
        },
        a: {
          en: "Yes. We offer both turnkey packages and installation-only engineering contracts with full safety standards.",
          ur: "جی ہاں، ہم مکمل پیکج کے علاوہ صرف معیاری انسٹالیشن سروس بھی فراہم کرتے ہیں۔",
        },
      },
    ],
  },
  {
    slug: "consultation",
    iconName: "calendar",
    title: {
      en: "Solar Engineering Consultation & Site Survey",
      ur: "سولر انجینئرنگ مشاورت اور سائٹ سروے",
    },
    shortTitle: { en: "Consultation", ur: "مشاورت" },
    summary: {
      en: "Book a 1-on-1 call or roof visit via Cal.com to size your system honestly before spending a rupee.",
      ur: "کوئی بھی رقم خرچ کرنے سے پہلے درست سسٹم کے انتخاب کے لیے Cal.com پر ماہر انجینئر سے وقت بک کریں۔",
    },
    description: {
      en: "Confused between 5kW vs 10kW, hybrid vs on-grid, or lithium vs tubular batteries? Book a direct engineering consultation with SmartSunPower. We analyze your last 12 months of WAPDA bills, peak-hour load, shading constraints, and budget to give you an unbiased ROI roadmap.",
      ur: "5 کلو واٹ یا 10 کلو واٹ؟ ہائبرڈ یا آن گرڈ؟ لیتھیم یا ٹیوبلر؟ اسمارٹ سن پاور کے انجینئرز سے براہِ راست مشاورت کریں۔ ہم آپ کے بلوں اور ضروریات کے مطابق بہترین اور شفاف حل تجویز کرتے ہیں۔",
    },
    startingPricePkr: 0,
    turnaround: { en: "Same-Day / Next-Day Slot", ur: "اسی دن یا اگلے دن سلاٹ" },
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=75",
    deliverables: [
      {
        en: "Free 20-minute online engineering call via Cal.com",
        ur: "Cal.com پر مفت 20 منٹ آن لائن انجینئرنگ مشاورت",
      },
      {
        en: "Accurate kW sizing based on actual 12-month electricity units",
        ur: "12 ماہ کے بجلی یونٹس کے مطابق درست کلو واٹ کا تعین",
      },
      {
        en: "Side-by-side Hybrid vs On-Grid payback comparison in PKR",
        ur: "ہائبرڈ اور آن گرڈ کی قیمت اور بچت کا موازنہ",
      },
    ],
    steps: [
      {
        title: { en: "Pick a Time on Cal.com", ur: "Cal.com پر وقت منتخب کریں" },
        detail: {
          en: "Instant confirmation with video call or Islamabad/Rawalpindi visit.",
          ur: "آن لائن کال یا سائٹ وزٹ کے لیے فوری تصدیق۔",
        },
      },
      {
        title: { en: "Share Your Electricity Bill", ur: "بجلی کا بل شیئر کریں" },
        detail: {
          en: "Send a photo of your latest bill on WhatsApp before the call.",
          ur: "کال سے پہلے واٹس ایپ پر اپنے تازہ بل کی تصویر بھیجیں۔",
        },
      },
      {
        title: { en: "Receive Custom Proposal", ur: "مکمل تجویز حاصل کریں" },
        detail: {
          en: "Clear system spec, generation forecast, and transparent quote.",
          ur: "پیداوار کے تخمینے اور شفاف نرخوں کے ساتھ مکمل رپورٹ۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Is the online solar consultation really free?",
          ur: "کیا آن لائن سولر مشاورت واقعی مفت ہے؟",
        },
        a: {
          en: "Yes, online video/phone consultations are 100% free with zero obligation.",
          ur: "جی ہاں، آن لائن یا فون مشاورت 100% مفت ہے۔",
        },
      },
    ],
  },
  {
    slug: "maintenance",
    iconName: "shield",
    title: {
      en: "Solar Maintenance, Cleaning & Fault Diagnostics",
      ur: "سولر مینٹیننس، صفائی اور فالٹ ڈائیگناسٹک",
    },
    shortTitle: { en: "Maintenance", ur: "مینٹیننس" },
    summary: {
      en: "Boost lost generation by up to 25% with scheduled panel washing, thermal scans, and inverter diagnostics.",
      ur: "پینلز کی پروفیشنل صفائی، تھرمل چیک اپ اور انورٹر ڈائیگناسٹک سے پیداوار میں 25% تک اضافہ کریں۔",
    },
    description: {
      en: "Dust, bird droppings, loose MC4 connectors, and earthing drift quietly eat 15–30% of solar production in Pakistan. SmartSunPower offers one-time troubleshooting visits and affordable quarterly AMC (Annual Maintenance Contracts) for homes and commercial roofs.",
      ur: "گرد و غبار، پرندوں کی بیٹ، ڈھیلے کنیکٹرز اور ارتھنگ کی خرابی سے سولر پیداوار 15 سے 30 فیصد کم ہو جاتی ہے۔ ہم ون ٹائم فالٹ چیک اور سالانہ مینٹیننس پیکجز فراہم کرتے ہیں۔",
    },
    startingPricePkr: 5500,
    turnaround: { en: "Within 24 – 48 Hours", ur: "24 تا 48 گھنٹوں میں سروس" },
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=75",
    deliverables: [
      {
        en: "De-mineralized scratch-free solar panel deep cleaning",
        ur: "بغیر خراش کے سولر پینلز کی محفوظ صفائی",
      },
      {
        en: "String Voc/Isc health test & hot-spot inspection",
        ur: "اسٹرنگ وولٹیج، کرنٹ ٹیسٹ اور ہاٹ اسپاٹ معائنہ",
      },
      {
        en: "Inverter firmware check, error-code resolution & earthing resistance test",
        ur: "انورٹر ایرر کوڈ حل، فرم ویئر اپ ڈیٹ اور ارتھنگ ٹیسٹ",
      },
    ],
    steps: [
      {
        title: { en: "Remote App Check", ur: "ریموٹ ایپ چیک" },
        detail: {
          en: "We inspect your inverter logs or fault codes over WhatsApp first.",
          ur: "پہلے واٹس ایپ پر انورٹر ایرر کوڈز اور پیداوار کا جائزہ۔",
        },
      },
      {
        title: { en: "Technician Dispatch", ur: "ٹیکنیشن کا دورہ" },
        detail: {
          en: "Trained crew arrives with clamp meters, Megger & cleaning kit.",
          ur: "تربیت یافتہ عملہ جدید آلات اور کلیننگ کٹ کے ساتھ پہنچتا ہے۔",
        },
      },
      {
        title: { en: "Health Report", ur: "سسٹم ہیلتھ رپورٹ" },
        detail: {
          en: "Before/after kW output readout so you see immediate gains.",
          ur: "صفائی اور مرمت سے پہلے اور بعد کی پیداوار کا واضح فرق۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can you fix a system installed by another company?",
          ur: "کیا آپ کسی اور کمپنی کا لگایا ہوا سسٹم بھی ٹھیک کرتے ہیں؟",
        },
        a: {
          en: "Yes! Over 60% of our maintenance and fault-finding calls are for third-party installations.",
          ur: "جی ہاں! ہماری 60 فیصد سے زائد مینٹیننس سروسز دیگر کمپنیوں کے لگائے گئے سسٹمز کے لیے ہوتی ہیں۔",
        },
      },
    ],
  },
  {
    slug: "upgrading",
    iconName: "trending",
    title: {
      en: "Solar System Upgrading & Lithium Retrofit",
      ur: "سولر سسٹم اپ گریڈنگ اور لیتھیم ریٹروفٹ",
    },
    shortTitle: { en: "Upgrading", ur: "اپ گریڈنگ" },
    summary: {
      en: "Expand panels, swap tubular batteries for LiFePO4 lithium, or upgrade on-grid/small setups to modern IP65 hybrids.",
      ur: "مزید پینلز شامل کریں، پرانی بیٹریوں کی جگہ لیتھیم لگوائیں یا انورٹر کو جدید ہائبرڈ پر اپ گریڈ کریں۔",
    },
    description: {
      en: "Electricity demand grows as families add inverter ACs or EV chargers. Instead of replacing everything, we audit your existing wiring, structure, and inverter limits to safely add extra kW, upgrade to lithium storage, or revise your net metering sanction load.",
      ur: "گھر میں اے سی یا بجلی کا استعمال بڑھنے پر پورا سسٹم بدلنے کی ضرورت نہیں۔ ہم آپ کے موجودہ اسٹرکچر اور انورٹر کا جائزہ لے کر محفوظ طریقے سے پینلز، لیتھیم بیٹری یا کلو واٹ میں اضافہ کرتے ہیں۔",
    },
    startingPricePkr: 25000,
    turnaround: { en: "1 – 2 Working Days", ur: "1 تا 2 کاروباری دن" },
    image:
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1000&q=75",
    deliverables: [
      {
        en: "Safe string matching for adding new panels without mismatch losses",
        ur: "نئے پینلز کی درست اسٹرنگ میچنگ تاکہ کارکردگی متاثر نہ ہو",
      },
      {
        en: "Tubular-to-Lithium BMS integration & charge profile tuning",
        ur: "ٹیوبلر سے لیتھیم بیٹری منتقلی اور بی ایم ایس سیٹنگز",
      },
      {
        en: "Inverter swap (e.g., 5kW → 10kW hybrid) & net metering extension",
        ur: "بڑے انورٹر کی تنصیب اور نیٹ میٹرنگ لوڈ میں توسیع",
      },
    ],
    steps: [
      {
        title: { en: "Compatibility Audit", ur: "موجودہ سسٹم کا آڈٹ" },
        detail: {
          en: "Verify panel Voc, wire gauge, breaker ratings, and roof load.",
          ur: "موجودہ پینلز، کیبل گیج اور بریکر گنجائش کی جانچ۔",
        },
      },
      {
        title: { en: "Upgrade Execution", ur: "اپ گریڈ پر عملدرآمد" },
        detail: {
          en: "Minimal downtime swap completed inside 1–2 days.",
          ur: "کم سے کم بندش کے ساتھ 1 تا 2 دن میں مکمل اپ گریڈ۔",
        },
      },
      {
        title: { en: "Commissioning", ur: "کمیشننگ اور ٹیسٹنگ" },
        detail: {
          en: "Full load test and updated BMS/export configuration.",
          ur: "مکمل لوڈ ٹیسٹنگ اور نئی سیٹنگز کی تصدیق۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can I add 590W panels to my older 540W solar array?",
          ur: "کیا میں اپنے پرانے 540 واٹ پینلز کے ساتھ 590 واٹ پینلز لگا سکتا ہوں؟",
        },
        a: {
          en: "Only on a separate MPPT string or after current-matching analysis so you don't bottleneck the new panels. We check this before quoting.",
          ur: "الگ ایم پی پی ٹی اسٹرنگ یا کرنٹ میچنگ کے بعد ہی، تاکہ نئے پینلز کی کارکردگی کم نہ ہو۔",
        },
      },
    ],
  },
  {
    slug: "dismantling",
    iconName: "package",
    title: {
      en: "Safe Solar Dismantling & Relocation",
      ur: "محفوظ سولر ڈس مینٹلنگ اور منتقلی",
    },
    shortTitle: { en: "Dismantling", ur: "ڈس مینٹلنگ" },
    summary: {
      en: "Moving houses or renovating your roof? Zero-crack panel unmounting, labeled wiring removal, and re-installation.",
      ur: "گھر تبدیل کر رہے ہیں یا چھت کی مرمت؟ پینلز کو بغیر نقصان اتارنا، لیبلنگ اور نئی جگہ تنصیب۔",
    },
    description: {
      en: "Improper dismantling causes invisible micro-cracks in glass panels and damaged DC connectors. Our team safely shuts down DC/AC isolators, labels every cable and breaker, unbolts structures without roof damage, foam-packs panels for transport, and re-installs at your new address.",
      ur: "غلط طریقے سے سسٹم اتارنے سے پینلز میں مائیکرو کریکس اور کنیکٹرز کو نقصان پہنچتا ہے۔ ہماری ٹیم مکمل سیفٹی، لیبلنگ اور محفوظ پیکنگ کے ساتھ سسٹم اتارتی اور نئی جگہ نصب کرتی ہے۔",
    },
    startingPricePkr: 18000,
    turnaround: { en: "1 Working Day", ur: "1 کاروباری دن" },
    image:
      "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=1000&q=75",
    deliverables: [
      {
        en: "Safe live DC/AC shutdown & discharge protocol",
        ur: "محفوظ اے سی اور ڈی سی شٹ ڈاؤن طریقہ کار",
      },
      {
        en: "Micro-crack-safe panel removal & protective corner packaging",
        ur: "پینلز کو بغیر دراڑ اتارنا اور محفوظ پیکنگ",
      },
      {
        en: "Roof bolt-hole waterproof sealing after structure removal",
        ur: "اسٹرکچر ہٹانے کے بعد چھت کے سوراخوں کی واٹر پروف سیلنگ",
      },
      {
        en: "Optional transport & re-commissioning at your new residence",
        ur: "نئے گھر پر منتقلی اور دوبارہ تنصیب کی سہولت",
      },
    ],
    steps: [
      {
        title: { en: "Safety Shutdown", ur: "سیفٹی شٹ ڈاؤن" },
        detail: {
          en: "Isolate grid, battery bank, and DC strings safely.",
          ur: "گرڈ، بیٹری اور ڈی سی اسٹرنگز کو محفوظ طریقے سے بند کرنا۔",
        },
      },
      {
        title: { en: "Labeled Removal & Packing", ur: "لیبلنگ اور پیکنگ" },
        detail: {
          en: "Unmount panels, inverter, DB, and structure cleanly.",
          ur: "پینلز، انورٹر، ڈی بی اور فریم کو ترتیب سے اتارنا۔",
        },
      },
      {
        title: { en: "Waterproofing / Re-Install", ur: "واٹر پروفنگ / دوبارہ تنصیب" },
        detail: {
          en: "Seal old anchor holes and optionally re-install at new site.",
          ur: "پرانی چھت کی سیلنگ اور نئی جگہ پر مکمل تنصیب۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Will you seal the roof drill holes after dismantling?",
          ur: "کیا آپ ڈس مینٹلنگ کے بعد چھت کے سوراخ سیل کرتے ہیں؟",
        },
        a: {
          en: "Yes, every anchor hole is cleaned and sealed with waterproof cementitious/silicone compound to prevent rainwater seepage.",
          ur: "جی ہاں، بارش کے پانی سے بچاؤ کے لیے تمام سوراخ واٹر پروف کمپاؤنڈ سے سیل کیے جاتے ہیں۔",
        },
      },
    ],
  },
]

export function getServiceBySlug(slug: string): SolarService | undefined {
  return SERVICES.find((s) => s.slug === slug)
}
