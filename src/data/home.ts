export const clinic = {
  name: "کلینیک دندان‌پزشکی ",
  shortName: "دکتر ",
  tagline: "لبخندی سالم، آرام و ماندگار",
  description:
    "در کلینیک دکتر بحرینی، با رویکردی دقیق، آرام و انسان‌محور، درمان‌های دندان‌پزشکی را در محیطی تمیز، مدرن و قابل اعتماد ارائه می‌دهیم.",
  phone: "۰۲۱-۱۲۳۴۵۶۷۸",
  emergencyPhone: "۰۲۱-۸۷۶۵۴۳۲۱",
  address: "تهران، خیابان نمونه، پلاک ۱۲، طبقه سوم (نمونه)",
  hours: [
    { days: "شنبه تا چهارشنبه", time: "۹:۰۰ تا ۲۰:۰۰" },
    { days: "پنج‌شنبه", time: "۹:۰۰ تا ۱۴:۰۰" },
    { days: "جمعه", time: "تعطیل" },
  ],
  socials: [
    { label: "اینستاگرام", href: "#", id: "instagram" },
    { label: "واتساپ", href: "#", id: "whatsapp" },
    { label: "تلگرام", href: "#", id: "telegram" },
  ],
  license: "شماره پروانه پزشکی: نمونه / نمایشی",
  demoNotice:
    "این وب‌سایت یک نمونه نمایشی است و اطلاعات تماس، مجوز و نظرات صرفاً جهت نمایش درج شده‌اند.",
};

export const navItems = [
  { label: "خدمات", href: "#services" },
  { label: "نمونه درمان", href: "#before-after" },
  { label: "پزشکان", href: "#doctors" },
  { label: "نظرات", href: "#testimonials" },
  { label: "وبلاگ", href: "#blog" },
  { label: "تماس", href: "#contact" },
];

export const hero = {
  badge: "مراقبت تخصصی با استانداردهای روز",
  title: "لبخندی که به آن اعتماد دارید",
  highlight: "اعتماد دارید",
  subtitle:
    "از زیبایی لبخند تا درمان‌های تخصصی، کنار شما هستیم تا تجربه‌ای آرام، دقیق و به‌یادماندنی از دندان‌پزشکی داشته باشید.",
  primaryCta: "رزرو آنلاین نوبت",
  secondaryCta: "تماس اضطراری",
  bookingTile: {
    title: "رزرو آنلاین",
    note: "زمان‌های نمونه",
    slots: ["۱۰:۳۰", "۱۲:۰۰", "۱۶:۳۰"],
  },
  emergencyTile: {
    title: "تماس اضطراری",
    note: "پاسخ‌گویی نمونه",
  },
  serviceShortcuts: [
    { label: "ایمپلنت", href: "#services" },
    { label: "لمینت", href: "#services" },
    { label: "ارتودنسی", href: "#services" },
  ],
  
};

export const services = [
  {
    id: "implant",
    title: "ایمپلنت دندان",
    description:
      "جایگزینی دقیق و ماندگار برای دندان‌های از دست‌رفته با برنامه‌ریزی تخصصی و ظاهر طبیعی.",
    icon: "implant",
  },
  {
    id: "laminate",
    title: "لمینت و کامپوزیت زیبایی",
    description:
      "اصلاح فرم، رنگ و هماهنگی لبخند با متریال باکیفیت و طراحی متناسب با چهره شما.",
    icon: "smile",
  },
  {
    id: "orthodontics",
    title: "ارتودنسی",
    description:
      "صاف‌کردن دندان‌ها و اصلاح ناهماهنگی فک با روش‌های متناسب برای نوجوانان و بزرگسالان.",
    icon: "align",
  },
  {
    id: "surgery",
    title: "جراحی دهان و لثه",
    description:
      "انجام جراحی‌های نرم و سخت با تمرکز بر ایمنی، کنترل درد و بهبودی سریع‌تر.",
    icon: "shield",
  },
  {
    id: "pediatric",
    title: "دندان‌پزشکی کودکان",
    description:
      "فضایی آرام و دوستانه برای کودکان، با تمرکز بر پیشگیری و ایجاد تجربه‌ای بدون استرس.",
    icon: "child",
  },
  {
    id: "root-canal",
    title: "درمان ریشه",
    description:
      "حفظ دندان آسیب‌دیده با درمان دقیق ریشه، کاهش درد و جلوگیری از مشکلات جدی‌تر.",
    icon: "root",
  },
];

export const beforeAfter = {
  title: "نمونه نتیجه درمان",
  description:
    "با کشیدن دستگیره، تفاوت قبل و بعد از درمان را مشاهده کنید. این تصاویر نمونه و نمایشی هستند.",
  beforeLabel: "قبل",
  afterLabel: "بعد",
  beforeImage:
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80",
  afterImage:
    "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80",
};

export const doctors = [
  {
    id: "dr-bahreini",
    name: "",
    specialty: "متخصص زیبایی و ترمیم دندان",
    bio: "با تمرکز بر طراحی لبخند و درمان‌های کم‌تهاجمی، به خلق نتایجی طبیعی و هماهنگ با چهره هر مراجعه‌کننده باور دارد.",
    days: ["شنبه", "دوشنبه", "چهارشنبه"],
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "dr-karimi",
    name: "دکتر امیر کریمی",
    specialty: "متخصص جراحی لثه و ایمپلنت",
    bio: "در زمینه جراحی‌های پیشرفته لثه و ایمپلنت فعالیت دارد و برنامه درمانی هر بیمار را با دقت و شفافیت ارائه می‌کند.",
    days: ["یکشنبه", "سه‌شنبه", "پنج‌شنبه"],
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "dr-rahimi",
    name: "دکتر نرگس رحیمی",
    specialty: "متخصص دندان‌پزشکی کودکان",
    bio: "با ایجاد محیطی صمیمی و آرام، به کودکان کمک می‌کند تجربه‌ای مثبت از دندان‌پزشکی داشته باشند و عادت‌های سلامت دهان را بیاموزند.",
    days: ["شنبه", "یکشنبه", "دوشنبه"],
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80",
  },
];

export const testimonials = [
  {
    id: "t1",
    type: "text",
    name: "مریم الف. (نمونه)",
    treatment: "لمینت دندان",
    quote:
      "فضای کلینیک بسیار آرام‌بخش بود و روند درمان با دقت کامل توضیح داده شد. از نتیجه نهایی خیلی راضی هستم.",
    rating: 5,
  },
  {
    id: "t2",
    type: "video",
    name: "علی ر. (نمونه)",
    treatment: "ایمپلنت",
    quote: "ویدئوی کوتاه از تجربه مراجعه‌کننده (نمونه نمایشی)",
    rating: 5,
  },
  {
    id: "t3",
    type: "text",
    name: "سارا م. (نمونه)",
    treatment: "درمان ریشه",
    quote:
      "برخورد تیم درمان بسیار حرفه‌ای و محترمانه بود. تمام مراحل با آرامش انجام شد و بعد از درمان هم پیگیری داشتند.",
    rating: 5,
  },
];

export const blogPosts = [
  {
    id: "b1",
    title: "چگونه روزانه از سلامت لثه مراقبت کنیم؟",
    excerpt:
      "با چند عادت ساده روزانه می‌توانید از التهاب لثه پیشگیری کنید و سلامت دهان خود را حفظ نمایید.",
    date: "۱۵ اردیبهشت ۱۴۰۵",
    readTime: "۵ دقیقه مطالعه",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    category: "سلامت لثه",
  },
  {
    id: "b2",
    title: "هر چند وقت یک‌بار باید دندان‌ها را بررسی کرد؟",
    excerpt:
      "چکاپ منظم دندان‌پزشکی به تشخیص زودهنگام مشکلات کمک می‌کند و هزینه‌های درمانی آینده را کاهش می‌دهد.",
    date: "۲ خرداد ۱۴۰۵",
    readTime: "۴ دقیقه مطالعه",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    category: "پیشگیری",
  },
  {
    id: "b3",
    title: "راهنمای انتخاب روش مناسب برای زیبایی لبخند",
    excerpt:
      "لمینت، کامپوزیت یا سفیدکردن؛ هر روش چه مزایایی دارد و برای چه افرادی مناسب‌تر است؟",
    date: "۲۰ خرداد ۱۴۰۵",
    readTime: "۶ دقیقه مطالعه",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
    category: "زیبایی لبخند",
  },
];
