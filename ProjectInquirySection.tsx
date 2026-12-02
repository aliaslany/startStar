import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Megaphone, MessageCircle, MessageSquare, Send, Sparkles } from 'lucide-react';
import { ServiceTypeId } from './ServicesSection';

interface ProjectInquirySectionProps {
  isRtl: boolean;
  selectedService: ServiceTypeId;
  onSelectService: (service: ServiceTypeId) => void;
  copiedId: string | null;
  onCopy: (text: string, id: string) => void;
  githubIcon: React.ReactNode;
  linkedinIcon: React.ReactNode;
}

const SERVICE_OPTIONS: Array<{ id: ServiceTypeId; labelFa: string; labelEn: string }> = [
  { id: 'bot', labelFa: 'ربات و اتوماسیون', labelEn: 'Bot & Automation' },
  { id: 'website', labelFa: 'وب‌سایت / فروشگاه', labelEn: 'Website / Store' },
  { id: 'platform', labelFa: 'پلتفرم / نرم‌افزار', labelEn: 'Platform / Software' },
  { id: 'ai', labelFa: 'هوش مصنوعی و دستیار', labelEn: 'AI Assistant' },
];

const FEATURE_OPTIONS: Array<{ id: string; labelFa: string; labelEn: string }> = [
  { id: 'lowcost', labelFa: 'کم‌هزینه و بدون سرور گران', labelEn: 'Low Hosting Cost' },
  { id: 'admin', labelFa: 'پنل مدیریت ساده', labelEn: 'Simple Admin Panel' },
  { id: 'payments', labelFa: 'اتصال به درگاه پرداخت / سایت', labelEn: 'Payment / API Sync' },
  { id: 'multilingual', labelFa: 'فارسی و انگلیسی', labelEn: 'Persian & English' },
];

export const ProjectInquirySection: React.FC<ProjectInquirySectionProps> = ({
  isRtl,
  selectedService,
  onSelectService,
  copiedId,
  onCopy,
  githubIcon,
  linkedinIcon,
}) => {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['lowcost', 'admin']);
  const [clientName, setClientName] = useState('');
  const [projectGoal, setProjectGoal] = useState('');

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const activeServiceLabel = useMemo(() => {
    const found = SERVICE_OPTIONS.find((s) => s.id === selectedService);
    return found ? (isRtl ? found.labelFa : found.labelEn) : '';
  }, [selectedService, isRtl]);

  const briefText = useMemo(() => {
    const featNames = FEATURE_OPTIONS.filter((f) => selectedFeatures.includes(f.id))
      .map((f) => (isRtl ? f.labelFa : f.labelEn))
      .join(isRtl ? '، ' : ', ');

    if (isRtl) {
      return [
        'سلام، درخواست مشاوره و سفارش پروژه از طریق startstar.ir دارم:',
        `نوع پروژه: ${activeServiceLabel}`,
        `ویژگی‌های مدنظر: ${featNames || 'مشخص نشده'}`,
        `نام / مجموعه: ${clientName.trim() || 'ذکر نشده'}`,
        `توضیحات: ${projectGoal.trim() || 'نیاز به مشاوره اولیه برای زمان‌بندی و هزینه دارم.'}`,
      ].join('\n');
    }
    return [
      'Hello, I would like to commission a project via startstar.ir:',
      `Project Type: ${activeServiceLabel}`,
      `Requested Capabilities: ${featNames || 'Not specified'}`,
      `Name / Company: ${clientName.trim() || 'Not specified'}`,
      `Project Brief: ${projectGoal.trim() || 'Looking for initial scoping, timeline, and quote.'}`,
    ].join('\n');
  }, [isRtl, activeServiceLabel, selectedFeatures, clientName, projectGoal]);

  const mailtoHref = useMemo(() => {
    const subject = isRtl
      ? `سفارش پروژه (${activeServiceLabel}) - startstar.ir`
      : `Project Inquiry (${activeServiceLabel}) - startstar.ir`;
    return `mailto:a77aslani@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText)}`;
  }, [isRtl, activeServiceLabel, briefText]);

  return (
    <section id="contact" className="py-20 px-4 border-t border-slate-200 dark:border-white/5">
      <div className="max-w-5xl mx-auto glass-panel rounded-3xl p-6 sm:p-10 border border-indigo-500/25 relative overflow-hidden space-y-8">
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 text-center space-y-3 max-w-2xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600/15 dark:bg-indigo-600/20 border border-indigo-500/30 mx-auto flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <MessageSquare className="w-7 h-7" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {isRtl
              ? 'ثبت سفارش و مشاوره رایگان پروژه'
              : 'Request a Free Project Consultation & Quote'}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {isRtl
              ? 'نیاز خود را خیلی کوتاه بنویسید یا مستقیم از طریق تلگرام پیام بدهید تا زمان و هزینه دقیق را با هم بررسی کنیم.'
              : 'Describe your goal briefly or reach out directly on Telegram so we can discuss timeline and pricing.'}
          </p>
        </div>

        {/* Highlighted Telegram Cards (@Divarassist & @divaradsassist) */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="https://t.me/Divarassist"
            target="_blank"
            rel="noreferrer"
            className="min-w-0 rounded-2xl p-5 bg-gradient-to-br from-sky-500/15 to-indigo-500/10 border border-sky-500/30 hover:border-sky-400 transition-all flex items-start justify-between gap-3 group"
          >
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-700 dark:text-sky-300">
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{isRtl ? 'اکانت مستقیم تلگرام (ثبت سفارش)' : 'Direct Telegram Order Account'}</span>
              </div>
              <div className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
                {isRtl ? 'خدمات هوشمند سازی و اتوماسیون (' : 'Smart Automation & Bots ('}
                <bdi dir="ltr" className="font-mono">@Divarassist</bdi>
                {')'}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {isRtl
                  ? 'دستیار هوشمند مشاوران املاک، هشدار آگهی‌های تازه، مشاوره و ثبت سفارش مستقیم ربات و سایت.'
                  : 'Direct messaging for custom Telegram bots, real-estate ad assistants, websites, and automation orders.'}
              </p>
            </div>
            <span className="shrink-0 bg-sky-600 text-white text-xs font-medium px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-sm">
              <span>{isRtl ? 'پیام' : 'Chat'}</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </a>

          <a
            href="https://t.me/divaradsassist"
            target="_blank"
            rel="noreferrer"
            className="min-w-0 rounded-2xl p-5 bg-gradient-to-br from-emerald-500/15 to-cyan-500/10 border border-emerald-500/30 hover:border-emerald-400 transition-all flex items-start justify-between gap-3 group"
          >
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <Megaphone className="w-4 h-4 shrink-0" />
                <span>{isRtl ? 'کانال تلگرام نمونه‌کارها' : 'Telegram Showcase Channel'}</span>
              </div>
              <div className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                {isRtl ? 'کانال «خدماتِ ما» (' : 'Our Services Channel ('}
                <bdi dir="ltr" className="font-mono">@divaradsassist</bdi>
                {')'}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {isRtl
                  ? 'مشاهده نمونه کارهای خودکارسازی ارسال آگهی‌ها، ویدیوها و پروژه‌های آماده سفارش.'
                  : 'Browse live demos and showcase posts of automated ad-posting and custom bot deployments.'}
              </p>
            </div>
            <span className="shrink-0 bg-emerald-600 text-white text-xs font-medium px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-sm">
              <span>{isRtl ? 'عضویت' : 'Channel'}</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </a>
        </div>

        {/* Interactive Client Brief Builder */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-100/80 dark:bg-slate-950/65 border border-slate-200 dark:border-white/10 rounded-2xl p-5 sm:p-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {isRtl ? '۱. چه نوع پروژه‌ای نیاز دارید؟' : '1. What would you like us to build?'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {SERVICE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectService(opt.id)}
                    className={`p-2.5 rounded-xl text-xs font-medium border text-start transition-all ${
                      selectedService === opt.id
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                        : 'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                    }`}
                  >
                    {isRtl ? opt.labelFa : opt.labelEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {isRtl ? '۲. امکانات مورد نیاز:' : '2. Helpful Features:'}
              </label>
              <div className="flex flex-wrap gap-2">
                {FEATURE_OPTIONS.map((feat) => {
                  const active = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => toggleFeature(feat.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs border transition-all flex items-center gap-1.5 ${
                        active
                          ? 'bg-sky-500/15 border-sky-500/50 text-sky-800 dark:text-cyan-200'
                          : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>{isRtl ? feat.labelFa : feat.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {isRtl ? 'نام یا نام کسب‌وکار شما (اختیاری):' : 'Your Name / Business (Optional):'}
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder={isRtl ? 'مثلاً: آژانس املاک / فروشگاه ...' : 'e.g., Acme Store'}
                className="w-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {isRtl ? 'به زبان ساده بگویید چه می‌خواهید:' : 'Describe your idea simply:'}
              </label>
              <textarea
                rows={3}
                value={projectGoal}
                onChange={(e) => setProjectGoal(e.target.value)}
                placeholder={
                  isRtl
                    ? 'مثلاً: می‌خواهم آگهی‌های جدید منطقه ما خودکار در کانال تلگرام ارسال شوند یا یک سایت فروشگاهی داشته باشم...'
                    : 'e.g., We need an automated Telegram bot or a custom storefront with an admin panel...'
                }
                className="w-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={`https://t.me/Divarassist?text=${encodeURIComponent(briefText)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[170px] bg-sky-600 hover:bg-sky-500 text-white px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isRtl ? 'ارسال در تلگرام @Divarassist' : 'Send via @Divarassist'}</span>
              </a>

              <a
                href={mailtoHref}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                <span>{isRtl ? 'ایمیل' : 'Email'}</span>
              </a>

              <button
                type="button"
                onClick={() => onCopy(briefText, 'order-brief')}
                className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5"
              >
                {copiedId === 'order-brief' ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
                )}
                <span>
                  {copiedId === 'order-brief'
                    ? isRtl
                      ? 'کپی شد'
                      : 'Copied'
                    : isRtl
                      ? 'کپی متن'
                      : 'Copy'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* All Contact Links Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href="https://t.me/Divarassist"
            target="_blank"
            rel="noreferrer"
            className="bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 rounded-xl font-medium text-xs sm:text-sm transition-all shadow flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Telegram: @Divarassist</span>
          </a>

          <a
            href="https://t.me/divaradsassist"
            target="_blank"
            rel="noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-medium text-xs sm:text-sm transition-all shadow flex items-center gap-2"
          >
            <Megaphone className="w-4 h-4" />
            <span>Channel: @divaradsassist</span>
          </a>

          <a
            href="https://www.linkedin.com/in/aliaslanik/"
            target="_blank"
            rel="noreferrer"
            className="bg-[#0A66C2] hover:bg-[#004182] text-white px-4 py-2 rounded-xl font-medium text-xs sm:text-sm transition-all shadow flex items-center gap-2"
          >
            {linkedinIcon}
            <span>LinkedIn: aliaslanik</span>
          </a>

          <a
            href="https://github.com/aliaslany"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 hover:bg-slate-700 border border-white/10 text-white px-4 py-2 rounded-xl font-medium text-xs sm:text-sm transition-all shadow flex items-center gap-2"
          >
            {githubIcon}
            <span>GitHub: @aliaslany</span>
          </a>

          <a
            href="mailto:a77aslani@gmail.com"
            className="glass-panel hover:border-indigo-400 px-4 py-2 rounded-xl font-medium text-xs sm:text-sm text-slate-800 dark:text-slate-200 transition-all flex items-center gap-2"
          >
            <Send className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
            <span>a77aslani@gmail.com</span>
          </a>
        </div>
      </div>
    </section>
  );
};
