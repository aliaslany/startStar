import React from 'react';
import { ArrowRight, Bot, Boxes, Briefcase, Cpu, Globe2, Sparkles } from 'lucide-react';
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
  liveExamples: Array<{ label: string; url: string }>;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'bot',
    category: 'bots',
    icon: <Bot className="w-6 h-6" />,
    accentClass: 'from-cyan-500/20 to-indigo-500/10 border-cyan-500/25 text-cyan-300',
    badgeFa: 'ربات و اتوماسیون',
    badgeEn: 'Bots & Automation',
    titleFa: 'ساخت ربات‌های تجاری و اتوماسیون هوشمند',
    titleEn: 'Custom Messaging Bots & Web Crawlers',
    descFa:
      'طراحی ربات‌های تلگرام، بله، روبیکا و ایتا برای فروش، مدیریت کانال، پایش لحظه‌ای قیمت/آگهی و اتصال به درگاه یا پنل وب با هزینه سرور نزدیک به صفر.',
    descEn:
      'Production Telegram, Bale, Rubika, and Eitaa bots for commerce, market monitoring, automated publishing, and webhook integrations with near-zero hosting cost.',
    deliverablesFa: ['ربات فروش و پشتیبانی', 'خزشگر قیمت و آگهی', 'استقرار بدون سرور روی کلودفلر'],
    deliverablesEn: ['Order & CRM Bots', 'Real-time Price/Ad Crawlers', 'Serverless Edge Webhooks'],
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
    accentClass: 'from-indigo-500/20 to-purple-500/10 border-indigo-500/25 text-indigo-300',
    badgeFa: 'وب‌سایت و فروشگاه',
    badgeEn: 'Websites & Marketplaces',
    titleFa: 'طراحی وب‌سایت، فروشگاه آنلاین و پنل مدیریت',
    titleEn: 'Modern Websites, Storefronts & Admin Panels',
    descFa:
      'پیاده‌سازی وب‌سایت‌های شرکتی، فروشگاه‌های اختصاصی و بازارگاه‌های دو‌جهته (RTL/LTR) با سرعت بالا، سئو فنی کامل و داشبورد مدیریت یکپارچه.',
    descEn:
      'Fast, SEO-ready React & Next.js websites, multi-vendor marketplaces, and Persian/English RTL admin dashboards engineered for conversion.',
    deliverablesFa: ['فروشگاه و بازارگاه اختصاصی', 'پنل مدیریت React/Next.js', 'سئو فنی و بهینه‌سازی سرعت'],
    deliverablesEn: ['Custom Storefronts', 'React / Next.js Dashboards', 'Technical SEO & Edge CDN'],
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
    accentClass: 'from-emerald-500/20 to-cyan-500/10 border-emerald-500/25 text-emerald-300',
    badgeFa: 'پلتفرم و نرم‌افزار',
    badgeEn: 'SaaS & Custom Software',
    titleFa: 'توسعه پلتفرم‌های SaaS و نرم‌افزار اختصاصی',
    titleEn: 'Bespoke SaaS Platforms & Business Software',
    descFa:
      'معماری و ساخت پلتفرم‌های محاسباتی و صنعتی، سیستم‌های استعلام قیمت، اپلیکیشن‌های اندروید/دسکتاپ و سرویس‌های API اختصاصی متناسب با فرآیند کسب‌وکار شما.',
    descEn:
      'End-to-end engineering for domain-specific SaaS, industrial pricing engines, Android/desktop utilities, and custom REST/MCP backends.',
    deliverablesFa: ['پلتفرم SaaS و موتور محاسبه', 'اپلیکیشن اندروید (Kotlin) و دسکتاپ', 'طراحی API و دیتابیس مقیاس‌پذیر'],
    deliverablesEn: ['Industrial SaaS Engines', 'Android (Kotlin) & Desktop Apps', 'Scalable APIs & Databases'],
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
    accentClass: 'from-purple-500/20 to-pink-500/10 border-purple-500/25 text-purple-300',
    badgeFa: 'هوش مصنوعی و ابری',
    badgeEn: 'AI, RAG & Edge Cloud',
    titleFa: 'هوش مصنوعی سازمانی، RAG و زیرساخت کلودفلر',
    titleEn: 'AI Assistants, RAG Pipelines & Cloudflare Edge',
    descFa:
      'اتصال کسب‌وکار شما به مدل‌های هوش مصنوعی برای پاسخگویی روی اسناد و داده‌ها، پیاده‌سازی سرورهای MCP و استقرار کم‌هزینه روی Cloudflare Workers.',
    descEn:
      'Document Q&A with RAG, LLM-connected assistants, MCP integrations, and globally distributed Cloudflare Workers/D1/R2 infrastructure.',
    deliverablesFa: ['دستیار هوشمند و چت روی اسناد', 'استقرار روی Cloudflare Workers', 'پردازش داده و API بدون سرور'],
    deliverablesEn: ['Document RAG & AI Agents', 'Cloudflare Workers / D1 / R2', 'Zero-Waste Serverless APIs'],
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
  return (
    <section
      id="services"
      className="py-20 px-4 max-w-6xl mx-auto space-y-12 border-b border-white/5"
    >
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
          <Briefcase className="w-4 h-4" />
          <span>{isRtl ? 'خدمات قابل سفارش و توسعه' : 'Commercial Engineering Services'}</span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-bold text-white">
          {isRtl
            ? 'ساخت ربات، وب‌سایت، پلتفرم یا نرم‌افزار خود را به ما بسپارید'
            : 'Commission Your Bot, Website, Platform, or Custom Software'}
        </h3>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          {isRtl
            ? 'از تحلیل نیازمندی و طراحی معماری تا پیاده‌سازی، پیش‌نمایش زنده روی زیردامنه اختصاصی و تحویل نهایی در کنار شما هستیم.'
            : 'From technical scoping and system architecture to live subdomain previews and production deployment — built for reliability and low operating overhead.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((svc) => (
          <div
            key={svc.id}
            className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 border border-white/10 flex flex-col justify-between gap-5 transition-all"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br border flex items-center justify-center ${svc.accentClass}`}
                >
                  {svc.icon}
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                  {isRtl ? svc.badgeFa : svc.badgeEn}
                </span>
              </div>

              <h4 className="text-xl font-bold text-white leading-snug">
                {isRtl ? svc.titleFa : svc.titleEn}
              </h4>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {isRtl ? svc.descFa : svc.descEn}
              </p>

              {/* Deliverables */}
              <div className="flex flex-wrap gap-1.5">
                {(isRtl ? svc.deliverablesFa : svc.deliverablesEn).map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 text-[11px] bg-slate-900/80 text-slate-300 px-2.5 py-1 rounded-lg border border-white/5"
                  >
                    <Sparkles className="w-3 h-3 text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              {/* Live Example Subdomain Pills */}
              <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="text-slate-500">
                  {isRtl ? 'نمونه زنده:' : 'Live demos:'}
                </span>
                {svc.liveExamples.map((ex) => (
                  <a
                    key={ex.url}
                    href={ex.url}
                    target="_blank"
                    rel="noreferrer"
                    dir="ltr"
                    className="font-mono text-cyan-300 hover:text-cyan-200 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 px-2 py-0.5 rounded-md transition-colors"
                  >
                    {ex.label}.startstar.ir
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onOrderService(svc.id)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-medium transition-all shadow-md shadow-indigo-600/20 flex items-center gap-1.5"
              >
                <span>{isRtl ? 'سفارش این پروژه' : 'Request This Build'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => onInspectCategory(svc.category)}
                className="text-xs font-medium text-cyan-300 hover:text-cyan-200 hover:underline"
              >
                {isRtl ? 'مشاهده همه نمونه‌کارهای مرتبط' : 'View Matching Projects'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
