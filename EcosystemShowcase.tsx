import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  GitFork,
  Globe,
  Image as ImageIcon,
  Info,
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
  ProjectPreviewImage,
} from './ecosystemData';

interface EcosystemShowcaseProps {
  isRtl: boolean;
  copiedId: string | null;
  onCopy: (text: string, id: string) => void;
  selectedCategory: 'all' | EcosystemCategory;
  onSelectCategory: (cat: 'all' | EcosystemCategory) => void;
  onPreviewImages?: (title: string, images: ProjectPreviewImage[], liveUrl?: string) => void;
}

const MODE_LABELS: Record<
  HostingMode,
  { fa: string; en: string; badgeClass: string; dotClass: string }
> = {
  'live-app': {
    fa: 'نمونه زنده',
    en: 'Live App',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    dotClass: 'bg-emerald-500 dark:bg-emerald-400 animate-pulse',
  },
  worker: {
    fa: 'سرویس هوشمند',
    en: 'Smart Service',
    badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    dotClass: 'bg-amber-500 dark:bg-amber-400 animate-pulse',
  },
  pages: {
    fa: 'وب‌سایت فعال',
    en: 'Live Site',
    badgeClass: 'bg-sky-500/15 text-sky-700 dark:text-cyan-300 border-sky-500/30',
    dotClass: 'bg-sky-500 dark:bg-cyan-400 animate-pulse',
  },
  showcase: {
    fa: 'معرفی پروژه',
    en: 'Project Guide',
    badgeClass: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
    dotClass: 'bg-indigo-500 dark:bg-indigo-400',
  },
};

const INITIAL_VISIBLE_COUNT = 12;

export const EcosystemShowcase: React.FC<EcosystemShowcaseProps> = ({
  isRtl,
  copiedId,
  onCopy,
  selectedCategory,
  onSelectCategory,
  onPreviewImages,
}) => {
  const [originFilter, setOriginFilter] = useState<'all' | 'original' | 'fork'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [showTechSnippets, setShowTechSnippets] = useState(false);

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

  const isFiltered = selectedCategory !== 'all' || originFilter !== 'all' || searchQuery.trim() !== '';
  const visibleProjects =
    showAll || isFiltered ? filteredProjects : filteredProjects.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = filteredProjects.length - visibleProjects.length;

  const resetFilters = () => {
    onSelectCategory('all');
    setOriginFilter('all');
    setSearchQuery('');
  };

  return (
    <section
      id="ecosystem"
      className="py-20 px-4 max-w-6xl mx-auto space-y-8 border-t border-slate-200 dark:border-white/5"
    >
      {/* Section Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 text-sky-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
          <Globe className="w-4 h-4" />
          <span>
            {isRtl ? 'گالری نمونه‌کارهای زنده روی *.startstar.ir' : 'Live Portfolio Gallery · *.startstar.ir'}
          </span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {isRtl
            ? 'نمونه‌کارها و پروژه‌های فعال قابل مشاهده'
            : 'Explore Our Live Projects & Subdomains'}
        </h3>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          {isRtl
            ? 'تمام ۴۰ پروژه آماده بررسی است تا کیفیت اجرا را از نزدیک ببینید. به صورت پیش‌فرض موارد منتخب نمایش داده می‌شوند و با یک کلیک همه نمونه‌ها و جزئیات ساخت باز می‌شوند.'
            : 'All 40 projects are live on their own startstar.ir page. Featured work appears first, and you can expand the full list or view extra build details anytime.'}
        </p>

        {/* Summary & Optional Build Details Toggle */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-sky-500/30 text-sky-700 dark:text-cyan-300 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isRtl
                ? `${ECOSYSTEM_PROJECTS.length} پروژه زنده`
                : `${ECOSYSTEM_PROJECTS.length} Live Projects`}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-medium">
            <Layers className="w-3.5 h-3.5" />
            <span>
              {isRtl ? `${originalCount} محصول اختصاصی` : `${originalCount} Original Builds`}
            </span>
          </span>
          <button
            type="button"
            onClick={() => setShowTechSnippets((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium transition-all cursor-pointer ${
              showTechSnippets
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                : 'glass-panel text-slate-600 dark:text-slate-300 hover:border-indigo-400'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>
              {showTechSnippets
                ? isRtl
                  ? 'جزئیات ساخت: روشن'
                  : 'Build Details: On'
                : isRtl
                  ? 'نمایش جزئیات ساخت روی کارت‌ها'
                  : 'Show Build Details'}
            </span>
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="glass-panel rounded-3xl p-4 sm:p-5 space-y-4">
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
                  ? 'جستجو بر اساس کاربرد، نام پروژه یا آدرس (مثلاً فروشگاه، ربات، 3dprice)...'
                  : 'Search by keyword, project name, or subdomain (e.g. store, bot, 3dprice)...'
              }
              className={`w-full bg-slate-100 dark:bg-slate-950/75 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors ${
                isRtl ? 'pr-10 pl-9' : 'pl-10 pr-9'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className={`absolute top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white ${
                  isRtl ? 'left-3' : 'right-3'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-950/75 p-1 rounded-xl border border-slate-200 dark:border-white/10 shrink-0">
            {(
              [
                { id: 'all', fa: `همه (${ECOSYSTEM_PROJECTS.length})`, en: `All (${ECOSYSTEM_PROJECTS.length})` },
                { id: 'original', fa: `اختصاصی (${originalCount})`, en: `Original (${originalCount})` },
                { id: 'fork', fa: `توسعه‌یافته (${forkCount})`, en: `Extended (${forkCount})` },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setOriginFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  originFilter === opt.id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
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
                    ? 'bg-sky-500/15 border-sky-500/40 text-sky-700 dark:text-cyan-200 shadow-sm'
                    : 'bg-slate-100/80 dark:bg-slate-900/60 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{isRtl ? cat.labelFa : cat.labelEn}</span>
                <span
                  className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md ${
                    active
                      ? 'bg-sky-500/20 text-sky-800 dark:text-cyan-100'
                      : 'bg-slate-200/70 dark:bg-white/5 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {countsByCategory[cat.id]}
                </span>
              </button>
            );
          })}

          <span className="ms-auto text-xs text-slate-500 dark:text-slate-400 font-mono">
            {isRtl
              ? `نمایش ${visibleProjects.length} از ${filteredProjects.length}`
              : `Showing ${visibleProjects.length} of ${filteredProjects.length}`}
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredProjects.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-4">
          <p className="text-slate-600 dark:text-slate-300 text-sm">
            {isRtl
              ? 'هیچ پروژه‌ای مطابق با جستجوی شما پیدا نشد.'
              : 'No projects match your current search or filter criteria.'}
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
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleProjects.map((project: EcosystemProject) => {
              const modeMeta = MODE_LABELS[project.mode];
              const copyKey = `eco-${project.id}`;
              return (
                <article
                  key={project.id}
                  className="glass-panel glass-panel-hover min-w-0 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all duration-200 group"
                >
                  <div className="space-y-3 min-w-0">
                    {/* Top Status Badge */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${modeMeta.badgeClass}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${modeMeta.dotClass}`} />
                        <span>{isRtl ? modeMeta.fa : modeMeta.en}</span>
                      </span>

                      {showTechSnippets && (
                        <div className="flex items-center gap-1.5">
                          {project.fork && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                              <GitFork className="w-2.5 h-2.5" />
                              <span>Fork</span>
                            </span>
                          )}
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                            {project.language}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Title */}
                    <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors leading-snug">
                      {isRtl ? project.titleFa : project.titleEn}
                    </h4>

                    {/* Plain Description */}
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {isRtl ? project.descFa : project.descEn}
                    </p>

                    {/* Subdomain Pill + Copy */}
                    <div
                      className="flex items-center justify-between gap-2 bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2"
                      dir="ltr"
                    >
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono text-sky-700 dark:text-cyan-300 hover:underline truncate"
                      >
                        {project.subdomain}
                      </a>
                      <button
                        type="button"
                        onClick={() => onCopy(project.url, copyKey)}
                        title={isRtl ? 'کپی آدرس' : 'Copy URL'}
                        className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shrink-0 p-1 rounded-md hover:bg-slate-200/70 dark:hover:bg-white/5 transition-colors"
                      >
                        {copiedId === copyKey ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Optional Build Details (smooth reveal) */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-in-out ${
                        showTechSnippets ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          dir="ltr"
                          className="rounded-xl bg-slate-900 text-slate-300 px-3 py-2 text-[10px] font-mono space-y-0.5 border border-slate-800"
                        >
                          <div className="text-cyan-300">repo: aliaslany/{project.repo}</div>
                          <div>stack: {project.language}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="pt-3 border-t border-slate-200 dark:border-white/5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-all shadow-sm"
                      >
                        <span>{isRtl ? 'مشاهده نمونه' : 'Open Live'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>

                      {project.images && project.images.length > 0 && onPreviewImages && (
                        <button
                          type="button"
                          onClick={() =>
                            onPreviewImages(
                              isRtl ? project.titleFa : project.titleEn,
                              project.images!,
                              project.url,
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 border border-cyan-500/30 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>
                            {isRtl
                              ? project.images.length > 1
                                ? `تصاویر (${project.images.length})`
                                : 'پیش‌نمایش'
                              : project.images.length > 1
                                ? `Gallery (${project.images.length})`
                                : 'Preview'}
                          </span>
                        </button>
                      )}

                      {project.secondaryUrl && (
                        <a
                          href={project.secondaryUrl.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-medium bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 border border-amber-500/30 px-2.5 py-1.5 rounded-lg transition-all"
                        >
                          <span>
                            {isRtl ? project.secondaryUrl.labelFa : project.secondaryUrl.labelEn}
                          </span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>

                    {showTechSnippets && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Expand / Collapse All 40 Projects */}
          {!isFiltered && filteredProjects.length > INITIAL_VISIBLE_COUNT && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl glass-panel hover:border-indigo-500/40 text-sm font-medium text-slate-800 dark:text-slate-100 transition-all"
              >
                <span>
                  {showAll
                    ? isRtl
                      ? 'نمایش فشرده (۱۲ پروژه منتخب)'
                      : 'Show Compact View (12 Featured)'
                    : isRtl
                      ? `مشاهده تمام ${filteredProjects.length} پروژه و زیردامنه (${hiddenCount} مورد دیگر)`
                      : `View All ${filteredProjects.length} Projects & Subdomains (+${hiddenCount} more)`}
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};
