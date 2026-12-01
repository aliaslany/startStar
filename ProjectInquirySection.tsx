import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, MessageSquare, Send, Sparkles } from 'lucide-react';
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
  { id: 'platform', labelFa: 'پلتفرم SaaS / نرم‌افزار', labelEn: 'SaaS / Software' },
  { id: 'ai', labelFa: 'هوش مصنوعی و کلودفلر', labelEn: 'AI & Cloudflare' },
];

const FEATURE_OPTIONS: Array<{ id: string; labelFa: string; labelEn: string }> = [
  { id: 'serverless', labelFa: 'معماری کم‌هزینه سرورلس', labelEn: 'Low-Cost Serverless' },
  { id: 'admin', labelFa: 'داشبورد و پنل مدیریت', labelEn: 'Admin Dashboard' },
  { id: 'payments', labelFa: 'درگاه پرداخت / API اختصاصی', labelEn: 'Payments / Custom API' },
  { id: 'multilingual', labelFa: 'دوزبانه (فارسی / انگلیسی)', labelEn: 'Bilingual (FA / EN)' },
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
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['serverless', 'admin']);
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
        'درخواست مشاوره و سفارش پروژه از طریق startstar.ir',
        `نوع پروژه: ${activeServiceLabel}`,
        `امکانات مدنظر: ${featNames || 'مشخص نشده'}`,
        `نام / مجموعه: ${clientName.trim() || 'ذکر نشده'}`,
        `توضیحات پروژه: ${projectGoal.trim() || 'نیاز به مشاوره اولیه برای زمان‌بندی و برآورد هزینه دارم.'}`,
      ].join('\n');
    }
    return [
      'Project Commission Inquiry via startstar.ir',
      `Project Type: ${activeServiceLabel}`,
      `Requested Capabilities: ${featNames || 'Not specified'}`,
      `Name / Organization: ${clientName.trim() || 'Not specified'}`,
      `Project Brief: ${projectGoal.trim() || 'Looking for an initial technical scoping and timeline/cost estimate.'}`,
    ].join('\n');
  }, [isRtl, activeServiceLabel, selectedFeatures, clientName, projectGoal]);

  const mailtoHref = useMemo(() => {
    const subject = isRtl
      ? `سفارش پروژه (${activeServiceLabel}) - startstar.ir`
      : `Project Inquiry (${activeServiceLabel}) - startstar.ir`;
    return `mailto:a77aslani@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText)}`;
  }, [isRtl, activeServiceLabel, briefText]);

  return (
    <section id="contact" className="py-20 px-4 border-t border-white/5">
      <div className="max-w-5xl mx-auto glass-panel rounded-3xl p-6 sm:p-10 border border-indigo-500/30 relative overflow-hidden space-y-8">
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 text-center space-y-3 max-w-2xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 mx-auto flex items-center justify-center text-indigo-400">
            <MessageSquare className="w-7 h-7" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            {isRtl
              ? 'ثبت سفارش ساخت ربات، وب‌سایت، پلتفرم یا نرم‌افزار'
              : 'Commission Your Bot, Website, Platform, or Software'}
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {isRtl
              ? 'نوع پروژه و نیازمندی‌های خود را مشخص کنید تا برآورد زمان، هزینه و پیشنهاد معماری فنی برای شما آماده شود.'
              : 'Select your project type and goals below to send a structured project brief directly via email or copy it for Telegram / LinkedIn.'}
          </p>
        </div>

        {/* Interactive Client Brief Builder */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-950/65 border border-white/10 rounded-2xl p-5 sm:p-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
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
                        ? 'bg-indigo-600/25 border-indigo-400 text-white shadow-sm'
                        : 'bg-slate-900/70 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {isRtl ? opt.labelFa : opt.labelEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                {isRtl ? '۲. ویژگی‌های مورد نیاز:' : '2. Key Capabilities:'}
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
                          ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                          : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white'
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
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isRtl ? 'نام یا نام کسب‌وکار شما (اختیاری):' : 'Your Name / Company (Optional):'}
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder={isRtl ? 'مثلاً: استارتاپ / فروشگاه ...' : 'e.g., Acme Studio'}
                className="w-full bg-slate-900/90 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isRtl ? 'توضیح کوتاه درباره ایده یا نیاز شما:' : 'Short Project Description:'}
              </label>
              <textarea
                rows={3}
                value={projectGoal}
                onChange={(e) => setProjectGoal(e.target.value)}
                placeholder={
                  isRtl
                    ? 'مثلاً: یک ربات تلگرام برای ثبت سفارش و اتصال به پنل وب مدیریت می‌خواهیم...'
                    : 'e.g., We need a Telegram ordering bot connected to a web admin dashboard...'
                }
                className="w-full bg-slate-900/90 border border-white/10 rounded-xl p-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={mailtoHref}
                className="flex-1 min-w-[180px] bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                <span>{isRtl ? 'ارسال ایمیل سفارش' : 'Send Email Inquiry'}</span>
              </a>

              <button
                type="button"
                onClick={() => onCopy(briefText, 'order-brief')}
                className="glass-panel hover:bg-white/10 border border-white/10 text-slate-200 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
              >
                {copiedId === 'order-brief' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-cyan-400" />
                )}
                <span>
                  {copiedId === 'order-brief'
                    ? isRtl
                      ? 'خلاصه سفارش کپی شد'
                      : 'Brief Copied'
                    : isRtl
                      ? 'کپی خلاصه سفارش'
                      : 'Copy Brief'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Direct Social & Contact Channels */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href="https://www.linkedin.com/in/aliaslanik/"
            target="_blank"
            rel="noreferrer"
            className="bg-[#0A66C2] hover:bg-[#004182] text-white px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all shadow-lg flex items-center gap-2"
          >
            {linkedinIcon}
            <span>LinkedIn: aliaslanik</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>

          <a
            href="https://github.com/aliaslany"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 hover:bg-slate-700 border border-white/10 text-white px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all shadow-lg flex items-center gap-2"
          >
            {githubIcon}
            <span>GitHub: @aliaslany</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>

          <a
            href="mailto:a77aslani@gmail.com"
            className="glass-panel hover:bg-white/10 px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-slate-200 transition-all border border-white/10 flex items-center gap-2"
          >
            <Send className="w-4 h-4 text-cyan-400" />
            <span>a77aslani@gmail.com</span>
          </a>
        </div>
      </div>
    </section>
  );
};
