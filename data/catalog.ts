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
  descriptionMarkdown?: LocalizedText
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
    name: { en: "Solar Packages", ur: "مکمل سولر پیکجز" },
    description: {
      en: "Installed 5kW to 15kW hybrid and on-grid systems with net metering.",
      ur: "انسٹالیشن اور نیٹ میٹرنگ کے ساتھ 5 تا 15 کلو واٹ مکمل سولر سسٹمز۔",
    },
    image: "/images/prod-pkg-10kw-hybrid-lithium.png",
  },
  {
    slug: "panels",
    name: { en: "Solar Panels", ur: "سولر پینلز" },
    description: {
      en: "Original A-grade N-Type bifacial modules built for Pakistani summer heat.",
      ur: "پاکستان کی شدید گرمی میں بہتر کارکردگی دینے والے این ٹائپ بائی فیشل پینلز۔",
    },
    image: "/images/prod-panel-longi.png",
  },
  {
    slug: "inverters",
    name: { en: "Inverters", ur: "سولر انورٹرز" },
    description: {
      en: "Fox ESS, Sungrow, Solis, GoodWe, and Inverex hybrid and three-phase on-grid inverters.",
      ur: "فاکس، سنگرو، سولس، گڈوی اور انوریکس کے ہائبرڈ اور تھری فیز آن گرڈ انورٹرز۔",
    },
    image: "/images/live/sungrow-10kw-hybrid.webp",
  },
  {
    slug: "batteries",
    name: { en: "Lithium Batteries", ur: "لیتھیم بیٹریاں" },
    description: {
      en: "Fox ESS high-voltage, Pylontech, and GoodWe LiFePO4 batteries rated for 6,000+ cycles.",
      ur: "فاکس، پائلون ٹیک اور گڈوی کی 6,000+ سائیکلز والی لیتھیم بیٹریاں۔",
    },
    image: "/images/live/fox-ep11-battery.webp",
  },
  {
    slug: "accessories",
    name: { en: "Mounting & Protection", ur: "اسٹرکچر اور پروٹیکشن" },
    description: {
      en: "Hot-dip galvanized framing, AC/DC surge protection boxes, and earthing.",
      ur: "ہاٹ ڈپ گیلوانائزڈ فریم، اے سی/ڈی سی پروٹیکشن باکس اور ارتھنگ۔",
    },
    image: "/images/prod-protection-db.png",
  },
]

export const PRODUCTS: Product[] = [
  {
    id: "pkg-5kw-hybrid",
    slug: "5kw-hybrid-home-solar-package",
    category: "packages",
    brand: "LONGi · GoodWe",
    name: {
      en: "5kW Hybrid Home Solar Package",
      ur: "5 کلو واٹ ہائبرڈ ہوم سولر پیکج",
    },
    shortDescription: {
      en: "Runs 1 to 2 inverter ACs, fridge, lights, and fans with battery backup.",
      ur: "1 تا 2 انورٹر اے سی، فریج، لائٹس اور پنکھوں کے لیے مکمل ہائبرڈ سسٹم۔",
    },
    description: {
      en: "Sized for 5 to 10 Marla homes dealing with high electricity bills and daytime outages. Includes 9x LONGi 590W N-Type bifacial panels, a 6kW IP65 hybrid inverter, galvanized L2 mounting frame, AC/DC protection box, dual copper earthing, and full installation.",
      ur: "5 سے 10 مرلہ گھروں کے لیے موزوں جہاں بجلی کے زیادہ بل اور لوڈشیڈنگ دونوں کا سامنا ہو۔ اس پیکج میں 9 عدد 590 واٹ این ٹائپ بائی فیشل پینلز، 6 کلو واٹ IP65 ہائبرڈ انورٹر، گیلوانائزڈ اسٹرکچر، پروٹیکشن باکس، ڈبل کاپر ارتھنگ اور مکمل انسٹالیشن شامل ہے۔",
    },
    pricePkr: 895000,
    compareAtPkr: 960000,
    rating: 4.9,
    reviewCount: 48,
    inStock: true,
    featured: true,
    badge: { en: "Popular", ur: "مقبول" },
    warranty: {
      en: "25 Yr Panel · 5 Yr Inverter · 1 Yr Installation",
      ur: "25 سال پینل · 5 سال انورٹر · 1 سال انسٹالیشن وارنٹی",
    },
    capacityLabel: "5 kW · Hybrid",
    powerKw: 5,
    images: [
      "/images/prod-pkg-5kw-hybrid.png",
      "/images/prod-inverter-goodwe.png",
      "/images/prod-panel-longi.png",
      "/images/prod-protection-db.png",
    ],
    highlights: [
      {
        en: "Averages 550 to 650 units per month across Islamabad, Punjab, and Karachi",
        ur: "اسلام آباد، پنجاب اور کراچی میں اوسطاً 550 تا 650 یونٹس ماہانہ پیداوار",
      },
      {
        en: "Sub-10ms UPS transfer keeps Wi-Fi routers and computers running during outages",
        ur: "10 ملی سیکنڈ سے کم سوئچ اوور، وائی فائی اور کمپیوٹر بند نہیں ہوتے",
      },
      {
        en: "Includes AC/DC surge protection DB and twin copper earthing bores",
        ur: "مکمل اے سی/ڈی سی سرج پروٹیکشن باکس اور ڈبل کاپر ارتھنگ شامل",
      },
    ],
    specs: [
      {
        label: { en: "Monthly Generation", ur: "ماہانہ پیداوار" },
        value: { en: "550 to 650 kWh", ur: "550 تا 650 یونٹس" },
      },
      {
        label: { en: "Solar Panels", ur: "سولر پینلز" },
        value: { en: "9 x 590W N-Type Bifacial", ur: "9 x 590 واٹ این ٹائپ بائی فیشل" },
      },
      {
        label: { en: "Inverter", ur: "انورٹر" },
        value: { en: "6kW IP65 Hybrid (Dual MPPT)", ur: "6 کلو واٹ IP65 ہائبرڈ" },
      },
      {
        label: { en: "Net Metering", ur: "نیٹ میٹرنگ" },
        value: { en: "IESCO / LESCO / KE Ready", ur: "آئیسکو / لیسکو / کے الیکٹرک" },
      },
      {
        label: { en: "Estimated Payback", ur: "تخمینی واپسی" },
        value: { en: "2.4 to 2.8 Years", ur: "2.4 تا 2.8 سال" },
      },
    ],
  },
  {
    id: "pkg-10kw-ongrid",
    slug: "10kw-ongrid-net-metering-package",
    category: "packages",
    brand: "JinkoSolar · Solis",
    name: {
      en: "10kW On-Grid Net Metering Package",
      ur: "10 کلو واٹ آن گرڈ نیٹ میٹرنگ پیکج",
    },
    shortDescription: {
      en: "Fastest payback system for 10 Marla and 1 Kanal homes targeting zero monthly bills.",
      ur: "10 مرلہ اور 1 کنال گھروں میں بجلی بل کم ترین سطح پر لانے والا سسٹم۔",
    },
    description: {
      en: "Designed for homes with reliable grid supply looking for maximum savings through green-meter export. Includes 17x Jinko 585W N-Type bifacial panels, a 10kW/15kW three-phase on-grid inverter, hot-dip galvanized structure, 6mm XLPO DC cabling, AC/DC protection, earthing, and full net-metering filing.",
      ur: "ان گھروں کے لیے جہاں لوڈشیڈنگ کم ہو اور مقصد گرین میٹر کے ذریعے زیادہ سے زیادہ بچت ہو۔ 17 عدد 585 واٹ این ٹائپ پینلز، تھری فیز آن گرڈ انورٹر، گیلوانائزڈ فریم، ڈی سی کیبلنگ اور مکمل نیٹ میٹرنگ فائلنگ شامل ہے۔",
    },
    pricePkr: 1280000,
    compareAtPkr: 1380000,
    rating: 4.9,
    reviewCount: 64,
    inStock: true,
    featured: true,
    badge: { en: "Best Value", ur: "بہترین بچت" },
    warranty: {
      en: "25 Yr Panel · 5 Yr Inverter · Green Meter Filing",
      ur: "25 سال پینل · 5 سال انورٹر · گرین میٹر فائلنگ",
    },
    capacityLabel: "10 kW · On-Grid",
    powerKw: 10,
    images: [
      "/images/prod-pkg-10kw-ongrid.png",
      "/images/prod-inverter-solis.png",
      "/images/prod-panel-jinko.png",
      "/images/prod-protection-db.png",
    ],
    highlights: [
      {
        en: "Produces 1,150 to 1,350 units per month with smartphone generation tracking",
        ur: "ماہانہ 1,150 تا 1,350 یونٹس پیداوار اور موبائل ایپ مانیٹرنگ",
      },
      {
        en: "Complete DISCO green-meter paperwork, SLD diagram, and inspection coordination",
        ur: "نیٹ میٹرنگ درخواست، سنگل لائن ڈایاگرام اور معائنہ کی مکمل سہولت",
      },
      {
        en: "Typical payback under 2 years at current Pakistani residential electricity slabs",
        ur: "موجودہ بجلی نرخوں پر عموماً 2 سال سے کم میں لاگت پوری",
      },
    ],
    specs: [
      {
        label: { en: "Monthly Generation", ur: "ماہانہ پیداوار" },
        value: { en: "1,150 to 1,350 kWh", ur: "1,150 تا 1,350 یونٹس" },
      },
      {
        label: { en: "Solar Panels", ur: "سولر پینلز" },
        value: { en: "17 x 585W N-Type Bifacial", ur: "17 x 585 واٹ این ٹائپ" },
      },
      {
        label: { en: "Inverter", ur: "انورٹر" },
        value: { en: "10kW Three-Phase On-Grid", ur: "10 کلو واٹ تھری فیز آن گرڈ" },
      },
      {
        label: { en: "Installation Time", ur: "انسٹالیشن وقت" },
        value: { en: "2 to 3 Working Days", ur: "2 تا 3 کاروباری دن" },
      },
    ],
  },
  {
    id: "pkg-10kw-hybrid-lithium",
    slug: "10kw-hybrid-lithium-package",
    category: "packages",
    brand: "Canadian Solar · Inverex",
    name: {
      en: "10kW Hybrid + 10kWh Lithium System",
      ur: "10 کلو واٹ ہائبرڈ + 10 کلو واٹ آور لیتھیم سسٹم",
    },
    shortDescription: {
      en: "Net metering plus whole-home night backup with 10kWh LiFePO4 lithium storage.",
      ur: "نیٹ میٹرنگ اور رات بھر بیک اپ کے لیے 10 کلو واٹ آور لیتھیم بیٹری پیکج۔",
    },
    description: {
      en: "Built for 1 Kanal residences in DHA, Bahria Town, and major city sectors. Pairs 18x Tier-1 bifacial panels with a high-output IP65 hybrid inverter and 10kWh LiFePO4 lithium storage so ACs and household loads stay uninterrupted during blackouts and peak tariff hours.",
      ur: "ڈی ایچ اے، بحریہ ٹاؤن اور بڑے گھروں کے لیے مکمل پیکج۔ 18 عدد ٹیر-1 بائی فیشل پینلز، IP65 ہائبرڈ انورٹر اور 10 کلو واٹ آور لیتھیم بیٹری کے ساتھ لوڈشیڈنگ اور پیک آورز میں بلا تعطل بجلی۔",
    },
    pricePkr: 1890000,
    compareAtPkr: 2040000,
    rating: 5.0,
    reviewCount: 31,
    inStock: true,
    featured: true,
    badge: { en: "Full Backup", ur: "مکمل بیک اپ" },
    warranty: {
      en: "25 Yr Panel · 5 Yr Inverter · 7 Yr Lithium",
      ur: "25 سال پینل · 5 سال انورٹر · 7 سال لیتھیم وارنٹی",
    },
    capacityLabel: "10 kW + 10 kWh",
    powerKw: 10,
    images: [
      "/images/prod-pkg-10kw-hybrid-lithium.png",
      "/images/prod-battery-lynx.png",
      "/images/prod-inverter-inverex.png",
      "/images/prod-panel-canadian.png",
    ],
    highlights: [
      {
        en: "Discharges stored solar power during expensive 6 PM to 10 PM peak WAPDA hours",
        ur: "شام 6 تا 10 بجے مہنگے پیک آورز میں بیٹری سے بجلی کی فراہمی",
      },
      {
        en: "Runs up to 4 inverter ACs simultaneously during daytime generation",
        ur: "دن کے وقت بیک وقت 4 انورٹر اے سی چلانے کی گنجائش",
      },
    ],
    specs: [
      {
        label: { en: "Battery Storage", ur: "بیٹری اسٹوریج" },
        value: { en: "10 kWh LiFePO4 (6,000+ cycles)", ur: "10 کلو واٹ آور لیتھیم" },
      },
      {
        label: { en: "Monthly Generation", ur: "ماہانہ پیداوار" },
        value: { en: "1,200 to 1,400 kWh", ur: "1,200 تا 1,400 یونٹس" },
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
    brand: "LONGi · GoodWe",
    name: {
      en: "15kW Three-Phase Hybrid Package",
      ur: "15 کلو واٹ تھری فیز ہائبرڈ پیکج",
    },
    shortDescription: {
      en: "High-capacity system for large homes, clinics, offices, and farmhouses.",
      ur: "بڑے گھروں، کلینکس، دفاتر اور فارم ہاؤسز کے لیے ہیوی ڈیوٹی سولر سسٹم۔",
    },
    description: {
      en: "Engineered for properties consuming 1,600 to 2,000+ units per month. Supplied with 26x Tier-1 590W N-Type bifacial panels, a 15kW three-phase hybrid inverter, wind-rated galvanized framing, AC/DC safety protection, and complete green-meter documentation.",
      ur: "ماہانہ 1600 سے 2000+ یونٹس استعمال کرنے والے گھروں اور دفاتر کے لیے۔ 26 عدد 590 واٹ پینلز، 15 کلو واٹ تھری فیز ہائبرڈ انورٹر، مضبوط گیلوانائزڈ فریم اور نیٹ میٹرنگ فائلنگ شامل ہے۔",
    },
    pricePkr: 2450000,
    rating: 4.9,
    reviewCount: 19,
    inStock: true,
    warranty: {
      en: "25 Yr Panel · 5 Yr Inverter · Dedicated Site Support",
      ur: "25 سال پینل · 5 سال انورٹر · مخصوص انجینئرنگ سپورٹ",
    },
    capacityLabel: "15 kW · Three-Phase",
    powerKw: 15,
    images: [
      "/images/prod-pkg-15kw-commercial.png",
      "/images/prod-panel-longi.png",
      "/images/prod-protection-db.png",
    ],
    highlights: [
      {
        en: "Generates 1,750 to 2,050 units monthly with balanced three-phase export",
        ur: "تھری فیز لوڈ بیلنسنگ کے ساتھ ماہانہ 1,750 تا 2,050 یونٹس پیداوار",
      },
      {
        en: "Available with elevated steel roof shed to keep terrace space shaded and usable",
        ur: "چھت کے استعمال کے لیے ایلیویٹڈ شیڈ اسٹرکچر کا انتخاب دستیاب",
      },
    ],
    specs: [
      {
        label: { en: "Monthly Generation", ur: "ماہانہ پیداوار" },
        value: { en: "1,750 to 2,050 kWh", ur: "1,750 تا 2,050 یونٹس" },
      },
      {
        label: { en: "Solar Panels", ur: "سولر پینلز" },
        value: { en: "26 x 590W N-Type Bifacial", ur: "26 x 590 واٹ این ٹائپ" },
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
      ur: "لونگی ہائی مو 7 (590 واٹ این ٹائپ بائی فیشل)",
    },
    shortDescription: {
      en: "Barcode-verified A-grade HPDC dual-glass module rated at 22.8% efficiency.",
      ur: "بارکوڈ تصدیق شدہ اے-گریڈ ڈبل گلاس پینل، 22.8% کارکردگی۔",
    },
    description: {
      en: "Supplied with verifiable factory serial sheets so you can confirm authenticity before installation. Its low -0.28%/°C temperature coefficient keeps output steady during 45°C summer afternoons across Karachi, Lahore, and Islamabad.",
      ur: "فیکٹری سیریل شیٹ اور بارکوڈ تصدیق کے ساتھ دستیاب۔ کم درجہ حرارت کوایفیشنٹ (-0.28%/°C) کی وجہ سے 45 ڈگری گرمی میں بھی مستحکم بجلی پیدا کرتا ہے۔",
    },
    pricePkr: 23500,
    compareAtPkr: 25200,
    rating: 4.9,
    reviewCount: 112,
    inStock: true,
    featured: true,
    badge: { en: "A-Grade", ur: "اے-گریڈ" },
    warranty: {
      en: "12 Yr Product · 30 Yr Linear Power Warranty",
      ur: "12 سال پروڈکٹ · 30 سال پاور وارنٹی",
    },
    capacityLabel: "590W · N-Type",
    powerKw: 0.59,
    images: ["/images/prod-panel-longi.png", "/images/scene-rooftop-install.jpg"],
    highlights: [
      {
        en: "Rear-side bifacial glass captures reflected light for up to 15% extra yield",
        ur: "ڈبل گلاس بائی فیشل ٹیکنالوجی سے 15% تک اضافی پیداوار",
      },
      {
        en: "-0.28%/°C thermal coefficient engineered for hot Pakistani rooftops",
        ur: "پاکستان کی گرمی کے لیے موزوں بہتر تھرمل کارکردگی",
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
        value: { en: "PKR 39.8 / W", ur: "39.8 روپے فی واٹ" },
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
      en: "TOPCon dual-glass solar module with low annual degradation and strong low-light output.",
      ur: "ٹاپ کون ڈبل گلاس پینل، کم سالانہ کمی اور کم دھوپ میں بہتر پیداوار۔",
    },
    description: {
      en: "A proven Tier-1 module across Pakistani residential and commercial roofs. Performs reliably during hazy winter mornings in Lahore, Rawalpindi, and Islamabad, backed by verifiable pallet serial numbers.",
      ur: "پاکستان کے گھروں اور کمرشل عمارتوں میں آزمایا ہوا ٹیر-1 پینل۔ سردیوں کی دھند اور کم دھوپ میں بھی قابل اعتماد پیداوار، فیکٹری بارکوڈ تصدیق کے ساتھ۔",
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
    images: ["/images/prod-panel-jinko.png", "/images/scene-rooftop-install.jpg"],
    highlights: [
      {
        en: "High low-light response during winter fog and early mornings",
        ur: "سردیوں کی دھند اور صبح کے وقت بہتر پیداوار",
      },
      {
        en: "Supplied from sealed factory pallets with barcode verification",
        ur: "سیل بند فیکٹری پیلٹس اور بارکوڈ تصدیق کے ساتھ فراہمی",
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
      en: "High-wattage 610W N-Type dual-glass module for compact urban rooftops.",
      ur: "کم جگہ والی چھتوں پر زیادہ کلو واٹ کے لیے 610 واٹ بائی فیشل پینل۔",
    },
    description: {
      en: "Ideal when roof area is tight and you want higher output per panel. Reinforced dual-glass construction resists hail impact and coastal or monsoon wind loads.",
      ur: "کم جگہ پر زیادہ بجلی بنانے کے لیے موزوں۔ ژالہ باری اور تیز ہواؤں کے خلاف مضبوط ڈبل گلاس تحفظ۔",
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
    images: ["/images/prod-panel-canadian.png", "/images/scene-rooftop-install.jpg"],
    highlights: [
      {
        en: "Fewer panels per kW lowers mounting steel and footprint requirements",
        ur: "فی کلو واٹ کم پینلز درکار، اسٹرکچر کے خرچ میں کمی",
      },
      {
        en: "Rated for 5,400 Pa front load and hail impact durability",
        ur: "ژالہ باری اور شدید موسمی دباؤ کے لیے سرٹیفائیڈ",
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
    id: "inv-fox-10kw-ongrid",
    slug: "fox-10kw-on-grid-solar-inverter",
    category: "inverters",
    brand: "Fox ESS",
    name: {
      en: "Fox ESS 10kW Three-Phase On-Grid Inverter",
      ur: "فاکس 10 کلو واٹ تھری فیز آن گرڈ انورٹر",
    },
    shortDescription: {
      en: "High-efficiency three-phase grid-tied inverter built for net-metering homes and offices in Pakistan.",
      ur: "پاکستان میں گھریلو اور کمرشل نیٹ میٹرنگ کے لیے اعلیٰ کارکردگی والا تھری فیز آن گرڈ انورٹر۔",
    },
    description: {
      en: "One of our best-selling residential and commercial net-metering inverters across Bahria Town Karachi and Islamabad. Features dual MPPT trackers, wide startup voltage, IP65 outdoor enclosure, and FoxCloud smartphone monitoring.",
      ur: "بحریہ ٹاؤن کراچی اور اسلام آباد میں نیٹ میٹرنگ کے لیے مقبول ترین تھری فیز انورٹر۔ ڈبل ایم پی پی ٹی ٹریکرز، IP65 محفوظ باڈی اور موبائل ایپ مانیٹرنگ کے ساتھ۔",
    },
    pricePkr: 168000,
    rating: 4.9,
    reviewCount: 27,
    inStock: true,
    featured: true,
    badge: { en: "Popular", ur: "مقبول انتخاب" },
    warranty: {
      en: "5 Year Official Pakistan Warranty",
      ur: "5 سال آفیشل پاکستان وارنٹی",
    },
    capacityLabel: "10 kW · 3-Phase On-Grid",
    powerKw: 10,
    images: [
      "/images/live/fox-10kw-ongrid.webp",
      "/images/live/fox-15kw-ongrid.webp",
    ],
    highlights: [
      {
        en: "Up to 98.6% conversion efficiency with low start-up voltage for early morning yield",
        ur: "98.6% تک کارکردگی اور صبح جلدی اسٹارٹ ہونے والا کم وولٹیج ڈیزائن",
      },
      {
        en: "IP65 sealed chassis engineered for coastal Karachi humidity and summer dust",
        ur: "کراچی کی نمی اور گرمی کی گرد کے لیے IP65 محفوظ باڈی",
      },
    ],
    specs: [
      {
        label: { en: "Rated AC Output", ur: "اے سی آؤٹ پٹ" },
        value: { en: "10,000 W (3-Phase)", ur: "10,000 واٹ (تھری فیز)" },
      },
      {
        label: { en: "Enclosure Rating", ur: "حفاظتی درجہ" },
        value: { en: "IP65 Outdoor Ready", ur: "IP65 آؤٹ ڈور محفوظ" },
      },
      {
        label: { en: "Monitoring", ur: "مانیٹرنگ" },
        value: { en: "FoxCloud Wi-Fi App", ur: "FoxCloud وائی فائی ایپ" },
      },
    ],
  },
  {
    id: "inv-fox-4-6kw-hybrid",
    slug: "fox-4-6kw-hybrid-solar-inverter",
    category: "inverters",
    brand: "Fox ESS",
    name: {
      en: "Fox ESS 4.6kW Hybrid Solar Inverter",
      ur: "فاکس 4.6 کلو واٹ ہائبرڈ سولر انورٹر",
    },
    shortDescription: {
      en: "Compact single-phase hybrid inverter pairing seamlessly with Fox ESS EP5 high-voltage lithium storage.",
      ur: "فاکس EP5 لیتھیم بیٹری کے ساتھ مکمل ہم آہنگی رکھنے والا سنگل فیز ہائبرڈ انورٹر۔",
    },
    description: {
      en: "Built for 5 to 8 Marla Pakistani residences looking for clean hybrid backup and high charge/discharge efficiency. Supports high-voltage lithium expansion, sub-10ms EPS backup transfer, and remote monitoring.",
      ur: "5 سے 8 مرلہ گھروں کے لیے جدید سنگل فیز ہائبرڈ انورٹر۔ تیز چارجنگ، ہائی وولٹیج لیتھیم سپورٹ اور فوری بیک اپ سوئچنگ کے ساتھ۔",
    },
    pricePkr: 161000,
    rating: 4.8,
    reviewCount: 16,
    inStock: true,
    warranty: {
      en: "5 Year Official Warranty",
      ur: "5 سال آفیشل وارنٹی",
    },
    capacityLabel: "4.6 kW · Hybrid",
    powerKw: 4.6,
    images: ["/images/live/fox-4-6kw-hybrid.webp"],
    highlights: [
      {
        en: "High-voltage battery architecture delivers lower conversion losses than low-voltage setups",
        ur: "ہائی وولٹیج بیٹری ڈیزائن کے باعث کم توانائی ضائع اور زیادہ کارکردگی",
      },
      {
        en: "IP65 fanless enclosure for silent residential corridor mounting",
        ur: "بغیر شور IP65 باڈی، گھر کے اندر یا باہر لگانے کے لیے موزوں",
      },
    ],
    specs: [
      {
        label: { en: "Rated Output", ur: "آؤٹ پٹ" },
        value: { en: "4,600 W (1-Phase)", ur: "4,600 واٹ (سنگل فیز)" },
      },
      {
        label: { en: "Battery Support", ur: "بیٹری سپورٹ" },
        value: { en: "Fox ESS HV Lithium", ur: "فاکس ہائی وولٹیج لیتھیم" },
      },
      {
        label: { en: "Protection", ur: "تحفظ" },
        value: { en: "IP65 Rated", ur: "IP65 محفوظ" },
      },
    ],
  },
  {
    id: "inv-sungrow-10kw-hybrid",
    slug: "sungrow-sh10rt-20-10kw-3phase-hybrid",
    category: "inverters",
    brand: "Sungrow",
    name: {
      en: "Sungrow SH10RT-20 10kW 3-Phase Hybrid Inverter",
      ur: "سنگرو SH10RT-20 (10 کلو واٹ تھری فیز ہائبرڈ انورٹر)",
    },
    shortDescription: {
      en: "Flagship three-phase hybrid inverter with 100% unbalanced load output and seamless blackout transfer.",
      ur: "تھری فیز ان بیلنسڈ لوڈ سپورٹ اور فوری بیک اپ کے ساتھ جدید سنگرو ہائبرڈ انورٹر۔",
    },
    description: {
      en: "Sungrow's SH10RT-20 is engineered for premium 1 Kanal homes and commercial offices demanding true three-phase backup, high-voltage battery efficiency, and iSolarCloud live energy analytics.",
      ur: "بڑے گھروں اور دفاتر کے لیے سنگرو کا جدید ترین تھری فیز ہائبرڈ انورٹر۔ 100% ان بیلنسڈ لوڈ، ہائی وولٹیج بیٹری سپورٹ اور iSolarCloud مانیٹرنگ کے ساتھ۔",
    },
    pricePkr: 880000,
    rating: 5.0,
    reviewCount: 21,
    inStock: true,
    featured: true,
    badge: { en: "Flagship", ur: "پریمیم" },
    warranty: {
      en: "5 Year Official Sungrow Warranty",
      ur: "5 سال آفیشل سنگرو وارنٹی",
    },
    capacityLabel: "10 kW · 3-Phase Hybrid",
    powerKw: 10,
    images: [
      "/images/live/sungrow-10kw-hybrid.webp",
      "/images/live/sungrow-wifi-dongle.webp",
    ],
    highlights: [
      {
        en: "100% unbalanced three-phase backup output handles heavy single-phase ACs cleanly",
        ur: "تھری فیز ان بیلنسڈ لوڈ پر بھی سنگل فیز اے سی آسانی سے چلاتا ہے",
      },
      {
        en: "Seamless sub-10ms switchover keeps servers, routers, and appliances online",
        ur: "10 ملی سیکنڈ سے کم سوئچ اوور، حساس آلات بند نہیں ہوتے",
      },
    ],
    specs: [
      {
        label: { en: "Rated AC Power", ur: "اے سی پاور" },
        value: { en: "10 kW (3-Phase Hybrid)", ur: "10 کلو واٹ (تھری فیز ہائبرڈ)" },
      },
      {
        label: { en: "Max Efficiency", ur: "کارکردگی" },
        value: { en: "98.4%", ur: "98.4%" },
      },
      {
        label: { en: "Monitoring", ur: "مانیٹرنگ" },
        value: { en: "iSolarCloud Wi-Fi / LAN", ur: "iSolarCloud ایپ" },
      },
    ],
  },
  {
    id: "inv-sungrow-10kw-ongrid",
    slug: "sungrow-10kw-on-grid-solar-inverter",
    category: "inverters",
    brand: "Sungrow",
    name: {
      en: "Sungrow SG10RT 10kW Three-Phase On-Grid Inverter",
      ur: "سنگرو SG10RT (10 کلو واٹ تھری فیز آن گرڈ انورٹر)",
    },
    shortDescription: {
      en: "World-class string inverter with built-in PID recovery, AFCI safety, and 98.5% efficiency.",
      ur: "بلٹ ان PID ریکوری، AFCI سیفٹی اور 98.5% کارکردگی والا تھری فیز آن گرڈ انورٹر۔",
    },
    description: {
      en: "Engineered for high-yield residential and commercial net metering across Pakistan. Pairs cleanly with 585W to 610W N-Type bifacial panels and includes smart IV-curve scanning through iSolarCloud.",
      ur: "پاکستان میں رہائشی اور کمرشل نیٹ میٹرنگ کے لیے عالمی معیار کا انورٹر۔ 585 تا 610 واٹ بائی فیشل پینلز کے ساتھ مکمل مطابقت۔",
    },
    pricePkr: 275000,
    rating: 4.9,
    reviewCount: 33,
    inStock: true,
    warranty: {
      en: "5 Year Official Sungrow Warranty",
      ur: "5 سال آفیشل سنگرو وارنٹی",
    },
    capacityLabel: "10 kW · 3-Phase On-Grid",
    powerKw: 10,
    images: [
      "/images/live/sungrow-10kw-ongrid.webp",
      "/images/live/sungrow-15kw-ongrid.webp",
    ],
    highlights: [
      {
        en: "Integrated AFCI 2.0 arc-fault circuit interrupter protects rooftop DC wiring",
        ur: "آگ سے بچاؤ کے لیے جدید AFCI 2.0 سرکٹ تحفظ",
      },
      {
        en: "Built-in PID recovery preserves panel performance over 25 years",
        ur: "بلٹ ان PID ریکوری جو پینلز کی طویل مدتی کارکردگی برقرار رکھتی ہے",
      },
    ],
    specs: [
      {
        label: { en: "Rated Output", ur: "آؤٹ پٹ" },
        value: { en: "10 kW (3-Phase)", ur: "10 کلو واٹ (تھری فیز)" },
      },
      {
        label: { en: "Max Efficiency", ur: "کارکردگی" },
        value: { en: "98.5%", ur: "98.5%" },
      },
      {
        label: { en: "Enclosure", ur: "حفاظتی درجہ" },
        value: { en: "IP65", ur: "IP65" },
      },
    ],
  },
  {
    id: "bat-fox-ep5",
    slug: "fox-ep5-5-28kwh-hv-lithium-battery",
    category: "batteries",
    brand: "Fox ESS",
    name: {
      en: "Fox ESS EP5 5.28kWh High-Voltage Lithium Battery",
      ur: "فاکس EP5 (5.28 کلو واٹ آور ہائی وولٹیج لیتھیم بیٹری)",
    },
    shortDescription: {
      en: "Compact IP65 wall or floor-mount LiFePO4 battery scalable up to 20.8kWh in parallel.",
      ur: "دیوار یا فرش پر نصب ہونے والی IP65 ہائی وولٹیج لیتھیم بیٹری، 20.8 کلو واٹ آور تک توسیع ممکن۔",
    },
    description: {
      en: "Designed for clean residential energy storage in Pakistani homes. The Fox ESS EP5 delivers 5.18kWh nominal capacity at 90% depth of discharge, IP65 outdoor weather resistance, and high-voltage efficiency with Fox hybrid inverters.",
      ur: "گھریلو توانائی اسٹوریج کے لیے فاکس کی جدید IP65 ہائی وولٹیج لیتھیم بیٹری۔ 90% ڈسچارج گہرائی، صفر مینٹیننس اور دیوار یا فرش پر آسان تنصیب۔",
    },
    pricePkr: 294000,
    rating: 4.9,
    reviewCount: 18,
    inStock: true,
    featured: true,
    badge: { en: "IP65 HV", ur: "IP65 ہائی وولٹیج" },
    warranty: {
      en: "7 Year Official Warranty",
      ur: "7 سال آفیشل وارنٹی",
    },
    capacityLabel: "5.28 kWh · HV LiFePO4",
    images: [
      "/images/live/fox-ep5-battery.webp",
      "/images/live/fox-hv-junction.webp",
    ],
    highlights: [
      {
        en: "IP65 weather-resistant enclosure installs cleanly indoors or on shaded outdoor walls",
        ur: "IP65 موسم سے محفوظ باڈی، گھر کے اندر یا باہر محفوظ تنصیب",
      },
      {
        en: "Parallel expansion up to 4 units (20.8kWh) via Fox HV Junction Box",
        ur: "جنکشن باکس کے ذریعے 4 یونٹس (20.8 کلو واٹ آور) تک توسیع",
      },
    ],
    specs: [
      {
        label: { en: "Nominal Capacity", ur: "گنجائش" },
        value: { en: "5.28 kWh (90% DoD)", ur: "5.28 کلو واٹ آور" },
      },
      {
        label: { en: "Chemistry", ur: "ٹیکنالوجی" },
        value: { en: "LiFePO4 Prismatic Cells", ur: "LiFePO4 لیتھیم سیلز" },
      },
      {
        label: { en: "Protection", ur: "تحفظ" },
        value: { en: "IP65 Wall / Floor Mount", ur: "IP65 دیوار / فرش ماؤنٹ" },
      },
    ],
  },
  {
    id: "bat-fox-ep11",
    slug: "fox-ep11-10-36kwh-hv-lithium-battery",
    category: "batteries",
    brand: "Fox ESS",
    name: {
      en: "Fox ESS EP11 10.36kWh High-Voltage Lithium Battery",
      ur: "فاکس EP11 (10.36 کلو واٹ آور ہائی وولٹیج لیتھیم بیٹری)",
    },
    shortDescription: {
      en: "Whole-home 10.36kWh high-voltage LFP storage for peak-shaving and overnight AC backup.",
      ur: "پیک آور بچت اور رات بھر اے سی بیک اپ کے لیے 10.36 کلو واٹ آور ہائی وولٹیج لیتھیم بیٹری۔",
    },
    description: {
      en: "Engineered for 10kW and 15kW hybrid homes in Bahria Town Karachi, DHA, and Islamabad. A single sleek EP11 enclosure replaces eight heavy tubular batteries while delivering over 6,000 charge cycles and IP65 reliability.",
      ur: "10 اور 15 کلو واٹ ہائبرڈ گھروں کے لیے ایک مضبوط 10.36 کلو واٹ آور لیتھیم یونٹ جو آٹھ ٹیوبلر بیٹریوں کا بہترین نعم البدل ہے، 6,000+ سائیکلز کے ساتھ۔",
    },
    pricePkr: 589000,
    rating: 5.0,
    reviewCount: 14,
    inStock: true,
    featured: true,
    badge: { en: "10.36 kWh", ur: "10.36 kWh" },
    warranty: {
      en: "7 Year Official Warranty",
      ur: "7 سال آفیشل وارنٹی",
    },
    capacityLabel: "10.36 kWh · HV LiFePO4",
    images: [
      "/images/live/fox-ep11-battery.webp",
      "/images/live/fox-hv-junction.webp",
    ],
    highlights: [
      {
        en: "Over 9.3kWh usable capacity covers evening peak hours and full-night essentials",
        ur: "9.3 کلو واٹ آور سے زائد قابلِ استعمال توانائی، شام کے پیک آورز اور رات کے بیک اپ کے لیے",
      },
      {
        en: "Scalable up to 41.4kWh in parallel for large villas and commercial clinics",
        ur: "بڑے گھروں اور کلینکس کے لیے 41.4 کلو واٹ آور تک توسیع کی سہولت",
      },
    ],
    specs: [
      {
        label: { en: "Nominal Capacity", ur: "گنجائش" },
        value: { en: "10.36 kWh (90% DoD)", ur: "10.36 کلو واٹ آور" },
      },
      {
        label: { en: "Cycle Life", ur: "سائیکل لائف" },
        value: { en: "6,000+ Cycles", ur: "6,000+ سائیکلز" },
      },
      {
        label: { en: "Enclosure", ur: "باڈی" },
        value: { en: "IP65 Wall / Floor Mount", ur: "IP65 دیوار / فرش ماؤنٹ" },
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
      en: "Weather-sealed IP65 hybrid inverter with dual MPPT, smart load port, and Wi-Fi.",
      ur: "دھول اور پانی سے محفوظ IP65 ہائبرڈ انورٹر، اسمارٹ لوڈ اور وائی فائی کے ساتھ۔",
    },
    description: {
      en: "A dependable single-phase hybrid inverter built for Pakistani grid fluctuations. Supports high-current 585W+ bifacial panels, direct lithium BMS communication, generator input, and automatic heavy/light load separation.",
      ur: "پاکستان کے وولٹیج اتار چڑھاؤ کے لیے موزوں سنگل فیز ہائبرڈ انورٹر۔ جدید 585+ واٹ پینلز، لیتھیم بی ایم ایس اور ہیوی/لائٹ لوڈ علیحدگی کی مکمل سہولت۔",
    },
    pricePkr: 345000,
    compareAtPkr: 368000,
    rating: 4.9,
    reviewCount: 73,
    inStock: true,
    featured: true,
    badge: { en: "IP65 Rated", ur: "IP65 محفوظ" },
    warranty: {
      en: "5 Year Official Pakistan Service Center Warranty",
      ur: "5 سال آفیشل پاکستان سروس سینٹر وارنٹی",
    },
    capacityLabel: "8 kW · Single Phase",
    powerKw: 8,
    images: ["/images/prod-inverter-inverex.png"],
    highlights: [
      {
        en: "Up to 10,400W PV input across two independent MPPT trackers",
        ur: "دو الگ ایم پی پی ٹی ٹریکرز کے ساتھ 10,400 واٹ تک سولر ان پٹ",
      },
      {
        en: "Smart Load port drops heavy ACs automatically during extended blackouts",
        ur: "لوڈشیڈنگ میں بیٹری بچانے کے لیے اسمارٹ لوڈ آؤٹ پٹ",
      },
    ],
    specs: [
      {
        label: { en: "Rated AC Output", ur: "اے سی آؤٹ پٹ" },
        value: { en: "8,000 W", ur: "8,000 واٹ" },
      },
      {
        label: { en: "Enclosure Rating", ur: "حفاظتی درجہ" },
        value: { en: "IP65 (Dust & Water Sealed)", ur: "IP65 (آؤٹ ڈور محفوظ)" },
      },
      {
        label: { en: "Battery Voltage", ur: "بیٹری وولٹیج" },
        value: { en: "48V Lithium / Tubular", ur: "48 وولٹ لیتھیم / ٹیوبلر" },
      },
    ],
  },
  {
    id: "inv-goodwe-6kw",
    slug: "goodwe-es-g2-6kw-hybrid",
    category: "inverters",
    brand: "GoodWe",
    name: {
      en: "GoodWe ES Uniq 6kW Hybrid Inverter",
      ur: "گڈوی ES Uniq 6 کلو واٹ ہائبرڈ انورٹر",
    },
    shortDescription: {
      en: "Quiet natural convection cooling with sub-10ms UPS switchover and SEMS app.",
      ur: "خاموش کولنگ، 10 ملی سیکنڈ سے کم یو پی ایس سوئچنگ اور موبائل ایپ۔",
    },
    description: {
      en: "Engineered for quiet indoor corridors or shaded outdoor installation without loud cooling fans. Communicates natively with GoodWe Lynx and Pylontech 48V lithium storage over CAN/RS485.",
      ur: "بغیر شور والے ڈیزائن کے ساتھ گھر کے اندر یا سایہ دار دیوار پر لگانے کے لیے موزوں۔ گڈوی لنکس اور پائلون ٹیک لیتھیم بیٹریوں کے ساتھ مکمل ہم آہنگی۔",
    },
    pricePkr: 295000,
    rating: 4.8,
    reviewCount: 39,
    inStock: true,
    warranty: {
      en: "5 Year Official Warranty",
      ur: "5 سال آفیشل وارنٹی",
    },
    capacityLabel: "6 kW · Single Phase",
    powerKw: 6,
    images: ["/images/prod-inverter-goodwe.png"],
    highlights: [
      {
        en: "Natural heatsink cooling minimizes dust buildup inside the enclosure",
        ur: "ہیٹ سنک کولنگ جو دھول اور مٹی سے تحفظ دیتی ہے",
      },
      {
        en: "Supports up to 150% DC PV oversizing for strong winter and cloudy yield",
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
        value: { en: "SEMS Portal Wi-Fi App", ur: "SEMS وائی فائی موبائل ایپ" },
      },
    ],
  },
  {
    id: "inv-solis-15kw",
    slug: "solis-15kw-three-phase-ongrid",
    category: "inverters",
    brand: "Solis",
    name: {
      en: "Solis 15kW Three-Phase Smart Inverter",
      ur: "سولس 15 کلو واٹ تھری فیز اسمارٹ انورٹر",
    },
    shortDescription: {
      en: "98.6% max efficiency three-phase inverter with AFCI protection and IP66 housing.",
      ur: "98.6% کارکردگی، آرک فالٹ پروٹیکشن اور IP66 باڈی والا تھری فیز انورٹر۔",
    },
    description: {
      en: "Built for 10kW to 18kW residential and commercial net metering across Pakistan. Features wide MPPT voltage range, integrated AFCI arc-fault fire safety, and SolisCloud remote diagnostics.",
      ur: "10 سے 18 کلو واٹ رہائشی اور کمرشل نیٹ میٹرنگ کے لیے تیار کردہ۔ آگ سے بچاؤ کے لیے AFCI تحفظ اور سولس کلاؤڈ مانیٹرنگ شامل ہے۔",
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
    images: ["/images/prod-inverter-solis.png"],
    highlights: [
      {
        en: "Built-in AFCI arc-fault detection lowers DC electrical fire risk",
        ur: "بلٹ ان AFCI تحفظ جو ڈی سی اسپارک کے خطرے کو کم کرتا ہے",
      },
      {
        en: "High string current input pairs cleanly with 585W to 620W bifacial panels",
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
        label: { en: "Enclosure Rating", ur: "حفاظتی درجہ" },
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
      ur: "پائلون ٹیک US5000 (4.8 کلو واٹ آور لیتھیم بیٹری)",
    },
    shortDescription: {
      en: "Rack-mount 48V LiFePO4 module with 95% depth of discharge and 6,000+ cycles.",
      ur: "95% ڈسچارج اور 6,000+ سائیکلز والی 48 وولٹ ریک ماؤنٹ لیتھیم بیٹری۔",
    },
    description: {
      en: "Replaces maintenance-heavy tubular batteries that degrade every 18 months. Pylontech US5000 scales up to 16 modules in parallel and links directly with Inverex, GoodWe, and Solis hybrid inverters over CAN/RS485.",
      ur: "تیزاب والی بیٹریوں کے جھنجھٹ اور بار بار تبدیلی سے نجات۔ 16 ماڈیولز تک توسیع اور انوریکس، گڈوی اور سولس انورٹرز کے ساتھ مکمل ہم آہنگی۔",
    },
    pricePkr: 265000,
    compareAtPkr: 282000,
    rating: 4.9,
    reviewCount: 58,
    inStock: true,
    featured: true,
    badge: { en: "6,000+ Cycles", ur: "6,000+ سائیکلز" },
    warranty: {
      en: "7 Year Official Warranty",
      ur: "7 سال آفیشل وارنٹی",
    },
    capacityLabel: "4.8 kWh · 48V 100Ah",
    images: ["/images/prod-battery-pylontech.png"],
    highlights: [
      {
        en: "4.56 kWh usable energy per module at 95% depth of discharge",
        ur: "فی ماڈیول 4.56 کلو واٹ آور قابلِ استعمال توانائی",
      },
      {
        en: "Zero acid fumes and zero water top-ups, safe for indoor installation",
        ur: "بغیر دھواں اور مینٹیننس، گھر کے اندر لگانے کے لیے محفوظ",
      },
    ],
    specs: [
      {
        label: { en: "Usable Energy", ur: "قابلِ استعمال توانائی" },
        value: { en: "4.56 kWh (4.8 kWh Nominal)", ur: "4.56 کلو واٹ آور" },
      },
      {
        label: { en: "Cycle Life", ur: "سائیکل لائف" },
        value: { en: "6,000+ cycles at 25°C", ur: "6,000 سے زائد سائیکلز" },
      },
      {
        label: { en: "Communication", ur: "کمیونیکیشن" },
        value: { en: "CAN / RS485 BMS", ur: "CAN / RS485 بی ایم ایس" },
      },
      {
        label: { en: "Weight", ur: "وزن" },
        value: { en: "39.7 kg", ur: "39.7 کلوگرام" },
      },
    ],
  },
  {
    id: "bat-narada-5kwh",
    slug: "narada-5kwh-wall-lithium-battery",
    category: "batteries",
    brand: "GoodWe",
    name: {
      en: "GoodWe Lynx A G3 5kWh Lithium Battery",
      ur: "گڈوی لنکس A G3 (5 کلو واٹ آور لیتھیم بیٹری)",
    },
    shortDescription: {
      en: "5kWh LFP wall, floor, or 19-inch rack storage with dedicated BMS and 30-unit parallel support.",
      ur: "دیوار، فرش یا ریک پر نصب ہونے والی 5 کلو واٹ آور LFP لیتھیم بیٹری، جدید BMS کے ساتھ۔",
    },
    description: {
      en: "Uses safe LiFePO4 battery cell chemistry with a dedicated BMS inside every standalone unit. Mounts cleanly on a wall, floor stand, or 19-inch rack and supports parallel expansion up to 30 units for residential backup.",
      ur: "محفوظ LFP سیل ٹیکنالوجی اور بلٹ ان BMS کے ساتھ۔ دیوار، فرش یا 19 انچ ریک پر آسانی سے نصب ہوتی ہے اور ضرورت پڑنے پر 30 یونٹس تک توسیع ممکن ہے۔",
    },
    pricePkr: 248000,
    rating: 0,
    reviewCount: 0,
    inStock: true,
    warranty: {
      en: "7 Year Official Warranty",
      ur: "7 سال آفیشل وارنٹی",
    },
    capacityLabel: "5 kWh · Wall / Rack",
    images: ["/images/prod-battery-lynx.png"],
    highlights: [
      {
        en: "Flexible installation: wall-mounted, floor-mounted, or 19-inch rack",
        ur: "دیوار، فرش یا 19 انچ ریک تینوں انداز میں تنصیب ممکن",
      },
      {
        en: "60A nominal charging / 100A discharging current for heavy home loads",
        ur: "60 ایمپیئر چارجنگ اور 100 ایمپیئر ڈسچارجنگ کرنٹ",
      },
    ],
    specs: [
      {
        label: { en: "Usable Energy", ur: "قابلِ استعمال توانائی" },
        value: { en: "5 kWh", ur: "5 کلو واٹ آور" },
      },
      {
        label: { en: "Weight", ur: "وزن" },
        value: { en: "44 kg", ur: "44 کلوگرام" },
      },
      {
        label: { en: "Charge / Discharge Current", ur: "چارج / ڈسچارج کرنٹ" },
        value: { en: "60 A / 100 A", ur: "60 A / 100 A" },
      },
      {
        label: { en: "Installation", ur: "تنصیب" },
        value: { en: "Wall, Floor, or 19-inch Rack", ur: "دیوار، فرش یا 19 انچ ریک" },
      },
      {
        label: { en: "Enclosure", ur: "باڈی" },
        value: { en: "IP20 Indoor", ur: "IP20 ان ڈور" },
      },
    ],
  },
  {
    id: "acc-l2-structure",
    slug: "l2-galvanized-elevated-structure",
    category: "accessories",
    brand: "Galvanized 14G",
    name: {
      en: "L2 Hot-Dip Galvanized 14-Gauge Structure Kit",
      ur: "L2 ہاٹ ڈپ گیلوانائزڈ 14 گیج اسٹرکچر کٹ",
    },
    shortDescription: {
      en: "Rust-resistant 14-gauge galvanized framing with waterproof anchor flashing and SS-304 hardware.",
      ur: "زنگ سے محفوظ 14 گیج گیلوانائزڈ فریم، واٹر پروف فلیشنگ اور SS-304 نٹ بولٹ۔",
    },
    description: {
      en: "Built for coastal Karachi humidity and northern monsoon gusts. Supplied with waterproof flashing plates, heavy rawal anchor bolts, chemical sealant, and stainless steel SS-304 nuts and bolts.",
      ur: "کراچی کی نمی اور شمالی علاقوں کی تیز ہواؤں کے لیے تیار کردہ۔ واٹر پروف فلیشنگ پلیٹس، راول بولٹ، سیلنٹ اور SS-304 نٹ بولٹ شامل ہیں۔",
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
    images: ["/images/prod-structure-l2.png"],
    highlights: [
      {
        en: "14-gauge hot-dip galvanized steel rated for 130 km/h wind gusts",
        ur: "130 کلومیٹر فی گھنٹہ ہوا کے دباؤ کے لیے موزوں",
      },
      {
        en: "Includes SS-304 stainless fasteners and waterproof roof flashing",
        ur: "SS-304 اسٹین لیس نٹ بولٹ اور واٹر پروف فلیشنگ شامل",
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
      {
        label: { en: "Fasteners", ur: "نٹ بولٹ" },
        value: { en: "SS-304 Stainless Steel", ur: "SS-304 اسٹین لیس اسٹیل" },
      },
    ],
  },
  {
    id: "acc-protection-db",
    slug: "smart-ac-dc-solar-protection-db",
    category: "accessories",
    brand: "CHINT · Schneider",
    name: {
      en: "Pre-Wired AC/DC Solar Protection DB Box",
      ur: "پری وائرڈ اے سی/ڈی سی سولر پروٹیکشن ڈی بی باکس",
    },
    shortDescription: {
      en: "Twin transparent-door enclosure with 1000V DC SPDs, DC/AC breakers, and voltage guard.",
      ur: "1000 وولٹ ڈی سی ایس پی ڈی، بریکرز اور وولٹیج پروٹیکٹر والا مکمل سیفٹی باکس۔",
    },
    description: {
      en: "Protects your solar inverter against WAPDA voltage spikes and lightning surges. Pre-assembled by our technicians with 1000V Type-II DC surge arrestors, DC MCBs, AC surge protection, adjustable over/under voltage protector, and clean ferruled wiring.",
      ur: "اپنے انورٹر کو واپڈا کے جھٹکوں اور آسمانی بجلی سے محفوظ رکھیں۔ ہماری ٹیم کی جانب سے 1000V ڈی سی ایس پی ڈی، بریکرز اور وولٹیج پروٹیکٹر کے ساتھ تیار شدہ۔",
    },
    pricePkr: 34500,
    rating: 4.9,
    reviewCount: 41,
    inStock: true,
    warranty: {
      en: "2 Year Component Warranty",
      ur: "2 سال پرزہ جات وارنٹی",
    },
    capacityLabel: "Up to 15 kW",
    images: ["/images/prod-protection-db.png"],
    highlights: [
      {
        en: "Automatic disconnect during high/low grid voltage surges or neutral faults",
        ur: "وولٹیج میں اتار چڑھاؤ پر فوری خودکار تحفظ",
      },
      {
        en: "Labeled DIN-rail wiring ready for fast, neat wall mounting",
        ur: "لیبل شدہ وائرنگ جو صاف اور تیز تنصیب میں مدد دیتی ہے",
      },
    ],
    specs: [
      {
        label: { en: "DC Protection", ur: "ڈی سی پروٹیکشن" },
        value: { en: "1000V Type-II SPD + DC MCBs", ur: "1000V ایس پی ڈی + ڈی سی بریکرز" },
      },
      {
        label: { en: "AC Protection", ur: "اے سی پروٹیکشن" },
        value: { en: "AC SPD + VA Voltage Protector + MCB", ur: "اے سی ایس پی ڈی + وولٹیج پروٹیکٹر" },
      },
      {
        label: { en: "System Rating", ur: "گنجائش" },
        value: { en: "5 kW to 15 kW Plants", ur: "5 تا 15 کلو واٹ سسٹمز" },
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

export function getProductDescriptionMarkdown(
  product: Product,
  locale: AppLocale
): string {
  if (product.descriptionMarkdown) {
    return getLocalized(product.descriptionMarkdown, locale)
  }

  const title = getLocalized(product.name, locale)
  const overview = getLocalized(product.description, locale)
  const warranty = getLocalized(product.warranty, locale)
  const highlights = product.highlights.map((h) => `- **${getLocalized(h, locale)}**`)

  if (locale === "ur") {
    return [
      overview,
      "",
      "### اہم خصوصیات",
      ...highlights,
      "",
      "### اصالت اور وارنٹی",
      `اسمارٹ سن پاور پر **${title}** مکمل فیکٹری سیریل تصدیق اور **${warranty}** کے ساتھ فراہم کی جاتی ہے۔ اسلام آباد اور کراچی میں اسی دن ترسیل اور ملک بھر میں محفوظ کارگو دستیاب ہے۔`,
    ].join("\n")
  }

  return [
    overview,
    "",
    "### Key Features",
    ...highlights,
    "",
    "### Authenticity & Warranty",
    `Get authentic **${product.brand}** equipment in Pakistan with **Smart Sun Power**. Every **${title}** ships with factory serial verification and **${warranty}**, backed by same-day dispatch in Islamabad and Karachi plus insured nationwide cargo.`,
  ].join("\n")
}
