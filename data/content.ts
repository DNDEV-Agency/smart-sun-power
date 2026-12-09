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

export interface CompletedProject {
  id: string
  title: LocalizedText
  location: LocalizedText
  sector: LocalizedText
  capacityLabel: string
  hardwareSummary: LocalizedText
  monthlyOutput: LocalizedText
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

export const COMPLETED_PROJECTS: CompletedProject[] = [
  {
    id: "proj-btk-10kw",
    title: {
      en: "10kW Residential Net-Metered Villa",
      ur: "10 کلو واٹ رہائشی نیٹ میٹرنگ ولا",
    },
    location: {
      en: "Precinct 12, Bahria Town Karachi",
      ur: "پریسنکٹ 12، بحریہ ٹاؤن کراچی",
    },
    sector: { en: "Residential", ur: "گھریلو" },
    capacityLabel: "10 kW · On-Grid",
    hardwareSummary: {
      en: "17x 585W N-Type Bifacial · Three-Phase Inverter · Galvanized L2",
      ur: "17 عدد 585 واٹ این ٹائپ بائی فیشل · تھری فیز انورٹر · گیلوانائزڈ فریم",
    },
    monthlyOutput: {
      en: "1,280 kWh / month avg",
      ur: "اوسط 1,280 یونٹس ماہانہ",
    },
    image: "/images/live/project-bahria-4.jpg",
  },
  {
    id: "proj-btk-sunset-15kw",
    title: {
      en: "15kW Hybrid Villa & Sunset Rooftop Array",
      ur: "15 کلو واٹ ہائبرڈ ولا سولر پلانٹ",
    },
    location: {
      en: "Precinct 6, Bahria Town Karachi",
      ur: "پریسنکٹ 6، بحریہ ٹاؤن کراچی",
    },
    sector: { en: "Residential", ur: "گھریلو" },
    capacityLabel: "15 kW · Hybrid",
    hardwareSummary: {
      en: "26x 590W Bifacial · Hybrid Three-Phase · Dual Earthing & SPD DB",
      ur: "26 عدد 590 واٹ پینلز · ہائبرڈ تھری فیز · ڈبل ارتھنگ اور پروٹیکشن باکس",
    },
    monthlyOutput: {
      en: "1,850 kWh / month avg",
      ur: "اوسط 1,850 یونٹس ماہانہ",
    },
    image: "/images/live/live-scene-3.jpg",
  },
  {
    id: "proj-btk-dual-array",
    title: {
      en: "12kW Elevated Rooftop Solar Plant",
      ur: "12 کلو واٹ ایلیویٹڈ روف ٹاپ سولر پلانٹ",
    },
    location: {
      en: "Precinct 4, Bahria Town Karachi",
      ur: "پریسنکٹ 4، بحریہ ٹاؤن کراچی",
    },
    sector: { en: "Residential", ur: "گھریلو" },
    capacityLabel: "12 kW · On-Grid",
    hardwareSummary: {
      en: "20x Tier-1 N-Type Modules · Fox ESS 12kW · K-Electric Green Meter",
      ur: "20 عدد ٹیر-1 پینلز · فاکس 12 کلو واٹ انورٹر · گرین میٹر",
    },
    monthlyOutput: {
      en: "1,520 kWh / month avg",
      ur: "اوسط 1,520 یونٹس ماہانہ",
    },
    image: "/images/live/live-scene-2.jpg",
  },
  {
    id: "proj-isb-hybrid-wall",
    title: {
      en: "Multi-Inverter Commercial Backup & Battery Bank",
      ur: "ملٹی انورٹر کمرشل بیک اپ اور بیٹری بینک",
    },
    location: {
      en: "PWD & DHA Phase 2, Islamabad",
      ur: "پی ڈبلیو ڈی اور ڈی ایچ اے فیز 2، اسلام آباد",
    },
    sector: { en: "Commercial", ur: "کمرشل" },
    capacityLabel: "18 kW · Hybrid",
    hardwareSummary: {
      en: "Triple Hybrid Wall · Labeled AC/DC Protection DBs · Full Load Backup",
      ur: "ٹرپل ہائبرڈ وال · لیبل شدہ پروٹیکشن باکس · مکمل بیک اپ",
    },
    monthlyOutput: {
      en: "2,200 kWh / month avg",
      ur: "اوسط 2,200 یونٹس ماہانہ",
    },
    image: "/images/live/project-bahria-1.jpg",
  },
]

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
    image: "/images/live/project-bahria-4.jpg",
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
    image: "/images/live/live-scene-3.jpg",
  },
]

export const BLOG_POSTS: BlogArticle[] = [
  {
    slug: "best-solar-companies-in-karachi-bahria-town",
    category: { en: "Local Guide", ur: "مقامی گائیڈ" },
    title: {
      en: "Choosing a Reliable Solar Company in Bahria Town Karachi",
      ur: "بحریہ ٹاؤن کراچی میں قابلِ اعتماد سولر کمپنی کا انتخاب کیسے کریں؟",
    },
    excerpt: {
      en: "What homeowners in Bahria Town Karachi should verify before signing: local presence, barcode checks, coastal-grade steel, and net metering.",
      ur: "بحریہ ٹاؤن کراچی کے رہائشیوں کے لیے عملی رہنمائی: مقامی دفتر، بارکوڈ تصدیق، زنگ سے محفوظ فریم اور نیٹ میٹرنگ۔",
    },
    publishedAt: "2026-11-28",
    readTimeMin: 5,
    author: "Engr. Salman Tariq · Smart Sun Power",
    image: "/images/live/project-bahria-4.jpg",
    sections: [
      {
        heading: {
          en: "Why Local Presence in Bahria Town Karachi Matters",
          ur: "بحریہ ٹاؤن کراچی میں مقامی دفتر اور ٹیم کیوں ضروری ہے؟",
        },
        paragraphs: [
          {
            en: "Bahria Town Karachi spans dozens of precincts with distinct villa roof layouts, wind corridors, and utility net-metering rules. Choosing a contractor operating strictly out of a distant warehouse often means slow warranty follow-ups and generic structural mounts that corrode in coastal humidity.",
            ur: "بحریہ ٹاؤن کراچی کے مختلف پریسنکٹس میں گھروں کی چھتوں کے ڈیزائن، ہوا کا دباؤ اور نیٹ میٹرنگ کے ضوابط مخصوص ہیں۔ مقامی دفتر کے بغیر دور دراز ٹھیکیدار بعد از فروخت سپورٹ اور وارنٹی کلیم میں تاخیر کا باعث بنتے ہیں۔",
          },
          {
            en: "With our dedicated office in Precinct 4 (Building THEME 1 near Malik Square), Smart Sun Power performs same-day roof surveys, uses 14-gauge hot-dip galvanized structures with SS-304 fasteners, and responds rapidly for inverter tuning or panel cleaning.",
            ur: "پریسنکٹ 4 (بلڈنگ THEME 1، نزدیک ملک اسکوائر) میں ہمارے مقامی دفتر کی بدولت اسمارٹ سن پاور اسی دن سائٹ سروے، 14 گیج ہاٹ ڈپ گیلوانائزڈ فریم اور تیز ترین بعد از فروخت سروس فراہم کرتا ہے۔",
          },
        ],
      },
      {
        heading: {
          en: "Five Checks Before Awarding Any Solar Contract",
          ur: "سولر معاہدے سے پہلے یہ 5 چیزیں ضرور چیک کریں",
        },
        paragraphs: [
          {
            en: "Price-per-watt alone hides major differences in cable gauge, breaker brand, and after-sales accountability. Confirm these five engineering essentials in writing before paying an advance:",
            ur: "صرف کم قیمت دیکھ کر فیصلہ کرنا نقصان دہ ہو سکتا ہے۔ ایڈوانس دینے سے پہلے ان 5 نکات کی تحریری تصدیق کریں:",
          },
        ],
        bullets: [
          {
            en: "Factory barcode verification on Tier-1 panels (LONGi, JinkoSolar, Canadian Solar) before panels are lifted onto the roof",
            ur: "پینلز چھت پر چڑھانے سے پہلے فیکٹری بارکوڈ اور سیریل شیٹ کی تصدیق",
          },
          {
            en: "Hot-dip galvanized 14-gauge framing with waterproof anchor sealing built for Karachi wind and coastal moisture",
            ur: "کراچی کی نمی اور تیز ہوا کے لیے 14 گیج ہاٹ ڈپ گیلوانائزڈ فریم اور واٹر پروف سیلنگ",
          },
          {
            en: "Dedicated AC/DC protection DB box with 1000V DC SPDs, voltage protector, and tested copper earthing bores",
            ur: "1000V ڈی سی سرج پروٹیکٹر، وولٹیج گارڈ اور ٹیسٹ شدہ کاپر ارتھنگ",
          },
          {
            en: "Official Pakistan service-center warranty on Sungrow, Fox ESS, Solis, GoodWe, or Inverex inverters",
            ur: "سنگرو، فاکس، سولس، گڈوی یا انوریکس انورٹر کی آفیشل پاکستان وارنٹی",
          },
          {
            en: "Clear net-metering filing timeline with Bahria Town / K-Electric documentation handled end to end",
            ur: "بحریہ ٹاؤن اور کے الیکٹرک نیٹ میٹرنگ فائلنگ کا واضح ٹائم لائن",
          },
        ],
      },
    ],
  },
  {
    slug: "how-many-solar-panels-are-needed-to-power-a-house",
    category: { en: "System Sizing", ur: "سسٹم سائزنگ" },
    title: {
      en: "How Many Solar Panels Are Needed to Power a House in Pakistan?",
      ur: "پاکستان میں ایک گھر چلانے کے لیے کتنے سولر پینلز درکار ہوتے ہیں؟",
    },
    excerpt: {
      en: "Exact panel counts using 585W to 610W N-Type modules for 5kW, 10kW, and 15kW homes, plus roof space and AC load math.",
      ur: "585 تا 610 واٹ این ٹائپ پینلز کے ساتھ 5، 10 اور 15 کلو واٹ گھروں کے لیے درست تعداد، چھت کی جگہ اور اے سی لوڈ کا حساب۔",
    },
    publishedAt: "2026-11-20",
    readTimeMin: 6,
    author: "Engr. Hamza Gillani · PV Systems Engineer",
    image: "/images/live/live-scene-3.jpg",
    sections: [
      {
        heading: {
          en: "Start With Your 12-Month Electricity Units, Not House Size",
          ur: "گھر کے رقبے کے بجائے 12 ماہ کے بجلی یونٹس دیکھیں",
        },
        paragraphs: [
          {
            en: "Two identical 10 Marla homes in Islamabad or Karachi can have completely different bills depending on inverter AC hours, family size, and daytime occupancy. Across Pakistan, each 1kW of modern N-Type bifacial solar generates roughly 115 to 135 units (kWh) per month averaged over the year.",
            ur: "اسلام آباد یا کراچی میں ایک جیسے دو 10 مرلہ گھروں کا بجلی استعمال بالکل مختلف ہو سکتا ہے۔ پاکستان میں جدید این ٹائپ سولر کا ہر 1 کلو واٹ سالانہ اوسطاً 115 تا 135 یونٹس ماہانہ پیدا کرتا ہے۔",
          },
        ],
        bullets: [
          {
            en: "5kW System (9 x 590W panels): ~550 to 650 units/month, covers 1 to 2 inverter ACs, fridge, lights, and fans (~260 sq ft roof space)",
            ur: "5 کلو واٹ سسٹم (9 عدد 590 واٹ پینلز): تقریباً 550 تا 650 یونٹس ماہانہ، 1 تا 2 انورٹر اے سی اور گھریلو لوڈ",
          },
          {
            en: "10kW System (17 x 590W panels): ~1,150 to 1,350 units/month, covers 3 to 4 inverter ACs with full net metering (~500 sq ft roof space)",
            ur: "10 کلو واٹ سسٹم (17 عدد 590 واٹ پینلز): تقریباً 1,150 تا 1,350 یونٹس ماہانہ، 3 تا 4 انورٹر اے سی اور نیٹ میٹرنگ",
          },
          {
            en: "15kW System (26 x 590W panels): ~1,750 to 2,050 units/month, built for 1 Kanal villas or 4 to 6 ACs (~750 sq ft roof space)",
            ur: "15 کلو واٹ سسٹم (26 عدد 590 واٹ پینلز): تقریباً 1,750 تا 2,050 یونٹس ماہانہ، بڑے گھروں اور 4 تا 6 اے سی کے لیے",
          },
        ],
      },
      {
        heading: {
          en: "Can Smaller Roofs Still Fit a 10kW Plant?",
          ur: "کیا چھوٹی چھت پر بھی 10 کلو واٹ سسٹم لگ سکتا ہے؟",
        },
        paragraphs: [
          {
            en: "Yes. Using higher-wattage 610W dual-glass modules reduces total panel count, and an elevated hot-dip galvanized roof shed spans over water tanks and stair mumties while keeping your terrace shaded and usable.",
            ur: "جی ہاں، 610 واٹ پینلز استعمال کرنے سے کم پینلز درکار ہوتے ہیں اور ایلیویٹڈ گیلوانائزڈ شیڈ اسٹرکچر سے چھت کی جگہ بھی استعمال کے قابل رہتی ہے۔",
          },
        ],
      },
    ],
  },
  {
    slug: "advantages-disadvantages-of-solar-energy",
    category: { en: "Solar Basics", ur: "بنیادی معلومات" },
    title: {
      en: "Advantages & Limitations of Solar Energy in Pakistan",
      ur: "پاکستان میں سولر انرجی کے فوائد اور عملی حدود کا حقیقت پسندانہ جائزہ",
    },
    excerpt: {
      en: "An honest look at 2-year paybacks, net-metering credits, heat resistance, upfront capital, winter fog dips, and battery lifecycle costs.",
      ur: "2 سالہ لاگت واپسی، نیٹ میٹرنگ بچت، ابتدائی سرمایہ کاری، سردیوں کی دھند اور بیٹری لائف کا ایماندارانہ تجزیہ۔",
    },
    publishedAt: "2026-11-10",
    readTimeMin: 5,
    author: "Engineering Team · Smart Sun Power",
    image: "/images/live/live-scene-2.jpg",
    sections: [
      {
        heading: {
          en: "Where Solar Delivers Unmatched Value in Pakistan",
          ur: "پاکستان میں سولر کے سب سے بڑے فوائد",
        },
        paragraphs: [
          {
            en: "With residential and commercial tariffs exceeding PKR 55 to 70 per unit after taxes and fuel adjustments, Pakistan enjoys some of the strongest solar economics in the world. Most cities receive over 300 sunny days a year, turning rooftops into 25-year power assets.",
            ur: "ٹیکسز اور فیول ایڈجسٹمنٹ کے بعد 55 تا 70 روپے فی یونٹ کے نرخوں اور سال میں 300 سے زائد دھوپ والے دنوں کے ساتھ، پاکستان میں سولر 25 سال تک بجلی کا محفوظ ذریعہ فراہم کرتا ہے۔",
          },
        ],
        bullets: [
          {
            en: "Rapid 1.8 to 2.6 year payback on on-grid and commercial installations",
            ur: "آن گرڈ اور کمرشل سسٹمز کی 1.8 تا 2.6 سال میں لاگت واپسی",
          },
          {
            en: "Net-metering credits offset evening consumption and buffer tariff hikes",
            ur: "نیٹ میٹرنگ کریڈٹس کے ذریعے رات کے استعمال اور مہنگائی سے تحفظ",
          },
          {
            en: "Low routine maintenance: periodic early-morning washing and annual checkups",
            ur: "انتہائی کم مینٹیننس: صرف بروقت صفائی اور سالانہ معائنہ",
          },
        ],
      },
      {
        heading: {
          en: "Real Limitations to Plan For Upfront",
          ur: "جن عملی پہلوؤں کو پہلے سے ذہن میں رکھنا ضروری ہے",
        },
        paragraphs: [
          {
            en: "Good engineering accounts for limitations honestly so there are zero surprises after handover:",
            ur: "درست منصوبہ بندی کے لیے ان حقائق کو پہلے سے جان لینا بہتر ہے:",
          },
        ],
        bullets: [
          {
            en: "Upfront equipment cost: quality panels, IP65 inverters, and lithium batteries require initial capital, though payback is fast",
            ur: "ابتدائی سرمایہ کاری: معیاری پینلز، انورٹر اور لیتھیم بیٹری کے لیے یکمشت بجٹ درکار ہوتا ہے",
          },
          {
            en: "Seasonal dips: December and January smog or monsoon clouds can reduce output by 25% to 40% compared to May",
            ur: "موسمی کمی: دسمبر جنوری کی دھند یا برسات میں پیداوار مئی کے مقابلے میں 25% تا 40% کم ہو سکتی ہے",
          },
          {
            en: "Battery economics: on-grid systems shut off during outages for safety; if you need backup, budget for LiFePO4 lithium rather than short-lived acid batteries",
            ur: "لوڈشیڈنگ بیک اپ: آن گرڈ سسٹم بجلی جانے پر بند ہو جاتا ہے، بیک اپ کے لیے ہائبرڈ انورٹر اور لیتھیم بیٹری بہتر انتخاب ہے",
          },
        ],
      },
    ],
  },
  {
    slug: "which-solar-system-is-best-for-your-home",
    category: { en: "Buying Advice", ur: "خریداری کا مشورہ" },
    title: {
      en: "Which Solar System Is Best for Your Home? On-Grid vs Hybrid vs Off-Grid",
      ur: "آپ کے گھر کے لیے کون سا سولر سسٹم بہترین ہے؟ آن گرڈ، ہائبرڈ یا آف گرڈ",
    },
    excerpt: {
      en: "A practical comparison of on-grid, hybrid lithium, and off-grid solar systems based on outage frequency, WAPDA peak hours, and budget.",
      ur: "لوڈشیڈنگ، واپڈا پیک آورز اور بجٹ کی بنیاد پر آن گرڈ، ہائبرڈ اور آف گرڈ سولر سسٹمز کا عملی موازنہ۔",
    },
    publishedAt: "2026-10-28",
    readTimeMin: 6,
    author: "Engr. Salman Tariq · Smart Sun Power",
    image: "/images/hero-residential-solar.jpg",
    sections: [
      {
        heading: {
          en: "1. On-Grid Solar: Best for Low-Outage Areas & Fastest Payback",
          ur: "1. آن گرڈ سولر: کم لوڈشیڈنگ اور تیز ترین بچت کے لیے",
        },
        paragraphs: [
          {
            en: "If you live in Bahria Town, DHA, or well-served sectors of Islamabad, Karachi, or Lahore with minimal load-shedding, an on-grid three-phase system (10kW or 15kW) delivers the lowest upfront PKR cost and fastest payback because there are no batteries to purchase or maintain.",
            ur: "اگر آپ بحریہ ٹاؤن، ڈی ایچ اے یا ایسے علاقوں میں رہتے ہیں جہاں لوڈشیڈنگ کم ہے تو 10 یا 15 کلو واٹ آن گرڈ سسٹم بغیر بیٹری کے کم ترین لاگت اور تیز ترین واپسی دیتا ہے۔",
          },
        ],
      },
      {
        heading: {
          en: "2. Hybrid Solar + Lithium: Best All-Round Home Independence",
          ur: "2. ہائبرڈ + لیتھیم سولر: مکمل خودمختاری اور پیک آور بچت",
        },
        paragraphs: [
          {
            en: "A hybrid system combines net-metering export with 48V or high-voltage LiFePO4 battery storage (Fox ESS, Pylontech, GoodWe Lynx). It delivers sub-10ms UPS switchover during blackouts and lets you run evening loads from stored solar power during costly 6 PM to 10 PM WAPDA/KE peak hours.",
            ur: "ہائبرڈ سسٹم نیٹ میٹرنگ کے ساتھ لیتھیم بیٹری بیک اپ فراہم کرتا ہے۔ لوڈشیڈنگ میں فوری سوئچ اوور دیتا ہے اور شام 6 تا 10 بجے مہنگے پیک آورز میں گرڈ بجلی کے استعمال سے بچاتا ہے۔",
          },
        ],
      },
      {
        heading: {
          en: "3. Off-Grid Solar: Built for Remote Homes & Farmhouses",
          ur: "3. آف گرڈ سولر: دور دراز گھروں اور فارم ہاؤسز کے لیے",
        },
        paragraphs: [
          {
            en: "Where utility connections are unavailable or unreliable for 8+ hours daily, an off-grid solar plant sized with generous lithium storage keeps lights, water pumps, and appliances running completely independent of the grid.",
            ur: "جہاں واپڈا کنکشن دستیاب نہ ہو یا طویل لوڈشیڈنگ ہو، وہاں آف گرڈ سولر اور مضبوط بیٹری بینک مکمل خود انحصاری فراہم کرتے ہیں۔",
          },
        ],
      },
    ],
  },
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
    publishedAt: "2026-10-15",
    readTimeMin: 6,
    author: "Engr. Salman Tariq · Smart Sun Power",
    image: "/images/scene-solar-engineer.jpg",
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
    publishedAt: "2026-10-02",
    readTimeMin: 5,
    author: "Engineering Team · Smart Sun Power",
    image: "/images/scene-rooftop-modern.jpg",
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
]

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug)
}
