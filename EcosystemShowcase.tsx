import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  GitFork,
  Globe,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ECOSYSTEM_CATEGORIES,
  ECOSYSTEM_PROJECTS,
  EcosystemCategory,
  EcosystemProject,
  HostingMode,
} from './ecosystemData';

interface EcosystemShowcaseProps {
  isRtl: boolean;
  copiedId: string | null;
  onCopy: (text: string, id: string) => void;
  selectedCategory: 'all' | EcosystemCategory;
  onSelectCategory: (cat: 'all' | EcosystemCategory) => void;
}

const MODE_LABELS: Record<
  HostingMode,
  { fa: string; en: string; badgeClass: string; dotClass: string }
> = {
  'live-app': {
    fa: 'وب‌اپ زنده',
    en: 'Live Web App',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    dotClass: 'bg-emerald-400 animate-pulse',
  },
  worker: {
    fa: 'کلودفلر ورکر',
    en: 'Cloudflare Worker',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    dotClass: 'bg-amber-400 animate-pulse',
  },
  pages: {
    fa: 'سایت زنده',
    en: 'Live Site',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    dotClass: 'bg-cyan-400 animate-pulse',
  },
  showcase: {
    fa: 'مستندات و معرفی',
    en: 'Docs Showcase',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    dotClass: 'bg-indigo-400',
  },
};

export const EcosystemShowcase: React.FC<EcosystemShowcaseProps> = ({
  isRtl,
  copiedId,
  onCopy,
  selectedCategory,
  onSelectCategory,
}) => {
  const [originFilter, setOriginFilter] = useState<'all' | 'original' | 'fork'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const countsByCategory = useMemo(() => {
    const counts: Record<'all' | EcosystemCategory, number> = {
      all: ECOSYSTEM_PROJECTS.length,
      web: 0,
      bots: 0,
      ai: 0,
      tools: 0,
    };
    for (const item of ECOSYSTEM_PROJECTS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const originalCount = useMemo(
    () => ECOSYSTEM_PROJECTS.filter((p) => !p.fork).length,
    [],
  );
  const forkCount = ECOSYSTEM_PROJECTS.length - originalCount;

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ECOSYSTEM_PROJECTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (originFilter === 'original' && p.fork) return false;
      if (originFilter === 'fork' && !p.fork) return false;
      if (!q) return true;
      return (
        p.repo.toLowerCase().includes(q) ||
        p.subdomain.toLowerCase().includes(q) ||
        p.titleFa.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.descFa.toLowerCase().includes(q) ||
        p.descEn.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, originFilter, searchQuery]);

  const resetFilters = () => {
    onSelectCategory('all');
    setOriginFilter('all');
    setSearchQuery('');
  };

  return (
    <section
      id="ecosystem"
      className="py-20 px-4 max-w-6xl mx-auto space-y-10 border-t border-white/5"
    >
      {/* Section Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
          <Globe className="w-4 h-4" />
          <span>
            {isRtl ? 'بانک نمونه‌کارهای زنده *.startstar.ir' : 'Live Portfolio Directory · *.startstar.ir'}
          </span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-bold text-white">
          {isRtl
            ? 'تمام ۴۰ پروژه و زیردامنه فعال برای بررسی کیفیت کار'
            : 'All 40 Live Projects & Subdomains You Can Inspect Now'}
        </h3>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          {isRtl
            ? 'پیش از ثبت سفارش می‌توانید تمامی ۴۰ پروژه منتشرشده ما را روی زیردامنه‌های اختصاصی startstar.ir به‌صورت زنده ببینید؛ از ربات‌ها و وب‌اپ‌های تجاری تا ابزارهای هوش مصنوعی و پنل‌های مدیریت.'
            : 'Inspect our engineering output live across 40 dedicated startstar.ir subdomains — from production bots and storefronts to SaaS tools, Cloudflare Workers, and documentation portals.'}
        </p>

        {/* Summary Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isRtl
                ? `${ECOSYSTEM_PROJECTS.length} پروژه و زیردامنه فعال`
                : `${ECOSYSTEM_PROJECTS.length} Live Projects & Subdomains`}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-emerald-500/30 text-emerald-300 font-medium">
            <Layers className="w-3.5 h-3.5" />
            <span>
              {isRtl ? `${originalCount} پروژه اختصاصی` : `${originalCount} Original Repos`}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-indigo-500/30 text-indigo-300 font-medium">
            <GitFork className="w-3.5 h-3.5" />
            <span>
              {isRtl ? `${forkCount} فورک تخصصی` : `${forkCount} Curated Forks`}
            </span>
          </span>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="glass-panel rounded-3xl p-4 sm:p-5 border border-white/10 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search
              className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                isRtl ? 'right-3.5' : 'left-3.5'
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isRtl
                  ? 'جستجو بر اساس نام پروژه، زیردامنه (مثلاً 3dprice) یا تکنولوژی...'
                  : 'Search by repo, subdomain (e.g. 3dprice), or tech stack...'
              }
              className={`w-full bg-slate-950/75 border border-white/10 rounded-xl py-2.5 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors ${
                isRtl ? 'pr-10 pl-9' : 'pl-10 pr-9'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className={`absolute top-1/2 -translate-y-1/2 text-slate-400 hover:text-white ${
                  isRtl ? 'left-3' : 'right-3'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 bg-slate-950/75 p-1 rounded-xl border border-white/10 shrink-0">
            {(
              [
                { id: 'all', fa: `همه (${ECOSYSTEM_PROJECTS.length})`, en: `All (${ECOSYSTEM_PROJECTS.length})` },
                { id: 'original', fa: `اصلی (${originalCount})`, en: `Original (${originalCount})` },
                { id: 'fork', fa: `فورک (${forkCount})`, en: `Forks (${forkCount})` },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setOriginFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  originFilter === opt.id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {isRtl ? opt.fa : opt.en}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {ECOSYSTEM_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-2 ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200 shadow-sm'
                    : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white hover:border-white/15'
                }`}
              >
                <span>{isRtl ? cat.labelFa : cat.labelEn}</span>
                <span
                  className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md ${
                    active ? 'bg-cyan-500/25 text-cyan-100' : 'bg-white/5 text-slate-400'
                  }`}
                >
                  {countsByCategory[cat.id]}
                </span>
              </button>
            );
          })}

          <span className="ms-auto text-xs text-slate-400 font-mono">
            {isRtl
              ? `نمایش ${filteredProjects.length} از ${ECOSYSTEM_PROJECTS.length}`
              : `Showing ${filteredProjects.length} of ${ECOSYSTEM_PROJECTS.length}`}
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredProjects.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center border border-white/10 space-y-4">
          <p className="text-slate-300 text-sm">
            {isRtl
              ? 'هیچ پروژه‌ای مطابق با فیلتر یا جستجوی شما پیدا نشد.'
              : 'No repositories match your current search or filter criteria.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-medium transition-all"
          >
            {isRtl ? 'پاک کردن فیلترها' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project: EcosystemProject) => {
            const modeMeta = MODE_LABELS[project.mode];
            const copyKey = `eco-${project.id}`;
            return (
              <article
                key={project.id}
                className="glass-panel glass-panel-hover rounded-2xl p-5 border border-white/10 flex flex-col justify-between gap-4 transition-all duration-200 group"
              >
                <div className="space-y-3">
                  {/* Top Badges Row */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${modeMeta.badgeClass}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${modeMeta.dotClass}`} />
                      <span>{isRtl ? modeMeta.fa : modeMeta.en}</span>
                    </span>

                    <div className="flex items-center gap-1.5">
                      {project.fork && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-white/10">
                          <GitFork className="w-2.5 h-2.5" />
                          <span>Fork</span>
                        </span>
                      )}
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10">
                        {project.language}
                      </span>
                    </div>
                  </div>

                  {/* Title & Repo */}
                  <div>
                    <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                      {isRtl ? project.titleFa : project.titleEn}
                    </h4>
                    <div className="text-[11px] font-mono text-slate-500 mt-0.5" dir="ltr">
                      aliaslany/{project.repo}
                    </div>
                  </div>

                  {/* Subdomain Pill + Copy */}
                  <div
                    className="flex items-center justify-between gap-2 bg-slate-950/80 border border-white/10 rounded-xl px-3 py-2"
                    dir="ltr"
                  >
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-cyan-300 hover:text-cyan-200 truncate"
                    >
                      {project.subdomain}
                    </a>
                    <button
                      type="button"
                      onClick={() => onCopy(project.url, copyKey)}
                      title={isRtl ? 'کپی آدرس' : 'Copy URL'}
                      className="text-slate-400 hover:text-white shrink-0 p-1 rounded-md hover:bg-white/5 transition-colors"
                    >
                      {copiedId === copyKey ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isRtl ? project.descFa : project.descEn}
                  </p>
                </div>

                {/* Action Footer */}
                <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium bg-indigo-600/90 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-all shadow-sm"
                    >
                      <span>{isRtl ? 'مشاهده سایت' : 'Open Live'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    {project.secondaryUrl && (
                      <a
                        href={project.secondaryUrl.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 px-2.5 py-1.5 rounded-lg transition-all"
                      >
                        <span>
                          {isRtl ? project.secondaryUrl.labelFa : project.secondaryUrl.labelEn}
                        </span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    )}
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-white px-2 py-1 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
