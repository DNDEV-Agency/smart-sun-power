import type { LocalizedText } from "@/data/catalog"

export interface ProductReview {
  id: string
  productId: string
  authorName: string
  avatar?: string
  authorPhone?: string
  userId?: string
  city: LocalizedText
  rating: 1 | 2 | 3 | 4 | 5
  title: LocalizedText
  comment: LocalizedText
  date: string
  verifiedPurchase: boolean
  helpfulCount: number
  isUserSubmitted?: boolean
}

const AVATARS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80",
] as const

const RAW_SEED_PRODUCT_REVIEWS: ProductReview[] = [
  // pkg-5kw-hybrid
  {
    id: "pr-pkg5-1",
    productId: "pkg-5kw-hybrid",
    authorName: "Tariq Mehmood",
    city: { en: "Islamabad (G-11)", ur: "اسلام آباد (G-11)" },
    rating: 5,
    title: {
      en: "Zero daytime tripping and neat AC/DC protection",
      ur: "دن کے وقت کوئی ٹرپنگ نہیں اور صاف ستھری پروٹیکشن",
    },
    comment: {
      en: "Installed on our 7 Marla house in two days. Runs 2 inverter ACs during peak June afternoon without pulling from WAPDA. All LONGi barcodes were verified on the app before lifting panels.",
      ur: "ہمارے 7 مرلہ گھر پر دو دن میں انسٹالیشن مکمل ہو گئی۔ جون کی شدید گرمی میں دو انورٹر اے سی آرام سے چلتے ہیں۔ پینلز اوپر چڑھانے سے پہلے بارکوڈ کی تصدیق کروائی گئی۔",
    },
    date: "2026-06-14",
    verifiedPurchase: true,
    helpfulCount: 14,
  },
  {
    id: "pr-pkg5-2",
    productId: "pkg-5kw-hybrid",
    authorName: "Sadia Kamran",
    city: { en: "Rawalpindi (Bahria Phase 7)", ur: "راولپنڈی (بحریہ فیز 7)" },
    rating: 5,
    title: {
      en: "Monthly IESCO bill dropped from Rs. 48,000 to Rs. 3,200",
      ur: "ماہانہ آئیسکو بل 48 ہزار سے کم ہو کر 3,200 روپے رہ گیا",
    },
    comment: {
      en: "Clean earthing, proper galvanized L2 frame, and the GoodWe app makes it easy to check live generation from my phone. Net metering green meter took 3 weeks.",
      ur: "بہترین ارتھنگ اور مضبوط گیلوانائزڈ اسٹرکچر۔ گڈ وی ایپ پر موبائل سے لائیو پیداوار دیکھنا بہت آسان ہے۔ نیٹ میٹرنگ کا گرین میٹر 3 ہفتوں میں لگ گیا۔",
    },
    date: "2026-05-22",
    verifiedPurchase: true,
    helpfulCount: 9,
  },
  {
    id: "pr-pkg5-3",
    productId: "pkg-5kw-hybrid",
    authorName: "Faisal Nadeem",
    city: { en: "Lahore (Johar Town)", ur: "لاہور (جوہر ٹاؤن)" },
    rating: 4,
    title: {
      en: "Solid hardware, delivery took one extra day to Lahore",
      ur: "آلات بہترین ہیں، لاہور ڈیلیوری میں ایک دن اضافی لگا",
    },
    comment: {
      en: "System performance is great and wiring is very tidy. Cargo to Lahore arrived a day later than scheduled due to rain, otherwise full marks for the engineering team.",
      ur: "سسٹم کی کارکردگی شاندار اور وائرنگ بہت صاف ہے۔ بارش کی وجہ سے لاہور کارگو ایک دن تاخیر سے پہنچا، باقی انجینئرنگ ٹیم بہترین ہے۔",
    },
    date: "2026-04-18",
    verifiedPurchase: true,
    helpfulCount: 5,
  },

  // pkg-10kw-ongrid
  {
    id: "pr-pkg10og-1",
    productId: "pkg-10kw-ongrid",
    authorName: "Imran Qureshi",
    city: { en: "Islamabad (DHA Phase 2)", ur: "اسلام آباد (ڈی ایچ اے فیز 2)" },
    rating: 5,
    title: {
      en: "Exporting over 1,100 units monthly in summer",
      ur: "گرمیوں میں ماہانہ 1,100 سے زیادہ یونٹس ایکسپورٹ ہو رہے ہیں",
    },
    comment: {
      en: "Solis 10kW three-phase with Jinko N-Type panels hits 8.8kW peak even at 42°C. IESCO green meter documentation was handled end-to-end by Smart Sun Power.",
      ur: "سولس 10 کلو واٹ تھری فیز اور جنکو این ٹائپ پینلز 42 ڈگری گرمی میں بھی 8.8 کلو واٹ تک پیداوار دیتے ہیں۔ نیٹ میٹرنگ کا سارا کام کمپنی نے خود کروایا۔",
    },
    date: "2026-07-02",
    verifiedPurchase: true,
    helpfulCount: 18,
  },
  {
    id: "pr-pkg10og-2",
    productId: "pkg-10kw-ongrid",
    authorName: "Asma Waheed",
    city: { en: "Lahore (DHA Phase 6)", ur: "لاہور (ڈی ایچ اے فیز 6)" },
    rating: 5,
    title: {
      en: "Fastest payback option if grid is stable",
      ur: "مستحکم بجلی والے علاقوں کے لیے بہترین اور تیز بچت",
    },
    comment: {
      en: "No battery overhead and our LESCO bills have been in credit for 3 consecutive months. Very disciplined installation crew.",
      ur: "بیٹری کے اضافی خرچ کے بغیر مسلسل تین ماہ سے لیسکو بل کریڈٹ میں آ رہا ہے۔ انسٹالیشن ٹیم بہت منظم تھی۔",
    },
    date: "2026-06-05",
    verifiedPurchase: true,
    helpfulCount: 11,
  },
  {
    id: "pr-pkg10og-3",
    productId: "pkg-10kw-ongrid",
    authorName: "Zafar Iqbal",
    city: { en: "Multan (Model Town)", ur: "ملتان (ماڈل ٹاؤن)" },
    rating: 4,
    title: {
      en: "Great generation even in Multan heat",
      ur: "ملتان کی شدید گرمی میں بھی شاندار پیداوار",
    },
    comment: {
      en: "Panels hold voltage well in 45°C heat. Would love if panel wash reminder notifications were built into the onboarding guide.",
      ur: "45 ڈگری درجہ حرارت میں بھی وولٹیج برقرار رہتے ہیں۔ اگر پینل صفائی کا شیڈول ساتھ مل جائے تو مزید بہتر ہو۔",
    },
    date: "2026-05-09",
    verifiedPurchase: true,
    helpfulCount: 4,
  },

  // pkg-10kw-hybrid-lithium
  {
    id: "pr-pkg10hyb-1",
    productId: "pkg-10kw-hybrid-lithium",
    authorName: "Kamran Siddiqui",
    city: { en: "Karachi (Bahria Town)", ur: "کراچی (بحریہ ٹاؤن)" },
    rating: 5,
    title: {
      en: "Completely immune to K-Electric outages",
      ur: "کے الیکٹرک کی لوڈشیڈنگ سے مکمل نجات",
    },
    comment: {
      en: "Switchover is instant, so my home office PCs and Wi-Fi never restart. The 10kWh lithium bank easily carries 1 AC plus fans and lights all night.",
      ur: "بجلی جانے پر سوئچ اوور فوراً ہوتا ہے، کمپیوٹر اور انٹرنیٹ بند نہیں ہوتے۔ 10 کلو واٹ آور لیتھیم بیٹری پوری رات ایک اے سی اور پنکھے چلا لیتی ہے۔",
    },
    date: "2026-07-19",
    verifiedPurchase: true,
    helpfulCount: 22,
  },
  {
    id: "pr-pkg10hyb-2",
    productId: "pkg-10kw-hybrid-lithium",
    authorName: "Dr. Naveed Anjum",
    city: { en: "Islamabad (F-10)", ur: "اسلام آباد (F-10)" },
    rating: 5,
    title: {
      en: "Cleanest electrical DB work I have seen",
      ur: "انتہائی معیاری اور محفوظ الیکٹریکل ڈی بی وائرنگ",
    },
    comment: {
      en: "Every breaker is labeled, DC conduits are UV-protected, and dual earthing passed 1.4 ohm resistance test on handover. Worth every rupee.",
      ur: "ہر بریکر پر لیبل لگا ہے، ڈی سی پائپ محفوظ ہیں اور ڈبل ارتھنگ ٹیسٹ مکمل پاس ہوا۔ پیسوں کی مکمل وصولی ہے۔",
    },
    date: "2026-06-28",
    verifiedPurchase: true,
    helpfulCount: 15,
  },

  // pkg-15kw-commercial
  {
    id: "pr-pkg15-1",
    productId: "pkg-15kw-commercial",
    authorName: "Haji Abdul Rehman",
    city: { en: "Faisalabad (Peoples Colony)", ur: "فیصل آباد (پیپلز کالونی)" },
    rating: 5,
    title: {
      en: "Cut our dental clinic bill by 82%",
      ur: "ہمارے کلینک کا بجلی بل 82 فیصد کم ہو گیا",
    },
    comment: {
      en: "Runs 4 ACs, compressors, and clinic lighting simultaneously with backup for load-shedding hours. Commercial net metering file was approved smoothly.",
      ur: "4 اے سی، کمپریسرز اور کلینک کی تمام لائٹس بیک وقت چلتی ہیں اور لوڈشیڈنگ میں بیک اپ بھی ملتا ہے۔",
    },
    date: "2026-06-11",
    verifiedPurchase: true,
    helpfulCount: 10,
  },
  {
    id: "pr-pkg15-2",
    productId: "pkg-15kw-commercial",
    authorName: "Salman Khokhar",
    city: { en: "Karachi (PECHS)", ur: "کراچی (PECHS)" },
    rating: 4,
    title: {
      en: "Strong elevated structure for coastal winds",
      ur: "سمندری ہواؤں کے لیے مضبوط ایلیویٹڈ اسٹرکچر",
    },
    comment: {
      en: "Hot-dip galvanized frame has zero rust after monsoon season. Installation took 4 days instead of 3 because of roof access, but finish quality is top notch.",
      ur: "مون سون کے بعد بھی گیلوانائزڈ فریم پر زنگ کا نام و نشان نہیں۔ کام کا معیار واقعی شاندار ہے۔",
    },
    date: "2026-05-14",
    verifiedPurchase: true,
    helpfulCount: 6,
  },

  // panel-longi-590
  {
    id: "pr-longi-1",
    productId: "panel-longi-590",
    authorName: "Bilal Hussain",
    city: { en: "Islamabad (E-11)", ur: "اسلام آباد (E-11)" },
    rating: 5,
    title: {
      en: "100% genuine Tier-1 barcodes verified on LONGi portal",
      ur: "لونجی پورٹل پر 100 فیصد اصلی ٹیر-1 بارکوڈ تصدیق شدہ",
    },
    comment: {
      en: "Ordered 16 panels for an upgrade. Smart Sun Power shared the container documents and serial list before dispatch. Bifacial rear gain on white painted roof is noticeably better.",
      ur: "اپ گریڈ کے لیے 16 پینلز منگوائے۔ ترسیل سے پہلے تمام سیریل نمبرز اور دستاویزات شیئر کی گئیں۔ سفید چھت پر بائی فیشل پیداوار بہت اچھی ہے۔",
    },
    date: "2026-07-24",
    verifiedPurchase: true,
    helpfulCount: 19,
  },
  {
    id: "pr-longi-2",
    productId: "panel-longi-590",
    authorName: "Waqas Ahmed",
    city: { en: "Rawalpindi (Chaklala Scheme 3)", ur: "راولپنڈی (چکلالہ اسکیم 3)" },
    rating: 5,
    title: {
      en: "Zero micro-cracks, safe wooden pallet delivery",
      ur: "محفوظ پیکنگ اور بغیر کسی نقصان کے ترسیل",
    },
    comment: {
      en: "Same-day pickup from Islamabad warehouse. Every module had clean glass and factory framing.",
      ur: "اسلام آباد گودام سے اسی دن ترسیل مل گئی۔ تمام پینلز بالکل محفوظ اور اصلی فیکٹری پیکنگ میں تھے۔",
    },
    date: "2026-06-30",
    verifiedPurchase: true,
    helpfulCount: 8,
  },
  {
    id: "pr-longi-3",
    productId: "panel-longi-590",
    authorName: "Usman Ghani",
    city: { en: "Peshawar (Hayatabad)", ur: "پشاور (حیات آباد)" },
    rating: 4,
    title: {
      en: "Very consistent output on cloudy mornings",
      ur: "ابر آلود صبح میں بھی متوازن پیداوار",
    },
    comment: {
      en: "Noticeably stronger low-light performance compared to my older P-Type 545W panels. Packaging for Peshawar cargo was secure.",
      ur: "پرانے 545 واٹ پینلز کے مقابلے میں کم دھوپ میں کارکردگی نمایاں طور پر بہتر ہے۔",
    },
    date: "2026-05-27",
    verifiedPurchase: true,
    helpfulCount: 5,
  },

  // panel-jinko-585
  {
    id: "pr-jinko-1",
    productId: "panel-jinko-585",
    authorName: "Hamza Tariq",
    city: { en: "Lahore (Bahria Town)", ur: "لاہور (بحریہ ٹاؤن)" },
    rating: 5,
    title: {
      en: "Best price-to-watt N-Type module right now",
      ur: "موجودہ مارکیٹ میں قیمت کے لحاظ سے بہترین این ٹائپ پینل",
    },
    comment: {
      en: "Ordered 12 Jinko Tiger Neo panels via bank transfer. Serial verification worked instantly on the Jinko website.",
      ur: "بینک ٹرانسفر کے ذریعے 12 جنکو پینلز آرڈر کیے۔ جنکو ویب سائٹ پر سیریل نمبر فوراً ویریفائی ہو گئے۔",
    },
    date: "2026-07-10",
    verifiedPurchase: true,
    helpfulCount: 12,
  },
  {
    id: "pr-jinko-2",
    productId: "panel-jinko-585",
    authorName: "Rizwan Malik",
    city: { en: "Gujranwala (DC Colony)", ur: "گوجرانوالہ (ڈی سی کالونی)" },
    rating: 4,
    title: {
      en: "Reliable output in peak summer temperatures",
      ur: "شدید گرمی میں قابلِ اعتماد کارکردگی",
    },
    comment: {
      en: "Low temperature coefficient makes a real difference between 1 PM and 3 PM. Good packaging and clear invoice.",
      ur: "دوپہر 1 سے 3 بجے کی تیز دھوپ میں بھی کارکردگی برقرار رہتی ہے۔",
    },
    date: "2026-06-03",
    verifiedPurchase: true,
    helpfulCount: 6,
  },
  {
    id: "pr-jinko-3",
    productId: "panel-jinko-585",
    authorName: "Noman Sheikh",
    city: { en: "Sialkot (Cantt)", ur: "سیالکوٹ (کینٹ)" },
    rating: 4,
    title: {
      en: "Original A-grade stock, wish free shipping threshold was lower",
      ur: "اصلی اے گریڈ اسٹاک، کارگو چارجز تھوڑے مناسب ہوتے تو بہتر تھا",
    },
    comment: {
      en: "Bought 4 panels to expand an existing string. Panels are genuine and match specs, paid standard insured cargo since order was below Rs. 200k.",
      ur: "موجودہ سسٹم بڑھانے کے لیے 4 پینلز لیے۔ پینلز بالکل اصلی ہیں اور وقت پر پہنچے۔",
    },
    date: "2026-04-29",
    verifiedPurchase: false,
    helpfulCount: 3,
  },

  // panel-canadian-610
  {
    id: "pr-canadian-1",
    productId: "panel-canadian-610",
    authorName: "Shahzad Akram",
    city: { en: "Karachi (Clifton)", ur: "کراچی (کلفٹن)" },
    rating: 5,
    title: {
      en: "Higher wattage saved roof space on our small terrace",
      ur: "زیادہ واٹ کی وجہ سے چھوٹی چھت پر کم پینلز میں کام بن گیا",
    },
    comment: {
      en: "610W per panel let us fit a 7.3kW array where 550W panels wouldn't fit. Build quality and double-glass finish feel very durable for Karachi sea breeze.",
      ur: "610 واٹ پینلز کی وجہ سے کم جگہ میں زیادہ کلو واٹ سسٹم لگ گیا۔ کراچی کے موسم کے لیے ڈبل گلاس بہت پائیدار ہے۔",
    },
    date: "2026-07-15",
    verifiedPurchase: true,
    helpfulCount: 11,
  },
  {
    id: "pr-canadian-2",
    productId: "panel-canadian-610",
    authorName: "Farhan Javed",
    city: { en: "Islamabad (I-8)", ur: "اسلام آباد (I-8)" },
    rating: 5,
    title: {
      en: "Clean flash-test sheet provided with serials",
      ur: "سیریل نمبرز کے ساتھ فلیش ٹیسٹ شیٹ بھی فراہم کی گئی",
    },
    comment: {
      en: "All 10 panels delivered with matching flash reports and official Canadian Solar warranty card.",
      ur: "تمام 10 پینلز فلیش رپورٹ اور آفیشل وارنٹی کارڈ کے ساتھ موصول ہوئے۔",
    },
    date: "2026-05-19",
    verifiedPurchase: true,
    helpfulCount: 7,
  },

  // inv-inverex-8kw
  {
    id: "pr-nitrox-1",
    productId: "inv-inverex-8kw",
    authorName: "Kashif Mahmood",
    city: { en: "Karachi (DHA Phase 6)", ur: "کراچی (ڈی ایچ اے فیز 6)" },
    rating: 5,
    title: {
      en: "Silent fanless IP65 body that runs cool indoors",
      ur: "خاموش IP65 باڈی، گھر کے اندر کوئی شور نہیں",
    },
    comment: {
      en: "Upgraded from a noisy 5kW fan inverter to the Nitrox 8kW IP65. Zero fan noise, smart load port handles our heavy ACs cleanly, and touchscreen setup is very intuitive.",
      ur: "پرانے شور کرنے والے انورٹر کی جگہ نائٹروکس 8 کلو واٹ لگوایا۔ بالکل خاموش چلتا ہے اور اسمارٹ لوڈ پورٹ بہت کارآمد ہے۔",
    },
    date: "2026-07-21",
    verifiedPurchase: true,
    helpfulCount: 16,
  },
  {
    id: "pr-nitrox-2",
    productId: "inv-inverex-8kw",
    authorName: "Sanaullah Khan",
    city: { en: "Islamabad (G-13)", ur: "اسلام آباد (G-13)" },
    rating: 5,
    title: {
      en: "Official 5-year Inverex warranty card stamped on delivery",
      ur: "ڈیلیوری پر 5 سالہ آفیشل انوریکس وارنٹی کارڈ مہر کے ساتھ ملا",
    },
    comment: {
      en: "Pairs effortlessly with our 48V Pylontech lithium bank via BMS cable. Wi-Fi logger connected in 2 minutes.",
      ur: "پائلون ٹیک لیتھیم بیٹری کے ساتھ بی ایم ایس کیبل کے ذریعے فوراً کنیکٹ ہو گیا۔ وائی فائی لاگر بھی 2 منٹ میں سیٹ ہو گیا۔",
    },
    date: "2026-06-18",
    verifiedPurchase: true,
    helpfulCount: 9,
  },
  {
    id: "pr-nitrox-3",
    productId: "inv-inverex-8kw",
    authorName: "Adeel Butt",
    city: { en: "Lahore (Wapda Town)", ur: "لاہور (واپڈا ٹاؤن)" },
    rating: 4,
    title: {
      en: "Great inverter, mobile app UI could be faster",
      ur: "انورٹر لاجواب ہے، موبائل ایپ تھوڑی تیز ہو سکتی ہے",
    },
    comment: {
      en: "Hardware itself is rock solid with zero overheating in July. The Solarman app refreshes every 5 minutes which is normal, though live Bluetooth view is handy.",
      ur: "انورٹر کی کارکردگی جولائی کی گرمی میں بھی بہترین ہے۔ ایپ 5 منٹ بعد اپڈیٹ ہوتی ہے جو معمول کی بات ہے۔",
    },
    date: "2026-05-12",
    verifiedPurchase: true,
    helpfulCount: 6,
  },

  // inv-goodwe-6kw
  {
    id: "pr-goodwe-1",
    productId: "inv-goodwe-6kw",
    authorName: "Omer Farooq",
    city: { en: "Islamabad (F-11)", ur: "اسلام آباد (F-11)" },
    rating: 5,
    title: {
      en: "Best 6kW hybrid for 5–10 Marla homes",
      ur: "5 سے 10 مرلہ گھروں کے لیے بہترین 6 کلو واٹ ہائبرڈ",
    },
    comment: {
      en: "UPS-grade 10ms switchover keeps routers and MacBooks online seamlessly. SEMS portal charts are super clean.",
      ur: "10 ملی سیکنڈ سوئچ اوور کی وجہ سے وائی فائی اور لیپ ٹاپ بالکل بند نہیں ہوتے۔ ایپ کے چارٹس بہت واضح ہیں۔",
    },
    date: "2026-07-04",
    verifiedPurchase: true,
    helpfulCount: 10,
  },
  {
    id: "pr-goodwe-2",
    productId: "inv-goodwe-6kw",
    authorName: "Hina Yousaf",
    city: { en: "Rawalpindi (Satellite Town)", ur: "راولپنڈی (سیٹلائٹ ٹاؤن)" },
    rating: 4,
    title: {
      en: "Compact wall mount and reliable after-sales guidance",
      ur: "کم جگہ گھیرنے والا ڈیزائن اور اچھی سپورٹ",
    },
    comment: {
      en: "Our electrician called Smart Sun Power for BMS pinout settings and they guided him over WhatsApp within 5 minutes.",
      ur: "ہمارے الیکٹریشن نے سیٹنگز کے لیے رابطہ کیا تو کمپنی نے 5 منٹ میں واٹس ایپ پر مکمل رہنمائی کر دی۔",
    },
    date: "2026-05-29",
    verifiedPurchase: true,
    helpfulCount: 4,
  },
  {
    id: "pr-goodwe-3",
    productId: "inv-goodwe-6kw",
    authorName: "Majid Ali",
    city: { en: "Abbottabad", ur: "ایبٹ آباد" },
    rating: 3,
    title: {
      en: "Good unit, needed separate CT clamp extension cable",
      ur: "انورٹر اچھا ہے مگر سی ٹی کلیمپ کی تار چھوٹی پڑ گئی",
    },
    comment: {
      en: "Inverter works great and stays cool. Because our main DB is far from the inverter wall, we had to buy an extended CT cable locally.",
      ur: "انورٹر بہترین کام کرتا ہے، بس ہمارے مین بورڈ کا فاصلہ زیادہ ہونے کی وجہ سے سی ٹی کیبل لمبی کرنی پڑی۔",
    },
    date: "2026-04-15",
    verifiedPurchase: true,
    helpfulCount: 5,
  },

  // inv-solis-15kw
  {
    id: "pr-solis-1",
    productId: "inv-solis-15kw",
    authorName: "Chaudhry Pervaiz",
    city: { en: "Lahore (Gulberg)", ur: "لاہور (گلبرگ)" },
    rating: 5,
    title: {
      en: "Rock-solid three-phase grid-tie workhorse",
      ur: "تھری فیز آن گرڈ کے لیے انتہائی مضبوط اور پائیدار انورٹر",
    },
    comment: {
      en: "Running 24 panels across dual MPPT strings on our office building. High efficiency and zero fault codes in 6 months.",
      ur: "دفتر کی عمارت پر 24 پینلز کے ساتھ 6 ماہ سے بغیر کسی ایرر کے بہترین کارکردگی دے رہا ہے۔",
    },
    date: "2026-06-22",
    verifiedPurchase: true,
    helpfulCount: 8,
  },
  {
    id: "pr-solis-2",
    productId: "inv-solis-15kw",
    authorName: "Taimoor Shah",
    city: { en: "Karachi (Korangi Industrial)", ur: "کراچی (کورنگی انڈسٹریل)" },
    rating: 5,
    title: {
      en: "Fast dispatch from Karachi office with invoice",
      ur: "کراچی دفتر سے فوری ترسیل اور مکمل انوائس",
    },
    comment: {
      en: "Same-day delivery to our factory with official warranty registration and Solis Wi-Fi stick included.",
      ur: "فیکٹری میں اسی دن ترسیل، آفیشل وارنٹی اور وائی فائی اسٹک ساتھ ملی۔",
    },
    date: "2026-05-08",
    verifiedPurchase: true,
    helpfulCount: 5,
  },

  // bat-pylontech-us5000
  {
    id: "pr-pylon-1",
    productId: "bat-pylontech-us5000",
    authorName: "Zainab Raza",
    city: { en: "Islamabad (Bahria Enclave)", ur: "اسلام آباد (بحریہ انکلیو)" },
    rating: 5,
    title: {
      en: "Replaced 4 tubular batteries, night and day difference",
      ur: "4 ٹیوبلر بیٹریوں کی جگہ لی، زمین آسمان کا فرق ہے",
    },
    comment: {
      en: "No acid smell, no distilled water top-ups, charges back to 100% in under 2 hours on solar. Works seamlessly with our Inverex Nitrox.",
      ur: "نہ تیزاب کی بو، نہ پانی ڈالنے کی جھنجھٹ اور سولر پر 2 گھنٹے سے کم وقت میں فل چارج ہو جاتی ہے۔",
    },
    date: "2026-07-17",
    verifiedPurchase: true,
    helpfulCount: 17,
  },
  {
    id: "pr-pylon-2",
    productId: "bat-pylontech-us5000",
    authorName: "Haris Qadir",
    city: { en: "Karachi (Gulshan-e-Iqbal)", ur: "کراچی (گلشن اقبال)" },
    rating: 5,
    title: {
      en: "95% usable depth of discharge is a game changer",
      ur: "95 فیصد قابلِ استعمال بیک اپ واقعی کمال ہے",
    },
    comment: {
      en: "Delivered sealed with genuine Pylontech serials and original orange DC power cables. Backup easily lasts 8+ hours on essential home load.",
      ur: "اصل سیل پیکنگ اور اورنج ڈی سی کیبلز کے ساتھ موصول ہوئی۔ گھریلو لوڈ پر 8 گھنٹے سے زائد بیک اپ ملتا ہے۔",
    },
    date: "2026-06-12",
    verifiedPurchase: true,
    helpfulCount: 11,
  },
  {
    id: "pr-pylon-3",
    productId: "bat-pylontech-us5000",
    authorName: "Arsalan Tariq",
    city: { en: "Multan (Wapda Town)", ur: "ملتان (واپڈا ٹاؤن)" },
    rating: 4,
    title: {
      en: "Solid build, remember to order wall/rack brackets",
      ur: "معیاری بیٹری ہے، وال بریکٹ ساتھ آرڈر کرنا نہ بھولیں",
    },
    comment: {
      en: "Battery is heavy (~39kg) and super solid. Smart Sun Power advised adding a compact cabinet rack which kept everything neat.",
      ur: "بیٹری وزنی اور مضبوط ہے۔ کمپنی کے مشورے سے چھوٹا ریک لگوایا جس سے سیٹ اپ بہت صاف ہو گیا۔",
    },
    date: "2026-05-03",
    verifiedPurchase: true,
    helpfulCount: 4,
  },

  // bat-narada-5kwh intentionally starts with 0 reviews to showcase the real-world unrated/new product state.

  // acc-l2-structure
  {
    id: "pr-l2-1",
    productId: "acc-l2-structure",
    authorName: "Mubashir Hassan",
    city: { en: "Rawalpindi (Askari 14)", ur: "راولپنڈی (عسکری 14)" },
    rating: 5,
    title: {
      en: "True 14-gauge hot-dip galvanized steel",
      ur: "حقیقی 14 گیج ہاٹ ڈپ گیلوانائزڈ اسٹیل",
    },
    comment: {
      en: "Checked thickness with a vernier caliper, and it is true 14G as promised. Stainless steel nuts, bolts, and rawl bolts were included in the kit.",
      ur: "گیج چیک کیا تو وعدے کے مطابق بالکل 14 گیج نکلا۔ اسٹین لیس اسٹیل نٹ بولٹ بھی کٹ میں شامل تھے۔",
    },
    date: "2026-06-25",
    verifiedPurchase: true,
    helpfulCount: 10,
  },
  {
    id: "pr-l2-2",
    productId: "acc-l2-structure",
    authorName: "Sohail Anwer",
    city: { en: "Karachi (North Nazimabad)", ur: "کراچی (نارتھ ناظم آباد)" },
    rating: 4,
    title: {
      en: "Survived heavy monsoon gusts without rattling",
      ur: "تیز مون سون ہواؤں میں بھی بالکل مضبوط رہا",
    },
    comment: {
      en: "Clean weld-free bolted assembly so zinc coating stays intact. Good value compared to local fabricated frames.",
      ur: "بغیر ویلڈنگ کے بولٹڈ فریم ہے جس سے زنک کوٹنگ خراب نہیں ہوتی۔",
    },
    date: "2026-05-17",
    verifiedPurchase: true,
    helpfulCount: 5,
  },
  {
    id: "pr-l2-3",
    productId: "acc-l2-structure",
    authorName: "Irfan Ullah",
    city: { en: "Islamabad (Soan Garden)", ur: "اسلام آباد (سواں گارڈن)" },
    rating: 3,
    title: {
      en: "Sturdy metal, assembly sheet could have clearer diagrams",
      ur: "مٹیریل مضبوط ہے مگر اسمبلی ڈائیگرام مزید واضح ہونی چاہیے",
    },
    comment: {
      en: "Material quality is great. If you are installing with a local technician, ask Smart Sun Power for their tilt angle chart on WhatsApp.",
      ur: "مٹیریل بہت اچھا ہے، اگر لوکل ٹیکنیشن سے لگوائیں تو واٹس ایپ پر اینگل چارٹ ضرور منگوا لیں۔",
    },
    date: "2026-04-08",
    verifiedPurchase: false,
    helpfulCount: 3,
  },

  // acc-protection-db
  {
    id: "pr-db-1",
    productId: "acc-protection-db",
    authorName: "Engr. Waqar Younis",
    city: { en: "Islamabad (Sector G-9)", ur: "اسلام آباد (سیکٹر G-9)" },
    rating: 5,
    title: {
      en: "Properly pre-wired with genuine CHINT SPDs and DC fuses",
      ur: "اصلی چنٹ ایس پی ڈی اور ڈی سی فیوز کے ساتھ مکمل پری وائرڈ",
    },
    comment: {
      en: "Saved half a day of installation time. Every wire has proper ferrules, 1000V DC SPDs, and clear printed breaker labels.",
      ur: "انسٹالیشن کا آدھا دن بچ گیا۔ ہر تار پر فیرولز، 1000 وولٹ ڈی سی ایس پی ڈی اور واضح پرنٹڈ لیبلز لگے ہیں۔",
    },
    date: "2026-07-12",
    verifiedPurchase: true,
    helpfulCount: 13,
  },
  {
    id: "pr-db-2",
    productId: "acc-protection-db",
    authorName: "Rashid Minhas",
    city: { en: "Lahore (Valencia Town)", ur: "لاہور (ویلنشیا ٹاؤن)" },
    rating: 5,
    title: {
      en: "Over/under voltage protector saved our inverter during surge",
      ur: "وولٹیج پروٹیکٹر نے سرج کے دوران ہمارے انورٹر کو بچا لیا",
    },
    comment: {
      en: "WAPDA voltage spiked to 275V last week and the built-in AC protector cut off cleanly in milliseconds. Must-have safety box.",
      ur: "پچھلے ہفتے واپڈا وولٹیج 275 تک چلے گئے اور اے سی پروٹیکٹر نے فوراً کٹ آف کر کے انورٹر کو محفوظ رکھا۔",
    },
    date: "2026-06-07",
    verifiedPurchase: true,
    helpfulCount: 9,
  },
]

export const SEED_PRODUCT_REVIEWS: ProductReview[] = RAW_SEED_PRODUCT_REVIEWS.map(
  (review, index) => ({
    ...review,
    // Leave every 5th reviewer without an avatar photo so initials fallback is also visibly tested.
    avatar:
      index % 5 === 4 ? undefined : AVATARS[index % AVATARS.length],
  })
)

export function getSeedProductReviews(productId: string): ProductReview[] {
  return SEED_PRODUCT_REVIEWS.filter((r) => r.productId === productId)
}

export function getSeedProductStats(productId: string): {
  average: number
  count: number
} {
  const list = getSeedProductReviews(productId)
  if (list.length === 0) return { average: 0, count: 0 }
  const sum = list.reduce((acc, r) => acc + r.rating, 0)
  return {
    average: Math.round((sum / list.length) * 10) / 10,
    count: list.length,
  }
}
