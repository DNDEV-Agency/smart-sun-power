import type { LocalizedText } from "@/data/catalog"
import type { AppLocale } from "@/i18n/routing"

export type ServiceGroup = "solutions" | "engineering"

export type ServiceSlug =
  | "residential-solar-solutions"
  | "commercial-solar-solutions"
  | "agricultural-solar-solutions"
  | "installation"
  | "consultation"
  | "maintenance"
  | "upgrading"
  | "dismantling"

export interface SolarService {
  slug: ServiceSlug
  group: ServiceGroup
  iconName:
    | "home"
    | "building"
    | "sprout"
    | "wrench"
    | "calendar"
    | "shield"
    | "trending"
    | "package"
  title: LocalizedText
  shortTitle: LocalizedText
  summary: LocalizedText
  description: LocalizedText
  includedMarkdown: LocalizedText
  startingPricePkr: number
  turnaround: LocalizedText
  image: string
  deliverables: LocalizedText[]
  steps: { title: LocalizedText; detail: LocalizedText }[]
  faqs: { q: LocalizedText; a: LocalizedText }[]
}

export const SERVICES: SolarService[] = [
  {
    slug: "residential-solar-solutions",
    group: "solutions",
    iconName: "home",
    title: {
      en: "Residential Solar Solutions",
      ur: "گھریلو سولر سولوشنز",
    },
    shortTitle: { en: "Residential Solar", ur: "گھریلو سولر" },
    summary: {
      en: "Custom 5kW, 10kW, 15kW, and 20kW on-grid and hybrid home solar systems with KE, IESCO, and LESCO net metering.",
      ur: "کے الیکٹرک، آئیسکو اور لیسکو نیٹ میٹرنگ کے ساتھ 5، 10، 15 اور 20 کلو واٹ گھریلو آن گرڈ اور ہائبرڈ سولر سسٹمز۔",
    },
    description: {
      en: "Cut rising monthly electricity bills across Bahria Town Karachi, Islamabad, Rawalpindi, and Lahore with engineered home solar systems. We size every plant around your 12-month unit history, roof orientation, and inverter AC load, using barcode-verified Tier-1 panels, hot-dip galvanized structures, and full DISCO green-meter filing.",
      ur: "بحریہ ٹاؤن کراچی، اسلام آباد، راولپنڈی اور لاہور میں بجلی کے بڑھتے بلوں سے نجات پائیں۔ ہم آپ کے 12 ماہ کے بجلی یونٹس، چھت کی ساخت اور اے سی لوڈ کے مطابق ٹیر-1 پینلز، گیلوانائزڈ فریم اور مکمل نیٹ میٹرنگ کے ساتھ گھریلو سولر سسٹم ڈیزائن اور نصب کرتے ہیں۔",
    },
    includedMarkdown: {
      en: `Smart Sun Power designs turnkey residential solar plants from **5kW to 20kW** tailored for 5 Marla, 10 Marla, 1 Kanal, and villa rooftops across Pakistan.

### System Options & Load Coverage
- **5kW Hybrid or On-Grid**: Built for 2 to 3 bedroom homes consuming 550 to 700 units per month. Comfortably runs 1 to 2 inverter ACs, refrigerator, lights, fans, and home office loads.
- **10kW On-Grid or Hybrid + Lithium**: Our most installed size in Bahria Town Karachi and DHA/PWD Islamabad. Generates roughly 1,150 to 1,350 units per month and runs 3 to 4 inverter ACs with full net-metering export.
- **15kW to 20kW Three-Phase Plants**: Engineered for large residences running 4 to 6 ACs, water pumps, and EV chargers with zero-bill export capacity.

### Engineering & Hardware Scope
- **Factory-verified Tier-1 N-Type bifacial panels** (LONGi, JinkoSolar, Canadian Solar) scanned on site before mounting.
- **14-gauge hot-dip galvanized L2 or elevated shed framing** with SS-304 stainless fasteners and waterproof roof anchor sealing.
- **Complete AC/DC safety protection**: 1000V DC SPDs, DC/AC breakers, voltage guard, and twin copper earthing bores.
- **End-to-end green-meter filing** with K-Electric, IESCO, LESCO, or Bahria Town power management, plus mobile app generation monitoring.`,
      ur: `اسمارٹ سن پاور پاکستان بھر میں 5 مرلہ، 10 مرلہ، 1 کنال اور ولاز کے لیے **5 کلو واٹ سے 20 کلو واٹ** تک مکمل گھریلو سولر پلانٹس ڈیزائن اور نصب کرتا ہے۔

### سسٹم کی گنجائش اور گھریلو لوڈ
- **5 کلو واٹ ہائبرڈ یا آن گرڈ**: ماہانہ 550 تا 700 یونٹس استعمال کرنے والے گھروں کے لیے موزوں۔ 1 تا 2 انورٹر اے سی، فریج، لائٹس اور پنکھے آسانی سے چلاتا ہے۔
- **10 کلو واٹ آن گرڈ یا ہائبرڈ + لیتھیم**: بحریہ ٹاؤن کراچی اور اسلام آباد میں سب سے زیادہ نصب ہونے والا سسٹم۔ ماہانہ 1,150 تا 1,350 یونٹس پیدا کرتا ہے اور 3 تا 4 اے سی چلاتا ہے۔
- **15 تا 20 کلو واٹ تھری فیز سسٹم**: بڑے گھروں، 4 تا 6 اے سی اور زیادہ بجلی استعمال کے لیے زیرو بل نیٹ میٹرنگ کے ساتھ۔

### انجینئرنگ اور ہارڈویئر معیار
- **فیکٹری بارکوڈ تصدیق شدہ ٹیر-1 این ٹائپ بائی فیشل پینلز** (لونگی، جنکو، کینیڈین سولر)۔
- **14 گیج ہاٹ ڈپ گیلوانائزڈ فریم**، SS-304 اسٹین لیس نٹ بولٹ اور واٹر پروف سیلنگ۔
- **مکمل اے سی/ڈی سی سیفٹی پروٹیکشن**: 1000V سرج پروٹیکٹرز، بریکرز اور ڈبل کاپر ارتھنگ۔
- **کے الیکٹرک، آئیسکو اور لیسکو نیٹ میٹرنگ فائلنگ** اور موبائل ایپ مانیٹرنگ سیٹ اپ۔`,
    },
    startingPricePkr: 895000,
    turnaround: { en: "2 to 4 Working Days", ur: "2 تا 4 کاروباری دن" },
    image: "/images/live/live-scene-3.jpg",
    deliverables: [
      {
        en: "12-month bill audit and shade-free rooftop layout",
        ur: "12 ماہ کے بجلی بل اور چھت کے دھوپ و سائے کا انجینئرنگ جائزہ",
      },
      {
        en: "Tier-1 N-Type bifacial panels with on-site barcode verification",
        ur: "موقع پر بارکوڈ تصدیق کے ساتھ ٹیر-1 این ٹائپ بائی فیشل پینلز",
      },
      {
        en: "14-gauge galvanized framing, AC/DC protection DB, and dual copper earthing",
        ur: "14 گیج گیلوانائزڈ فریم، اے سی/ڈی سی پروٹیکشن باکس اور ڈبل کاپر ارتھنگ",
      },
      {
        en: "Complete KE, IESCO, or LESCO green-meter application and handover",
        ur: "کے الیکٹرک، آئیسکو یا لیسکو گرین میٹر فائلنگ اور مکمل حوالگی",
      },
    ],
    steps: [
      {
        title: { en: "Bill & Roof Assessment", ur: "بل اور چھت کا سروے" },
        detail: {
          en: "Review 12-month kWh usage, shadow lines, and single vs three-phase meter specs.",
          ur: "سالانہ بجلی یونٹس، چھت کی جگہ اور میٹر فیز کا مکمل جائزہ۔",
        },
      },
      {
        title: { en: "System Design & Quote", ur: "ڈیزائن اور شفاف کوٹیشن" },
        detail: {
          en: "Receive an itemized PKR quote comparing on-grid vs hybrid lithium payback.",
          ur: "آن گرڈ اور ہائبرڈ لیتھیم کی قیمت اور بچت کا واضح موازنہ۔",
        },
      },
      {
        title: { en: "2 to 3 Day Installation", ur: "2 تا 3 دن میں تنصیب" },
        detail: {
          en: "Clean cable trays, galvanized structure, earthing bores, and full load testing.",
          ur: "معیاری فریم، کیبل ٹرے، ارتھنگ اور مکمل لوڈ ٹیسٹنگ۔",
        },
      },
      {
        title: { en: "Net Metering Activation", ur: "نیٹ میٹرنگ کی تکمیل" },
        detail: {
          en: "DISCO inspection coordination, green-meter installation, and warranty handover.",
          ur: "ڈسکو معائنہ، گرین میٹر کی تنصیب اور وارنٹی کارڈز کی حوالگی۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Which residential size is right for a 10 Marla or 250 sq yd home?",
          ur: "10 مرلہ یا 250 گز کے گھر کے لیے کون سا سولر سائز موزوں ہے؟",
        },
        a: {
          en: "Most 10 Marla or 250 sq yd homes consuming 800 to 1,200 monthly units choose a 10kW on-grid or 10kW hybrid lithium system for near-zero net bills.",
          ur: "ماہانہ 800 تا 1,200 یونٹس استعمال کرنے والے زیادہ تر 10 مرلہ یا 250 گز گھروں کے لیے 10 کلو واٹ آن گرڈ یا ہائبرڈ سسٹم بہترین رہتا ہے۔",
        },
      },
      {
        q: {
          en: "Do you handle Bahria Town Karachi and IESCO net metering?",
          ur: "کیا آپ بحریہ ٹاؤن کراچی اور آئیسکو نیٹ میٹرنگ خود مکمل کرتے ہیں؟",
        },
        a: {
          en: "Yes. Our Karachi and Islamabad engineering offices handle all drawings, earthing reports, applications, and utility inspections end to end.",
          ur: "جی ہاں، ہمارے کراچی اور اسلام آباد دفاتر تمام ڈایاگرام، ارتھنگ رپورٹس اور منظوری کا مکمل عمل خود سرانجام دیتے ہیں۔",
        },
      },
    ],
  },
  {
    slug: "commercial-solar-solutions",
    group: "solutions",
    iconName: "building",
    title: {
      en: "Commercial & Industrial Solar Solutions",
      ur: "کمرشل اور انڈسٹریل سولر سولوشنز",
    },
    shortTitle: { en: "Commercial Solar", ur: "کمرشل سولر" },
    summary: {
      en: "20kW to 250kW+ three-phase solar plants engineered for offices, schools, clinics, plazas, warehouses, and factories.",
      ur: "دفاتر، اسکولز، کلینکس، پلازوں، گوداموں اور فیکٹریوں کے لیے 20 سے 250+ کلو واٹ تھری فیز کمرشل سولر پلانٹس۔",
    },
    description: {
      en: "High commercial electricity tariffs and peak-hour penalties cut straight into operating margins. Smart Sun Power designs and commissions three-phase solar plants using Sungrow, Fox ESS, Solis, and GoodWe commercial string inverters so schools, hospitals, offices, and industrial facilities lock in predictable daytime energy costs with rapid ROI.",
      ur: "کمرشل بجلی کے بھاری نرخ اور پیک آور چارجز کاروباری منافع کو متاثر کرتے ہیں۔ اسمارٹ سن پاور اسکولوں، اسپتالوں، دفاتر اور فیکٹریوں کے لیے سنگرو، فاکس اور سولس تھری فیز انورٹرز کے ساتھ اعلیٰ کارکردگی کے کمرشل پلانٹس نصب کرتا ہے۔",
    },
    includedMarkdown: {
      en: `Commercial and industrial tariffs in Pakistan make solar one of the highest-return capital upgrades available to businesses, often paying back in **18 to 26 months**.

### Built for Business Continuity
- **Scale from 20kW to 250kW+**: Engineered for schools (including campus rooftops), clinics, commercial plazas, petrol stations, cold storage units, and light manufacturing.
- **Commercial String Inverters**: High-efficiency Sungrow, Fox ESS, and Solis three-phase inverters with multi-MPPT tracking, AFCI arc-fault safety, and zero-export or net-metering control.
- **Generator Synchronization**: Optional fuel-saver integration so solar offsets daytime diesel consumption automatically during utility outages.

### Commercial Engineering Deliverables
- **Detailed load profile and ROI projection** based on peak/off-peak commercial MDI bills.
- **Structural wind-load framing** for RCC rooftops, steel warehouse sheds, and parking canopies.
- **Industrial-grade AC/DC switchgear**, cable ladders, lightning arrestors, and tested copper earthing grids.
- **Dedicated O&M maintenance schedule** and cloud fleet monitoring for facility managers.`,
      ur: `پاکستان میں کمرشل بجلی کے نرخوں کے باعث سولر کاروبار کے لیے تیز ترین منافع بخش سرمایہ کاری ہے، جو عموماً **18 سے 26 ماہ** میں اپنی لاگت پوری کر لیتی ہے۔

### کاروباری ضروریات کے مطابق انجینئرنگ
- **20 کلو واٹ سے 250+ کلو واٹ تک پلانٹس**: اسکولز، کلینکس، کمرشل پلازے، پٹرول پمپس، کولڈ اسٹوریج اور فیکٹریوں کے لیے موزوں۔
- **کمرشل تھری فیز انورٹرز**: سنگرو، فاکس اور سولس کے اعلیٰ کارکردگی والے انورٹرز، AFCI سیفٹی اور نیٹ میٹرنگ یا زیرو ایکسپورٹ کنٹرول کے ساتھ۔
- **جنریٹر فیول سیور انٹیگریشن**: واپڈا بند ہونے پر ڈیزل جنریٹر کے ساتھ سنکرونائزیشن تاکہ ایندھن کی لاگت کم ہو۔

### کمرشل پراجیکٹ میں شامل خدمات
- **کمرشل MDI بل اور پیک آور لوڈ تجزیہ** اور شفاف آر او آئی رپورٹ۔
- **آر سی سی چھت، شیڈ اور پارکنگ کینوپی** کے لیے مضبوط اسٹرکچرل ڈیزائن۔
- **انڈسٹریل سوئچ گیئر، کیبل ٹرے، لائٹننگ اریسٹر** اور ٹیسٹ شدہ کاپر ارتھنگ۔
- **کلاؤڈ مانیٹرنگ اور باقاعدہ او اینڈ ایم مینٹیننس** سپورٹ۔`,
    },
    startingPricePkr: 2450000,
    turnaround: { en: "5 to 14 Working Days", ur: "5 تا 14 کاروباری دن" },
    image: "/images/live/project-bahria-4.jpg",
    deliverables: [
      {
        en: "Commercial load profile, shading simulation, and 25-year ROI model",
        ur: "کمرشل لوڈ تجزیہ، شیڈنگ اسٹڈی اور 25 سالہ بچت ماڈل",
      },
      {
        en: "Sungrow, Fox ESS, or Solis three-phase commercial inverters",
        ur: "سنگرو، فاکس یا سولس کے تھری فیز کمرشل انورٹرز",
      },
      {
        en: "Industrial switchgear, lightning protection, and tested earthing grid",
        ur: "انڈسٹریل سوئچ گیئر، آسمانی بجلی سے تحفظ اور ٹیسٹ شدہ ارتھنگ",
      },
      {
        en: "Three-phase net metering or zero-export / genset fuel-saver integration",
        ur: "تھری فیز نیٹ میٹرنگ یا جنریٹر فیول سیور انٹیگریشن",
      },
    ],
    steps: [
      {
        title: { en: "Energy & Roof Audit", ur: "انرجی اور سائٹ آڈٹ" },
        detail: {
          en: "Analyze MDI bills, daytime load curves, transformer capacity, and roof structure.",
          ur: "ایم ڈی آئی بلز، دن کے لوڈ اور چھت کی مضبوطی کا تکنیکی معائنہ۔",
        },
      },
      {
        title: { en: "Engineering Proposal", ur: "انجینئرنگ پروپوزل" },
        detail: {
          en: "Deliver single-line electrical drawings, generation forecasts, and payback schedule.",
          ur: "سنگل لائن ڈایاگرام، پیداواری تخمینہ اور مالی بچت کی تفصیل۔",
        },
      },
      {
        title: { en: "Zero-Disruption Install", ur: "بغیر تعطل تنصیب" },
        detail: {
          en: "Scheduled execution with minimal downtime during business or school hours.",
          ur: "کاروباری اوقات متاثر کیے بغیر محفوظ اور منظم تنصیب۔",
        },
      },
      {
        title: { en: "Commissioning & O&M", ur: "کمیشننگ اور مینٹیننس" },
        detail: {
          en: "Full testing, utility green-meter approval, and scheduled quarterly servicing.",
          ur: "مکمل ٹیسٹنگ، گرین میٹر منظوری اور سہ ماہی مینٹیننس سپورٹ۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can commercial solar run alongside our existing diesel generator?",
          ur: "کیا کمرشل سولر ہمارے موجودہ ڈیزل جنریٹر کے ساتھ کام کر سکتا ہے؟",
        },
        a: {
          en: "Yes. With a fuel-saver controller, solar supplies daytime demand first so your diesel generator runs at lower load and burns significantly less fuel.",
          ur: "جی ہاں، فیول سیور کنٹرولر کے ذریعے سولر دن کا لوڈ سنبھالتا ہے جس سے جنریٹر کے ڈیزل خرچ میں نمایاں کمی آتی ہے۔",
        },
      },
    ],
  },
  {
    slug: "agricultural-solar-solutions",
    group: "solutions",
    iconName: "sprout",
    title: {
      en: "Agricultural Solar Solutions",
      ur: "زرعی سولر سولوشنز",
    },
    shortTitle: { en: "Agricultural Solar", ur: "زرعی سولر" },
    summary: {
      en: "Solar tube wells, VFD water pumping, and off-grid farm power engineered to replace costly diesel and unreliable rural feeders.",
      ur: "مہنگے ڈیزل اور دیہی لوڈشیڈنگ کا پائیدار حل: سولر ٹیوب ویل، وی ایف ڈی واٹر پمپنگ اور فارم ہاؤس پاور سسٹمز۔",
    },
    description: {
      en: "Diesel fuel and irregular rural electricity feeders make irrigation one of the heaviest costs for Pakistani farmers. Smart Sun Power engineers rugged solar tube-well pumping systems (5HP to 50HP+), ground-mounted arrays, and off-grid farm power setups built for dust, heat, and remote fields across Sindh, Punjab, and Balochistan.",
      ur: "ڈیزل کی بڑھتی قیمتیں اور دیہی فیڈرز کی لوڈشیڈنگ کسانوں کے لیے بڑا چیلنج ہیں۔ اسمارٹ سن پاور سندھ، پنجاب اور بلوچستان کے کھیتوں اور فارمز کے لیے 5 سے 50+ ہارس پاور سولر ٹیوب ویل، گراؤنڈ ماؤنٹڈ پینلز اور آف گرڈ فارم سسٹمز نصب کرتا ہے۔",
    },
    includedMarkdown: {
      en: `Smart Sun Power designs heavy-duty **agricultural solar pumping and farm energy systems** that eliminate recurring diesel bills and operate reliably miles away from grid transformers.

### Core Agricultural Applications
- **Solar Tube Wells & VFD Pumping (5HP to 50HP+)**: Direct solar-to-VFD drive systems compatible with existing submersible and turbine motors, delivering steady water flow from sunrise to late afternoon.
- **Off-Grid Farmhouses, Dairy & Poultry Sheds**: Reliable daytime and battery-backed power for ventilation fans, cooling pads, milking units, and cold rooms.
- **Remote Field Power & Drip Irrigation**: Independent solar arrays for water-level sensors, pressurized drip irrigation pumps, and security lighting without running expensive transmission cables.

### Built for Harsh Rural Conditions
- **Heavy wind-rated ground-mount galvanized structures** anchored in reinforced concrete pedestals.
- **IP65 / dust-protected VFD enclosures** with dry-run, phase-loss, and surge protection.
- **Low-degradation N-Type bifacial panels** engineered to maintain high output in 48°C open-field sun.
- **On-site operator training** so farm staff can switch, clean, and monitor pumps effortlessly.`,
      ur: `اسمارٹ سن پاور مضبوط **زرعی سولر ٹیوب ویل اور فارم پاور سسٹمز** تیار کرتا ہے جو ڈیزل کے روزمرہ اخراجات ختم کرتے ہیں اور دور دراز کھیتوں میں بھی بلا تعطل کام کرتے ہیں۔

### اہم زرعی استعمالات
- **سولر ٹیوب ویل اور VFD پمپنگ (5HP تا 50HP+)**: موجودہ سبمرسیبل اور ٹربائن موٹروں کے ساتھ مکمل مطابقت، صبح سے شام تک مستقل پانی کی فراہمی۔
- **فارم ہاؤسز، ڈیری اور پولٹری شیڈز**: پنکھوں، کولنگ پیڈز، کولڈ رومز اور لائٹنگ کے لیے قابلِ اعتماد سولر اور بیٹری بیک اپ۔
- **ڈرپ ایریگیشن اور دور دراز کھیت**: مہنگی بجلی کی تاریں بچھائے بغیر سینسرز، آبپاشی پمپس اور سیکیورٹی لائٹس کے لیے آزاد سولر پاور۔

### سخت دیہی موسم کے لیے مضبوط ڈیزائن
- **کنکریٹ فاؤنڈیشن کے ساتھ ہیوی ڈیوٹی گیلوانائزڈ گراؤنڈ ماؤنٹ اسٹرکچر**۔
- **ڈسٹ پروف VFD انورٹر باکس**، ڈرائی رن اور سرج پروٹیکشن کے ساتھ۔
- **48 ڈگری گرمی میں مستحکم پیداوار دینے والے این ٹائپ بائی فیشل پینلز**۔
- **موقع پر فارم اسٹاف کی مکمل تربیت** تاکہ پمپ چلانا اور صفائی آسان رہے۔`,
    },
    startingPricePkr: 680000,
    turnaround: { en: "3 to 7 Working Days", ur: "3 تا 7 کاروباری دن" },
    image: "/images/scene-rooftop-install.jpg",
    deliverables: [
      {
        en: "Bore depth, head pressure, and HP motor sizing assessment",
        ur: "بور کی گہرائی، واٹر ہیڈ اور موٹر ہارس پاور کا تکنیکی حساب",
      },
      {
        en: "Heavy ground-mounted galvanized framing with concrete foundations",
        ur: "کنکریٹ پیڈسٹل کے ساتھ مضبوط گراؤنڈ ماؤنٹ گیلوانائزڈ اسٹرکچر",
      },
      {
        en: "Solar VFD drive with dry-run, overload, and lightning protection",
        ur: "ڈرائی رن، اوور لوڈ اور لائٹننگ پروٹیکشن والا سولر VFD ڈرائیو",
      },
      {
        en: "On-site testing, water-flow commissioning, and operator walkthrough",
        ur: "موقع پر واٹر فلو ٹیسٹنگ اور فارم اسٹاف کی عملی تربیت",
      },
    ],
    steps: [
      {
        title: { en: "Pump & Bore Sizing", ur: "موٹر اور بور کا جائزہ" },
        detail: {
          en: "Verify motor HP, water table depth, delivery pipe size, and daily irrigation hours.",
          ur: "موٹر کی طاقت، پانی کی گہرائی اور یومیہ آبپاشی کے اوقات کا تعین۔",
        },
      },
      {
        title: { en: "Array & VFD Matching", ur: "پینلز اور VFD کا انتخاب" },
        detail: {
          en: "Size PV wattage 1.3x to 1.5x motor rating so pumping starts early and runs late.",
          ur: "موٹر کے مطابق درست سولر گنجائش تاکہ صبح جلدی اور شام دیر تک پانی ملے۔",
        },
      },
      {
        title: { en: "Field Installation", ur: "فیلڈ انسٹالیشن" },
        detail: {
          en: "Set concrete foundations, mount galvanized racks, and wire weatherproof VFD controls.",
          ur: "کنکریٹ بنیادیں، گیلوانائزڈ فریم اور محفوظ کنٹرول باکس کی تنصیب۔",
        },
      },
      {
        title: { en: "Flow Test & Handover", ur: "واٹر فلو ٹیسٹ اور حوالگی" },
        detail: {
          en: "Verify discharge output across sun angles and train farm operators on daily operation.",
          ur: "پانی کے پریشر کی تصدیق اور فارم عملے کو مکمل رہنمائی۔",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can solar power my existing AC submersible or turbine tube well?",
          ur: "کیا سولر میری موجودہ اے سی موٹر یا ٹربائن ٹیوب ویل چلا سکتا ہے؟",
        },
        a: {
          en: "Yes. A properly matched solar VFD inverter drives your existing 3-phase AC motor directly from solar panels without needing batteries.",
          ur: "جی ہاں، درست سولر VFD انورٹر بغیر بیٹری کے آپ کی موجودہ تھری فیز موٹر کو براہِ راست سولر سے چلاتا ہے۔",
        },
      },
    ],
  },
  {
    slug: "installation",
    group: "engineering",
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
    includedMarkdown: {
      en: `Every installation is executed by Smart Sun Power's in-house technicians to PEC and AEDB engineering standards, whether you purchase hardware from us or need an installation-only turnkey contract.

### Mechanical & Roof Work
- **On-site roof measurement and shading layout** to maximize annual kWh yield and clear parapet or water-tank shadows.
- **14-gauge hot-dip galvanized structure** (standard L2 or elevated walkable roof shed) anchored with SS-304 stainless hardware and waterproof chemical sealing.

### Electrical Safety & Net Metering
- **UV-resistant 4mm / 6mm XLPO DC solar cabling** routed inside neat PVC conduits and metal cable trays.
- **Pre-wired AC/DC protection DB** with 1000V DC SPDs, DC/AC breakers, adjustable voltage protector, and dual copper earthing bores (under 5 ohms).
- **Complete DISCO green-meter filing** (KE, IESCO, LESCO, MEPCO), SLD drawings, inspection coordination, and smartphone monitoring app setup.`,
      ur: `ہر تنصیب اسمارٹ سن پاور کے اپنے تربیت یافتہ ٹیکنیشنز پی ای سی اور اے ای ڈی بی معیار کے مطابق مکمل کرتے ہیں، چاہے آلات ہم سے خریدے جائیں یا صرف انسٹالیشن کا معاہدہ ہو۔

### اسٹرکچر اور چھت کی تیاری
- **چھت کی درست پیمائش اور دھوپ و سائے کا جائزہ** تاکہ پورا سال زیادہ سے زیادہ بجلی پیدا ہو۔
- **14 گیج ہاٹ ڈپ گیلوانائزڈ فریم** (عام ایل-2 یا ایلیویٹڈ شیڈ) SS-304 نٹ بولٹ اور واٹر پروف اینکرنگ کے ساتھ۔

### الیکٹریکل سیفٹی اور نیٹ میٹرنگ
- **معیاری 4mm / 6mm XLPO ڈی سی کیبلنگ** محفوظ پائپ اور کیبل ٹرے کے اندر۔
- **مکمل اے سی/ڈی سی پروٹیکشن باکس**، 1000V سرج پروٹیکٹرز، وولٹیج گارڈ اور ڈبل کاپر ارتھنگ بور۔
- **کے الیکٹرک، آئیسکو اور لیسکو گرین میٹر فائلنگ**، سنگل لائن ڈایاگرام اور موبائل ایپ سیٹ اپ۔`,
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
    group: "engineering",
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
    includedMarkdown: {
      en: `Before committing capital to panels or an inverter, get objective sizing numbers from an engineer rather than a generic sales pitch.

### What We Review Together
- **20-minute phone, video, or in-person engineering session** available from our Islamabad and Bahria Town Karachi offices.
- **12-month electricity bill math**: We evaluate seasonal peaks (June to August AC load vs winter units) so your plant is neither undersized nor needlessly oversold.
- **System architecture comparison**: Clear side-by-side PKR cost, backup hours, and payback math for on-grid, hybrid + lithium, and hybrid + tubular options.

### What You Receive After the Call
- Written **itemized PKR quotation** listing exact Tier-1 panel wattages, inverter models, structure gauge, and net-metering timelines.
- **Roof shading and orientation notes** if you book an on-site visit in Islamabad, Rawalpindi, or Bahria Town Karachi.`,
      ur: `سولر آلات پر رقم خرچ کرنے سے پہلے کسی سیلز پچ کے بجائے انجینئر سے درست تکنیکی حساب حاصل کریں۔

### مشاورت میں شامل نکات
- **20 منٹ کی مفت فون، ویڈیو یا روبرو انجینئرنگ میٹنگ** ہمارے اسلام آباد اور بحریہ ٹاؤن کراچی دفاتر سے۔
- **12 ماہ کے بجلی بل کا تجزیہ**: گرمیوں کے اے سی لوڈ اور سردیوں کے یونٹس کو دیکھ کر درست کلو واٹ کا تعین۔
- **آن گرڈ بمقابلہ ہائبرڈ موازنہ**: قیمت، لوڈشیڈنگ بیک اپ اور لاگت واپسی کا شفاف حساب۔

### کال کے بعد آپ کو کیا ملے گا؟
- **تحریری اور تفصیلی روپے کوٹیشن** جس میں پینل، انورٹر، اسٹرکچر گیج اور نیٹ میٹرنگ کی مکمل تفصیل درج ہوگی۔
- **چھت کے سائے اور فریم ڈیزائن کی سفارشات** (اسلام آباد، راولپنڈی اور بحریہ ٹاؤن کراچی سائٹ وزٹ پر)۔`,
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
    group: "engineering",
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
    includedMarkdown: {
      en: `Dust layers, salt mist in Karachi, and winter smog in Punjab routinely strip **15% to 25%** off rooftop generation. Our maintenance crew restores output safely without scratching glass or tripping strings.

### Panel Care & Cleaning
- **Early-morning soft-brush washing** using low-mineral water to prevent thermal glass shock and micro-cracks.
- **Hotspot and visual cell inspection** for bird-dropping staining, delaminated backsheets, or loose mid/end clamps.

### Electrical Diagnostics
- **String Voc and Isc clamp-meter testing** on every MPPT channel to identify underperforming strings or burnt MC4 connectors.
- **Inverter fault-code resolution**, grid-voltage parameter tuning for Pakistani feeders, firmware checks, and earthing resistance testing.
- **Works on third-party installations** as well as Smart Sun Power plants, with single-visit or quarterly AMC plans.`,
      ur: `گرد و غبار، کراچی کی سمندری نمی اور پنجاب کی سموگ سولر پیداوار کو **15% سے 25%** تک کم کر دیتی ہے۔ ہماری ٹیم بغیر خراش محفوظ صفائی اور مکمل تکنیکی معائنہ فراہم کرتی ہے۔

### پینلز کی محفوظ صفائی
- **صبح کے ٹھنڈے اوقات میں نرم برش سے دھلائی** تاکہ گرم شیشے کو تھرمل شاک یا مائیکرو کریک نہ لگے۔
- **ہاٹ اسپاٹ اور فریم چیک اپ**، ڈھیلے کلیمپس اور کنیکشنز کی درستگی۔

### الیکٹریکل ڈائیگناسٹکس
- **ہر اسٹرنگ کا وولٹیج اور کرنٹ ٹیسٹ** تاکہ خراب MC4 پلگ یا کمزور اسٹرنگ کی فوری نشاندہی ہو۔
- **انورٹر ایرر کوڈ حل**، واپڈا وولٹیج سیٹنگ، فرم ویئر اپڈیٹ اور ارتھنگ مزاحمت کی جانچ۔
- **دوسری کمپنیوں کے لگائے گئے سسٹمز** کے لیے بھی ون ٹائم وزٹ اور سہ ماہی پیکجز دستیاب ہیں۔`,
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
    group: "engineering",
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
    includedMarkdown: {
      en: `Growing families and rising summer temperatures often outpace older 3kW or 5kW systems. Smart Sun Power expands your existing plant safely without throwing away healthy equipment.

### Common Upgrades We Execute
- **Tubular to LiFePO4 Lithium Retrofit**: Replace heavy acid batteries with 48V or high-voltage lithium storage (Fox ESS, Pylontech, GoodWe Lynx) with proper BMS CAN/RS485 communication and peak-shaving timers.
- **Panel Array Expansion**: Current-matched addition of 585W to 610W N-Type panels on a dedicated MPPT string so older modules do not bottleneck new ones.
- **Inverter & Net-Metering Capacity Upgrade**: Transition cleanly from single-phase 5kW to three-phase 10kW or 15kW hybrid systems, including updated DB breakers and DISCO load revision support.`,
      ur: `گھر میں اضافی اے سی یا لوڈ بڑھنے پر پورا سسٹم بدلنے کے بجائے موجودہ پلانٹ کو محفوظ طریقے سے اپ گریڈ کیا جا سکتا ہے۔

### عام اپ گریڈ سروسز
- **ٹیوبلر سے لیتھیم بیٹری منتقلی**: پرانی تیزاب والی بیٹریوں کی جگہ فاکس، پائلون ٹیک یا گڈوی لیتھیم بیٹری کی تنصیب اور BMS کمیونیکیشن سیٹ اپ۔
- **اضافی سولر پینلز کی شمولیت**: الگ ایم پی پی ٹی اسٹرنگ یا کرنٹ میچنگ کے ساتھ نئے 585 تا 610 واٹ پینلز کا اضافہ۔
- **بڑے ہائبرڈ انورٹر اور لوڈ میں توسیع**: 5 کلو واٹ سے 10 یا 15 کلو واٹ تھری فیز سسٹم میں تبدیلی، بریکر اپ گریڈ اور نیٹ میٹرنگ لوڈ ریویژن سپورٹ۔`,
    },
    startingPricePkr: 25000,
    turnaround: { en: "1 to 2 Working Days", ur: "1 تا 2 کاروباری دن" },
    image: "/images/live/project-bahria-1.jpg",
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
    group: "engineering",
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
    includedMarkdown: {
      en: `Moving to a new house, renovating an upper floor, or waterproofing your roof requires careful handling so expensive bifacial glass modules and inverters survive intact.

### Safe Removal & Roof Care
- **Controlled AC, DC, and battery isolation** so zero arcing occurs when disconnecting live strings.
- **Micro-crack-safe panel unmounting** using two-person handling, labeled MC4/DC terminations, and corner-protected stacking for cargo transport.
- **Waterproof anchor sealing**: Every rawal-bolt hole left on the old roof is cleaned and sealed with waterproof compound against monsoon seepage.

### Optional Re-Installation
- Full **transport, structural re-mounting, earthing check, and inverter re-commissioning** at your new address across Islamabad, Rawalpindi, Karachi, or Lahore.`,
      ur: `نئے گھر منتقلی، بالائی منزل کی تعمیر یا چھت کی واٹر پروفنگ کے دوران پینلز اور انورٹر کو محفوظ طریقے سے اتارنا نہایت ضروری ہے۔

### محفوظ ڈس مینٹلنگ اور چھت کی حفاظت
- **مکمل اے سی، ڈی سی اور بیٹری سیفٹی شٹ ڈاؤن** تاکہ کسی قسم کا اسپارک یا شارٹ سرکٹ نہ ہو۔
- **بغیر خراش پینلز اتارنا اور لیبلنگ**: دو افراد کے ذریعے محفوظ ہینڈلنگ اور ٹرانسپورٹ کے لیے کارنر پروٹیکشن پیکنگ۔
- **چھت کے سوراخوں کی واٹر پروف سیلنگ**: فریم ہٹانے کے بعد ہر سوراخ کو بارش کے پانی سے بچاؤ کے لیے سیل کیا جاتا ہے۔

### نئی جگہ دوبارہ تنصیب
- اسلام آباد، راولپنڈی، کراچی اور لاہور میں **منتقلی، فریم کی دوبارہ فٹنگ، ارتھنگ چیک اور مکمل کمیشننگ** کی سہولت۔`,
    },
    startingPricePkr: 18000,
    turnaround: { en: "1 Working Day", ur: "1 کاروباری دن" },
    image: "/images/live/live-scene-2.jpg",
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

export const SOLUTION_SERVICES = SERVICES.filter((s) => s.group === "solutions")
export const ENGINEERING_SERVICES = SERVICES.filter(
  (s) => s.group === "engineering"
)

export function getServiceBySlug(slug: string): SolarService | undefined {
  return SERVICES.find((s) => s.slug === slug)
}

export function getServiceIncludedMarkdown(
  service: SolarService,
  locale: AppLocale
): string {
  return locale === "ur"
    ? service.includedMarkdown.ur
    : service.includedMarkdown.en
}
