import React, { useState } from 'react';
import { ArrowRight, Bot, Boxes, Briefcase, ChevronDown, Cpu, Globe2, Info, Sparkles } from 'lucide-react';
import { EcosystemCategory } from './ecosystemData';

export type ServiceTypeId = 'bot' | 'website' | 'platform' | 'ai';

interface ServicesSectionProps {
  isRtl: boolean;
  onInspectCategory: (category: EcosystemCategory) => void;
  onOrderService: (serviceType: ServiceTypeId) => void;
}

interface ServiceItem {
  id: ServiceTypeId;
  category: EcosystemCategory;
  icon: React.ReactNode;
  accentClass: string;
  badgeFa: string;
  badgeEn: string;
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
  deliverablesFa: string[];
  deliverablesEn: string[];
  plainDetailFa: string;
  plainDetailEn: string;
  snippetFa: string;
  snippetEn: string;
  liveExamples: Array<{ label: string; url: string }>;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'bot',
    category: 'bots',
    icon: <Bot className="w-6 h-6" />,
    accentClass: 'from-cyan-500/15 to-indigo-500/10 border-cyan-500/25 text-cyan-600 dark:text-cyan-300',
    badgeFa: 'ربات و اتوماسیون',
    badgeEn: 'Bots & Automation',
    titleFa: 'ساخت ربات تلگرام و پیام‌رسان‌های داخلی',
    titleEn: 'Custom Messaging Bots & Automation',
    descFa:
      'ربات‌های سفارش‌گیری، پاسخگویی به مشتری، ارسال همزمان آگهی در تلگرام، بله، ایتا و روبیکا و اطلاع‌رسانی لحظه‌ای قیمت و آگهی — بدون نیاز به سرور گران‌قیمت.',
    descEn:
      'Order-taking bots, customer assistants, multi-channel publishers (Telegram, Bale, Eitaa, Rubika), and live alert monitors with minimal hosting cost.',
    deliverablesFa: ['ربات فروش و پشتیبانی', 'شکار و ارسال لحظه‌ای آگهی', 'کمترین هزینه نگهداری ماهانه'],
    deliverablesEn: ['Order & Support Bots', 'Real-time Ad & Price Alerts', 'Ultra-Low Hosting Cost'],
    plainDetailFa:
      'این ربات‌ها روی زیرساخت ابری سبک اجرا می‌شوند؛ یعنی بدون نیاز به اجاره سرورهای گران‌قیمت ماهانه، شبانه‌روزی پیام مشتریان را پاسخ می‌دهند یا آگهی‌ها و تغییرات قیمت را هم‌زمان در کانال‌های شما منتشر می‌کنند.',
    plainDetailEn:
      'These bots run on lightweight serverless infrastructure — operating 24/7 to answer inquiries, track classifieds or prices, and post across your messaging channels with minimal monthly upkeep.',
    snippetFa: 'stack: Python / TypeScript + Cloudflare Workers / GitHub Actions Cron\nchannels: Telegram Bot API, Bale, Rubika, Eitaa\nstate: Edge KV / D1 / Zero-VPS serverless webhooks',
    snippetEn: 'stack: Python / TypeScript + Cloudflare Workers / GitHub Actions Cron\nchannels: Telegram Bot API, Bale, Rubika, Eitaa\nstate: Edge KV / D1 / Zero-VPS serverless webhooks',
    liveExamples: [
      { label: 'multisender', url: 'https://multisender.startstar.ir' },
      { label: 'hydra', url: 'https://hydra.startstar.ir' },
      { label: 'priceradar', url: 'https://priceradar.startstar.ir' },
    ],
  },
  {
    id: 'website',
    category: 'web',
    icon: <Globe2 className="w-6 h-6" />,
    accentClass: 'from-indigo-500/15 to-purple-500/10 border-indigo-500/25 text-indigo-600 dark:text-indigo-300',
    badgeFa: 'وب‌سایت و فروشگاه',
    badgeEn: 'Websites & Stores',
    titleFa: 'طراحی وب‌سایت، فروشگاه و پنل مدیریت',
    titleEn: 'Modern Websites, Stores & Admin Panels',
    descFa:
      'طراحی وب‌سایت‌های سریع، زیبا و موبایل‌پسند برای معرفی برند یا فروش آنلاین محصولات، همراه با پنل ساده برای مدیریت سفارش‌ها و محتوا به زبان فارسی و انگلیسی.',
    descEn:
      'Fast, mobile-friendly business websites, online storefronts, and easy-to-use Persian/English management dashboards built to convert visitors.',
    deliverablesFa: ['فروشگاه آنلاین و درگاه پرداخت', 'پنل مدیریت ساده و فارسی', 'سرعت بالا و مناسب گوگل'],
    deliverablesEn: ['Online Storefront & Checkout', 'Clean RTL/LTR Admin Panel', 'Fast Loading & SEO Ready'],
    plainDetailFa:
      'وب‌سایت شما با سرعت لود بالا و چیدمان استاندارد برای موبایل ساخته می‌شود تا بازدیدکننده راحت خرید یا سفارش انجام دهد و خودتان با یک پنل ساده محصولات و متن‌ها را تغییر دهید.',
    plainDetailEn:
      'Your site is engineered for mobile speed and clear buyer journeys, paired with a straightforward admin dashboard so your team can manage listings and orders effortlessly.',
    snippetFa: 'stack: React 19 / Next.js + Tailwind CSS v4 + TypeScript\nbackend: Cloudflare Pages/D1 or PostgreSQL + REST API\nfeatures: RTL/LTR localization, JSON-LD SEO, Edge CDN',
    snippetEn: 'stack: React 19 / Next.js + Tailwind CSS v4 + TypeScript\nbackend: Cloudflare Pages/D1 or PostgreSQL + REST API\nfeatures: RTL/LTR localization, JSON-LD SEO, Edge CDN',
    liveExamples: [
      { label: 'irice', url: 'https://irice.startstar.ir' },
      { label: 'dastkar', url: 'https://dastkar.startstar.ir' },
      { label: 'porok30-panel', url: 'https://porok30-panel.startstar.ir' },
    ],
  },
  {
    id: 'platform',
    category: 'tools',
    icon: <Boxes className="w-6 h-6" />,
    accentClass: 'from-emerald-500/15 to-cyan-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-300',
    badgeFa: 'پلتفرم و نرم‌افزار',
    badgeEn: 'Platforms & Software',
    titleFa: 'ساخت پلتفرم آنلاین و نرم‌افزار اختصاصی',
    titleEn: 'Custom Web Platforms & Business Apps',
    descFa:
      'اگر کسب‌وکار شما به یک سامانه محاسبه قیمت، نرم‌افزار داخلی، اپلیکیشن اندروید (مثل تطبیق پیامک واریزی) یا پلتفرم تخصصی نیاز دارد، دقیقاً مطابق نیاز شما می‌سازیم.',
    descEn:
      'Custom quoting engines, internal business dashboards, Android utilities (such as payment SMS matching), and tailored SaaS platforms.',
    deliverablesFa: ['سامانه استعلام و محاسبه قیمت', 'اپلیکیشن اندروید و ابزار دسکتاپ', 'اتصال یکپارچه به سرویس‌های شما'],
    deliverablesEn: ['Automated Quoting Engines', 'Android & Desktop Utilities', 'Custom API Integrations'],
    plainDetailFa:
      'سیستم‌های محاسبه‌گر آنلاین، داشبوردهای سازمانی یا برنامه‌های موبایل (مانند تایید خودکار واریزی کارت‌به‌کارت) دقیقاً مطابق فرآیند کاری شما طراحی می‌شوند تا خطاهای دستی صفر شود.',
    plainDetailEn:
      'Custom quoting workflows, internal operations dashboards, or Android utilities (like automatic transfer matching) tailored around your rules to eliminate repetitive manual steps.',
    snippetFa: 'stack: TypeScript / C# (.NET) / Kotlin Android / FastAPI\nengines: Headless CuraEngine slicing, Three.js WebGL preview\nsecurity: Role-based auth, scoped secrets & audit logs',
    snippetEn: 'stack: TypeScript / C# (.NET) / Kotlin Android / FastAPI\nengines: Headless CuraEngine slicing, Three.js WebGL preview\nsecurity: Role-based auth, scoped secrets & audit logs',
    liveExamples: [
      { label: '3dprice', url: 'https://3dprice.startstar.ir' },
      { label: 'verifier', url: 'https://verifier.startstar.ir' },
      { label: 'ipt', url: 'https://ipt.startstar.ir' },
    ],
  },
  {
    id: 'ai',
    category: 'ai',
    icon: <Cpu className="w-6 h-6" />,
    accentClass: 'from-purple-500/15 to-pink-500/10 border-purple-500/25 text-purple-600 dark:text-purple-300',
    badgeFa: 'هوش مصنوعی و دستیار هوشمند',
    badgeEn: 'AI & Smart Assistants',
    titleFa: 'اتصال هوش مصنوعی به اطلاعات کسب‌وکار شما',
    titleEn: 'AI Assistants Connected to Your Business Data',
    descFa:
      'ساخت ربات‌های پاسخگوی هوشمند که از روی فایل‌ها، کاتالوگ محصولات یا قوانین مجموعه شما به سوالات مشتریان و کارمندان جواب دقیق می‌دهند.',
    descEn:
      'Smart AI chatbots and Q&A assistants trained on your documents, catalogs, and policies to answer customers and team members accurately.',
    deliverablesFa: ['چت‌بات پاسخگو روی فایل‌ها و اسناد', 'دستیار هوشمند تلگرامی', 'جستجوی سریع در داده‌های حجیم'],
    deliverablesEn: ['Document Q&A Assistants', 'AI Telegram Chatbots', 'Fast Structured Data Search'],
    plainDetailFa:
      'دستیار هوشمند مستقیماً به کاتالوگ، لیست قیمت یا فایل‌های راهنمای شما متصل می‌شود تا بر اساس اطلاعات واقعی کسب‌وکار خودتان، پاسخ دقیق و فوری به مشتری بدهد.',
    plainDetailEn:
      'Connects conversational AI directly to your own catalogs, price sheets, and guides so customers get reliable answers grounded strictly in your business records.',
    snippetFa: 'stack: Python RAG / OpenAI & Gemini API / MCP Servers\nedge: Cloudflare Workers AI / Workers Static Assets\ndata: Vector indexing + structured JSON datasets',
    snippetEn: 'stack: Python RAG / OpenAI & Gemini API / MCP Servers\nedge: Cloudflare Workers AI / Workers Static Assets\ndata: Vector indexing + structured JSON datasets',
    liveExamples: [
      { label: 'dasgarmi', url: 'https://dasgarmi.startstar.ir' },
      { label: 'aichatbot', url: 'https://aichatbot.startstar.ir' },
      { label: 'nastaliq', url: 'https://nastaliq.startstar.ir' },
    ],
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  isRtl,
  onInspectCategory,
  onOrderService,
}) => {
  const [openSnippets, setOpenSnippets] = useState<Record<string, boolean>>({});

  const toggleSnippet = (id: string) => {
    setOpenSnippets((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="services"
      className="py-20 px-4 max-w-6xl mx-auto space-y-12 border-b border-slate-200 dark:border-white/5"
    >
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider">
          <Briefcase className="w-4 h-4" />
          <span>{isRtl ? 'چه کاری برای شما انجام می‌دهیم؟' : 'What We Can Build For You'}</span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {isRtl
            ? 'ساخت ربات، وب‌سایت، پلتفرم یا نرم‌افزار خود را به ما بسپارید'
            : 'Commission Your Bot, Website, Platform, or Custom Software'}
        </h3>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          {isRtl
            ? 'به زبان ساده نیازتان را بگویید؛ ما از طراحی تا راه‌اندازی کامل کنار شما هستیم و می‌توانید جزئیات هر بخش را در ادامه ببینید.'
            : 'Tell us what your business needs in plain language — we handle everything from design to launch, with clear expandable details below.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((svc) => {
          const isOpen = Boolean(openSnippets[svc.id]);
          return (
            <div
              key={svc.id}
              className="glass-panel glass-panel-hover min-w-0 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 transition-all"
            >
              <div className="space-y-4 min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br border flex items-center justify-center ${svc.accentClass}`}
                  >
                    {svc.icon}
                  </div>
                  <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                    {isRtl ? svc.badgeFa : svc.badgeEn}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                  {isRtl ? svc.titleFa : svc.titleEn}
                </h4>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isRtl ? svc.descFa : svc.descEn}
                </p>

                {/* Plain-language deliverables */}
                <div className="flex flex-wrap gap-1.5">
                  {(isRtl ? svc.deliverablesFa : svc.deliverablesEn).map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 text-[11px] bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-white/5"
                    >
                      <Sparkles className="w-3 h-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>

                {/* Live Example Subdomain Pills */}
                <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400">
                    {isRtl ? 'نمونه آماده:' : 'Live examples:'}
                  </span>
                  {svc.liveExamples.map((ex) => (
                    <a
                      key={ex.url}
                      href={ex.url}
                      target="_blank"
                      rel="noreferrer"
                      dir="ltr"
                      className="font-mono text-sky-700 dark:text-cyan-300 hover:text-sky-900 dark:hover:text-cyan-200 bg-sky-50 dark:bg-cyan-500/10 hover:bg-sky-100 dark:hover:bg-cyan-500/20 border border-sky-200 dark:border-cyan-500/20 px-2 py-0.5 rounded-md transition-colors"
                    >
                      {ex.label}.startstar.ir
                    </a>
                  ))}
                </div>

                {/* Smooth Slowly Expanding More Details */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleSnippet(svc.id)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                    <span>{isRtl ? 'جزئیات بیشتر و پشت‌صحنه کار' : 'More Details & How It Works'}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden min-w-0">
                      <div className="p-3.5 rounded-xl bg-slate-100/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5 min-w-0">
                        <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                          {isRtl ? svc.plainDetailFa : svc.plainDetailEn}
                        </p>
                        <pre
                          dir="ltr"
                          className="p-2.5 rounded-lg bg-slate-900 dark:bg-slate-950 text-cyan-300 text-[11px] font-mono whitespace-pre-wrap break-words leading-relaxed border border-slate-800"
                        >
                          <code>{isRtl ? svc.snippetFa : svc.snippetEn}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOrderService(svc.id)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-medium transition-all shadow-md shadow-indigo-600/20 flex items-center gap-1.5"
                >
                  <span>{isRtl ? 'سفارش این مورد' : 'Request This Build'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={() => onInspectCategory(svc.category)}
                  className="text-xs font-medium text-sky-700 dark:text-cyan-300 hover:underline"
                >
                  {isRtl ? 'دیدن نمونه‌کارهای مشابه' : 'View Similar Projects'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
