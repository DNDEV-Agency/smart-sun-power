import type { AppLocale } from "@/i18n/routing"

export type ProductCategorySlug =
  | "packages"
  | "panels"
  | "inverters"
  | "batteries"
  | "accessories"

export interface LocalizedText {
  en: string
  ur: string
}

export interface ProductCategory {
  slug: ProductCategorySlug
  name: LocalizedText
  description: LocalizedText
  image: string
}

export interface ProductSpec {
  label: LocalizedText
  value: LocalizedText
}

export interface Product {
  id: string
  slug: string
  category: ProductCategorySlug
  brand: string
  name: LocalizedText
  shortDescription: LocalizedText
  description: LocalizedText
  pricePkr: number
  compareAtPkr?: number
  rating: number
  reviewCount: number
  inStock: boolean
  featured?: boolean
  badge?: LocalizedText
  warranty: LocalizedText
  capacityLabel: string
  powerKw?: number
  images: string[]
  highlights: LocalizedText[]
  specs: ProductSpec[]
}

export const CATEGORIES: ProductCategory[] = [
  {
    slug: "packages",
    name: { en: "Complete Solar Packages", ur: "مکمل سولر پیکجز" },
    description: {
      en: "Turnkey 5kW to 15kW hybrid and on-grid systems with installation & net metering.",
      ur: "انسٹالیشن اور نیٹ میٹرنگ کے ساتھ 5 کلو واٹ سے 15 کلو واٹ مکمل سولر سسٹمز۔",
    },
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=75",
  },
  {
    slug: "panels",
    name: { en: "Tier-1 Solar Panels", ur: "ٹیر-1 سولر پینلز" },
    description: {
      en: "N-Type TOPCon & Bifacial modules engineered for high Pakistani summer temperatures.",
      ur: "پاکستان کی شدید گرمی میں بہترین کارکردگی دینے والے این ٹائپ بائی فیشل پینلز۔",
    },
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=75",
  },
  {
    slug: "inverters",
    name: { en: "Solar Inverters", ur: "سولر انورٹرز" },
    description: {
      en: "IP65 hybrid and smart three-phase on-grid inverters with dual-MPPT & Wi-Fi monitoring.",
      ur: "ڈوئل ایم پی پی ٹی اور وائی فائی مانیٹرنگ کے ساتھ ہائبرڈ اور آن گرڈ انورٹرز۔",
    },
    image:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=900&q=75",
  },
  {
    slug: "batteries",
    name: { en: "Lithium Batteries", ur: "لیتھیم بیٹریاں" },
    description: {
      en: "Long-life 48V LiFePO4 storage banks with 6,000+ cycles for uninterrupted backup.",
      ur: "بغیر رکاوٹ بیک اپ کے لیے 6000+ سائیکلز والی 48 وولٹ لیتھیم بیٹریاں۔",
    },
    image:
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=900&q=75",
  },
  {
    slug: "accessories",
    name: { en: "Structures & Protection", ur: "اسٹرکچر اور پروٹیکشن" },
    description: {
      en: "Hot-dip galvanized L2/elevated framing, DC cabling, SPD protection, and earthing kits.",
      ur: "ہاٹ ڈپ گیلوانائزڈ فریم، ڈی سی کیبلز، ایس پی ڈی پروٹیکشن اور ارتھنگ کٹس۔",
    },
    image:
      "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=900&q=75",
  },
]

export const PRODUCTS: Product[] = [
  {
    id: "pkg-5kw-hybrid",
    slug: "5kw-hybrid-home-solar-package",
    category: "packages",
    brand: "SmartSunPower",
    name: {
      en: "5kW Hybrid Home Solar Package",
      ur: "5 کلو واٹ ہائبرڈ ہوم سولر پیکج",
    },
    shortDescription: {
      en: "Runs 1–2 inverter ACs, fridge, lights & fans with seamless battery backup.",
      ur: "1 سے 2 انورٹر اے سی، فریج، لائٹس اور پنکھوں کے لیے مکمل ہائبرڈ سسٹم۔",
    },
    description: {
      en: "Built for 5 to 10 Marla Pakistani homes facing both high electricity tariffs and daytime load-shedding. Includes 9× Tier-1 585W N-Type bifacial panels, a 6kW IP65 hybrid inverter, 5kWh lithium backup option, galvanized L2 structure, AC/DC protection DB, earthing, and full installation.",
      ur: "5 سے 10 مرلہ گھروں کے لیے موزوں جو بجلی کے بھاری بلوں اور لوڈشیڈنگ سے نجات چاہتے ہیں۔ اس پیکج میں 9 عدد 585 واٹ این ٹائپ بائی فیشل پینلز، 6 کلو واٹ ہائبرڈ انورٹر، گیلوانائزڈ اسٹرکچر، پروٹیکشن باکس، ارتھنگ اور مکمل انسٹالیشن شامل ہے۔",
    },
    pricePkr: 895000,
    compareAtPkr: 960000,
    rating: 4.9,
    reviewCount: 48,
    inStock: true,
    featured: true,
    badge: { en: "Most Popular", ur: "سب سے مقبول" },
    warranty: {
      en: "25 Yr Panel · 5 Yr Inverter · 1 Yr Workmanship",
      ur: "25 سال پینل · 5 سال انورٹر · 1 سال سروس وارنٹی",
    },
    capacityLabel: "5 kW Hybrid",
    powerKw: 5,
    images: [
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=75",
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=75",
      "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Generates 550 – 650 units/month on average across Punjab & Islamabad",
        ur: "اسلام آباد اور پنجاب میں اوسطاً 550 تا 650 یونٹس ماہانہ پیداوار",
      },
      {
        en: "Zero switchover delay (<10ms UPS mode) for Wi-Fi & work-from-home gear",
        ur: "وائی فائی اور کمپیوٹر کے لیے 10 ملی سیکنڈ سے کم یو پی ایس سوئچ اوور",
      },
      {
        en: "Complete AC/DC surge protection & twin copper earthing included",
        ur: "مکمل اے سی/ڈی سی سرج پروٹیکشن اور ڈبل کاپر ارتھنگ شامل",
      },
    ],
    specs: [
      {
        label: { en: "Monthly Generation", ur: "ماہانہ پیداوار" },
        value: { en: "550 – 650 kWh", ur: "550 تا 650 یونٹس" },
      },
      {
        label: { en: "Solar Panels", ur: "سولر پینلز" },
        value: { en: "9 × 585W N-Type Bifacial", ur: "9 × 585 واٹ این ٹائپ بائی فیشل" },
      },
      {
        label: { en: "Inverter", ur: "انورٹر" },
        value: { en: "6kW IP65 Hybrid (Dual MPPT)", ur: "6 کلو واٹ IP65 ہائبرڈ" },
      },
      {
        label: { en: "Net Metering Ready", ur: "نیٹ میٹرنگ" },
        value: { en: "Yes (IESCO / LESCO / KE)", ur: "جی ہاں (آئیسکو / لیسکو / کے الیکٹرک)" },
      },
      {
        label: { en: "Est. Payback", ur: "تخمینی واپسی" },
        value: { en: "2.4 – 2.8 Years", ur: "2.4 تا 2.8 سال" },
      },
    ],
  },
  {
    id: "pkg-10kw-ongrid",
    slug: "10kw-ongrid-net-metering-package",
    category: "packages",
    brand: "SmartSunPower",
    name: {
      en: "10kW On-Grid Net Metering Package",
      ur: "10 کلو واٹ آن گرڈ نیٹ میٹرنگ پیکج",
    },
    shortDescription: {
      en: "Fastest ROI package for 10 Marla – 1 Kanal homes targeting zero monthly bills.",
      ur: "10 مرلہ اور 1 کنال گھروں میں بجلی کا بل صفر کرنے کے لیے تیز ترین بچت والا پیکج۔",
    },
    description: {
      en: "Engineered for maximum bill savings via WAPDA/DISCO green-meter export. Includes 17× Tier-1 590W N-Type bifacial modules, a 10kW/15kW three-phase smart inverter, hot-dip galvanized structure, DC 6mm XLPO cabling, AC/DC protection, earthing, and end-to-end net metering filing.",
      ur: "واپڈا نیٹ میٹرنگ کے ذریعے بجلی کے بل میں زیادہ سے زیادہ بچت کے لیے ڈیزائن کیا گیا۔ 17 عدد 590 واٹ ٹیر-1 پینلز، تھری فیز اسمارٹ انورٹر، گیلوانائزڈ فریم، ڈی سی کیبلنگ اور مکمل نیٹ میٹرنگ فائلنگ شامل ہے۔",
    },
    pricePkr: 1280000,
    compareAtPkr: 1380000,
    rating: 4.9,
    reviewCount: 64,
    inStock: true,
    featured: true,
    badge: { en: "Best ROI", ur: "بہترین بچت" },
    warranty: {
      en: "25 Yr Panel · 5 Yr Inverter · Green Meter Assistance",
      ur: "25 سال پینل · 5 سال انورٹر · گرین میٹر مکمل پراسیس",
    },
    capacityLabel: "10 kW On-Grid",
    powerKw: 10,
    images: [
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=75",
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Produces 1,150 – 1,350 units/month with real-time smartphone monitoring",
        ur: "ماہانہ 1,150 تا 1,350 یونٹس پیداوار اور موبائل ایپ مانیٹرنگ",
      },
      {
        en: "Includes AEDB/PEC-compliant net metering documentation & liaison",
        ur: "اے ای ڈی بی/پی ای سی معیار کے مطابق نیٹ میٹرنگ دستاویزات شامل",
      },
      {
        en: "Typical payback under 2 years at current Pakistani peak tariffs",
        ur: "موجودہ بجلی نرخوں پر عموماً 2 سال سے کم میں لاگت پوری",
      },
    ],
    specs: [
      {
        label: { en: "Monthly Generation", ur: "ماہانہ پیداوار" },
        value: { en: "1,150 – 1,350 kWh", ur: "1,150 تا 1,350 یونٹس" },
      },
      {
        label: { en: "Solar Panels", ur: "سولر پینلز" },
        value: { en: "17 × 590W N-Type Bifacial", ur: "17 × 590 واٹ این ٹائپ بائی فیشل" },
      },
      {
        label: { en: "Inverter", ur: "انورٹر" },
        value: { en: "10kW Three-Phase Smart On-Grid", ur: "10 کلو واٹ تھری فیز آن گرڈ" },
      },
      {
        label: { en: "Installation Time", ur: "انسٹالیشن وقت" },
        value: { en: "2 – 3 Working Days", ur: "2 تا 3 کاروباری دن" },
      },
    ],
  },
  {
    id: "pkg-10kw-hybrid-lithium",
    slug: "10kw-hybrid-lithium-package",
    category: "packages",
    brand: "SmartSunPower",
    name: {
      en: "10kW Hybrid + 10kWh Lithium System",
      ur: "10 کلو واٹ ہائبرڈ + 10 کلو واٹ آور لیتھیم سسٹم",
    },
    shortDescription: {
      en: "Zero bills plus whole-home night backup with 2× 5kWh LiFePO4 lithium packs.",
      ur: "بجلی کے بل کا مکمل خاتمہ اور رات بھر بیک اپ کے لیے ڈبل لیتھیم بیٹری پیکج۔",
    },
    description: {
      en: "Our flagship residential package for DHA and Bahria Town 1-Kanal residences. Combines 18× 590W bifacial panels, a 10kW IP65 hybrid inverter, and 10kWh wall-mounted lithium storage so ACs and essential loads keep running seamlessly even during grid outages.",
      ur: "ڈی ایچ اے اور بحریہ ٹاؤن کے 1 کنال گھروں کے لیے ہمارا فلیگ شپ پیکج۔ 18 عدد 590 واٹ پینلز، 10 کلو واٹ ہائبرڈ انورٹر اور 10 کلو واٹ آور لیتھیم بیٹری کے ساتھ مکمل بیک اپ۔",
    },
    pricePkr: 1890000,
    compareAtPkr: 2040000,
    rating: 5.0,
    reviewCount: 31,
    inStock: true,
    featured: true,
    badge: { en: "Flagship Backup", ur: "فلیگ شپ بیک اپ" },
    warranty: {
      en: "25 Yr Panel · 5 Yr Inverter · 7 Yr Lithium",
      ur: "25 سال پینل · 5 سال انورٹر · 7 سال لیتھیم وارنٹی",
    },
    capacityLabel: "10 kW + 10 kWh",
    powerKw: 10,
    images: [
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1000&q=75",
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Smart peak-shaving: avoids expensive 6 PM – 10 PM peak WAPDA units",
        ur: "شام 6 تا 10 بجے مہنگے پیک آورز میں بیٹری سے بجلی کی فراہمی",
      },
      {
        en: "Supports up to 4 inverter ACs simultaneously during sunlight hours",
        ur: "دن کے وقت بیک وقت 4 انورٹر اے سی چلانے کی صلاحیت",
      },
    ],
    specs: [
      {
        label: { en: "Battery Storage", ur: "بیٹری اسٹوریج" },
        value: { en: "10.24 kWh LiFePO4 (6,000+ cycles)", ur: "10.24 کلو واٹ آور لیتھیم" },
      },
      {
        label: { en: "Monthly Generation", ur: "ماہانہ پیداوار" },
        value: { en: "1,200 – 1,400 kWh", ur: "1,200 تا 1,400 یونٹس" },
      },
      {
        label: { en: "Phase", ur: "فیز" },
        value: { en: "Three-Phase Hybrid", ur: "تھری فیز ہائبرڈ" },
      },
    ],
  },
  {
    id: "pkg-15kw-commercial",
    slug: "15kw-commercial-hybrid-package",
    category: "packages",
    brand: "SmartSunPower",
    name: {
      en: "15kW Three-Phase Hybrid Package",
      ur: "15 کلو واٹ تھری فیز ہائبرڈ پیکج",
    },
    shortDescription: {
      en: "Heavy-duty solar system for large residences, clinics, offices & farmhouses.",
      ur: "بڑے گھروں، کلینکس، دفاتر اور فارم ہاؤسز کے لیے ہیوی ڈیوٹی سولر سسٹم۔",
    },
    description: {
      en: "Designed for high-consumption homes and commercial units using 1,600–2,000+ units monthly. Delivered with 26× Tier-1 590W N-Type bifacial panels, a 15kW three-phase hybrid inverter, elevated wind-rated framing, and full net metering.",
      ur: "ماہانہ 1600 سے 2000+ یونٹس استعمال کرنے والے گھروں اور دفاتر کے لیے۔ 26 عدد 590 واٹ پینلز، 15 کلو واٹ تھری فیز ہائبرڈ انورٹر اور مضبوط ایلیویٹڈ اسٹرکچر کے ساتھ۔",
    },
    pricePkr: 2450000,
    rating: 4.9,
    reviewCount: 19,
    inStock: true,
    warranty: {
      en: "25 Yr Panel · 5 Yr Inverter · Dedicated NOC Support",
      ur: "25 سال پینل · 5 سال انورٹر · مخصوص ٹیکنیکل سپورٹ",
    },
    capacityLabel: "15 kW Three-Phase",
    powerKw: 15,
    images: [
      "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=1000&q=75",
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Generates 1,750 – 2,050 units/month with three-phase load balancing",
        ur: "تھری فیز لوڈ بیلنسنگ کے ساتھ ماہانہ 1,750 تا 2,050 یونٹس پیداوار",
      },
      {
        en: "Optional custom elevated roof shed to keep roof space usable",
        ur: "چھت کے استعمال کے لیے ایلیویٹڈ شیڈ اسٹرکچر کی سہولت",
      },
    ],
    specs: [
      {
        label: { en: "Monthly Generation", ur: "ماہانہ پیداوار" },
        value: { en: "1,750 – 2,050 kWh", ur: "1,750 تا 2,050 یونٹس" },
      },
      {
        label: { en: "Solar Panels", ur: "سولر پینلز" },
        value: { en: "26 × 590W N-Type Bifacial", ur: "26 × 590 واٹ این ٹائپ" },
      },
      {
        label: { en: "Grid Export", ur: "گرڈ ایکسپورٹ" },
        value: { en: "Three-Phase Net Metering", ur: "تھری فیز نیٹ میٹرنگ" },
      },
    ],
  },
  {
    id: "panel-longi-590",
    slug: "longi-himo-7-590w-bifacial",
    category: "panels",
    brand: "LONGi",
    name: {
      en: "LONGi Hi-MO 7 590W N-Type Bifacial",
      ur: "لونگی ہائی مو 7 — 590 واٹ این ٹائپ بائی فیشل",
    },
    shortDescription: {
      en: "Original A-Grade verified HPDC N-Type dual-glass module with 22.8% efficiency.",
      ur: "اصل اے-گریڈ تصدیق شدہ این ٹائپ ڈبل گلاس پینل، 22.8% کارکردگی۔",
    },
    description: {
      en: "Every LONGi Hi-MO 7 590W panel supplied by SmartSunPower comes with verifiable serial documentation and official barcode verification. Built with low temperature coefficient (-0.28%/°C) so output stays strong during 45°C summer afternoons.",
      ur: "اسمارٹ سن پاور کے تمام لونگی 590 واٹ پینلز تصدیق شدہ سیریل نمبر اور بارکوڈ کے ساتھ آتے ہیں۔ کم درجہ حرارت کوایفیشنٹ کی وجہ سے شدید گرمی میں بھی بہترین بجلی بناتے ہیں۔",
    },
    pricePkr: 23500,
    compareAtPkr: 25200,
    rating: 4.9,
    reviewCount: 112,
    inStock: true,
    featured: true,
    badge: { en: "A-Grade Verified", ur: "تصدیق شدہ اے-گریڈ" },
    warranty: {
      en: "12 Yr Product · 30 Yr Linear Power Warranty",
      ur: "12 سال پروڈکٹ · 30 سال پاور وارنٹی",
    },
    capacityLabel: "590W · N-Type",
    powerKw: 0.59,
    images: [
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=75",
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Dual-glass bifacial gain adds up to 15% extra yield on white roofs",
        ur: "ڈبل گلاس بائی فیشل ٹیکنالوجی سے 15% تک اضافی پیداوار",
      },
      {
        en: "Superior -0.28%/°C thermal performance for Pakistani summers",
        ur: "پاکستان کی گرمی کے لیے موزوں بہترین تھرمل کارکردگی",
      },
    ],
    specs: [
      {
        label: { en: "Rated Power", ur: "پاور" },
        value: { en: "590 Wp", ur: "590 واٹ" },
      },
      {
        label: { en: "Cell Technology", ur: "سیل ٹیکنالوجی" },
        value: { en: "N-Type Bifacial Dual Glass", ur: "این ٹائپ بائی فیشل ڈبل گلاس" },
      },
      {
        label: { en: "Module Efficiency", ur: "کارکردگی" },
        value: { en: "22.8%", ur: "22.8%" },
      },
      {
        label: { en: "Price per Watt", ur: "قیمت فی واٹ" },
        value: { en: "~PKR 39.8 / W", ur: "تقریباً 39.8 روپے فی واٹ" },
      },
    ],
  },
  {
    id: "panel-jinko-585",
    slug: "jinko-tiger-neo-585w-n-type",
    category: "panels",
    brand: "JinkoSolar",
    name: {
      en: "Jinko Tiger Neo 585W N-Type Bifacial",
      ur: "جنکو ٹائیگر نیو 585 واٹ این ٹائپ بائی فیشل",
    },
    shortDescription: {
      en: "HOT 3.0 TOPCon cell architecture with ultra-low annual degradation.",
      ur: "ٹاپ کون سیل ٹیکنالوجی اور انتہائی کم سالانہ کمی کے ساتھ۔",
    },
    description: {
      en: "One of Pakistan's most trusted Tier-1 modules. Jinko Tiger Neo 585W delivers strong low-light generation during winter fog and smog in Lahore, Rawalpindi, and Islamabad.",
      ur: "پاکستان کے سب سے قابل اعتماد ٹیر-1 سولر پینلز میں سے ایک۔ سردیوں کی دھند اور کم دھوپ میں بھی نمایاں کارکردگی۔",
    },
    pricePkr: 22900,
    rating: 4.8,
    reviewCount: 94,
    inStock: true,
    warranty: {
      en: "12 Yr Product · 30 Yr Linear Power Warranty",
      ur: "12 سال پروڈکٹ · 30 سال پاور وارنٹی",
    },
    capacityLabel: "585W · TOPCon",
    powerKw: 0.585,
    images: [
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "High low-light sensitivity for smoggy winter mornings",
        ur: "سردیوں کی دھند اور کم روشنی میں بہترین کارکردگی",
      },
      {
        en: "Original factory pallet supply with official verification document",
        ur: "اصلی فیکٹری سپلائی اور مکمل تصدیقی دستاویزات",
      },
    ],
    specs: [
      {
        label: { en: "Rated Power", ur: "پاور" },
        value: { en: "585 Wp", ur: "585 واٹ" },
      },
      {
        label: { en: "Efficiency", ur: "کارکردگی" },
        value: { en: "22.65%", ur: "22.65%" },
      },
      {
        label: { en: "Annual Degradation", ur: "سالانہ کمی" },
        value: { en: "0.40% / year", ur: "0.40% فی سال" },
      },
    ],
  },
  {
    id: "panel-canadian-610",
    slug: "canadian-solar-topbiku6-610w",
    category: "panels",
    brand: "Canadian Solar",
    name: {
      en: "Canadian Solar TOPBiKu6 610W Bifacial",
      ur: "کینیڈین سولر 610 واٹ بائی فیشل پینل",
    },
    shortDescription: {
      en: "High-wattage 610W N-Type module for maximizing output on compact urban roofs.",
      ur: "چھوٹی چھتوں پر زیادہ بجلی بنانے کے لیے 610 واٹ ہائی پاور پینل۔",
    },
    description: {
      en: "Ideal when roof area is limited and you want maximum kW per square foot. Engineered with reinforced dual-glass protection against hailstorms and heavy wind loads.",
      ur: "کم جگہ پر زیادہ کلو واٹ لگانے کے لیے بہترین۔ ژالہ باری اور تیز ہواؤں کے خلاف مضبوط ڈبل گلاس تحفظ۔",
    },
    pricePkr: 24800,
    rating: 4.9,
    reviewCount: 51,
    inStock: true,
    warranty: {
      en: "12 Yr Product · 30 Yr Linear Power",
      ur: "12 سال پروڈکٹ · 30 سال پاور وارنٹی",
    },
    capacityLabel: "610W · Dual Glass",
    powerKw: 0.61,
    images: [
      "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Fewer panels needed per kW — reduces mounting structure cost",
        ur: "فی کلو واٹ کم پینلز درکار، اسٹرکچر کے خرچ میں بچت",
      },
      {
        en: "Certified hail and 5,400 Pa front-load resistance",
        ur: "ژالہ باری اور شدید موسمی دباؤ کے خلاف سرٹیفائیڈ",
      },
    ],
    specs: [
      {
        label: { en: "Rated Power", ur: "پاور" },
        value: { en: "610 Wp", ur: "610 واٹ" },
      },
      {
        label: { en: "Efficiency", ur: "کارکردگی" },
        value: { en: "22.6%", ur: "22.6%" },
      },
      {
        label: { en: "Frame", ur: "فریم" },
        value: { en: "Anodized Aluminum", ur: "اینوڈائزڈ ایلومینیم" },
      },
    ],
  },
  {
    id: "inv-inverex-8kw",
    slug: "inverex-nitrox-8kw-hybrid-ip65",
    category: "inverters",
    brand: "Inverex",
    name: {
      en: "Inverex Nitrox 8kW Hybrid IP65 Inverter",
      ur: "انوریکس نائٹروکس 8 کلو واٹ ہائبرڈ IP65 انورٹر",
    },
    shortDescription: {
      en: "Dust- & water-resistant IP65 single-phase hybrid with smart load port & Wi-Fi.",
      ur: "دھول اور پانی سے محفوظ IP65 ہائبرڈ انورٹر، اسمارٹ لوڈ اور وائی فائی کے ساتھ۔",
    },
    description: {
      en: "Pakistan's favorite single-phase hybrid workhorse. Supports dual high-current MPPTs for modern 585W+ bifacial panels, seamless lithium BMS communication, generator integration, and smart heavy/light load splitting.",
      ur: "پاکستان کا مقبول ترین سنگل فیز ہائبرڈ انورٹر۔ جدید 585+ واٹ بائی فیشل پینلز، لیتھیم بیٹری بی ایم ایس اور ہیوی/لائٹ لوڈ علیحدگی کی مکمل سپورٹ۔",
    },
    pricePkr: 345000,
    compareAtPkr: 368000,
    rating: 4.9,
    reviewCount: 73,
    inStock: true,
    featured: true,
    badge: { en: "IP65 Rated", ur: "IP65 واٹر پروف" },
    warranty: {
      en: "5 Year Official Pakistan Service Center Warranty",
      ur: "5 سال آفیشل پاکستان سروس سینٹر وارنٹی",
    },
    capacityLabel: "8 kW · Single Phase",
    powerKw: 8,
    images: [
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Max PV input 10,400W with dual independent MPPT trackers",
        ur: "ڈوئل ایم پی پی ٹی کے ساتھ 10,400 واٹ تک سولر ان پٹ",
      },
      {
        en: "Dedicated Smart Load output automatically protects batteries",
        ur: "بیٹری کے تحفظ کے لیے اسمارٹ لوڈ آؤٹ پٹ",
      },
    ],
    specs: [
      {
        label: { en: "AC Output", ur: "اے سی آؤٹ پٹ" },
        value: { en: "8,000 W", ur: "8,000 واٹ" },
      },
      {
        label: { en: "Protection", ur: "حفاظتی درجہ" },
        value: { en: "IP65 (Outdoor Safe)", ur: "IP65 (آؤٹ ڈور محفوظ)" },
      },
      {
        label: { en: "Battery Voltage", ur: "بیٹری وولٹیج" },
        value: { en: "48V Lithium / Lead-Acid", ur: "48 وولٹ لیتھیم / ٹیوبلر" },
      },
    ],
  },
  {
    id: "inv-goodwe-6kw",
    slug: "goodwe-es-g2-6kw-hybrid",
    category: "inverters",
    brand: "GoodWe",
    name: {
      en: "GoodWe ES G2 6kW Smart Hybrid Inverter",
      ur: "گڈوی ES G2 — 6 کلو واٹ اسمارٹ ہائبرڈ انورٹر",
    },
    shortDescription: {
      en: "Whisper-quiet fanless convection cooling with <10ms UPS switchover.",
      ur: "خاموش فین لیس کولنگ اور 10 ملی سیکنڈ سے کم یو پی ایس سوئچنگ۔",
    },
    description: {
      en: "Engineered for quiet indoor or shaded outdoor mounting with zero noisy fans. Pairs effortlessly with Pylontech, Narada, and GoodWe Lynx lithium storage via CAN/RS485 BMS.",
      ur: "بغیر شور والے فین لیس ڈیزائن کے ساتھ گھر کے اندر یا باہر نصب کرنے کے لیے بہترین۔ لیتھیم بیٹریوں کے ساتھ مکمل ہم آہنگی۔",
    },
    pricePkr: 295000,
    rating: 4.8,
    reviewCount: 39,
    inStock: true,
    warranty: {
      en: "5 Year Official Warranty",
      ur: "5 سال آفیشل وارنٹی",
    },
    capacityLabel: "6 kW · Fanless IP65",
    powerKw: 6,
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Silent fanless heatsink cooling reduces dust ingress",
        ur: "خاموش فین لیس کولنگ جو دھول سے محفوظ رکھتی ہے",
      },
      {
        en: "150% PV oversizing support for overcast days",
        ur: "ابر آلود دنوں کے لیے 150% پی وی اوور سائزنگ سپورٹ",
      },
    ],
    specs: [
      {
        label: { en: "Rated Output", ur: "آؤٹ پٹ" },
        value: { en: "6,000 W", ur: "6,000 واٹ" },
      },
      {
        label: { en: "Max Efficiency", ur: "زیادہ سے زیادہ کارکردگی" },
        value: { en: "97.6%", ur: "97.6%" },
      },
      {
        label: { en: "Monitoring", ur: "مانیٹرنگ" },
        value: { en: "SEMS Portal Wi-Fi App", ur: "وائی فائی موبائل ایپ" },
      },
    ],
  },
  {
    id: "inv-solis-15kw",
    slug: "solis-15kw-three-phase-ongrid",
    category: "inverters",
    brand: "Solis",
    name: {
      en: "Solis S5 15kW Three-Phase On-Grid Inverter",
      ur: "سولس S5 — 15 کلو واٹ تھری فیز آن گرڈ انورٹر",
    },
    shortDescription: {
      en: "98.6% max efficiency three-phase net-metering inverter with AFCI arc protection.",
      ur: "98.6% کارکردگی اور آرک فالٹ پروٹیکشن والا تھری فیز نیٹ میٹرنگ انورٹر۔",
    },
    description: {
      en: "Built for 10kW–18kW residential and commercial net metering across Pakistan. Features ultra-wide MPPT voltage window, built-in AFCI fire-safety detection, and SolisCloud analytics.",
      ur: "10 سے 18 کلو واٹ رہائشی اور کمرشل نیٹ میٹرنگ کے لیے تیار کردہ۔ آگ سے بچاؤ کے لیے AFCI تحفظ اور سولس کلاؤڈ مانیٹرنگ۔",
    },
    pricePkr: 268000,
    rating: 4.9,
    reviewCount: 44,
    inStock: true,
    warranty: {
      en: "5 Year Official Replacement Warranty",
      ur: "5 سال آفیشل وارنٹی",
    },
    capacityLabel: "15 kW · Three-Phase",
    powerKw: 15,
    images: [
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Integrated AFCI protection reduces DC arc fire risk",
        ur: "بلٹ ان AFCI تحفظ جو ڈی سی اسپارک کے خطرے کو کم کرتا ہے",
      },
      {
        en: "16A per string input fits latest 585W–620W bifacial panels",
        ur: "جدید 585 تا 620 واٹ بائی فیشل پینلز کے ساتھ مکمل مطابقت",
      },
    ],
    specs: [
      {
        label: { en: "Rated AC Power", ur: "اے سی پاور" },
        value: { en: "15 kW (3-Phase)", ur: "15 کلو واٹ (تھری فیز)" },
      },
      {
        label: { en: "Max Efficiency", ur: "کارکردگی" },
        value: { en: "98.6%", ur: "98.6%" },
      },
      {
        label: { en: "Ingress Protection", ur: "حفاظت" },
        value: { en: "IP66", ur: "IP66" },
      },
    ],
  },
  {
    id: "bat-pylontech-us5000",
    slug: "pylontech-us5000-48v-lithium",
    category: "batteries",
    brand: "Pylontech",
    name: {
      en: "Pylontech US5000 4.8kWh LiFePO4 Battery",
      ur: "پائلون ٹیک US5000 — 4.8 کلو واٹ آور لیتھیم بیٹری",
    },
    shortDescription: {
      en: "Global Tier-1 48V LiFePO4 module with 95% DoD & 6,000+ cycle life.",
      ur: "95% گہری ڈسچارج اور 6000+ سائیکلز والی عالمی معیار کی لیتھیم بیٹری۔",
    },
    description: {
      en: "Say goodbye to distilled water refills and 18-month tubular battery replacements. Pylontech US5000 offers modular parallel expansion up to 16 units and works seamlessly with Inverex, GoodWe, Solis, and Growatt inverters.",
      ur: "تیزاب والی بیٹریوں کے جھنجھٹ اور بار بار تبدیلی سے نجات۔ 16 بیٹریوں تک متوازی توسیع اور تمام بڑے ہائبرڈ انورٹرز کے ساتھ مکمل ہم آہنگی۔",
    },
    pricePkr: 265000,
    compareAtPkr: 282000,
    rating: 4.9,
    reviewCount: 58,
    inStock: true,
    featured: true,
    badge: { en: "6,000+ Cycles", ur: "6000+ سائیکلز" },
    warranty: {
      en: "7 Year Official Warranty (Extendable to 10 Yr)",
      ur: "7 سال آفیشل وارنٹی",
    },
    capacityLabel: "4.8 kWh · 48V 100Ah",
    images: [
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "4.56 kWh usable energy per module (95% Depth of Discharge)",
        ur: "فی ماڈیول 4.56 کلو واٹ آور قابلِ استعمال توانائی",
      },
      {
        en: "Zero maintenance, zero fumes — safe for indoor installation",
        ur: "بغیر دھواں اور مینٹیننس، گھر کے اندر لگانے کے لیے مکمل محفوظ",
      },
    ],
    specs: [
      {
        label: { en: "Nominal Capacity", ur: "گنجائش" },
        value: { en: "4.8 kWh (48V / 100Ah)", ur: "4.8 کلو واٹ آور (48V / 100Ah)" },
      },
      {
        label: { en: "Cycle Life", ur: "سائیکل لائف" },
        value: { en: ">6,000 cycles @ 25°C", ur: "6,000 سے زائد سائیکلز" },
      },
      {
        label: { en: "Communication", ur: "کمیونیکیشن" },
        value: { en: "RS485 / CAN BMS", ur: "RS485 / CAN بی ایم ایس" },
      },
    ],
  },
  {
    id: "bat-narada-5kwh",
    slug: "narada-5kwh-wall-lithium-battery",
    category: "batteries",
    brand: "Narada",
    name: {
      en: "Narada 5.12kWh 48V Wall-Mount Lithium",
      ur: "نرادا 5.12 کلو واٹ آور وال ماؤنٹ لیتھیم بیٹری",
    },
    shortDescription: {
      en: "Sleek wall-mounted 51.2V LiFePO4 energy pack with smart LCD & breaker.",
      ur: "اسمارٹ ایل سی ڈی اور بلٹ ان بریکر کے ساتھ وال ماؤنٹ لیتھیم بیٹری۔",
    },
    description: {
      en: "Space-saving wall-mount lithium battery designed for modern Pakistani utility rooms and garages. Features built-in DC breaker, real-time SOC display, and thermal protection.",
      ur: "کم جگہ گھیرنے والی جدید وال ماؤنٹ بیٹری۔ بلٹ ان ڈی سی بریکر اور لائیو اسکرین کے ساتھ۔",
    },
    pricePkr: 248000,
    rating: 4.8,
    reviewCount: 27,
    inStock: true,
    warranty: {
      en: "5 Year Official Warranty",
      ur: "5 سال آفیشل وارنٹی",
    },
    capacityLabel: "5.12 kWh · Wall-Mount",
    images: [
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Integrated LCD readout shows live voltage, current & cell health",
        ur: "لائیو وولٹیج اور بیٹری ہیلتھ دیکھنے کے لیے ایل سی ڈی اسکرین",
      },
    ],
    specs: [
      {
        label: { en: "Energy", ur: "توانائی" },
        value: { en: "5.12 kWh (51.2V 100Ah)", ur: "5.12 کلو واٹ آور" },
      },
      {
        label: { en: "Mounting", ur: "نصب کرنے کا انداز" },
        value: { en: "Wall-Mount Bracket Included", ur: "وال ماؤنٹ بریکٹ شامل" },
      },
    ],
  },
  {
    id: "acc-l2-structure",
    slug: "l2-galvanized-elevated-structure",
    category: "accessories",
    brand: "SmartSunPower",
    name: {
      en: "L2 Hot-Dip Galvanized 14-Gauge Structure (6 Panels)",
      ur: "L2 ہاٹ ڈپ گیلوانائزڈ 14 گیج اسٹرکچر (6 پینلز)",
    },
    shortDescription: {
      en: "Rust-proof 14-gauge hot-dip galvanized roof structure with SS-304 hardware.",
      ur: "زنگ سے محفوظ 14 گیج ہاٹ ڈپ گیلوانائزڈ فریم، SS-304 نٹ بولٹ کے ساتھ۔",
    },
    description: {
      en: "Precision-engineered for Pakistan's wind zones and monsoon rains. Supplied with rawal anchor bolts, waterproof chemical anchoring sealant, and stainless steel SS-304 nuts and bolts.",
      ur: "پاکستان کی تیز ہواؤں اور مون سون بارشوں کے لیے تیار کردہ۔ واٹر پروف سیلنٹ اور اسٹین لیس اسٹیل نٹ بولٹ شامل ہیں۔",
    },
    pricePkr: 58000,
    rating: 4.8,
    reviewCount: 36,
    inStock: true,
    warranty: {
      en: "10 Year Anti-Corrosion Guarantee",
      ur: "10 سال زنگ سے تحفظ کی گارنٹی",
    },
    capacityLabel: "14-Gauge · 6 Panels",
    images: [
      "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "14-gauge steel tested for 130 km/h gust loads",
        ur: "130 کلومیٹر فی گھنٹہ ہوا کے دباؤ کے لیے موزوں",
      },
      {
        en: "Includes SS-304 fasteners and waterproofing sealant",
        ur: "SS-304 نٹ بولٹ اور واٹر پروفنگ سیلنٹ شامل",
      },
    ],
    specs: [
      {
        label: { en: "Material", ur: "میٹریل" },
        value: { en: "14-Gauge Hot-Dip Galvanized", ur: "14 گیج ہاٹ ڈپ گیلوانائزڈ" },
      },
      {
        label: { en: "Capacity", ur: "گنجائش" },
        value: { en: "6 Solar Panels (Up to 650W each)", ur: "6 سولر پینلز" },
      },
    ],
  },
  {
    id: "acc-protection-db",
    slug: "smart-ac-dc-solar-protection-db",
    category: "accessories",
    brand: "SmartSunPower",
    name: {
      en: "Complete AC/DC Solar Protection DB Box",
      ur: "مکمل اے سی/ڈی سی سولر پروٹیکشن ڈی بی باکس",
    },
    shortDescription: {
      en: "Pre-wired IP65 enclosure with DC/AC SPDs, voltage protector & MCB breakers.",
      ur: "ڈی سی/اے سی ایس پی ڈی، وولٹیج پروٹیکٹر اور بریکرز کے ساتھ پری وائرڈ باکس۔",
    },
    description: {
      en: "Protect your expensive inverter from WAPDA surges and lightning spikes. Comes pre-assembled by SmartSunPower engineers with 1000V DC SPD, DC breakers, AC SPD, adjustable over/under voltage protector, and neat ferrule terminations.",
      ur: "اپنے قیمتی انورٹر کو واپڈا کے جھٹکوں اور آسمانی بجلی سے محفوظ رکھیں۔ انجینئرز کی جانب سے تیار شدہ مکمل سیفٹی باکس۔",
    },
    pricePkr: 34500,
    rating: 4.9,
    reviewCount: 41,
    inStock: true,
    warranty: {
      en: "2 Year Component Warranty",
      ur: "2 سال پرزہ جات وارنٹی",
    },
    capacityLabel: "Up to 15 kW Systems",
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=75",
    ],
    highlights: [
      {
        en: "Instant cut-off during grid voltage spikes or neutral faults",
        ur: "وولٹیج میں اتار چڑھاؤ پر فوری خودکار بندش",
      },
      {
        en: "Plug-and-play labeled DIN rail wiring saves installation time",
        ur: "لیبل شدہ وائرنگ جو انسٹالیشن کا وقت بچاتی ہے",
      },
    ],
    specs: [
      {
        label: { en: "DC Protection", ur: "ڈی سی پروٹیکشن" },
        value: { en: "1000V Type-II SPD + 2× DC Breakers", ur: "1000V ایس پی ڈی + 2 ڈی سی بریکر" },
      },
      {
        label: { en: "AC Protection", ur: "اے سی پروٹیکشن" },
        value: { en: "AC SPD + Smart VA Protector + MCB", ur: "اے سی ایس پی ڈی + وولٹیج پروٹیکٹر" },
      },
    ],
  },
]

export function getLocalized(text: LocalizedText, locale: AppLocale): string {
  return locale === "ur" ? text.ur : text.en
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug)
}

export function getProductsByCategory(
  category: ProductCategorySlug
): Product[] {
  return PRODUCTS.filter((p) => p.category === category)
}
