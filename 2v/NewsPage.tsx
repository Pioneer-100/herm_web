import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Newspaper,
  Search,
  Share2,
  Sparkles,
} from 'lucide-react';
import { newsItems, type NewsCategory, type NewsItem } from './newsData';

interface NewsPageProps {
  selectedArticleId: string | null;
  onSelectArticle: (articleId: string | null) => void;
  onBackHome: (sectionId?: string) => void;
  onDiscussTopic: (topicTitle: string) => void;
}

function getCategoryBadgeClasses(category: NewsCategory): string {
  if (category === 'Hermit Updates') {
    return 'bg-emerald-100 text-emerald-800 border-emerald-300';
  }
  if (category === 'Energy News') {
    return 'bg-amber-100 text-amber-900 border-amber-300';
  }
  return 'bg-sky-100 text-sky-900 border-sky-300';
}

export function NewsPage({
  selectedArticleId,
  onSelectArticle,
  onBackHome,
  onDiscussTopic,
}: NewsPageProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | NewsCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedArticleId, setCopiedArticleId] = useState<string | null>(null);

  const activeArticle: NewsItem = useMemo(() => {
    if (!selectedArticleId) return newsItems[0];
    return newsItems.find((item) => item.id === selectedArticleId) ?? newsItems[0];
  }, [selectedArticleId]);

  const activeIndex = newsItems.findIndex((item) => item.id === activeArticle.id);
  const previousArticle = activeIndex > 0 ? newsItems[activeIndex - 1] : null;
  const nextArticle =
    activeIndex >= 0 && activeIndex < newsItems.length - 1
      ? newsItems[activeIndex + 1]
      : null;

  const categories: Array<{ id: 'all' | NewsCategory; label: string; count: number }> = [
    { id: 'all', label: 'All', count: newsItems.length },
    {
      id: 'Hermit Updates',
      label: 'Hermit',
      count: newsItems.filter((i) => i.category === 'Hermit Updates').length,
    },
    {
      id: 'Energy News',
      label: 'Energy',
      count: newsItems.filter((i) => i.category === 'Energy News').length,
    },
    {
      id: 'Policy & SADC',
      label: 'Policy',
      count: newsItems.filter((i) => i.category === 'Policy & SADC').length,
    },
  ];

  const sidebarArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return newsItems.filter((item) => {
      const matchesCat = categoryFilter === 'all' || item.category === categoryFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, searchQuery]);

  const handleCopyLink = async (article: NewsItem) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#/news/${article.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedArticleId(article.id);
      setTimeout(() => setCopiedArticleId(null), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <main className="min-h-[calc(100vh-14rem)] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Navigation Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-emerald-900/10 bg-[#fdfbf7]/85 backdrop-blur-md px-5 py-4 rounded-2xl shadow-sm">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm">
            <button
              type="button"
              onClick={() => onBackHome('news')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 text-slate-700 hover:text-emerald-800 font-semibold transition-all shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Main Site</span>
            </button>
            <span className="text-slate-400">/</span>
            <span className="font-semibold text-slate-600">Newsroom</span>
            <span className="text-slate-400">/</span>
            <span className="text-emerald-800 font-bold truncate max-w-[220px] sm:max-w-md">
              {activeArticle.category}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Newspaper className="w-4 h-4 text-emerald-600" />
            <span>{newsItems.length} Sector Briefings</span>
          </span>
        </div>

        {/* Dedicated Article Reader + Right Headlines Sidebar */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Main Editorial Column */}
          <motion.article
            key={activeArticle.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 bg-[#fdfbf7]/95 backdrop-blur-md border border-emerald-200/90 rounded-3xl shadow-xl overflow-hidden"
          >
              <div className="p-6 sm:p-10 bg-white border-b border-slate-200/80">
                <div className="flex flex-wrap items-center gap-2.5 text-xs mb-4">
                  <span
                    className={`px-3 py-1 rounded-md font-bold border ${getCategoryBadgeClasses(
                      activeArticle.category
                    )}`}
                  >
                    {activeArticle.category}
                  </span>
                  {activeArticle.featured && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-bold bg-emerald-600 text-white">
                      <Sparkles className="w-3 h-3" /> Featured Briefing
                    </span>
                  )}
                  <span className="text-slate-600 font-medium flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" /> {activeArticle.date}
                  </span>
                  <span className="text-slate-600 font-medium flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500" /> {activeArticle.readTime}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-slate-900 leading-tight tracking-tight">
                  {activeArticle.title}
                </h1>

                <div className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span>
                      Published by{' '}
                      <strong className="font-bold text-slate-900">{activeArticle.source}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-700 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" /> {activeArticle.location}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(activeArticle)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 text-xs font-semibold transition-colors"
                    >
                      {copiedArticleId === activeArticle.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Link Copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Share Briefing</span>
                        </>
                      )}
                    </button>

                    {activeArticle.externalUrl && (
                      <a
                        href={activeArticle.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                      >
                        <span>Source Report</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Editorial Body */}
              <div className="p-6 sm:p-10 space-y-6">
                <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-5 sm:p-6">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-1.5">
                    Executive Summary
                  </p>
                  <p className="text-base sm:text-lg font-semibold text-emerald-950 leading-relaxed">
                    {activeArticle.summary}
                  </p>
                </div>

                <div className="space-y-5">
                  {activeArticle.body.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-base sm:text-[17px] text-slate-700 leading-relaxed font-normal"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
                    Topics:
                  </span>
                  {activeArticle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-lg bg-white text-slate-700 font-semibold border border-slate-200 shadow-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Article Bottom CTA */}
                <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-50 via-white to-emerald-100/60 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold font-display text-slate-900">
                      Exploring a mandate related to this briefing?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Connect with Hermit Sustainability Advisory in Harare for technical modelling or feasibility scoping.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDiscussTopic(activeArticle.title)}
                    className="w-full sm:w-auto shrink-0 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 transition-all inline-flex items-center justify-center gap-2"
                  >
                    <span>Discuss This Topic</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Previous / Next Article Switcher */}
              {(previousArticle || nextArticle) && (
                <div className="p-6 sm:p-8 bg-white border-t border-slate-200 grid sm:grid-cols-2 gap-4">
                  {previousArticle ? (
                    <button
                      type="button"
                      onClick={() => onSelectArticle(previousArticle.id)}
                      className="text-left p-4 rounded-2xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/40 transition-all group"
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-emerald-700">
                        <ChevronLeft className="w-3.5 h-3.5" /> Previous Briefing
                      </span>
                      <p className="mt-1 text-sm font-bold text-slate-900 group-hover:text-emerald-800 line-clamp-2">
                        {previousArticle.title}
                      </p>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextArticle && (
                    <button
                      type="button"
                      onClick={() => onSelectArticle(nextArticle.id)}
                      className="text-left sm:text-right p-4 rounded-2xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/40 transition-all group"
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-emerald-700">
                        Next Briefing <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                      <p className="mt-1 text-sm font-bold text-slate-900 group-hover:text-emerald-800 line-clamp-2">
                        {nextArticle.title}
                      </p>
                    </button>
                  )}
                </div>
              )}
          </motion.article>

            {/* Right Tab: Frozen Headlines Sidebar ("More Sector Briefings") */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="bg-white/95 backdrop-blur-md border border-emerald-200 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col lg:max-h-[calc(100vh-8.5rem)]">
                <div className="flex items-center justify-between gap-2 mb-4 shrink-0">
                  <h2 className="text-base font-extrabold font-display text-slate-900 flex items-center gap-2">
                    <Newspaper className="w-4 h-4 text-emerald-600" />
                    More Sector Briefings
                  </h2>
                  <span className="text-[11px] font-bold text-slate-500">
                    {sidebarArticles.length} of {newsItems.length}
                  </span>
                </div>

                {/* Compact Search */}
                <div className="relative mb-3 shrink-0">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter headlines..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#fdfbf7] border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                {/* Compact Category Filter Pills */}
                <div className="flex flex-wrap gap-1.5 mb-4 shrink-0">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryFilter(cat.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                        categoryFilter === cat.id
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-[#fdfbf7] text-slate-600 hover:bg-emerald-50 border border-slate-200'
                      }`}
                    >
                      {cat.label} ({cat.count})
                    </button>
                  ))}
                </div>

                {/* Scrollable Headlines List */}
                <div className="space-y-2.5 flex-1 min-h-0 max-h-[60vh] lg:max-h-none overflow-y-auto pr-1">
                  {sidebarArticles.length === 0 ? (
                    <div className="p-4 rounded-2xl bg-[#fdfbf7] border border-slate-200 text-center">
                      <p className="text-xs font-semibold text-slate-700">
                        No headlines match your filter.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setCategoryFilter('all');
                        }}
                        className="mt-2 text-xs font-bold text-emerald-700 hover:underline"
                      >
                        Reset filters
                      </button>
                    </div>
                  ) : (
                    sidebarArticles.map((item) => {
                      const isCurrent = activeArticle.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onSelectArticle(item.id)}
                          className={`w-full text-left p-3.5 rounded-2xl border transition-all group flex items-center justify-between gap-3 ${
                            isCurrent
                              ? 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-500/15'
                              : 'border-slate-200/90 hover:border-emerald-400 bg-[#fdfbf7] hover:bg-emerald-50/50'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 text-[10px] mb-1">
                              <span
                                className={`px-2 py-0.5 rounded font-semibold border ${getCategoryBadgeClasses(
                                  item.category
                                )}`}
                              >
                                {item.category}
                              </span>
                              <span className="text-slate-500 font-medium">{item.date}</span>
                            </div>
                            <h3
                              className={`text-xs sm:text-sm font-bold leading-snug ${
                                isCurrent
                                  ? 'text-emerald-900'
                                  : 'text-slate-900 group-hover:text-emerald-800'
                              }`}
                            >
                              {item.title}
                            </h3>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isCurrent
                                ? 'text-emerald-700'
                                : 'text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5'
                            }`}
                          />
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            </aside>
        </div>
      </div>
    </main>
  );
}
