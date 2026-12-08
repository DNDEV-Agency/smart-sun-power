import type { LocalizedText } from "@/data/catalog"

export interface CustomerReview {
  id: string
  customerName: string
  city: LocalizedText
  systemInstalled: LocalizedText
  rating: number
  date: string
  beforeBillPkr: number
  afterBillPkr: number
  quote: LocalizedText
  verified: boolean
  image: string
}

export interface BlogArticle {
  slug: string
  category: LocalizedText
  title: LocalizedText
  excerpt: LocalizedText
  publishedAt: string
  readTimeMin: number
  author: string
  image: string
  sections: {
    heading: LocalizedText
    paragraphs: LocalizedText[]
    bullets?: LocalizedText[]
  }[]
}

export const REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    customerName: "Tariq Mehmood",
    city: { en: "DHA Phase 2, Islamabad", ur: "ڈی ایچ اے فیز 2، اسلام آباد" },
    systemInstalled: {
      en: "10kW Hybrid + 10kWh Lithium",
      ur: "10 کلو واٹ ہائبرڈ + 10 کلو واٹ آور لیتھیم",
    },
    rating: 5,
    date: "2026-10-14",
    beforeBillPkr: 78000,
    afterBillPkr: -6500,
    quote: {
      en: "The cable trays, DB box, and inverter mounting are spotless. Our summer IESCO bill dropped from PKR 78,000 to a credit balance, and switchover during outages is unnoticeable.",
      ur: "کیبل ٹرے، ڈی بی باکس اور انورٹر کی فٹنگ نہایت صاف ستھری ہے۔ گرمیوں کا آئیسکو بل 78,000 روپے سے کریڈٹ بیلنس میں آ گیا اور لوڈشیڈنگ کا پتا بھی نہیں چلتا۔",
    },
    verified: true,
    image: "/images/hero-residential-solar.jpg",
  },
  {
    id: "rev-2",
    customerName: "Ayesha Siddiqui",
    city: {
      en: "Precinct 6, Bahria Town Karachi",
      ur: "پریسنکٹ 6، بحریہ ٹاؤن کراچی",
    },
    systemInstalled: {
      en: "5kW Hybrid Home Package",
      ur: "5 کلو واٹ ہائبرڈ ہوم پیکج",
    },
    rating: 5,
    date: "2026-09-22",
    beforeBillPkr: 42000,
    afterBillPkr: 3800,
    quote: {
      en: "I booked a free consultation call first because other vendors kept pushing a 10kW system. SmartSunPower checked our actual bills, sized a clean 5kW hybrid, and finished installation in two days.",
      ur: "میں نے پہلے مفت مشاورتی کال بک کی کیونکہ دیگر کمپنیاں زبردستی 10 کلو واٹ تجویز کر رہی تھیں۔ اسمارٹ سن پاور نے ہمارے بل دیکھ کر درست 5 کلو واٹ سسٹم دو دن میں لگا دیا۔",
    },
    verified: true,
    image: "/images/prod-pkg-5kw-hybrid.png",
  },
  {
    id: "rev-3",
    customerName: "Dr. Kamran Qureshi",
    city: { en: "Sector F-10, Islamabad", ur: "سیکٹر ایف-10، اسلام آباد" },
    systemInstalled: {
      en: "15kW Three-Phase Hybrid",
      ur: "15 کلو واٹ تھری فیز ہائبرڈ",
    },
    rating: 5,
    date: "2026-08-19",
    beforeBillPkr: 135000,
    afterBillPkr: 4200,
    quote: {
      en: "We run four inverter ACs across our clinic and home. SmartSunPower built the elevated roof frame, handled both earthing bores, and completed IESCO net metering without constant follow-ups.",
      ur: "ہمارے کلینک اور گھر میں چار انورٹر اے سی چلتے ہیں۔ اسمارٹ سن پاور نے ایلیویٹڈ فریم، ڈبل ارتھنگ اور آئیسکو نیٹ میٹرنگ کا کام مکمل ذمہ داری سے نبھایا۔",
    },
    verified: true,
    image: "/images/scene-solar-engineer.jpg",
  },
  {
    id: "rev-4",
    customerName: "Bilal Arshad",
    city: { en: "DHA Phase 5, Lahore", ur: "ڈی ایچ اے فیز 5، لاہور" },
    systemInstalled: {
      en: "10kW On-Grid Net Metering",
      ur: "10 کلو واٹ آن گرڈ نیٹ میٹرنگ",
    },
    rating: 5,
    date: "2026-11-03",
    beforeBillPkr: 69000,
    afterBillPkr: -4100,
    quote: {
      en: "We verified every LONGi Hi-MO 7 barcode on site before a single panel went up. LESCO green meter came through in 34 days. Straightforward pricing and quick WhatsApp replies.",
      ur: "پینلز چھت پر چڑھانے سے پہلے ہر لونگی پینل کا بارکوڈ موقع پر چیک کروایا گیا۔ لیسکو گرین میٹر 34 دن میں لگ گیا۔ صاف قیمتیں اور تیز واٹس ایپ سپورٹ۔",
    },
    verified: true,
    image: "/images/prod-pkg-10kw-ongrid.png",
  },
  {
    id: "rev-5",
    customerName: "Usman Farooq",
    city: { en: "PWD Housing Society, Islamabad", ur: "پی ڈبلیو ڈی، اسلام آباد" },
    systemInstalled: {
      en: "Lithium Retrofit & Maintenance",
      ur: "لیتھیم اپ گریڈ اور مینٹیننس",
    },
    rating: 5,
    date: "2026-10-29",
    beforeBillPkr: 36000,
    afterBillPkr: 8500,
    quote: {
      en: "My old tubular batteries gave out after 16 months. Their team installed a Pylontech US5000 lithium unit, configured the BMS cable properly, and washed the array. Daily generation jumped 22%.",
      ur: "پرانی ٹیوبلر بیٹریاں 16 ماہ میں کمزور ہو گئی تھیں۔ ان کی ٹیم نے پائلون ٹیک لیتھیم بیٹری لگائی، بی ایم ایس سیٹ کیا اور پینلز دھوئے، پیداوار 22% بڑھ گئی۔",
    },
    verified: true,
    image: "/images/scene-rooftop-modern.jpg",
  },
  {
    id: "rev-6",
    customerName: "Hina Nawaz",
    city: {
      en: "Chaklala Scheme 3, Rawalpindi",
      ur: "چکلالہ اسکیم 3، راولپنڈی",
    },
    systemInstalled: {
      en: "Dismantling & Home Relocation",
      ur: "ڈس مینٹلنگ اور نئی جگہ تنصیب",
    },
    rating: 4.9,
    date: "2026-11-18",
    beforeBillPkr: 54000,
    afterBillPkr: 2100,
    quote: {
      en: "Relocated our 10kW system from Scheme 3 to Bahria Phase 8 with zero cracked panels. They also waterproof-sealed every anchor hole on our previous roof before leaving.",
      ur: "ہمارا 10 کلو واٹ سسٹم اسکیم 3 سے بحریہ فیز 8 منتقل کیا اور ایک بھی پینل کو نقصان نہیں پہنچا۔ پرانی چھت کے تمام سوراخ بھی واٹر پروف سیل کیے۔",
    },
    verified: true,
    image: "/images/prod-pkg-10kw-hybrid-lithium.png",
  },
]

export const BLOG_POSTS: BlogArticle[] = [
  {
    slug: "solar-system-prices-pakistan-2026-guide",
    category: { en: "Pricing Guide", ur: "قیمتوں کا گائیڈ" },
    title: {
      en: "2026 Solar System Prices in Pakistan: 5kW, 10kW & 15kW Breakdown",
      ur: "پاکستان میں 2026 کی سولر سسٹم قیمتیں: 5، 10 اور 15 کلو واٹ کا جائزہ",
    },
    excerpt: {
      en: "Current PKR pricing for Tier-1 panels, hybrid vs on-grid inverters, lithium storage, and realistic payback periods.",
      ur: "ٹیر-1 پینلز، ہائبرڈ اور آن گرڈ انورٹرز، لیتھیم بیٹریوں اور لاگت واپسی کا شفاف تجزیہ۔",
    },
    publishedAt: "2026-11-15",
    readTimeMin: 6,
    author: "Engr. Salman Tariq · SmartSunPower",
    image: "/images/hero-residential-solar.jpg",
    sections: [
      {
        heading: {
          en: "What Actually Drives Solar Prices in Pakistan?",
          ur: "پاکستان میں سولر سسٹم کی قیمت کن چیزوں پر منحصر ہوتی ہے؟",
        },
        paragraphs: [
          {
            en: "Tier-1 N-Type bifacial solar panels have stabilized around PKR 38 to 42 per watt for genuine A-grade stock. The real gap between two quotes usually comes down to inverter class (IP65 hybrid vs on-grid), battery chemistry (LiFePO4 lithium vs tubular), and balance-of-system quality such as 14-gauge hot-dip galvanized steel, 6mm XLPO DC cable, and dual copper earthing.",
            ur: "ٹیر-1 این ٹائپ بائی فیشل پینلز کی قیمتیں اب تقریباً 38 تا 42 روپے فی واٹ پر مستحکم ہیں۔ دو کوٹیشنز میں اصل فرق انورٹر کی قسم، بیٹری (لیتھیم یا ٹیوبلر) اور اسٹرکچر و کیبل کے معیار سے پڑتا ہے۔",
          },
        ],
        bullets: [
          {
            en: "5kW Hybrid System: PKR 850,000 to 1,050,000 depending on battery bank",
            ur: "5 کلو واٹ ہائبرڈ سسٹم: 8.5 تا 10.5 لاکھ روپے",
          },
          {
            en: "10kW On-Grid Net Metering: PKR 1,220,000 to 1,350,000",
            ur: "10 کلو واٹ آن گرڈ نیٹ میٹرنگ: 12.2 تا 13.5 لاکھ روپے",
          },
          {
            en: "10kW Hybrid + 10kWh Lithium: PKR 1,850,000 to 2,050,000",
            ur: "10 کلو واٹ ہائبرڈ + 10 کلو واٹ آور لیتھیم: 18.5 تا 20.5 لاکھ روپے",
          },
        ],
      },
      {
        heading: {
          en: "How Fast Does a System Pay for Itself?",
          ur: "سولر سسٹم کتنے عرصے میں اپنی لاگت پوری کر لیتا ہے؟",
        },
        paragraphs: [
          {
            en: "With residential tariffs crossing PKR 55 to 68 per unit including taxes and adjustments, a properly installed 10kW on-grid plant generating 1,250 units per month saves roughly PKR 60,000 to 75,000 monthly. Most homeowners recover their full outlay in under two years while panels remain warranted for 25 to 30 years.",
            ur: "ٹیکسز سمیت 55 تا 68 روپے فی یونٹ کے موجودہ نرخوں پر، ماہانہ 1250 یونٹس بنانے والا 10 کلو واٹ سسٹم تقریباً 60 سے 75 ہزار روپے ماہانہ بچاتا ہے، یعنی 2 سال سے کم عرصے میں لاگت پوری ہو جاتی ہے۔",
          },
        ],
      },
    ],
  },
  {
    slug: "net-metering-iesco-lesco-ke-guide",
    category: { en: "Net Metering", ur: "نیٹ میٹرنگ" },
    title: {
      en: "Net Metering in Pakistan: Checklist for KE, IESCO & LESCO",
      ur: "پاکستان میں نیٹ میٹرنگ: کے الیکٹرک، آئیسکو اور لیسکو چیک لسٹ",
    },
    excerpt: {
      en: "Documents needed, green-meter timelines, earthing requirements, and how exported units adjust your monthly bill.",
      ur: "ضروری دستاویزات، گرین میٹر کا وقت، ارتھنگ اصول اور ایکسپورٹ یونٹس کا بل پر اثر۔",
    },
    publishedAt: "2026-10-28",
    readTimeMin: 5,
    author: "SmartSunPower Engineering Team",
    image: "/images/scene-solar-engineer.jpg",
    sections: [
      {
        heading: {
          en: "Eligibility & Required Documents",
          ur: "اہلیت اور ضروری دستاویزات",
        },
        paragraphs: [
          {
            en: "To apply for a bidirectional green meter under NEPRA distributed generation rules, your property needs an active three-phase connection (or eligible sanctioned load) and an AEDB-certified installer such as SmartSunPower.",
            ur: "نیپرا قوانین کے تحت گرین میٹر کے لیے تھری فیز کنکشن اور مستند انسٹالر کے ذریعے درخواست دینا ضروری ہے۔",
          },
        ],
        bullets: [
          {
            en: "Copy of latest paid electricity bill and CNIC of the connection holder",
            ur: "تازہ ادا شدہ بجلی بل اور مالک کے شناختی کارڈ کی کاپی",
          },
          {
            en: "Single-line electrical diagram (SLD) and earthing test report",
            ur: "سنگل لائن ڈایاگرام اور ارتھنگ ٹیسٹ رپورٹ",
          },
          {
            en: "Inverter IEC compliance certificate and verified panel serial sheet",
            ur: "انورٹر سرٹیفکیٹ اور پینل سیریل نمبرز کی فہرست",
          },
        ],
      },
    ],
  },
  {
    slug: "hybrid-vs-ongrid-solar-pakistan",
    category: { en: "Buying Advice", ur: "خریداری کا مشورہ" },
    title: {
      en: "Hybrid vs On-Grid Solar: Choosing for Your Home & Outages",
      ur: "ہائبرڈ بمقابلہ آن گرڈ سولر: آپ کے گھر کے لیے کون سا بہتر ہے؟",
    },
    excerpt: {
      en: "Compare upfront PKR cost, backup during load-shedding, peak-hour battery discharge, and long-term upkeep.",
      ur: "ابتدائی لاگت، لوڈشیڈنگ بیک اپ، پیک آورز میں بچت اور طویل مدتی دیکھ بھال کا موازنہ۔",
    },
    publishedAt: "2026-10-05",
    readTimeMin: 5,
    author: "Engr. Hamza Gillani · SmartSunPower",
    image: "/images/prod-pkg-10kw-hybrid-lithium.png",
    sections: [
      {
        heading: {
          en: "When On-Grid Makes More Sense",
          ur: "آن گرڈ کب منتخب کریں؟",
        },
        paragraphs: [
          {
            en: "If you live in DHA, Bahria Town, or city sectors with rare outages, or already have a working UPS or generator, an on-grid system gives you the lowest upfront cost and fastest 1.8 to 2.2 year payback because no batteries are required.",
            ur: "اگر آپ کے علاقے میں لوڈشیڈنگ بہت کم ہے یا آپ کے پاس پہلے سے یو پی ایس موجود ہے تو آن گرڈ سسٹم کم لاگت اور تیز ترین واپسی دیتا ہے۔",
          },
        ],
      },
      {
        heading: {
          en: "When Hybrid + Lithium Is Worth It",
          ur: "ہائبرڈ اور لیتھیم کب منتخب کریں؟",
        },
        paragraphs: [
          {
            en: "A hybrid inverter paired with a 48V LiFePO4 battery keeps ACs, Wi-Fi, and refrigerators running smoothly through blackouts, and discharges stored daytime solar power during costly 6 PM to 10 PM peak grid hours.",
            ur: "ہائبرڈ انورٹر اور لیتھیم بیٹری لوڈشیڈنگ کے دوران گھر کو چالو رکھتے ہیں اور شام کے مہنگے پیک آورز میں گرڈ سے بجلی لینے سے بچاتے ہیں۔",
          },
        ],
      },
    ],
  },
  {
    slug: "n-type-bifacial-panels-pakistan-heat",
    category: { en: "Hardware", ur: "ہارڈویئر" },
    title: {
      en: "Why N-Type Bifacial Panels Hold Up Better in 45°C Summers",
      ur: "45 ڈگری پاکستانی گرمی میں این ٹائپ بائی فیشل پینلز کیوں بہتر رہتے ہیں؟",
    },
    excerpt: {
      en: "Temperature coefficient, rear-glass reflection gain, and how to verify genuine A-grade panels before installation.",
      ur: "درجہ حرارت کوایفیشنٹ، بائی فیشل پیداوار اور اصل اے-گریڈ پینل کی پہچان۔",
    },
    publishedAt: "2026-09-12",
    readTimeMin: 4,
    author: "SmartSunPower Engineering Team",
    image: "/images/scene-rooftop-install.jpg",
    sections: [
      {
        heading: {
          en: "How Rooftop Heat Affects Real Output",
          ur: "شدید گرمی سولر پیداوار پر کیسے اثر ڈالتی ہے؟",
        },
        paragraphs: [
          {
            en: "In June and July, concrete roofs across Pakistan easily pass 60°C. Older P-Type modules lose around 0.35% per °C above 25°C, while modern N-Type TOPCon modules hold a tighter -0.28%/°C rating and collect extra reflected light off light-colored roofs through their rear glass.",
            ur: "جون جولائی میں چھت کا درجہ حرارت 60 ڈگری سے بڑھ جاتا ہے۔ پرانے پی-ٹائپ پینلز کے مقابلے میں جدید این-ٹائپ بائی فیشل پینلز شدید گرمی میں کم نقصان کرتے ہیں اور نچلی سطح سے منعکس روشنی سے بھی اضافی بجلی بناتے ہیں۔",
          },
        ],
      },
    ],
  },
]

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug)
}
