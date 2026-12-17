import type { CompanyStat, Course, CurrencyMeta, Testimonial } from '../types';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_fintech_architecture_1797534584183.jpg',
  alt: 'المقر الحديث لشركة Company X للخدمات المالية والتقنية المصرفية',
};

export const TRACKED_CURRENCIES: CurrencyMeta[] = [
  {
    code: 'EUR',
    nameAr: 'اليورو الأوروبي',
    countryAr: 'منطقة اليورو',
    symbol: '€',
    decimals: 4,
    fallbackRate: 0.9245,
  },
  {
    code: 'GBP',
    nameAr: 'الجنيه الإسترليني',
    countryAr: 'المملكة المتحدة',
    symbol: '£',
    decimals: 4,
    fallbackRate: 0.7892,
  },
  {
    code: 'TRY',
    nameAr: 'الليرة التركية',
    countryAr: 'تركيا',
    symbol: '₺',
    decimals: 2,
    fallbackRate: 34.85,
  },
  {
    code: 'SAR',
    nameAr: 'الريال السعودي',
    countryAr: 'المملكة العربية السعودية',
    symbol: 'ر.س',
    decimals: 4,
    fallbackRate: 3.75,
  },
  {
    code: 'AED',
    nameAr: 'الدرهم الإماراتي',
    countryAr: 'الإمارات العربية المتحدة',
    symbol: 'د.إ',
    decimals: 4,
    fallbackRate: 3.6725,
  },
  {
    code: 'EGP',
    nameAr: 'الجنيه المصري',
    countryAr: 'مصر',
    symbol: 'ج.م',
    decimals: 2,
    fallbackRate: 49.65,
  },
  {
    code: 'JOD',
    nameAr: 'الدينار الأردني',
    countryAr: 'الأردن',
    symbol: 'د.أ',
    decimals: 4,
    fallbackRate: 0.709,
  },
  {
    code: 'JPY',
    nameAr: 'الين الياباني',
    countryAr: 'اليابان',
    symbol: '¥',
    decimals: 2,
    fallbackRate: 153.4,
  },
];

export const FALLBACK_RATES_MAP: Record<string, number> = {
  USD: 1,
  ...Object.fromEntries(TRACKED_CURRENCIES.map((c) => [c.code, c.fallbackRate])),
};

export const COMPANY_STATS: CompanyStat[] = [
  {
    value: '+10K',
    label: 'متداول ومستثمر نشط',
    detail: 'يعتمدون على بياناتنا وبرامجنا التدريبية في الأسواق العالمية',
  },
  {
    value: '+50',
    label: 'دولة حول العالم',
    detail: 'امتداد جغرافي واسع لخدماتنا التعليمية وتحليلات العملات',
  },
  {
    value: '24/7',
    label: 'دعم فني ومالي مباشر',
    detail: 'فريق متخصص يرافقك في كافة جلسات التداول على مدار الأسبوع',
  },
];

export const COURSES: Course[] = [
  {
    id: 'risk-management',
    number: '01',
    title: 'أساسيات التداول وإدارة المخاطر',
    priceUsd: 149,
    duration: '6 أسابيع',
    lessonsCount: '24 درساً تطبيقياً',
    level: 'مبتدئ',
    description:
      'منهج عملي متكامل يضعك على الطريق الصحيح لفهم آلية عمل أسواق العملات والأسهم، مع قواعد صارمة لحماية رأس المال وتحديد أحجام العقود.',
    highlights: [
      'بناء خطة تداول منضبطة وحساب نسبة العائد إلى المخاطرة',
      'إدارة التراجع المالي وتجنب الأخطاء النفسية الشائعة',
    ],
    image: '/src/assets/images/course_risk_management_1797534583988.jpg',
    imageAlt: 'مكتب محلل مالي يعرض منحنيات توزيع المخاطر وإدارة رأس المال',
  },
  {
    id: 'technical-analysis',
    number: '02',
    title: 'التحليل الفني وقراءة الشموع اليابانية',
    priceUsd: 229,
    duration: '8 أسابيع',
    lessonsCount: '32 درساً تطبيقياً',
    level: 'متوسط',
    description:
      'إتقان قراءة حركة السعر، نماذج الشموع اليابانية الانعكاسية والاستمرارية، ومناطق العرض والطلب لتحديد نقاط الدخول والخروج بدقة عالية.',
    highlights: [
      'تفسير نماذج الشموع اليابانية ودمجها مع هيكل السوق',
      'استخدام مستويات الدعم والمقاومة ومؤشرات الزخم دون تعقيد',
    ],
    image: '/src/assets/images/course_technical_analysis_1797534584393.jpg',
    imageAlt: 'محطة تداول حديثة تعرض رسوماً بيانية للشموع اليابانية',
  },
  {
    id: 'fundamental-analysis',
    number: '03',
    title: 'التحليل الأساسي وفهم الأخبار الاقتصادية',
    priceUsd: 199,
    duration: '6 أسابيع',
    lessonsCount: '22 درساً تطبيقياً',
    level: 'متوسط',
    description:
      'فهم محركات الأسواق الحقيقية عبر قراءة قرارات البنوك المركزية، بيانات التضخم وأسعار الفائدة، وتأثير التقارير الاقتصادية على أزواج العملات.',
    highlights: [
      'تحليل سياسات الاحتياطي الفيدرالي والبنك المركزي الأوروبي',
      'التعامل المهني مع التقلبات الحادة وقت صدور البيانات الاقتصادية',
    ],
    image: '/src/assets/images/course_fundamental_analysis_1797534585342.jpg',
    imageAlt: 'تقارير اقتصادية ومؤشرات كلية على طاولة اجتماعات مالية',
  },
  {
    id: 'portfolio-strategy',
    number: '04',
    title: 'استراتيجيات الاستثمار وبناء المحافظ المالية',
    priceUsd: 299,
    duration: '10 أسابيع',
    lessonsCount: '40 درساً تطبيقياً',
    level: 'متقدم',
    description:
      'تصميم محفظة استثمارية متوازنة طويلة الأمد تجمع بين الأسهم العالمية، الصناديق المتداولة، والأصول التحوطية مع إعادة موازنة دورية.',
    highlights: [
      'توزيع الأصول الاحترافي والتحوط ضد مخاطر تغير أسعار الصرف',
      'تقييم الشركات والمضاعفات المالية لبناء دخل استثماري مستدام',
    ],
    image: '/src/assets/images/course_portfolio_strategy_1797534585846.jpg',
    imageAlt: 'قاعة استشارات لإدارة الثروات وبناء المحافظ الاستثمارية',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'طارق المنصور',
    role: 'محلل مالي مستقل',
    location: 'الرياض، السعودية',
    initials: 'طم',
    rating: 5,
    outcome: 'خفضت نسبة المخاطرة لكل صفقة إلى 1% بثبات كامل خلال 4 أشهر',
    quote:
      'قبل الالتحاق بكورس إدارة المخاطر في Company X كانت قراراتي تتأثر بالتقلبات اللحظية. المنهج العملي وأمثلة السوق الواقعية ساعدتني على بناء خطة منضبطة وتحقيق نتائج مستقرة وواضحة.',
  },
  {
    id: 't-2',
    name: 'سارة العلي',
    role: 'مديرة محفظة استثمارية',
    location: 'دبي، الإمارات',
    initials: 'سع',
    rating: 5,
    outcome: 'أعدت هيكلة محفظتي بـ 4 فئات أصول متوازنة وتحوّط عملات دقيق',
    quote:
      'دقة البيانات المالية في المنصة إلى جانب برنامج استراتيجيات الاستثمار نقلت طريقة إدارتي للأصول إلى مستوى مؤسسي. الشرح مباشر وخلٍ من المبالغات ويستند دائماً إلى الأرقام.',
  },
  {
    id: 't-3',
    name: 'كريم الحسن',
    role: 'متداول عملات وأسهم',
    location: 'عمّان، الأردن',
    initials: 'كح',
    rating: 5,
    outcome: 'أصبحت قراءتي لبيانات الفائدة والشموع اليابانية أكثر وضوحاً وثقة',
    quote:
      'الجمع بين التحليل الفني والتحليل الأساسي مع فريق Company X اختصر عليّ سنوات من التجربة العشوائية. الدعم المستمر ومتابعة الأسواق اليومية صنعا فرقاً حقيقياً في أدائي.',
  },
];

export const NAV_LINKS = [
  { label: 'عن الشركة', href: '#about' },
  { label: 'أسعار الصرف', href: '#rates' },
  { label: 'الكورسات', href: '#courses' },
  { label: 'قصص النجاح', href: '#testimonials' },
  { label: 'اشترك معنا', href: '#newsletter' },
];
