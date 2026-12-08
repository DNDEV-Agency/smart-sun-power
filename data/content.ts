import type { LocalizedText } from "@/data/catalog"

export interface CustomerReview {
  id: string
  customerName: string
  avatar: string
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
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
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
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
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
      en: "I booked a free consultation call first because other vendors kept pushing a 10kW system. Smart Sun Power checked our actual bills, sized a clean 5kW hybrid, and finished installation in two days.",
      ur: "میں نے پہلے مفت مشاورتی کال بک کی کیونکہ دیگر کمپنیاں زبردستی 10 کلو واٹ تجویز کر رہی تھیں۔ اسمارٹ سن پاور نے ہمارے بل دیکھ کر درست 5 کلو واٹ سسٹم دو دن میں لگا دیا۔",
    },
    verified: true,
    image: "/images/prod-pkg-5kw-hybrid.png",
  },
  {
    id: "rev-3",
    customerName: "Dr. Kamran Qureshi",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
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
      en: "We run four inverter ACs across our clinic and home. Smart Sun Power built the elevated roof frame, handled both earthing bores, and completed IESCO net metering without constant follow-ups.",
      ur: "ہمارے کلینک اور گھر میں چار انورٹر اے سی چلتے ہیں۔ اسمارٹ سن پاور نے ایلیویٹڈ فریم، ڈبل ارتھنگ اور آئیسکو نیٹ میٹرنگ کا کام مکمل ذمہ داری سے نبھایا۔",
    },
    verified: true,
    image: "/images/scene-solar-engineer.jpg",
  },
  {
    id: "rev-4",
    customerName: "Bilal Arshad",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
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
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80",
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
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    city: {
      en: "Chaklala Scheme 3, Rawalpindi",
      ur: "چکلالہ اسکیم 3، راولپنڈی",
    },
    systemInstalled: {
      en: "Dismantling & Home Relocation",
      ur: "ڈس مینٹلنگ اور نئی جگہ تنصیب",
    },
    rating: 5,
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
  {
    id: "rev-7",
    customerName: "Saad Ahmed",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80",
    city: {
      en: "Precinct 12, Bahria Town Karachi",
      ur: "پریسنکٹ 12، بحریہ ٹاؤن کراچی",
    },
    systemInstalled: {
      en: "10kW On-Grid Net Metering",
      ur: "10 کلو واٹ آن گرڈ نیٹ میٹرنگ",
    },
    rating: 5,
    date: "2026-11-26",
    beforeBillPkr: 64000,
    afterBillPkr: -3200,
    quote: {
      en: "Smart Sun Power delivered exactly what they promised in the quote. Clean steel framing, proper DC conduits, and K-Electric green meter completed right on schedule.",
      ur: "اسمارٹ سن پاور نے جو وعدہ کیا وہی پورا کیا۔ مضبوط فریم، معیاری کیبلنگ اور کے الیکٹرک گرین میٹر وقت پر مکمل ہوا۔",
    },
    verified: true,
    image: "/images/prod-pkg-10kw-ongrid.png",
  },
  {
    id: "rev-8",
    customerName: "Amjad Rahim",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80",
    city: {
      en: "Bahria Town Phase 4, Rawalpindi",
      ur: "بحریہ ٹاؤن فیز 4، راولپنڈی",
    },
    systemInstalled: {
      en: "6kW Hybrid Solar System",
      ur: "6 کلو واٹ ہائبرڈ سولر سسٹم",
    },
    rating: 5,
    date: "2026-12-01",
    beforeBillPkr: 48000,
    afterBillPkr: 900,
    quote: {
      en: "Installed our hybrid system cleanly in two days. Even during peak June heat, our inverter stays cool and our monthly electricity bill is practically zero.",
      ur: "دو دن میں نہایت صفائی سے ہائبرڈ سسٹم نصب کر دیا۔ جون کی شدید گرمی میں بھی بہترین کارکردگی اور بجلی کا بل تقریباً صفر ہے۔",
    },
    verified: true,
    image: "/images/hero-residential-solar.jpg",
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
    author: "Engr. Salman Tariq · Smart Sun Power",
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
    author: "Smart Sun Power Engineering Team",
    image: "/images/scene-solar-engineer.jpg",
    sections: [
      {
        heading: {
          en: "Eligibility & Required Documents",
          ur: "اہلیت اور ضروری دستاویزات",
        },
        paragraphs: [
          {
            en: "To apply for a bidirectional green meter under NEPRA distributed generation rules, your property needs an active three-phase connection (or eligible sanctioned load) and an AEDB-certified installer such as Smart Sun Power.",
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
    author: "Engr. Hamza Gillani · Smart Sun Power",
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
    author: "Smart Sun Power Engineering Team",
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
  {
    slug: "lithium-vs-tubular-batteries-pakistan",
    category: { en: "Energy Storage", ur: "بیٹری اسٹوریج" },
    title: {
      en: "LiFePO4 Lithium vs Tubular Batteries: 5-Year Cost Comparison",
      ur: "لیتھیم بمقابلہ ٹیوبلر بیٹریاں: 5 سالہ لاگت کا حقیقی موازنہ",
    },
    excerpt: {
      en: "Why a single 48V 100Ah lithium battery often costs less over five years than replacing four tall tubular batteries twice.",
      ur: "پانچ سال کے عرصے میں ایک 48 وولٹ لیتھیم بیٹری دو بار ٹیوبلر بیٹریاں بدلنے سے سستی کیوں پڑتی ہے۔",
    },
    publishedAt: "2026-11-22",
    readTimeMin: 5,
    author: "Engr. Salman Tariq · Smart Sun Power",
    image: "/images/prod-battery-pylontech.png",
    sections: [
      {
        heading: {
          en: "Upfront Price vs Five-Year Reality",
          ur: "ابتدائی قیمت بمقابلہ پانچ سال کا خرچ",
        },
        paragraphs: [
          {
            en: "Four 230Ah tubular batteries cost around PKR 220,000 today and typically need replacement every 18 to 24 months under heavy summer cycling. A 4.8kWh LiFePO4 pack costs PKR 248,000 to 265,000 once, delivers 95% usable depth of discharge, needs zero distilled water, and lasts over 6,000 cycles.",
            ur: "چار ٹیوبلر بیٹریاں تقریباً 2.2 لاکھ روپے میں آتی ہیں اور 18 سے 24 ماہ میں کمزور ہو جاتی ہیں۔ ایک 4.8 کلو واٹ آور لیتھیم بیٹری تقریباً 2.5 لاکھ میں 6000+ سائیکلز اور صفر مینٹیننس کے ساتھ چلتی ہے۔",
          },
        ],
      },
    ],
  },
  {
    slug: "solar-panel-cleaning-dust-loss-pakistan",
    category: { en: "Maintenance", ur: "مینٹیننس" },
    title: {
      en: "How Dust & Bird Droppings Cut Rooftop Solar Yield by 25%",
      ur: "گرد و غبار سولر پیداوار کو 25% تک کیسے کم کرتا ہے؟",
    },
    excerpt: {
      en: "Safe washing intervals, why midday cold-water washing cracks hot glass, and when to schedule a thermal check.",
      ur: "صفائی کا درست وقت، دوپہر میں ٹھنڈے پانی کے نقصانات اور تھرمل چیک اپ کب ضروری ہے۔",
    },
    publishedAt: "2026-12-02",
    readTimeMin: 4,
    author: "Smart Sun Power Engineering Team",
    image: "/images/scene-rooftop-modern.jpg",
    sections: [
      {
        heading: {
          en: "Wash Early Morning or After Sunset",
          ur: "صبح سویرے یا غروبِ آفتاب کے بعد صفائی کریں",
        },
        paragraphs: [
          {
            en: "Spraying cool tap water onto solar glass heated to 60°C at noon causes thermal shock and micro-cracks. Wash every 10 to 14 days in dusty cities like Karachi, Lahore, and Rawalpindi using a soft nylon brush and low-mineral water early in the morning.",
            ur: "دوپہر کے وقت گرم شیشے پر ٹھنڈا پانی ڈالنے سے مائیکرو کریکس پڑ سکتے ہیں۔ کراچی، لاہور اور راولپنڈی میں ہر 10 سے 14 دن بعد صبح سویرے نرم برش اور صاف پانی سے صفائی کریں۔",
          },
        ],
      },
    ],
  },
]

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug)
}
