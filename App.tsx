import React, { useState, useEffect, useMemo } from 'react';
import {
  Send,
  ExternalLink,
  Layers,
  Box,
  Globe,
  BookOpen,
  Sparkles,
  Terminal,
  ArrowRight,
  Check,
  Copy,
  Zap,
  RefreshCw,
  ShieldCheck,
  ChevronRight,
  DollarSign,
  Sun,
  Moon,
  Radio,
  FileCheck2,
  CheckCircle2,
  Flame,
  KeySquare,
  Network,
  Info,
  ChevronDown,
  ChevronLeft,
  MessageCircle,
  Megaphone,
  X,
  Image as ImageIcon,
  ZoomIn
} from 'lucide-react';
import { EcosystemShowcase } from './EcosystemShowcase';
import { EcosystemCategory, ProjectPreviewImage } from './ecosystemData';
import { ServicesSection, ServiceTypeId } from './ServicesSection';
import { ProjectInquirySection } from './ProjectInquirySection';

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 0 0 1.66-1.66 1.66 1.66 0 0 0-1.66-1.65 1.65 1.65 0 0 0-1.65 1.65 1.66 1.66 0 0 0 1.65 1.66m1.39 9.97v-8.37H5.07v8.37h2.78z"/>
  </svg>
);

type Language = 'fa' | 'en';

interface HighlightStripItem {
  id: string;
  tagFa: string;
  tagEn: string;
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
  href: string;
  external?: boolean;
  dotClass: string;
}

const HIGHLIGHT_STRIPS: HighlightStripItem[] = [
  {
    id: 'h-bots',
    tagFa: 'خودکارسازی پیام‌رسان',
    tagEn: 'Messaging Automation',
    titleFa: 'ارسال همزمان آگهی در ۴ پیام‌رسان',
    titleEn: 'Publish to 4 Messengers at Once',
    descFa: 'انتشار خودکار پست‌ها در تلگرام، بله، روبیکا و ایتا بدون اتلاف وقت',
    descEn: 'Send updates across Telegram, Bale, Rubika, and Eitaa in one click',
    href: '#services',
    dotClass: 'bg-cyan-500',
  },
  {
    id: 'h-divar',
    tagFa: 'سفارش سریع تلگرام',
    tagEn: 'Direct Consultation',
    titleFa: 'دستیار هوشمند آگهی‌های املاک و دیوار',
    titleEn: 'Smart Ad & Real-Estate Alerts',
    descFa: 'سفارش ربات اختصاصی و مشاوره مستقیم از طریق اکانت @Divarassist',
    descEn: 'Order tailored alert bots directly via @Divarassist on Telegram',
    href: 'https://t.me/Divarassist',
    external: true,
    dotClass: 'bg-sky-500',
  },
  {
    id: 'h-store',
    tagFa: 'طراحی وب‌سایت',
    tagEn: 'Websites & Stores',
    titleFa: 'فروشگاه آنلاین با پنل ساده فارسی',
    titleEn: 'Modern Storefronts & Easy Admin',
    descFa: 'وب‌سایت سریع، زیبا و سازگار با موبایل برای معرفی و فروش محصول',
    descEn: 'Fast mobile-ready storefront with simple bilingual order management',
    href: '#services',
    dotClass: 'bg-indigo-500',
  },
  {
    id: 'h-quote',
    tagFa: 'محاسبه‌گر آنلاین',
    tagEn: 'Instant Quotes',
    titleFa: 'محاسبه آنلاین هزینه پیش از سفارش',
    titleEn: 'Automatic Price Estimator',
    descFa: 'مشخصات محصول را انتخاب کنید تا هزینه و زمان ساخت فوری نشان داده شود',
    descEn: 'Let your customers preview pricing and turnaround automatically',
    href: '#sandbox',
    dotClass: 'bg-purple-500',
  },
  {
    id: 'h-bank',
    tagFa: 'تایید واریز خودکار',
    tagEn: 'Payment Matching',
    titleFa: 'اپلیکیشن تطبیق خودکار پیامک بانکی',
    titleEn: 'Automated Payment SMS Matching',
    descFa: 'بررسی و تایید سریع واریزی‌ها بدون نیاز به چک کردن دستی رسیدها',
    descEn: 'Verify incoming transfer alerts automatically to speed up orders',
    href: '#ecosystem',
    dotClass: 'bg-emerald-500',
  },
  {
    id: 'h-ai',
    tagFa: 'دستیار هوشمند',
    tagEn: 'Smart Assistant',
    titleFa: 'پاسخگویی هوشمند بر اساس فایل‌های شما',
    titleEn: 'AI Trained on Your Own Catalog',
    descFa: 'ربات پاسخگو که از روی کاتالوگ و لیست قیمت شما به مشتریان جواب می‌دهد',
    descEn: 'Answer customer questions accurately from your own documents & prices',
    href: '#services',
    dotClass: 'bg-pink-500',
  },
  {
    id: 'h-savings',
    tagFa: 'هزینه نگهداری پایین',
    tagEn: 'Lean Operation',
    titleFa: 'کاهش تا ۹۰٪ هزینه ماهانه سرور',
    titleEn: 'Up to 90% Lower Monthly Hosting',
    descFa: 'ساختار سبک و به‌صرفه بدون نیاز به اجاره سرورهای سنگین و پرهزینه',
    descEn: 'Lightweight cloud architecture built to keep recurring bills minimal',
    href: '#principles',
    dotClass: 'bg-amber-500',
  },
  {
    id: 'h-live',
    tagFa: 'نمونه‌های واقعی',
    tagEn: 'Ready to Test',
    titleFa: 'بیش از ۴۰ نمونه کار زنده روی startstar.ir',
    titleEn: '40+ Live Projects to Inspect Right Now',
    descFa: 'همه پروژه‌ها همین حالا به صورت آنلاین قابل مشاهده و بررسی هستند',
    descEn: 'Preview working sites, bots, and tools directly before you order',
    href: '#ecosystem',
    dotClass: 'bg-teal-500',
  },
];

interface Repository {
  id: string;
  name: string;
  titleFa: string;
  titleEn: string;
  taglineFa: string;
  taglineEn: string;
  categoryFa: string;
  categoryEn: string;
  stars: number;
  forks: number;
  language: string;
  githubUrl: string;
  liveUrl: string;
  secondaryUrl?: {
    labelFa: string;
    labelEn: string;
    url: string;
  };
  primaryTech: string[];
  businessValueFa: string;
  businessValueEn: string;
  technicalHighlightsFa: string;
  technicalHighlightsEn: string;
  demoTab?: string;
  statsLabelFa: string;
  statsLabelEn: string;
  images?: ProjectPreviewImage[];
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang === 'en' || urlLang === 'fa') return urlLang;
      return localStorage.getItem('startstar-lang') === 'en' ? 'en' : 'fa';
    } catch {
      return 'fa';
    }
  });
  const isRtl = lang === 'fa';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title =
      lang === 'en'
        ? 'startStar Studio | Custom Bots, Websites, Platforms & Business Software'
        : 'استودیو مهندسی startStar | طراحی ربات، وب‌سایت، پلتفرم و نرم‌افزار اختصاصی';
    try {
      localStorage.setItem('startstar-lang', lang);
      const url = new URL(window.location.href);
      if (lang === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore URL/storage restrictions
    }
  }, [lang]);

  // Light / Dark Mode State synced with <html> class & localStorage
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const urlTheme = new URLSearchParams(window.location.search).get('theme');
      if (urlTheme === 'light' || urlTheme === 'dark') return urlTheme;
      return localStorage.getItem('startstar-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('startstar-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  // Lightweight Image Lightbox State
  const [lightbox, setLightbox] = useState<{
    title: string;
    images: ProjectPreviewImage[];
    index: number;
    liveUrl?: string;
  } | null>(null);

  const openLightbox = (title: string, images: ProjectPreviewImage[], liveUrl?: string, startIndex = 0) => {
    if (!images.length) return;
    setLightbox({ title, images, index: startIndex, liveUrl });
  };

  const closeLightbox = () => setLightbox(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev && prev.images.length > 1
            ? { ...prev, index: (prev.index + 1) % prev.images.length }
            : prev,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev && prev.images.length > 1
            ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
            : prev,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  // Collapsible Technical Snippet states
  const [openFlagshipSnippets, setOpenFlagshipSnippets] = useState<Record<string, boolean>>({});
  const [showExamTechSnippet, setShowExamTechSnippet] = useState(false);

  const toggleFlagshipSnippet = (id: string) => {
    setOpenFlagshipSnippets(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Active Demo Sandbox Tab
  const [activeTab, setActiveTab] = useState<'multi_sender' | 'quotes' | '3dprice' | 'locatime' | 'exambuddy'>('multi_sender');

  // Ecosystem & Inquiry state
  const [ecosystemCategory, setEcosystemCategory] = useState<'all' | EcosystemCategory>('all');
  const [inquiryService, setInquiryService] = useState<ServiceTypeId>('bot');

  const handleInspectCategory = (category: EcosystemCategory) => {
    setEcosystemCategory(category);
    document.getElementById('ecosystem')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderService = (serviceType: ServiceTypeId) => {
    setInquiryService(serviceType);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Copied state indicator
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Multi_sender Simulator State
  const [broadcastText, setBroadcastText] = useState('پیشنهاد ویژه پاییزه: تحویل فوری سفارش‌های صنعتی با گارانتی رسمی.');
  const [channels, setChannels] = useState({
    telegram: true,
    bale: true,
    rubika: true,
    eitaa: true,
  });
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastLogs, setBroadcastLogs] = useState<Array<{ id: string; platform: string; status: 'pending' | 'success' | 'isolated_retry'; time: string; details: string }>>([]);

  // Quotes Simulator State
  const sampleQuotes = useMemo(() => [
    { poet: 'حافظ', poetEn: 'Hafez', beyt: 'درخت دوستی بنشان که کام دل به بار آرد / نهال دشمنی برکن که رنج بی‌شمار آرد', tag: 'اخلاقی و مهر' },
    { poet: 'سعدی', poetEn: 'Saadi', beyt: 'بنی‌آدم اعضای یکدیگرند / که در آفرینش ز یک گوهرند', tag: 'انسانیت و همبستگی' },
    { poet: 'مولانا', poetEn: 'Rumi', beyt: 'هر چیز که در جستن آنی، آنی / صید منی، صید توام، گر بدانی', tag: 'عشق و حکمت' },
    { poet: 'خیام', poetEn: 'Khayyam', beyt: 'بر چهره گل نسیم نوروز خوش است / در صحن چمن روی دل‌افروز خوش است', tag: 'شادی و غنیمت وقت' },
    { poet: 'فردوسی', poetEn: 'Ferdowsi', beyt: 'توانا بود هر که دانا بود / ز دانش دل پیر برنا بود', tag: 'دانش و خرد' }
  ], []);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  // 3D Slicing Quote Simulator State
  const [modelVolume, setModelVolume] = useState(65); // cm^3
  const [infillDensity, setInfillDensity] = useState(25); // %
  const [layerHeight, setLayerHeight] = useState(0.2); // mm
  const [material, setMaterial] = useState<'PLA' | 'PETG' | 'ABS'>('PLA');

  // Locatime Solar/Telemetry state
  const [timeState, setTimeState] = useState({
    utcString: '',
    localString: '',
    sunAngle: 42,
    tzName: 'Asia/Tehran'
  });

  // ExamBuddy / Tutorial Assistant State
  const [examCategory, setExamCategory] = useState<'math' | 'physics' | 'systems'>('systems');
  const [customKey, setCustomKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeState({
        utcString: now.toUTCString().split(' ')[4] + ' UTC',
        localString: now.toLocaleTimeString('fa-IR'),
        sunAngle: Math.floor(Math.sin(now.getHours() / 24 * Math.PI) * 75),
        tzName: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Tehran'
      });
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSimulateBroadcast = () => {
    setIsBroadcasting(true);
    setBroadcastLogs([]);
    const selected = Object.entries(channels).filter(([_, v]) => v).map(([k]) => k);

    selected.forEach((platform, idx) => {
      setTimeout(() => {
        setBroadcastLogs(prev => [
          ...prev,
          {
            id: Math.random().toString(),
            platform: platform.toUpperCase(),
            status: platform === 'rubika' ? 'isolated_retry' : 'success',
            time: new Date().toLocaleTimeString(),
            details: platform === 'rubika' 
              ? (isRtl ? 'بک‌آف خودکار اعمال شد، بدون تداخل با بقیه پیام‌رسان‌ها' : 'Auto exponential backoff, isolated from other drivers')
              : (isRtl ? 'تحویل موفقیت‌آمیز به کانال مقصد با متادیتا و هشتگ' : 'Delivered payload to target channels with rich hashtags')
          }
        ]);
        if (idx === selected.length - 1) {
          setIsBroadcasting(false);
        }
      }, (idx + 1) * 600);
    });
  };

  // Calculations for 3D Slicing Engine
  const filamentDensity = material === 'PLA' ? 1.24 : material === 'PETG' ? 1.27 : 1.04;
  const estimatedGrams = Math.round((modelVolume * (infillDensity / 100 * 0.4 + 0.2)) * filamentDensity);
  const printHours = ((modelVolume / (layerHeight * 12)) * 0.08).toFixed(1);
  const materialCostToman = Math.round(estimatedGrams * 1400);
  const machineServiceFeeToman = Math.round(parseFloat(printHours) * 35000);
  const totalQuoteToman = materialCostToman + machineServiceFeeToman;

  // The 6 Selected Best & Most Successful Repositories
  const repositories: Repository[] = [
    {
      id: 'Multi_sender',
      name: 'Multi_sender',
      titleFa: 'مولتی‌سندر (Multi_sender)',
      titleEn: 'Multi_sender Hub',
      taglineFa: 'موتور توزیع‌شده ارسال همزمان به تلگرام، بله، روبیکا و ایتا با ردیابی مجزای وضعیت تحویل',
      taglineEn: 'Unified Multi-Messenger Broadcast Engine (Telegram, Bale, Rubika, Eitaa) with Isolated Delivery State Tracking',
      categoryFa: 'سیستم‌های پیام‌رسان توزیع‌شده',
      categoryEn: 'Distributed Messaging Architecture',
      stars: 4,
      forks: 0,
      language: 'JavaScript / Node.js',
      githubUrl: 'https://github.com/aliaslany/Multi_sender',
      liveUrl: 'https://multisender.startstar.ir',
      primaryTech: ['Node.js', 'Modular Drivers', 'Multi-Platform APIs', 'Resilience Patterns'],
      businessValueFa: 'حل قطعی چالش تکه‌تکه‌شدن کاربران در پیام‌رسان‌های مختلف. یک بار محتوا منتشر می‌شود و همزمان در کانال‌های بین‌المللی و بومی با گزارش خطای مجزا پخش می‌گردد.',
      businessValueEn: 'Eliminates platform fragmentation in Iranian and global messaging. Publish once to reach users across all ecosystems with zero crosstalk or single-point failures.',
      technicalHighlightsFa: 'جداسازی کامل لایه منبع (Source Crawler/Form) از درایورهای ارسال با Interface استاندارد، مدیریت صف مستقل و عدم تاثیرپذیری پلتفرم‌ها از خطای یکدیگر.',
      technicalHighlightsEn: 'Clean decoupling between ingest sources and driver dispatchers. Isolated execution contexts ensure a timeout on one messenger never stalls others.',
      demoTab: 'multi_sender',
      statsLabelFa: 'بیشترین ستاره در اکوسیستم پیام‌رسانی',
      statsLabelEn: 'Top-starred messaging engine'
    },
    {
      id: 'hydra-sender',
      name: 'hydra-sender',
      titleFa: 'هایدرا سندر (hydra-sender)',
      titleEn: 'HydraSender Crawler',
      taglineFa: 'ربات پایشگر لحظه‌ای آگهی‌های دیوار با استخراج متادیتای غنی و ارسال خودکار روی گیت‌هاب اکشنز',
      taglineEn: 'Real-Time Classifieds Crawler & Alerting Bot Running 100% Serverless on GitHub Actions',
      categoryFa: 'خزشگر ابری بدون سرور (Serverless)',
      categoryEn: 'Serverless Cloud Automation',
      stars: 2,
      forks: 1,
      language: 'Python',
      githubUrl: 'https://github.com/aliaslany/hydra-sender',
      liveUrl: 'https://hydra.startstar.ir',
      secondaryUrl: {
        labelFa: 'داشبورد زنده',
        labelEn: 'Live Dashboard',
        url: 'https://dash.startstar.ir',
      },
      primaryTech: ['Python', 'GitHub Actions CI/CD Cron', 'Reverse Engineering', 'Serverless'],
      businessValueFa: 'هزینه نگهداری سرور را به صفر رسانده است. نیازی به خرید سرور مجازی (VPS) ماهانه ندارد و به صورت خودکار تغییرات بازار را مانیتور و هشدار فوری ارسال می‌کند.',
      businessValueEn: 'Operates with 0$ monthly hosting expenses by orchestrating high-frequency scheduled runs natively inside GitHub Actions workflows.',
      technicalHighlightsFa: 'مهندسی معکوس APIهای دیوار، استخراج برچسب‌ها و مشخصات فنی آگهی، جلوگیری هوشمند از ارسال موارد تکراری با استفاده از State Cache.',
      technicalHighlightsEn: 'Engineered custom payload parsers, dynamic category hashtag generation, and state persistence without requiring external database instances.',
      demoTab: 'multi_sender',
      statsLabelFa: 'محبوب‌ترین پروژه دارای فورک فعال',
      statsLabelEn: 'Active fork & production crawler',
      images: [
        {
          src: './img/hydra.jpeg',
          captionFa: 'ربات هوشمند پایش آگهی‌های املاک هایدرا (hydra.startstar.ir)',
          captionEn: 'HYDRA: Real Estate AI Bot & Data Pipeline (hydra.startstar.ir)',
        },
        {
          src: './img/dash.jpeg',
          captionFa: 'داشبورد عملیات و فیلتر زنده ربات هایدرا (dash.startstar.ir)',
          captionEn: 'DASH: Real Estate Bot Operations & Data Panel (dash.startstar.ir)',
        },
      ],
    },
    {
      id: '3DPRICE',
      name: '3DPRICE',
      titleFa: 'سامانه استعلام قیمت پرینت سه‌بعدی (3DPRICE)',
      titleEn: '3DPRICE Quotation Engine',
      taglineFa: 'موتور آنلاین قیمت‌گذاری قطعات صنعتی: آپلود فایل‌های STL/OBJ/3MF، اسلایس واقعی با CuraEngine و صدور پیش‌فاکتور',
      taglineEn: 'Production 3D Slicing & Instant Quotation SaaS with CuraEngine & WebGL 3D Preview',
      categoryFa: 'پلتفرم SaaS و مهندسی معکوس صنعتی',
      categoryEn: 'Manufacturing & 3D Engineering SaaS',
      stars: 0,
      forks: 1,
      language: 'TypeScript / React',
      githubUrl: 'https://github.com/aliaslany/3DPRICE',
      liveUrl: 'https://3dprice.startstar.ir',
      primaryTech: ['TypeScript', 'React', 'CuraEngine', 'Three.js / WebGL', 'Industrial SaaS'],
      businessValueFa: 'کاهش زمان صدور پیش‌فاکتور از ۳۰ دقیقه کار دستی توسط اپراتور به چند ثانیه آنلاین. مشتری بلافاصله حجم، وزن متریال و زمان ساخت را می‌بیند.',
      businessValueEn: 'Transforms a manual 30-minute slicing workflow into a sub-second instant customer quote, driving direct conversions for manufacturing bureaus.',
      technicalHighlightsFa: 'ادغام مستقیم موتور اسلایسر CuraEngine در پایپ‌لاین ابری، محاسبه خودکار زمان پرینت، حجم ساپورت‌گذاری و وزن بر اساس دانسیته فیلامنت.',
      technicalHighlightsEn: 'End-to-end integration of headless CuraEngine slicing with client-side 3D mesh analysis, calculating support volumes, infill densities, and toolpaths.',
      demoTab: '3dprice',
      statsLabelFa: 'معماری کامل SaaS تولید صنعتی',
      statsLabelEn: 'Full-stack manufacturing SaaS'
    },
    {
      id: 'nastaliq',
      name: 'nastaliq',
      titleFa: 'موتور خوشنویسی نستعلیق (nastaliq)',
      titleEn: 'Nastaliq Calligraphy Bot',
      taglineFa: 'رندرینگ سرورلس خط نستعلیق اصیل فارسی: وبهوک سریع کلودفلر، پردازش تایپوگرافی لینوکس Cairo/Pango و تولید تصویر',
      taglineEn: 'Serverless Persian Nastaliq Calligraphy Generator: Cloudflare Workers + Cairo/Pango Typography Pipeline',
      categoryFa: 'تایپوگرافی مدرن و پردازش ابری لبه (Edge)',
      categoryEn: 'Serverless Edge & Typography',
      stars: 0,
      forks: 0,
      language: 'Python / Shell / Worker',
      githubUrl: 'https://github.com/aliaslany/nastaliq',
      liveUrl: 'https://nastaliq.startstar.ir',
      primaryTech: ['Cloudflare Workers', 'Pango/Cairo', 'Python', 'GitHub Actions', 'Telegram API'],
      businessValueFa: 'حل یکی از بزرگ‌ترین چالش‌های وب فارسی (نبود رندر دقیق خط نستعلیق روی دستگاه‌ها) به روش ابری بدون نیاز به سرور سنگین گرافیکی.',
      businessValueEn: 'Solves complex Persian nastaliq character kerning and cursive compounding via a lightweight edge-to-headless pipeline, keeping running costs at zero.',
      technicalHighlightsFa: 'معماری دو لایه هیبریدی: لایه لبه (Cloudflare Worker) درخواست‌ها را با تاخیر صفر پاسخ می‌دهد و رندر سنگین توسط پایپ‌لاین ایزوله انجام می‌شود.',
      technicalHighlightsEn: 'Hybrid architecture combining 0ms cold-start edge routing with headless Linux typographic layout engines (Pango/Cairo) for vector-quality rasterization.',
      demoTab: 'quotes',
      statsLabelFa: 'نوآوری تایپوگرافی ابری',
      statsLabelEn: 'Cutting-edge typography pipeline',
      images: [
        {
          src: './img/nastaliq.jpeg',
          captionFa: 'موتور خوشنویسی دیجیتال نستعلیق و رابط وب (nastaliq.startstar.ir)',
          captionEn: 'NASTALIQ: Digital Calligraphy & API Engine (nastaliq.startstar.ir)',
        },
      ],
    },
    {
      id: 'persian-quotes',
      name: 'persian-quotes',
      titleFa: 'پایگاه داده و API ابیات فارسی (persian-quotes)',
      titleEn: 'Persian Quotes Dataset & API',
      taglineFa: 'بزرگ‌ترین مجموعه ساختاریافته شعر کهن: ۴۳,۵۶۴ بیت از ۳۸ شاعر کلاسیک به صورت JSON استاتیک و بدون نیاز به بک‌اند',
      taglineEn: 'Curated Dataset & Zero-Backend Static API of 43,564 Classical Persian Couplets from 38 Master Poets',
      categoryFa: 'داده‌های باز و زیرساخت توسعه‌دهندگان',
      categoryEn: 'Open Data & Developer Infrastructure',
      stars: 0,
      forks: 0,
      language: 'HTML / Static Data',
      githubUrl: 'https://github.com/aliaslany/persian-quotes',
      liveUrl: 'https://quotes.startstar.ir',
      primaryTech: ['Static JSON API', 'Open Data', 'Zero-Backend Architecture', 'CDN Ready'],
      businessValueFa: 'زیرساخت عمومی و رایگان برای تمام توسعه‌دهندگان اپلیکیشن‌های فارسی؛ بدون نیاز به API Key، بدون محدودیت نرخ درخواست (Rate Limit) و با سرعت شبکه CDN.',
      businessValueEn: 'Zero-friction open infrastructure for mobile and web developers. Ultra-fast CDN distribution with zero subscription costs and zero rate limitations.',
      technicalHighlightsFa: 'دسته‌بندی دقیق موضوعی و شاعران، بهینه‌سازی فرمت JSON برای واکشی سریع کلاینت، طراحی منطبق بر استانداردهای REST استاتیک.',
      technicalHighlightsEn: 'Clean, normalized taxonomy spanning 38 poets, pre-indexed for client-side zero-latency search, random sampling, and offline caching.',
      demoTab: 'quotes',
      statsLabelFa: 'بیش از ۴۳,۵۰۰ رکورد ادبی تمیز',
      statsLabelEn: '43.5K+ structured literary records'
    },
    {
      id: 'locatime',
      name: 'locatime',
      titleFa: 'تجربه بصری زمان و مکان (locatime)',
      titleEn: 'Locatime Sensory Visualizer',
      taglineFa: 'ترسیم زنده زمان نجومی، زاویه خورشید، منطقه زمانی و مختصات جغرافیایی بر اساس IP کاربر در ipt.startstar.ir',
      taglineEn: 'Astronomical Time & Geolocation Composition Transforming IP into Solar Angles & Spatial Telemetry',
      categoryFa: 'طراحی تجربی UI/UX و محاسبات نجومی',
      categoryEn: 'Creative UI/UX & Geolocation',
      stars: 0,
      forks: 0,
      language: 'CSS / TypeScript',
      githubUrl: 'https://github.com/aliaslany/locatime',
      liveUrl: 'https://ipt.startstar.ir',
      primaryTech: ['TypeScript', 'Sensory UI/UX', 'Astronomical Math', 'Geolocation APIs'],
      businessValueFa: 'نمایش خلاقانه اطلاعات مکانی و هویتی کاربر به عنوان یک سرویس زنده در دامنه startStar، ارتقای تصویر برند فنی نزد ذینفعان و کارفرمایان.',
      businessValueEn: 'Delivers a sensory, real-time spatial presentation in production at startstar.ir, establishing top-tier design polish and mathematical UI precision.',
      technicalHighlightsFa: 'محاسبه ریاضی زاویه تابش خورشید، نگاشت سیستم مختصاتی زمان، طراحی مدرن شیشه‌ای (Glassmorphism) و واکنش‌گرایی بالا.',
      technicalHighlightsEn: 'Combines client-side trigonometric solar zenith calculation with timezone telemetry, rendered via smooth fluid CSS canvas techniques.',
      demoTab: 'locatime',
      statsLabelFa: 'سرویس فعال در ipt.startstar.ir',
      statsLabelEn: 'Live in production at startstar.ir',
      images: [
        {
          src: './img/ipt.jpeg',
          captionFa: 'رادار موقعیت مکانی بر اساس IP و نمایش زمان محلی (ipt.startstar.ir)',
          captionEn: 'LOCATIME: IP Geolocation & Local Time Engine (ipt.startstar.ir)',
        },
      ],
    }
  ];

  return (
    <div className={`relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-[#080B11] dark:text-slate-100 transition-colors duration-300 ${isRtl ? 'font-sans' : 'font-en'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Light Live Moving Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 radial-grid animate-grid-drift opacity-80 dark:opacity-45" />
        <div className="animate-beam-sweep absolute -top-24 -left-1/4 w-[150%] h-[360px] bg-gradient-to-r from-sky-300/20 via-indigo-200/25 to-cyan-300/20 dark:from-indigo-500/10 dark:via-cyan-500/10 dark:to-purple-500/10 blur-[80px]" />
        <div className="animate-orb-1 absolute -top-20 left-[12%] w-[480px] h-[360px] bg-sky-300/35 dark:bg-indigo-600/15 blur-[120px] rounded-full" />
        <div className="animate-orb-2 absolute top-[35%] -right-24 w-[460px] h-[380px] bg-indigo-300/30 dark:bg-cyan-600/12 blur-[130px] rounded-full" />
        <div className="animate-orb-3 absolute -bottom-24 left-[20%] w-[520px] h-[340px] bg-emerald-300/25 dark:bg-violet-600/10 blur-[130px] rounded-full" />
      </div>

      {/* Top Banner: Simple Client Entry & Direct Telegram */}
      <div className="relative z-30 bg-indigo-50/95 dark:bg-indigo-950/60 border-b border-indigo-200/80 dark:border-indigo-500/20 px-4 py-2 text-xs text-indigo-950 dark:text-indigo-200">
        <div className="max-w-6xl mx-auto w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0" />
            <span>
              {isRtl
                ? 'استودیو startStar: سفارش ربات هوشمند، وب‌سایت، پلتفرم و نرم‌افزار اختصاصی — ساده، سریع و آماده رشد کسب‌وکار شما'
                : 'startStar Studio: Custom Bots, Websites, Platforms & Software — practical solutions built for business growth'}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://t.me/Divarassist"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold bg-sky-600/10 hover:bg-sky-600/20 dark:bg-sky-500/15 dark:hover:bg-sky-500/25 text-sky-800 dark:text-sky-300 px-2.5 py-0.5 rounded-full border border-sky-500/30 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{isRtl ? 'سفارش سریع:' : 'Telegram:'}</span>
              <bdi dir="ltr" className="font-mono">@Divarassist</bdi>
            </a>
            <a
              href="#ecosystem"
              className="hidden sm:inline-block font-mono text-[11px] bg-cyan-600/10 hover:bg-cyan-600/20 dark:bg-cyan-500/15 dark:hover:bg-cyan-500/25 text-cyan-800 dark:text-cyan-300 px-2.5 py-0.5 rounded border border-cyan-500/30 transition-colors"
            >
              40+ LIVE
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/85 dark:bg-[#080B11]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-white/5 px-3 sm:px-4 py-3 transition-colors duration-300">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          
          {/* Identity & Avatar */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative shrink-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 p-0.5 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <div className="w-full h-full bg-white dark:bg-[#080B11] rounded-[10px] flex items-center justify-center font-bold text-slate-900 dark:text-white text-sm sm:text-base transition-colors">
                  AA
                </div>
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-[#080B11]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h1 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base tracking-tight truncate">
                  {isRtl ? 'استودیو startStar' : 'startStar Studio'}
                </h1>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono hidden sm:inline">@aliaslany</span>
              </div>
              <p className="text-xs text-indigo-600 dark:text-indigo-300 hidden sm:block truncate">
                {isRtl ? 'ساخت ربات، وب‌سایت، پلتفرم و نرم‌افزار اختصاصی' : 'Bots, Websites, Platforms & Custom Software'}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-5 text-sm text-slate-600 dark:text-slate-300 shrink-0">
            <a href="#services" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              {isRtl ? 'خدمات و سفارش' : 'Services'}
            </a>
            <a href="#showcase" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              {isRtl ? 'پروژه‌های برگزیده' : 'Featured Work'}
            </a>
            <a href="#ecosystem" className="hover:text-cyan-700 dark:hover:text-cyan-300 text-cyan-700 dark:text-cyan-400 font-medium transition-colors">
              {isRtl ? 'همه نمونه‌کارها (۴۰)' : 'All Projects (40)'}
            </a>
            <a href="#sandbox" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              {isRtl ? 'دموی آنلاین' : 'Live Demo'}
            </a>
            <a href="#contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              {isRtl ? 'تماس و سفارش' : 'Contact'}
            </a>
          </nav>

          {/* Action buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isRtl ? (theme === 'dark' ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک') : (theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode')}
              className="px-2 sm:px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100/80 dark:bg-white/5 hover:bg-slate-200/80 dark:hover:bg-white/10 transition-all flex items-center gap-1.5 cursor-pointer"
              title={isRtl ? (theme === 'dark' ? 'حالت روشن' : 'حالت تاریک') : (theme === 'dark' ? 'Light Mode' : 'Dark Mode')}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden lg:inline">{isRtl ? 'روشن' : 'Light'}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="hidden lg:inline">{isRtl ? 'تیره' : 'Dark'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setLang(l => l === 'fa' ? 'en' : 'fa')}
              className="px-2 sm:px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100/80 dark:bg-white/5 hover:bg-slate-200/80 dark:hover:bg-white/10 transition-all flex items-center gap-1.5 cursor-pointer"
              title="تغییر زبان / Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{lang === 'fa' ? 'EN' : 'فارسی'}</span>
            </button>

            <a
              href="https://www.linkedin.com/in/aliaslanik/"
              target="_blank"
              rel="noreferrer"
              className="hidden lg:flex items-center gap-1.5 bg-[#0A66C2]/10 dark:bg-[#0A66C2]/15 hover:bg-[#0A66C2]/20 dark:hover:bg-[#0A66C2]/25 border border-[#0A66C2]/30 text-[#0A66C2] dark:text-[#70b5f9] px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              title="LinkedIn: aliaslanik"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href="#contact"
              className="flex items-center gap-1 sm:gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-medium shadow-md shadow-indigo-600/20 transition-all whitespace-nowrap"
            >
              <Send className={`w-3.5 h-3.5 shrink-0 ${isRtl ? 'rotate-180' : ''}`} />
              <span>{isRtl ? 'سفارش' : 'Start Project'}</span>
            </a>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-14 sm:pt-16 pb-16 sm:pb-20 px-4 border-b border-slate-200/80 dark:border-white/5">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-medium max-w-full">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 animate-pulse shrink-0" />
            <span>
              {isRtl 
                ? 'از ایده ساده تا راه‌اندازی کامل — همراه شما در ساخت ابزارهای دیجیتال پول‌ساز'
                : 'From First Idea to Launch — Building Practical Digital Products for Your Business'}
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-2xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.25]">
            {isRtl ? (
              <>
                طراحی و ساخت <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-cyan-600 to-indigo-600 dark:from-indigo-400 dark:via-cyan-300 dark:to-indigo-300">ربات، وب‌سایت، پلتفرم</span> و نرم‌افزار اختصاصی
              </>
            ) : (
              <>
                Custom <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-cyan-600 to-indigo-600 dark:from-indigo-400 dark:via-cyan-300 dark:to-indigo-300">Bots, Websites, Platforms</span> & Business Software
              </>
            )}
          </h2>

          {/* Subtitle (Plain Business Language) */}
          <p className="max-w-3xl mx-auto text-slate-600 dark:text-slate-400 text-sm sm:text-lg leading-relaxed">
            {isRtl ? (
              'ایده خود را به ربات هوشمند تلگرام و پیام‌رسان‌ها، وب‌سایت و فروشگاه آنلاین، سیستم خودکارسازی آگهی و کسب‌وکار یا نرم‌افزار اختصاصی تبدیل کنید — با کاربری آسان، بدون دردسر فنی و با هزینه نگهداری بسیار کم. تمام ۴۰ نمونه کار ما همین حالا به‌صورت زنده روی دامنه startstar.ir قابل تست است.'
            ) : (
              'Turn your business idea into a smart Telegram or messaging bot, modern online storefront, automated listing assistant, or custom web platform — easy to manage, fast, and affordable to operate. Over 40 live demos are ready to test right now on *.startstar.ir.'
            )}
          </p>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto pt-4 sm:pt-6">
            <div className="glass-panel min-w-0 p-4 rounded-2xl text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-cyan-600 dark:text-cyan-400">
                <bdi dir="ltr">{isRtl ? '۴۰+' : '40+'}</bdi>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                {isRtl ? 'نمونه کار زنده و قابل تست' : 'Live Testable Demos'}
              </div>
            </div>
            <div className="glass-panel min-w-0 p-4 rounded-2xl text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                {isRtl ? '۶' : '6'}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                {isRtl ? 'محصول برگزیده آماده الگو' : 'Flagship Case Studies'}
              </div>
            </div>
            <div className="glass-panel min-w-0 p-4 rounded-2xl text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                <bdi dir="ltr">{isRtl ? '۴۳,۵۰۰+' : '43,500+'}</bdi>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                {isRtl ? 'رکورد و داده پردازش‌شده' : 'Curated Public Records'}
              </div>
            </div>
            <div className="glass-panel min-w-0 p-4 rounded-2xl text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-purple-600 dark:text-purple-400">
                <bdi dir="ltr">{isRtl ? '۹۰٪-' : '-90%'}</bdi>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                {isRtl ? 'صرفه‌جویی در هزینه سرور' : 'Infra Cost Savings'}
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <a
              href="#contact"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 sm:px-6 py-3 rounded-xl font-medium text-sm transition-all shadow-lg shadow-indigo-600/25 flex items-center gap-2"
            >
              <span>{isRtl ? 'سفارش ساخت پروژه' : 'Request Project Quote'}</span>
              <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            </a>
            <a
              href="#ecosystem"
              className="glass-panel hover:bg-slate-100 dark:hover:bg-white/5 border border-cyan-500/40 dark:border-cyan-500/30 px-5 sm:px-6 py-3 rounded-xl font-medium text-sm text-cyan-800 dark:text-cyan-200 transition-all flex items-center gap-2"
            >
              <Globe className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>{isRtl ? 'مشاهده ۴۰ نمونه کار زنده' : 'Browse 40 Live Demos'}</span>
            </a>
            <a
              href="#sandbox"
              className="glass-panel hover:bg-slate-100 dark:hover:bg-white/5 border border-slate-200 dark:border-white/10 px-5 py-3 rounded-xl font-medium text-sm text-slate-700 dark:text-slate-200 transition-all flex items-center gap-2"
            >
              <Terminal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>{isRtl ? 'تست آنلاین ابزارها' : 'Interactive Demo'}</span>
            </a>
          </div>

          {/* Quick Telegram Links Pill Row */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs">
            <a
              href="https://t.me/Divarassist"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-700 dark:text-sky-300 font-medium transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{isRtl ? 'پشتیبانی و سفارش مستقیم:' : 'Direct Order:'}</span>
              <bdi dir="ltr" className="font-mono">@Divarassist</bdi>
            </a>
            <a
              href="https://t.me/divaradsassist"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-medium transition-colors"
            >
              <Megaphone className="w-3.5 h-3.5 shrink-0" />
              <span>{isRtl ? 'کانال «خدماتِ ما»:' : 'Portfolio Channel:'}</span>
              <bdi dir="ltr" className="font-mono">@divaradsassist</bdi>
            </a>
          </div>

        </div>
      </section>

      {/* Main Content Layer above Live Moving Background */}
      <div className="relative z-10">

        {/* Slowly Moving Highlights Strip (No technical jargon, pauses on hover) */}
        <section
          aria-label={isRtl ? 'نگاهی کوتاه به قابلیت‌ها' : 'Highlighted Capabilities'}
          className="py-7 border-b border-slate-200/80 dark:border-white/5 bg-white/40 dark:bg-slate-950/30 backdrop-blur-sm overflow-hidden"
        >
          <div className="marquee-wrap overflow-hidden" dir="ltr">
            <div className="marquee-track flex items-stretch gap-4 px-2">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex items-stretch gap-4 shrink-0"
                >
                  {HIGHLIGHT_STRIPS.map((item) => (
                    <a
                      key={`${dupIndex}-${item.id}`}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      dir={isRtl ? 'rtl' : 'ltr'}
                      tabIndex={dupIndex === 1 ? -1 : undefined}
                      className="glass-panel glass-panel-hover w-72 sm:w-80 rounded-2xl p-4 flex flex-col justify-between gap-2 shrink-0 transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                          <span className={`w-2 h-2 rounded-full ${item.dotClass}`} />
                          <span>{isRtl ? item.tagFa : item.tagEn}</span>
                        </span>
                        <ArrowRight className={`w-3.5 h-3.5 text-slate-400 ${isRtl ? 'rotate-180' : ''}`} />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {isRtl ? item.titleFa : item.titleEn}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                        {isRtl ? item.descFa : item.descEn}
                      </p>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Commercial Services Section */}
        <ServicesSection
          isRtl={isRtl}
          onInspectCategory={handleInspectCategory}
          onOrderService={handleOrderService}
        />

      {/* Core Key Ventures (trada & azdast.ir) - strictly without links or extra details */}
      <section id="ventures" className="py-16 px-4 max-w-6xl mx-auto space-y-8 border-b border-slate-200/80 dark:border-white/5">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 text-cyan-700 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>{isRtl ? 'پروژه‌های اصلی و راهبردی' : 'Core Strategic Ventures'}</span>
          </div>
          <h3 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {isRtl ? 'مهم‌ترین پروژه‌های من' : 'Main Key Projects'}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm">
            {isRtl 
              ? 'معرفی اجمالی مهم‌ترین پلتفرم‌ها و سامانه‌های کلیدی توسعه‌یافته توسط علی اصلانی'
              : 'A concise overview of the primary strategic platforms engineered by Ali Aslani'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* trada */}
          <div className="glass-panel min-w-0 rounded-3xl p-6 sm:p-7 border border-cyan-500/30 dark:border-cyan-500/20 bg-gradient-to-br from-white via-cyan-50/40 to-cyan-100/30 dark:from-slate-900/90 dark:via-slate-900/90 dark:to-cyan-950/20 flex flex-col justify-between gap-4 relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase px-2.5 py-1 rounded-md bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border border-cyan-500/30">
                  {isRtl ? 'سیستم معاملاتی و الگوریتمی' : 'Algorithmic Trading Platform'}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-bold">
                  VENTURE
                </span>
              </div>
              <h4 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                trada
              </h4>
              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                {isRtl 
                  ? 'سامانه و زیرساخت معاملات الگوریتمی و اجرای خودکار استراتژی‌های مالی بر مبنای تحلیل بلادرنگ داده‌های بازار و مدیریت ریسک موقعیت‌ها.'
                  : 'High-performance algorithmic trading infrastructure designed for automated strategy execution, real-time market data analysis, and risk management.'}
              </p>
            </div>

            {/* Compact Clickable Image Preview */}
            <button
              type="button"
              onClick={() =>
                openLightbox(
                  'trada',
                  [
                    {
                      src: './img/trada.jpeg',
                      captionFa: 'پلتفرم معاملات و تجارت دیجیتال TRADA (trada.startstar.ir)',
                      captionEn: 'TRADA: Digital Trade & Commerce Solutions (trada.startstar.ir)',
                    },
                  ],
                )
              }
              className="group/preview w-full flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-slate-100/80 hover:bg-slate-200/70 dark:bg-slate-950/60 dark:hover:bg-slate-900 border border-slate-200 dark:border-white/10 transition-all text-start cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="./img/trada.jpeg"
                  alt="TRADA preview"
                  loading="lazy"
                  decoding="async"
                  className="w-20 h-12 rounded-xl object-cover shrink-0 border border-slate-300/60 dark:border-white/10 group-hover/preview:scale-105 transition-transform duration-300"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                    {isRtl ? 'تصویر نمای سیستم' : 'Project Visual Preview'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {isRtl ? 'برای بزرگ‌نمایی کلیک کنید' : 'Click to expand gallery view'}
                  </div>
                </div>
              </div>
              <span className="p-2 rounded-xl bg-white dark:bg-white/5 text-cyan-700 dark:text-cyan-300 border border-slate-200 dark:border-white/10 shrink-0">
                <ZoomIn className="w-4 h-4" />
              </span>
            </button>
          </div>

          {/* azdast.ir */}
          <div className="glass-panel min-w-0 rounded-3xl p-6 sm:p-7 border border-indigo-500/30 dark:border-indigo-500/20 bg-gradient-to-br from-white via-indigo-50/40 to-indigo-100/30 dark:from-slate-900/90 dark:via-slate-900/90 dark:to-indigo-950/20 flex flex-col justify-between gap-4 relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase px-2.5 py-1 rounded-md bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 border border-indigo-500/30">
                  {isRtl ? 'پلتفرم و بازارگاه آنلاین' : 'Digital Marketplace'}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-bold">
                  VENTURE
                </span>
              </div>
              <h4 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight font-mono">
                azdast.ir
              </h4>
              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                {isRtl 
                  ? 'پلتفرم جامع و بازارگاه دادوستد و معاملات آنلاین، متمرکز بر ارتباط مستقیم، تسهیل فرآیند معامله و ارائه بستر امن تبادلات دیجیتال.'
                  : 'Comprehensive digital marketplace facilitating streamlined peer-to-peer commerce, transaction settlement, and direct buyer-seller connectivity.'}
              </p>
            </div>

            {/* Compact Clickable Image Preview */}
            <button
              type="button"
              onClick={() =>
                openLightbox(
                  'azdast.ir',
                  [
                    {
                      src: './img/azdast.jpeg',
                      captionFa: 'پلتفرم معاملات مستقیم و بازارگاه آنلاین AZDAST (azdast.ir)',
                      captionEn: 'AZDAST: Direct Peer-to-Peer & C2C Marketplace (azdast.ir)',
                    },
                  ],
                )
              }
              className="group/preview w-full flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-slate-100/80 hover:bg-slate-200/70 dark:bg-slate-950/60 dark:hover:bg-slate-900 border border-slate-200 dark:border-white/10 transition-all text-start cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="./img/azdast.jpeg"
                  alt="AZDAST preview"
                  loading="lazy"
                  decoding="async"
                  className="w-20 h-12 rounded-xl object-cover shrink-0 border border-slate-300/60 dark:border-white/10 group-hover/preview:scale-105 transition-transform duration-300"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                    {isRtl ? 'تصویر نمای بازارگاه' : 'Marketplace Visual Preview'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {isRtl ? 'برای بزرگ‌نمایی کلیک کنید' : 'Click to expand gallery view'}
                  </div>
                </div>
              </div>
              <span className="p-2 rounded-xl bg-white dark:bg-white/5 text-indigo-700 dark:text-indigo-300 border border-slate-200 dark:border-white/10 shrink-0">
                <ZoomIn className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Flagship 6 Repositories Showcase */}
      <section id="showcase" className="py-20 px-4 max-w-6xl mx-auto space-y-12">
        
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Flame className="w-4 h-4" />
            <span>{isRtl ? 'نمونه‌کارهای برگزیده و امتحان‌شده' : 'Featured Proven Solutions'}</span>
          </div>
          <h3 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {isRtl ? '۶ محصول برتر و آماده الگو برای پروژه شما' : '6 Flagship Solutions Ready to Adapt'}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            {isRtl ? (
              'هر کدام از این ۶ سیستم، یک نیاز واقعی کسب‌وکارها را به شکل ساده و کم‌هزینه حل کرده است. برای دیدن پشت‌صحنه ساخت هر پروژه، بخش «جزئیات بیشتر» را باز کنید.'
            ) : (
              'Each of these 6 projects solves a real business workflow reliably and affordably. Open "How It Works" on any card to see more details.'
            )}
          </p>
        </div>

        {/* Repos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {repositories.map((repo) => {
            const isSnippetOpen = !!openFlagshipSnippets[repo.id];
            return (
              <div
                key={repo.id}
                className="glass-panel glass-panel-hover min-w-0 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative group border border-slate-200 dark:border-white/10"
              >
                {/* Header: Title & Plain Summary */}
                <div className="space-y-4 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-mono uppercase px-2.5 py-1 rounded-md bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                        {isRtl ? repo.categoryFa : repo.categoryEn}
                      </span>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white mt-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                        {isRtl ? repo.titleFa : repo.titleEn}
                      </h4>
                    </div>
                    
                    {/* GitHub Stars & Fork Badges */}
                    <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-slate-300 font-mono shrink-0">
                      <span className="flex items-center gap-1">
                        ⭐ {repo.stars}
                      </span>
                      {repo.forks > 0 && (
                        <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          ⑂ {repo.forks}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Plain-language Summary */}
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed font-medium">
                    {isRtl ? repo.taglineFa : repo.taglineEn}
                  </p>

                  {/* Business Value Box */}
                  <div className="bg-emerald-50/70 dark:bg-slate-900/70 border border-emerald-200/80 dark:border-white/5 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-cyan-300">
                      <FileCheck2 className="w-3.5 h-3.5" />
                      <span>{isRtl ? 'فایده مستقیم برای کسب‌وکار شما:' : 'Direct Business Benefit:'}</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {isRtl ? repo.businessValueFa : repo.businessValueEn}
                    </p>
                  </div>

                  {/* Compact Product Image Preview Strip */}
                  {repo.images && repo.images.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      {repo.images.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() =>
                            openLightbox(
                              isRtl ? repo.titleFa : repo.titleEn,
                              repo.images!,
                              repo.liveUrl,
                              idx,
                            )
                          }
                          className="group/thumb relative flex items-center gap-2 p-1.5 rounded-xl bg-slate-100/90 hover:bg-slate-200/80 dark:bg-slate-900/90 dark:hover:bg-slate-800 border border-slate-200 dark:border-white/10 transition-all cursor-pointer"
                          title={isRtl ? img.captionFa : img.captionEn}
                        >
                          <img
                            src={img.src}
                            alt={isRtl ? img.captionFa : img.captionEn}
                            loading="lazy"
                            decoding="async"
                            className="w-16 h-10 rounded-lg object-cover shrink-0 border border-slate-300/60 dark:border-white/10 group-hover/thumb:scale-105 transition-transform duration-300"
                          />
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-700 dark:text-slate-200 pe-1.5">
                            <ImageIcon className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                            <span>
                              {isRtl
                                ? repo.images!.length > 1
                                  ? idx === 0
                                    ? 'نمای اصلی'
                                    : 'داشبورد'
                                  : 'تصویر محصول'
                                : repo.images!.length > 1
                                  ? idx === 0
                                    ? 'Overview'
                                    : 'Dashboard'
                                  : 'Preview'}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Smooth Slowly Expanding Details */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => toggleFlagshipSnippet(repo.id)}
                      aria-expanded={isSnippetOpen}
                      className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-900/80 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Info className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>{isRtl ? 'پشت‌صحنه کار و جزئیات بیشتر' : 'How It Works & More Details'}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform duration-500 ${isSnippetOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-in-out ${
                        isSnippetOpen ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="rounded-2xl bg-slate-900 text-slate-200 p-4 border border-slate-800 space-y-3 text-xs">
                          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                            <span className="font-mono text-[11px] text-cyan-300">{repo.name} · {repo.language}</span>
                            <span className="text-[11px] text-slate-400">{isRtl ? repo.statsLabelFa : repo.statsLabelEn}</span>
                          </div>
                          <p className="text-slate-300 leading-relaxed">
                            {isRtl ? repo.technicalHighlightsFa : repo.technicalHighlightsEn}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {repo.primaryTech.map((t) => (
                              <span
                                key={t}
                                className="text-[11px] font-mono bg-slate-800 text-indigo-300 px-2.5 py-0.5 rounded-full border border-white/10"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer: CTAs */}
                <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-white/5 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 px-3.5 py-2 rounded-xl transition-all shadow-sm"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>{isRtl ? 'مشاهده آنلاین' : 'Open Live'}</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </a>

                    {repo.secondaryUrl && (
                      <a
                        href={repo.secondaryUrl.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-xs font-medium text-amber-800 dark:text-amber-300 bg-amber-500/10 dark:bg-amber-500/15 hover:bg-amber-500/20 dark:hover:bg-amber-500/25 border border-amber-500/30 px-3 py-2 rounded-xl transition-all"
                      >
                        <span>{isRtl ? repo.secondaryUrl.labelFa : repo.secondaryUrl.labelEn}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 px-3 py-2 rounded-xl transition-all border border-slate-200 dark:border-white/10"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>{isRtl ? 'سورس کد' : 'Code'}</span>
                    </a>
                  </div>

                  {repo.demoTab && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab(repo.demoTab as any);
                        document.getElementById('sandbox')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="flex items-center gap-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:underline cursor-pointer"
                    >
                      <span>{isRtl ? 'تست در دموی زنده' : 'Try Live Demo'}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </section>

      {/* All 40 Live Subdomains & Projects Directory */}
      <EcosystemShowcase
        isRtl={isRtl}
        copiedId={copiedId}
        onCopy={handleCopy}
        selectedCategory={ecosystemCategory}
        onSelectCategory={setEcosystemCategory}
        onPreviewImages={(title, images, liveUrl) => openLightbox(title, images, liveUrl, 0)}
      />

      {/* Interactive Sandbox Lab (100% Client-Side on GitHub Pages) */}
      <section id="sandbox" className="py-20 px-4 bg-gradient-to-b from-transparent via-slate-100/80 dark:via-[#0d121f] to-transparent border-y border-slate-200/80 dark:border-white/5">
        <div className="max-w-5xl mx-auto space-y-8">
          
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 text-cyan-700 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
              <Terminal className="w-4 h-4" />
              <span>{isRtl ? 'دموی تعاملی زنده' : 'Interactive Live Sandbox'}</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {isRtl ? 'عملکرد سیستم‌ها را همین الان تست کنید' : 'Experience the Systems Live in Your Browser'}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-sm">
              {isRtl ? (
                'این شبیه‌سازها بدون نیاز به نصب یا ثبت‌نام، همین‌جا در مرورگر شما اجرا می‌شوند تا سادگی و سرعت کار ابزارها را ببینید.'
              ) : (
                'Run simplified interactive demos right in your browser with zero setup or registration needed.'
              )}
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl glass-panel max-w-4xl mx-auto border border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => setActiveTab('multi_sender')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'multi_sender'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5'
              }`}
            >
              <Network className="w-4 h-4" />
              <span>{isRtl ? 'ارسال همزمان پیام' : 'Multi-Sender'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('quotes')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'quotes'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{isRtl ? 'گنجینه اشعار فارسی' : 'Persian Quotes'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('3dprice')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === '3dprice'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5'
              }`}
            >
              <Box className="w-4 h-4" />
              <span>{isRtl ? 'محاسبه قیمت چاپ ۳بعدی' : '3D Quote Calculator'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('locatime')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'locatime'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>{isRtl ? 'ساعت و رادار خورشید' : 'Locatime Radar'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('exambuddy')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'exambuddy'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{isRtl ? 'دستیار هوشمند آموزشی' : 'Smart Tutor AI'}</span>
            </button>
          </div>

          {/* Active Tab Panel */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/10 min-h-[420px]">
            
            {/* 1. Multi_sender Simulation */}
            {activeTab === 'multi_sender' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 dark:border-white/10 pb-4">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Radio className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    <span>{isRtl ? 'شبیه‌ساز انتشار همزمان آگهی و پیام (Multi_sender)' : 'Multi-Platform Broadcast Simulator'}</span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {isRtl 
                      ? 'ببینید یک پیام چطور به‌صورت خودکار و هم‌زمان به تلگرام، بله، روبیکا و ایتا فرستاده می‌شود — بدون اینکه اختلال در یکی، بقیه را متوقف کند.'
                      : 'Test sending one message simultaneously to Telegram, Bale, Rubika, and Eitaa without one slow channel blocking the others.'}
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {isRtl ? 'متن پیام یا آگهی نمونه:' : 'Sample Message:'}
                  </label>
                  <textarea
                    value={broadcastText}
                    onChange={(e) => setBroadcastText(e.target.value)}
                    rows={2}
                    className="w-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Platform Toggles */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'telegram', label: isRtl ? 'تلگرام (Telegram)' : 'Telegram Bot' },
                    { id: 'bale', label: isRtl ? 'پیام‌رسان بله' : 'Bale Messenger' },
                    { id: 'rubika', label: isRtl ? 'روبیکا (Rubika)' : 'Rubika Messenger' },
                    { id: 'eitaa', label: isRtl ? 'ایتا (Eitaa)' : 'Eitaa Messenger' }
                  ].map(p => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setChannels(c => ({ ...c, [p.id]: !c[p.id as keyof typeof c] }))}
                      className={`p-3 rounded-xl border text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                        channels[p.id as keyof typeof channels]
                          ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-800 dark:text-indigo-200'
                          : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-white/5 text-slate-500'
                      }`}
                    >
                      <span>{p.label}</span>
                      <span className={`w-2 h-2 rounded-full ${channels[p.id as keyof typeof channels] ? 'bg-emerald-500' : 'bg-slate-400 dark:bg-slate-600'}`} />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleSimulateBroadcast}
                  disabled={isBroadcasting}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  {isBroadcasting ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  )}
                  <span>{isRtl ? 'تست ارسال همزمان به شبکه‌های انتخاب‌شده' : 'Send Test Broadcast'}</span>
                </button>

                {/* Execution Telemetry Log */}
                {broadcastLogs.length > 0 && (
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2 font-mono text-xs text-slate-200">
                    <div className="text-slate-400 font-bold mb-2 flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{isRtl ? 'گزارش وضعیت ارسال:' : 'Delivery Status Log:'}</span>
                    </div>
                    {broadcastLogs.map((log) => (
                      <div key={log.id} className="flex items-center justify-between py-1 border-b border-white/5 last:border-none">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'}`} />
                          <span className="text-white font-bold">{log.platform}</span>
                          <span className="text-slate-400 text-[11px]">{log.details}</span>
                        </div>
                        <span className="text-slate-500 text-[10px]">{log.time}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 2. Quotes API & Nastaliq Typography */}
            {activeTab === 'quotes' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 dark:border-white/10 pb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      <span>{isRtl ? 'گنجینه شعر و نقل‌قول فارسی' : 'Persian Poetry & Quotes Collection'}</span>
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {isRtl ? 'دسترسی سریع و رایگان به بیش از ۴۳ هزار بیت شعر فارسی برای استفاده در وب‌سایت و ربات‌ها' : 'Instant access to 43,564 classic Persian couplets ready for bots, websites, and apps.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCurrentQuoteIndex((i) => (i + 1) % sampleQuotes.length)}
                    className="bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-600/30 dark:hover:bg-indigo-600/50 border border-indigo-200 dark:border-indigo-500/40 text-indigo-700 dark:text-indigo-200 px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{isRtl ? 'بیت تصادفی دیگر' : 'Another Quote'}</span>
                  </button>
                </div>

                {/* Calligraphy Card */}
                <div className="bg-gradient-to-br from-indigo-50 via-white to-slate-50 dark:from-slate-900 dark:to-indigo-950/40 border border-slate-200 dark:border-white/10 rounded-2xl p-8 text-center space-y-4 shadow-lg">
                  <div className="text-xs uppercase font-mono text-indigo-600 dark:text-indigo-400 tracking-wider">
                    {sampleQuotes[currentQuoteIndex].tag}
                  </div>
                  <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white leading-relaxed tracking-wide font-sans py-2">
                    « {sampleQuotes[currentQuoteIndex].beyt} »
                  </p>
                  <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    — {isRtl ? sampleQuotes[currentQuoteIndex].poet : sampleQuotes[currentQuoteIndex].poetEn}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-white/5 font-mono">
                  <span>43,564 couplets · Static JSON REST · No Auth Needed</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(sampleQuotes[currentQuoteIndex].beyt, 'quote')}
                    className="hover:text-slate-900 dark:hover:text-white flex items-center gap-1 font-sans cursor-pointer"
                  >
                    {copiedId === 'quote' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === 'quote' ? (isRtl ? 'کپی شد' : 'Copied') : (isRtl ? 'کپی بیت' : 'Copy')}</span>
                  </button>
                </div>
              </div>
            )}

            {/* 3. 3DPRICE Quotation Engine */}
            {activeTab === '3dprice' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 dark:border-white/10 pb-4">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Box className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    <span>{isRtl ? 'برآورد آنلاین هزینه و زمان چاپ سه‌بعدی (3DPRICE)' : '3D Print Cost & Time Estimator'}</span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {isRtl ? 'مشخصات دلخواه قطعه را تغییر دهید تا وزن مواد مصرفی و قیمت ساخت به شکل آنی محاسبه شود.' : 'Adjust model dimensions and quality below to see live material usage and pricing estimates.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left: Inputs */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                        <span>{isRtl ? 'حجم تقریبی قطعه (سانتی‌متر مکعب):' : 'Part Volume (cm³):'}</span>
                        <span className="font-mono text-indigo-600 dark:text-indigo-400 font-semibold">{modelVolume} cm³</span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="300"
                        value={modelVolume}
                        onChange={(e) => setModelVolume(parseInt(e.target.value))}
                        className="w-full accent-indigo-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                        <span>{isRtl ? 'میزان توپر بودن قطعه (%):' : 'Solidness / Infill (%):'}</span>
                        <span className="font-mono text-cyan-600 dark:text-cyan-400 font-semibold">{infillDensity}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        step="5"
                        value={infillDensity}
                        onChange={(e) => setInfillDensity(parseInt(e.target.value))}
                        className="w-full accent-cyan-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                        <span>{isRtl ? 'دقت و ظرافت لایه‌ها:' : 'Layer Precision (mm):'}</span>
                        <span className="font-mono text-purple-600 dark:text-purple-400 font-semibold">{layerHeight} mm</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[0.12, 0.20, 0.28].map(h => (
                          <button
                            type="button"
                            key={h}
                            onClick={() => setLayerHeight(h)}
                            className={`py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                              layerHeight === h
                                ? 'bg-indigo-600 text-white border-indigo-500'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            {h} mm
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-slate-700 dark:text-slate-300 mb-1">
                        {isRtl ? 'جنس متریال ساخت:' : 'Material Type:'}
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['PLA', 'PETG', 'ABS'] as const).map(m => (
                          <button
                            type="button"
                            key={m}
                            onClick={() => setMaterial(m)}
                            className={`py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                              material === m
                                ? 'bg-cyan-600 text-white border-cyan-500'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Slicing Output Card */}
                  <div className="bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 rounded-2xl p-6 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono uppercase mb-1">
                        {isRtl ? 'پیش‌فاکتور خودکار' : 'Instant Estimate'}
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        {totalQuoteToman.toLocaleString('fa-IR')} <span className="text-xs text-indigo-600 dark:text-indigo-300">تومان</span>
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-slate-200 dark:border-white/5 pt-3 text-xs font-mono">
                      <div className="flex justify-between text-slate-600 dark:text-slate-400">
                        <span>{isRtl ? 'وزن مواد مصرفی:' : 'Material Weight:'}</span>
                        <span className="text-slate-900 dark:text-white font-bold">{estimatedGrams} g</span>
                      </div>
                      <div className="flex justify-between text-slate-600 dark:text-slate-400">
                        <span>{isRtl ? 'زمان تقریبی ساخت:' : 'Estimated Time:'}</span>
                        <span className="text-slate-900 dark:text-white font-bold">{printHours} {isRtl ? 'ساعت' : 'hrs'}</span>
                      </div>
                      <div className="flex justify-between text-slate-600 dark:text-slate-400">
                        <span>{isRtl ? 'هزینه متریال خام:' : 'Raw Material Cost:'}</span>
                        <span className="text-slate-700 dark:text-slate-300">{materialCostToman.toLocaleString('fa-IR')} ت</span>
                      </div>
                    </div>

                    <div className="bg-indigo-50 dark:bg-indigo-950/40 p-3 rounded-xl border border-indigo-200 dark:border-indigo-500/20 text-[11px] text-indigo-800 dark:text-indigo-300">
                      {isRtl 
                        ? 'در نسخه کامل 3DPRICE، مشتری کافی است فایل سه‌بعدی را آپلود کند تا قیمت دقیق در لحظه حساب شود.'
                        : 'In full 3DPRICE production, customers just upload their 3D model file and receive an exact automatic quote.'}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Locatime Geolocation Radar */}
            {activeTab === 'locatime' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 dark:border-white/10 pb-4">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sun className="w-5 h-5 text-amber-500 dark:text-amber-400" />
                    <span>{isRtl ? 'رادار ساعت و موقعیت خورشید (locatime)' : 'Locatime Solar & Timezone Radar'}</span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {isRtl ? 'نمایش زنده زمان محلی، زمان جهانی و موقعیت خورشید در آسمان — نمونه فعال در ipt.startstar.ir' : 'Live visualization of local time, UTC, and solar elevation — inspired by ipt.startstar.ir.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200 dark:border-white/5 space-y-1">
                    <div className="text-xs text-slate-500 dark:text-slate-400">{isRtl ? 'ساعت محلی دستگاه شما' : 'Your Local Time'}</div>
                    <div className="text-2xl font-bold font-mono text-cyan-600 dark:text-cyan-400">{timeState.localString}</div>
                  </div>
                  <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200 dark:border-white/5 space-y-1">
                    <div className="text-xs text-slate-500 dark:text-slate-400">{isRtl ? 'ساعت استاندارد جهانی' : 'Universal Time (UTC)'}</div>
                    <div className="text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">{timeState.utcString}</div>
                  </div>
                  <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200 dark:border-white/5 space-y-1">
                    <div className="text-xs text-slate-500 dark:text-slate-400">{isRtl ? 'زاویه تقریبی خورشید' : 'Estimated Sun Angle'}</div>
                    <div className="text-2xl font-bold font-mono text-amber-600 dark:text-amber-400">{timeState.sunAngle}°</div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900/80 p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-3">
                  <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                    <span>{isRtl ? 'مسیر روزانه خورشید' : 'Daily Solar Progress'}</span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">{timeState.tzName}</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-indigo-500 via-amber-400 to-cyan-400 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min(Math.max((new Date().getHours() / 24) * 100, 10), 95)}%` }}
                    />
                  </div>
                  <div className="text-center pt-2">
                    <a
                      href="https://github.com/aliaslany/locatime"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium"
                    >
                      <span>{isRtl ? 'مشاهده کد پروژه در گیت‌هاب' : 'Inspect Source on GitHub'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* 5. ExamBuddy / startStar AI Tutor */}
            {activeTab === 'exambuddy' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 dark:border-white/10 pb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      <span>{isRtl ? 'دستیار هوشمند آموزشی (ExamBuddy)' : 'Smart Educational Assistant (ExamBuddy)'}</span>
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {isRtl 
                        ? 'پاسخ‌گویی ساده و گام‌به‌گام به پرسش‌ها — همراه با بخش بازشوی «جزئیات بیشتر» در انتهای هر پاسخ'
                        : 'Clear plain-language answers first, with an expandable "More Details" panel underneath.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowKeyInput(!showKeyInput)}
                    className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 font-mono cursor-pointer"
                  >
                    <KeySquare className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>{showKeyInput ? (isRtl ? 'بستن' : 'Close') : (isRtl ? 'کلید دلخواه' : 'Custom API Key')}</span>
                  </button>
                </div>

                {showKeyInput && (
                  <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-white/10 space-y-2 text-xs">
                    <label className="text-slate-700 dark:text-slate-300 block">
                      {isRtl 
                        ? 'وارد کردن اختیاری کلید Gemini شخصی (فقط در مرورگر شما ذخیره می‌شود):'
                        : 'Optional Bring-Your-Own Gemini API Key (stored only in your browser):'}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        placeholder="AIzaSy..."
                        value={customKey}
                        onChange={(e) => setCustomKey(e.target.value)}
                        className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 rounded-lg p-2 text-xs flex-1 text-slate-900 dark:text-white font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => alert(isRtl ? 'کلید با موفقیت ثبت شد.' : 'Key registered locally.')}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg text-xs cursor-pointer"
                      >
                        {isRtl ? 'ذخیره' : 'Save'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Topic Selector (Simple Labels) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'systems', label: isRtl ? 'مدیریت ارسال پیام انبوه' : 'Reliable Bulk Messaging' },
                    { id: 'math', label: isRtl ? 'محاسبه قیمت چاپ ۳بعدی' : '3D Price Accuracy' },
                    { id: 'physics', label: isRtl ? 'تضمین کیفیت و ظرافت چاپ' : 'Print Quality Control' }
                  ].map(cat => (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => setExamCategory(cat.id as any)}
                      className={`p-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        examCategory === cat.id
                          ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-800 dark:text-indigo-200'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Simple Client-Friendly Answer + Collapsible Technical Snippet */}
                <div className="bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>
                      {examCategory === 'systems' && (isRtl ? 'سوال: چطور مطمئن شویم یک پیام بدون خطا به همه پیام‌رسان‌ها برسد؟' : 'Question: How do we ensure a message reaches all platforms reliably?')}
                      {examCategory === 'math' && (isRtl ? 'سوال: هزینه دقیق ساخت یک قطعه سه‌بعدی چطور پیش از چاپ حساب می‌شود؟' : 'Question: How is the exact material weight of a 3D part calculated upfront?')}
                      {examCategory === 'physics' && (isRtl ? 'سوال: چطور از خراب نشدن قطعات ظریف هنگام پرینت سه‌بعدی مطمئن شویم؟' : 'Question: How do we prevent delicate 3D parts from warping during printing?')}
                    </span>
                  </div>

                  {/* Plain Answer */}
                  <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-200 dark:border-white/5 pt-3">
                    {examCategory === 'systems' && (
                      <p>
                        {isRtl
                          ? 'پاسخ ساده: سیستم برای هر پیام‌رسان یک خط ارسال جداگانه باز می‌کند. اگر یکی از پیام‌رسان‌ها موقتاً کند شود، برنامه خودش کمی صبر می‌کند و دوباره تلاش می‌کند؛ بدون اینکه ارسال به سایر کانال‌ها متوقف شود.'
                          : 'Plain Answer: Each platform gets its own independent sending lane. If one network slows down, the system automatically retries it later without delaying any of the other channels.'}
                      </p>
                    )}
                    {examCategory === 'math' && (
                      <p>
                        {isRtl
                          ? 'پاسخ ساده: برنامه به‌صورت خودکار حجم دقیق مدل شما را اندازه می‌گیرد و با توجه به جنس انتخابی، مقدار مواد مصرفی و هزینه واقعی را قبل از شروع کار به شما نشان می‌دهد.'
                          : 'Plain Answer: The calculator measures the exact interior volume of your model and combines it with material weight so you see an accurate upfront quote.'}
                      </p>
                    )}
                    {examCategory === 'physics' && (
                      <p>
                        {isRtl
                          ? 'پاسخ ساده: سیستم به‌طور هوشمند دمای نازل و سرعت خنک‌کننده را بر اساس ظرافت هر لایه تنظیم می‌کند تا قطعه نهایی صاف و بدون تغییر شکل تحویل داده شود.'
                          : 'Plain Answer: Smart cooling rules slow down delicate layers and adjust fan speed automatically so fine details come out crisp and accurate.'}
                      </p>
                    )}
                  </div>

                  {/* Smooth Slowly Expanding Behind-the-Scenes Details */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowExamTechSnippet(s => !s)}
                      aria-expanded={showExamTechSnippet}
                      className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Info className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>{isRtl ? 'توضیح کامل‌تر و پشت‌صحنه سیستم' : 'See Behind-the-Scenes Details'}</span>
                      </span>
                      <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-500 ${showExamTechSnippet ? 'rotate-180' : ''}`} />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-in-out ${
                        showExamTechSnippet ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="rounded-xl bg-slate-950 text-slate-300 p-4 border border-slate-800 text-xs leading-relaxed space-y-2">
                          <div className="font-mono text-[11px] text-cyan-400">
                            {examCategory === 'systems' && '// Architecture: Driver-Adapter + Async Worker + Exponential Backoff'}
                            {examCategory === 'math' && '// Geometry: Signed Tetrahedral Volume via Gauss Divergence Theorem'}
                            {examCategory === 'physics' && '// Slicer Control: CuraEngine Minimum Layer Time + Tg Cooling'}
                          </div>
                          {examCategory === 'systems' && (
                            <p>
                              {isRtl
                                ? 'در پروژه Multi_sender از الگوی Driver-Adapter استفاده شده است. هر ارسال‌کننده (Telegram, Bale, Rubika, Eitaa) به عنوان یک Worker ناهمگام مستقل اجرا می‌شود و در زمان Timeout یا Rate Limit با Exponential Backoff ایزوله می‌گردد.'
                                : 'Multi_sender applies the Driver-Adapter pattern where each messenger runs in an isolated async promise context with exponential backoff on rate limits.'}
                            </p>
                          )}
                          {examCategory === 'math' && (
                            <p>
                              {isRtl
                                ? 'در موتور 3DPRICE فایل‌های STL به مثلث‌های سه‌بعدی تجزیه شده و با قضیه دیورژانس گاوس روی تک‌تک وجوه مثلثی، حجم دقیق بسته با مصرف حافظه بسیار کم محاسبه و در دانسیته پلیمر ضرب می‌شود.'
                                : '3DPRICE applies the Gauss Divergence Theorem across signed tetrahedral volumes formed by STL triangular facets for O(1) memory volume calculation.'}
                            </p>
                          )}
                          {examCategory === 'physics' && (
                            <p>
                              {isRtl
                                ? 'زمان خنک‌سازی هر لایه با پارامترهای CuraEngine کنترل می‌شود؛ برای لایه‌های زیر ۱۰ ثانیه، توان فن خنک‌کننده روی حداکثر تنظیم می‌گردد تا از دفورمگی حرارتی جلوگیری شود.'
                                : 'Inter-layer bonding keeps polymer temperatures below distortion thresholds via CuraEngine minimum layer time overrides.'}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>
      </section>

      {/* Commercial Value & Commissioning Workflow */}
      <section id="principles" className="py-20 px-4 max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 text-purple-700 dark:text-purple-400 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-4 h-4" />
            <span>{isRtl ? 'چرا سفارش پروژه به startStar؟' : 'Why Commission With startStar'}</span>
          </div>
          <h3 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {isRtl
              ? 'کارایی واقعی، هزینه نگهداری بسیار کم و تحویل مطمئن'
              : 'Reliable Results, Low Operating Cost & Transparent Delivery'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-white/10 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <DollarSign className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {isRtl ? 'کاهش تا ۹۰٪ هزینه‌های ماهانه سرور' : 'Up to 90% Lower Server Bills'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {isRtl ? (
                'ربات‌ها و وب‌سایت‌های شما طوری ساخته می‌شوند که برای اجرا نیاز به اجاره سرورهای گران‌قیمت ماهانه نداشته باشید و فقط هزینه مصرف واقعی را بپردازید.'
              ) : (
                'Systems are engineered to run on lightweight edge & cloud infrastructure so you avoid expensive monthly server rentals.'
              )}
            </p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-white/10 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/20 flex items-center justify-center text-cyan-700 dark:text-cyan-400">
              <Layers className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {isRtl ? 'تسلط بر سرویس‌های داخلی و بین‌المللی' : 'Local & Global Ecosystem Mastery'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {isRtl ? (
                'تجربه واقعی در اتصال تلگرام، بله، روبیکا، ایتا، مدیریت آگهی‌های دیوار، درگاه‌های پرداخت و همچنین طراحی وب‌سایت و ابزارهای هوش مصنوعی.'
              ) : (
                'Hands-on integration across Telegram, Bale, Rubika, Eitaa, Divar classifieds automation, payment flows, modern websites, and AI tools.'
              )}
            </p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-white/10 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {isRtl ? 'پیش‌نمایش آنلاین و تحویل گام‌به‌گام' : 'Live Preview & Clear Handover'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {isRtl ? (
                'در تمام مراحل می‌توانید کار را روی لینک دمو زنده امتحان کنید و در پایان سورس‌کد مرتب، راهنمای کاربری و مالکیت کامل را تحویل بگیرید.'
              ) : (
                'Test working progress live on a dedicated preview link throughout development, followed by full source ownership and simple training.'
              )}
            </p>
          </div>
        </div>

        {/* 3-Step Delivery Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {[
            {
              step: '01',
              titleFa: 'گفتگو، بررسی نیاز و برآورد شفاف',
              titleEn: 'Discovery & Transparent Quote',
              descFa: 'نیاز کسب‌وکار شما را به زبان ساده بررسی می‌کنیم و هزینه و زمان دقیق تحویل را اعلام می‌کنیم.',
              descEn: 'We clarify your business goals in plain language and lock a clear budget and timeline.',
            },
            {
              step: '02',
              titleFa: 'ساخت و تست آنلاین پیش از انتشار',
              titleEn: 'Build & Interactive Preview',
              descFa: 'ربات، سایت یا پلتفرم به شکل مرحله‌ای ساخته می‌شود تا روی لینک دمو زنده عملکرد آن را تست کنید.',
              descEn: 'Your bot, website, or platform is built in milestones with a live staging link for feedback.',
            },
            {
              step: '03',
              titleFa: 'راه‌اندازی نهایی و آموزش کاربری',
              titleEn: 'Launch & Smooth Handover',
              descFa: 'اتصال دامنه و سرویس‌ها، تحویل سورس‌کد و آموزش کامل روش استفاده به تیم شما.',
              descEn: 'Domain setup, full codebase ownership, and friendly walkthrough so your team can run it right away.',
            },
          ].map((item) => (
            <div key={item.step} className="glass-panel rounded-2xl p-5 border border-slate-200 dark:border-white/10 flex items-start gap-4">
              <span className="font-mono text-sm font-extrabold text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/30 px-2.5 py-1 rounded-lg shrink-0">
                {item.step}
              </span>
              <div className="space-y-1">
                <h5 className="text-sm font-bold text-slate-900 dark:text-white">{isRtl ? item.titleFa : item.titleEn}</h5>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{isRtl ? item.descFa : item.descEn}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Commercial Project Inquiry & Brief Builder */}
      <ProjectInquirySection
        isRtl={isRtl}
        selectedService={inquiryService}
        onSelectService={setInquiryService}
        copiedId={copiedId}
        onCopy={handleCopy}
        githubIcon={<GithubIcon className="w-4 h-4" />}
        linkedinIcon={<LinkedinIcon className="w-4 h-4" />}
      />

      {/* Footer */}
      <footer className="py-10 px-4 border-t border-slate-200 dark:border-white/5 text-center text-xs text-slate-600 dark:text-slate-400 space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://t.me/Divarassist"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-300 hover:underline font-medium"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{isRtl ? 'سفارش و مشاوره تلگرام:' : 'Telegram Order:'}</span>
            <bdi dir="ltr" className="font-mono">@Divarassist</bdi>
          </a>
          <a
            href="https://t.me/divaradsassist"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 hover:underline font-medium"
          >
            <Megaphone className="w-3.5 h-3.5 shrink-0" />
            <span>{isRtl ? 'کانال «خدماتِ ما»:' : 'Channel:'}</span>
            <bdi dir="ltr" className="font-mono">@divaradsassist</bdi>
          </a>
          <a
            href="https://github.com/aliaslany"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:underline font-medium"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub (@aliaslany)</span>
          </a>
          <a
            href="https://www.linkedin.com/in/aliaslanik/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#0A66C2] dark:text-[#70b5f9] hover:underline font-medium"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>
        <p>
          {isRtl 
            ? 'استودیو startStar | طراحی و ساخت ربات، وب‌سایت، پلتفرم و نرم‌افزارهای اختصاصی'
            : 'startStar Studio | Custom Bots, Websites, Platforms & Business Software'}
        </p>
        <p className="font-mono text-[11px] text-slate-500">
          startStar Platform © {new Date().getFullYear()} Ali Aslani (@aliaslany) | All Rights Reserved
        </p>
      </footer>
      </div>

      {/* Product Image Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-slate-900 border border-white/15 rounded-3xl shadow-2xl overflow-hidden text-slate-100"
          >
            {/* Modal Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-slate-950/60">
              <div className="flex items-center gap-2.5 min-w-0">
                <ImageIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                <h4 className="text-sm sm:text-base font-bold text-white truncate">
                  {lightbox.title}
                </h4>
                {lightbox.images.length > 1 && (
                  <span className="text-[11px] font-mono bg-white/10 text-cyan-300 px-2 py-0.5 rounded-full shrink-0">
                    {lightbox.index + 1} / {lightbox.images.length}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {lightbox.liveUrl && (
                  <a
                    href={lightbox.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-xl transition-colors"
                  >
                    <span>{isRtl ? 'مشاهده آنلاین' : 'Open Live'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label={isRtl ? 'بستن تصویر' : 'Close Preview'}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Image Canvas */}
            <div className="relative bg-slate-950 flex items-center justify-center p-3 sm:p-5">
              <img
                src={lightbox.images[lightbox.index].src}
                alt={
                  isRtl
                    ? lightbox.images[lightbox.index].captionFa
                    : lightbox.images[lightbox.index].captionEn
                }
                className="max-h-[70vh] w-full object-contain rounded-2xl"
              />

              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.images.length) % prev.images.length,
                            }
                          : prev,
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/85 hover:bg-slate-800 border border-white/15 text-white shadow-lg cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? { ...prev, index: (prev.index + 1) % prev.images.length }
                          : prev,
                      )
                    }
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/85 hover:bg-slate-800 border border-white/15 text-white shadow-lg cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Modal Footer Caption */}
            <div className="px-4 sm:px-6 py-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 bg-slate-950/40 text-xs text-slate-300">
              <span>
                {isRtl
                  ? lightbox.images[lightbox.index].captionFa
                  : lightbox.images[lightbox.index].captionEn}
              </span>
              {lightbox.images.length > 1 && (
                <div className="flex items-center gap-1.5">
                  {lightbox.images.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() =>
                        setLightbox((prev) => (prev ? { ...prev, index: idx } : prev))
                      }
                      aria-label={`Select preview ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === lightbox.index
                          ? 'w-6 bg-cyan-400'
                          : 'w-2 bg-slate-600 hover:bg-slate-500'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
