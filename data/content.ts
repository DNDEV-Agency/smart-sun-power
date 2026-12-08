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
      en: "The wiring, cable trays, and DB box look like an industrial showroom. Our summer IESCO bill dropped from PKR 78,000 to a credit balance, and we don't even notice outages anymore.",
      ur: "وائرنگ، کیبل ٹرے اور ڈی بی باکس کا معیار شاندار ہے۔ گرمیوں کا آئیسکو بل 78,000 روپے سے کم ہو کر کریڈٹ بیلنس میں آ گیا اور لوڈشیڈنگ کا پتا بھی نہیں چلتا۔",
    },
    verified: true,
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "rev-2",
    customerName: "Ayesha Siddiqui",
    city: {
      en: "Bahria Town Phase 7, Rawalpindi",
      ur: "بحریہ ٹاؤن فیز 7، راولپنڈی",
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
      en: "Booked the Cal.com consultation first because I didn't want to be oversold. They sized a clean 5kW hybrid instead of pushing a 10kW I didn't need. Installed in 2 days flat.",
      ur: "پہلے Cal.com پر مشاورت بک کی۔ انہوں نے زبردستی مہنگا سسٹم بیچنے کے بجائے ہماری ضرورت کے مطابق بہترین 5 کلو واٹ ہائبرڈ سسٹم 2 دن میں نصب کر دیا۔",
    },
    verified: true,
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=75",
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
      en: "We run four inverter ACs in our clinic and residence. SmartSunPower handled the elevated roof shed, earthing bores, and IESCO net metering smoothly with zero follow-up headaches.",
      ur: "ہمارے کلینک اور گھر میں چار انورٹر اے سی چلتے ہیں۔ اسمارٹ سن پاور نے ایلیویٹڈ شیڈ، ارتھنگ اور نیٹ میٹرنگ کا پورا کام بغیر کسی پریشانی کے مکمل کیا۔",
    },
    verified: true,
    image:
      "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=800&q=75",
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
      en: "Verified every LONGi Hi-MO 7 barcode on the spot before panels went up. LESCO green meter was installed in 34 days. Honest pricing and super responsive WhatsApp support.",
      ur: "پینلز اوپر چڑھانے سے پہلے ہر لونگی پینل کا بارکوڈ موقع پر تصدیق کروایا گیا۔ لیسکو گرین میٹر 34 دن میں لگ گیا۔ شفاف قیمتیں اور بہترین سپورٹ۔",
    },
    verified: true,
    image:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=75",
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
      en: "My old tubular batteries died after 16 months. SmartSunPower upgraded my system to a Pylontech US5000 lithium pack, tuned BMS settings, and cleaned my panels—generation jumped 22%.",
      ur: "پرانی ٹیوبلر بیٹریاں 16 ماہ میں خراب ہو گئی تھیں۔ اسمارٹ سن پاور نے پائلون ٹیک لیتھیم بیٹری لگائی اور پینلز صاف کیے، پیداوار میں 22% اضافہ ہو گیا۔",
    },
    verified: true,
    image:
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=800&q=75",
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
      en: "Moved our 10kW plant from Scheme 3 to Bahria Phase 8 without breaking a single panel. They even waterproof-sealed the old roof holes before leaving.",
      ur: "ہمارا 10 کلو واٹ سسٹم چکلالہ سے بحریہ فیز 8 منتقل کیا اور ایک بھی پینل کو خراش نہیں آئی۔ پرانی چھت کے سوراخ بھی واٹر پروف سیل کیے۔",
    },
    verified: true,
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=75",
  },
]

export const BLOG_POSTS: BlogArticle[] = [
  {
    slug: "solar-system-prices-pakistan-2026-guide",
    category: { en: "Pricing Guide", ur: "قیمتوں کا گائیڈ" },
    title: {
      en: "2026 Solar System Prices in Pakistan: 5kW, 10kW & 15kW Breakdown",
      ur: "پاکستان میں 2026 کی سولر سسٹم قیمتیں: 5، 10 اور 15 کلو واٹ کا مکمل جائزہ",
    },
    excerpt: {
      en: "Transparent PKR breakdown of panels, hybrid vs on-grid inverters, lithium batteries, and realistic payback timelines.",
      ur: "پینلز، ہائبرڈ بمقابلہ آن گرڈ انورٹرز، لیتھیم بیٹریوں اور لاگت واپسی کا شفاف روپے میں تجزیہ۔",
    },
    publishedAt: "2026-11-15",
    readTimeMin: 6,
    author: "Engr. Salman Tariq · SmartSunPower",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=75",
    sections: [
      {
        heading: {
          en: "What Actually Drives Solar Prices in Pakistan?",
          ur: "پاکستان میں سولر سسٹم کی قیمت کن چیزوں پر منحصر ہوتی ہے؟",
        },
        paragraphs: [
          {
            en: "Tier-1 N-Type bifacial solar panels have dropped significantly in 2025–2026, now averaging PKR 38–42 per watt for genuine A-Grade stock. The biggest price difference between two quotes usually comes from inverter grade (IP65 hybrid vs standard on-grid), battery chemistry (LiFePO4 lithium vs tubular), and balance-of-system quality (14-gauge galvanized steel, 6mm XLPO DC cable, and proper copper earthing).",
            ur: "2025 اور 2026 میں ٹیر-1 این ٹائپ بائی فیشل پینلز کی قیمتیں کافی کم ہو کر تقریباً 38 تا 42 روپے فی واٹ پر آ گئی ہیں۔ دو کوٹیشنز میں اصل فرق انورٹر کی کوالٹی، بیٹری (لیتھیم یا ٹیوبلر) اور اسٹرکچر و کیبل کے معیار سے پڑتا ہے۔",
          },
        ],
        bullets: [
          {
            en: "5kW Hybrid System: PKR 850,000 – 1,050,000 (depends on battery bank)",
            ur: "5 کلو واٹ ہائبرڈ سسٹم: 8.5 تا 10.5 لاکھ روپے",
          },
          {
            en: "10kW On-Grid Net Metering: PKR 1,220,000 – 1,350,000",
            ur: "10 کلو واٹ آن گرڈ نیٹ میٹرنگ: 12.2 تا 13.5 لاکھ روپے",
          },
          {
            en: "10kW Hybrid + 10kWh Lithium: PKR 1,850,000 – 2,050,000",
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
            en: "With residential slabs crossing PKR 55–68/unit including taxes and fuel adjustments, a well-engineered 10kW on-grid system generating 1,250 units/month saves roughly PKR 60,000–75,000 per month—paying for itself in under 2 years while panels carry a 25–30 year linear output warranty.",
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
      en: "WAPDA Net Metering in Pakistan: Step-by-Step Checklist (IESCO, LESCO & KE)",
      ur: "پاکستان میں واپڈا نیٹ میٹرنگ: مکمل مرحلہ وار چیک لسٹ",
    },
    excerpt: {
      en: "Documents required, green meter timelines, earthing rules, and how exported solar units offset your monthly bill.",
      ur: "ضروری دستاویزات، گرین میٹر کا دورانیہ، ارتھنگ اصول اور ایکسپورٹ یونٹس کا بل پر اثر۔",
    },
    publishedAt: "2026-10-28",
    readTimeMin: 5,
    author: "SmartSunPower Engineering Team",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=75",
    sections: [
      {
        heading: {
          en: "Eligibility & Required Documents",
          ur: "اہلیت اور ضروری دستاویزات",
        },
        paragraphs: [
          {
            en: "To apply for a bidirectional green meter under NEPRA distributed generation regulations, your residence needs an active three-phase connection (or eligible sanctioned load) and an AEDB-certified installer like SmartSunPower.",
            ur: "نیپرا قوانین کے تحت گرین میٹر کے لیے تھری فیز کنکشن اور مستند انسٹالر کے ذریعے درخواست دینا ضروری ہے۔",
          },
        ],
        bullets: [
          {
            en: "Copy of latest paid electricity bill & CNIC of connection owner",
            ur: "تازہ ادا شدہ بجلی بل اور مالک کے شناختی کارڈ کی کاپی",
          },
          {
            en: "Single-line electrical diagram (SLD) & earthing test report",
            ur: "سنگل لائن ڈایاگرام اور ارتھنگ ٹیسٹ رپورٹ",
          },
          {
            en: "Inverter IEC compliance certificate & panel serial list",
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
      en: "Hybrid vs On-Grid Solar: Which Fits Your Home & Load-Shedding?",
      ur: "ہائبرڈ بمقابلہ آن گرڈ سولر: آپ کے گھر کے لیے کون سا بہتر ہے؟",
    },
    excerpt: {
      en: "Compare upfront PKR cost, blackout protection, peak-hour battery discharge, and long-term maintenance.",
      ur: "ابتدائی قیمت، لوڈشیڈنگ بیک اپ، پیک آورز میں بچت اور طویل مدتی مینٹیننس کا موازنہ۔",
    },
    publishedAt: "2026-10-05",
    readTimeMin: 5,
    author: "Engr. Hamza Gillani · SmartSunPower",
    image:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1000&q=75",
    sections: [
      {
        heading: {
          en: "Choose On-Grid If Grid Reliability Is High",
          ur: "آن گرڈ کب منتخب کریں؟",
        },
        paragraphs: [
          {
            en: "If you live in DHA, Bahria Town, or sectors with minimal load-shedding—or already own a UPS/generator—an on-grid system gives you the lowest upfront cost and fastest 1.8–2.2 year payback because there are no batteries to purchase.",
            ur: "اگر آپ کے علاقے میں لوڈشیڈنگ بہت کم ہے تو آن گرڈ سسٹم کم قیمت اور تیز ترین واپسی دیتا ہے کیونکہ اس میں بیٹری کا خرچ شامل نہیں ہوتا۔",
          },
        ],
      },
      {
        heading: {
          en: "Choose Hybrid If You Want Uninterrupted Backup + Peak Shaving",
          ur: "ہائبرڈ کب منتخب کریں؟",
        },
        paragraphs: [
          {
            en: "A hybrid inverter paired with a 48V LiFePO4 battery keeps ACs, Wi-Fi, and refrigerators running seamlessly through blackouts, and can discharge stored solar power during expensive 6 PM – 10 PM WAPDA peak hours.",
            ur: "ہائبرڈ انورٹر اور لیتھیم بیٹری لوڈشیڈنگ کے دوران گھر کو مکمل طور پر چالو رکھتے ہیں اور شام کے مہنگے پیک آورز میں گرڈ سے بجلی لینے سے بچاتے ہیں۔",
          },
        ],
      },
    ],
  },
  {
    slug: "n-type-bifacial-panels-pakistan-heat",
    category: { en: "Technology", ur: "ٹیکنالوجی" },
    title: {
      en: "Why N-Type Bifacial Panels Outperform in 45°C Pakistani Summers",
      ur: "45 ڈگری پاکستانی گرمی میں این ٹائپ بائی فیشل پینلز کیوں بہتر کارکردگی دکھاتے ہیں؟",
    },
    excerpt: {
      en: "Understanding temperature coefficient, rear-side albedo gain, and why A-Grade verification matters.",
      ur: "درجہ حرارت کوایفیشنٹ، بائی فیشل فائدے اور اصل اے-گریڈ تصدیق کی اہمیت۔",
    },
    publishedAt: "2026-09-12",
    readTimeMin: 4,
    author: "SmartSunPower Engineering Team",
    image:
      "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=1000&q=75",
    sections: [
      {
        heading: {
          en: "Heat Is the Hidden Enemy of Solar Output",
          ur: "شدید گرمی سولر پیداوار پر کیسے اثر انداز ہوتی ہے؟",
        },
        paragraphs: [
          {
            en: "While Pakistan has abundant sunshine, roof surface temperatures exceed 60°C in June and July. Older P-Type panels lose ~0.35% output per °C above 25°C, whereas modern N-Type TOPCon modules hold a tighter -0.28%/°C coefficient plus capture reflected light off white rooftop tiles from their rear glass.",
            ur: "جون جولائی میں چھت کا درجہ حرارت 60 ڈگری تک پہنچ جاتا ہے۔ پرانے پی-ٹائپ پینلز کے مقابلے میں جدید این-ٹائپ بائی فیشل پینلز شدید گرمی میں کم نقصان کرتے ہیں اور نچلی سطح سے منعکس روشنی سے بھی بجلی بناتے ہیں۔",
          },
        ],
      },
    ],
  },
]

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug)
}
