import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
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

  const activeArticle: NewsItem | null = useMemo(() => {
    if (!selectedArticleId) return null;
    return newsItems.find((item) => item.id === selectedArticleId) ?? newsItems[0] ?? null;
  }, [selectedArticleId]);

  const activeIndex = activeArticle
    ? newsItems.findIndex((item) => item.id === activeArticle.id)
    : -1;
  const previousArticle = activeIndex > 0 ? newsItems[activeIndex - 1] : null;
  const nextArticle =
    activeIndex >= 0 && activeIndex < newsItems.length - 1
      ? newsItems[activeIndex + 1]
      : null;

  const categories: Array<{ id: 'all' | NewsCategory; label: string; count: number }> = [
    { id: 'all', label: 'All Briefings', count: newsItems.length },
    {
      id: 'Hermit Updates',
      label: 'Hermit Updates',
      count: newsItems.filter((i) => i.category === 'Hermit Updates').length,
    },
    {
      id: 'Energy News',
      label: 'Energy News',
      count: newsItems.filter((i) => i.category === 'Energy News').length,
    },
    {
      id: 'Policy & SADC',
      label: 'Policy & SADC',
      count: newsItems.filter((i) => i.category === 'Policy & SADC').length,
    },
  ];

  const filteredNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return newsItems.filter((item) => {
      const matchesCat = categoryFilter === 'all' || item.category === categoryFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, searchQuery]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return newsItems.slice(0, 4);
    return newsItems
      .filter((item) => item.id !== activeArticle.id)
      .sort((a, b) => {
        const aSameCat = a.category === activeArticle.category ? 1 : 0;
        const bSameCat = b.category === activeArticle.category ? 1 : 0;
        return bSameCat - aSameCat;
      })
      .slice(0, 4);
  }, [activeArticle]);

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
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className={`font-semibold transition-colors ${
                activeArticle
                  ? 'text-slate-600 hover:text-emerald-700'
                  : 'text-emerald-800 font-bold'
              }`}
            >
              Newsroom
            </button>
            {activeArticle && (
              <>
                <span className="text-slate-400">/</span>
                <span className="text-emerald-800 font-bold truncate max-w-[220px] sm:max-w-md">
                  {activeArticle.category}
                </span>
              </>
            )}
          </div>

          {activeArticle && (
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
            >
              <Newspaper className="w-4 h-4" />
              <span>Browse All Briefings ({newsItems.length})</span>
            </button>
          )}
        </div>

        {/* Dedicated Single Article View */}
        {activeArticle ? (
          <motion.div
            key={activeArticle.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-12 gap-8 items-start"
          >
            {/* Main Editorial Column */}
            <article className="lg:col-span-8 bg-[#fdfbf7]/95 backdrop-blur-md border border-emerald-200/90 rounded-3xl shadow-xl overflow-hidden">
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
                <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-50 via-white to-lime-50 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="bg-white/95 backdrop-blur-md border border-emerald-200 rounded-3xl p-6 shadow-lg">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="text-base font-extrabold font-display text-slate-900 flex items-center gap-2">
                    <Newspaper className="w-4 h-4 text-emerald-600" />
                    More Sector Briefings
                  </h2>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(null)}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800"
                  >
                    View all
                  </button>
                </div>

                <div className="space-y-3">
                  {relatedArticles.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectArticle(item.id)}
                      className="w-full text-left p-4 rounded-2xl border border-slate-200/90 hover:border-emerald-400 bg-[#fdfbf7] hover:bg-emerald-50/50 transition-all group"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                        <span
                          className={`px-2 py-0.5 rounded font-semibold border ${getCategoryBadgeClasses(
                            item.category
                          )}`}
                        >
                          {item.category}
                        </span>
                        <span className="text-slate-500 font-medium">{item.date}</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                        {item.summary}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-900 to-slate-900 text-white rounded-3xl p-6 shadow-xl border border-emerald-700/40">
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                  Hermit Advisory Desk
                </span>
                <h3 className="mt-2 text-lg font-extrabold font-display leading-snug">
                  Turn Sector Insights Into Bankable Assets
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                  From floating solar yield modelling to Class 5 feasibility and ESIA screening across SADC.
                </p>
                <button
                  type="button"
                  onClick={() => onBackHome('contact')}
                  className="mt-4 w-full px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Initiate Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </aside>
          </motion.div>
        ) : (
          /* Newsroom Index Header when viewing all briefings */
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="text-center max-w-3xl mx-auto p-6 sm:p-10 rounded-3xl bg-[#fdfbf7]/95 backdrop-blur-md border border-emerald-200 shadow-lg mb-10"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
              <Newspaper className="w-3.5 h-3.5" /> Hermit Newsroom &amp; Sector Intelligence
            </span>
            <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-slate-900">
              Updates &amp; Energy News
            </h1>
            <p className="mt-4 text-slate-700 text-sm sm:text-base font-medium leading-relaxed">
              Dedicated briefings on Hermit Sustainability Advisory milestones, floating solar &amp; hydro-solar hybridisation, and clean-energy policy across Zimbabwe and SADC.
            </p>
          </motion.div>
        )}

        {/* Full News Archive / Filterable Grid */}
        <section className={activeArticle ? 'mt-16 pt-12 border-t border-emerald-900/10' : ''}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-[#fdfbf7]/90 backdrop-blur-md p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900">
                {activeArticle ? 'All Updates & Energy Briefings' : 'Latest Briefings'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Select any briefing below to read the full publication on this page.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search briefings, tags, locations..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-8 flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                  categoryFilter === cat.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    categoryFilter === cat.id
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          {filteredNews.length === 0 ? (
            <div className="p-10 rounded-3xl bg-white border border-slate-200 text-center">
              <p className="text-base font-bold text-slate-800">
                No briefings match "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('all');
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map((item) => {
                const isCurrent = activeArticle?.id === item.id;
                return (
                  <article
                    key={item.id}
                    onClick={() => onSelectArticle(item.id)}
                    className={`group cursor-pointer p-6 rounded-2xl bg-white transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
                      isCurrent
                        ? 'border-2 border-emerald-600 ring-4 ring-emerald-500/15 shadow-xl'
                        : 'border border-emerald-200 hover:border-emerald-400 shadow-md hover:shadow-xl hover:shadow-emerald-950/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs mb-3">
                        <span
                          className={`px-2.5 py-1 rounded-md font-semibold border ${getCategoryBadgeClasses(
                            item.category
                          )}`}
                        >
                          {item.category}
                        </span>
                        <span className="text-slate-600 flex items-center gap-1 text-[11px] font-medium">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" /> {item.date}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold font-display text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium border border-slate-200/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="text-[11px] text-slate-600 font-medium truncate">
                        <span className="font-semibold text-slate-800">{item.source}</span> •{' '}
                        {item.readTime}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 group-hover:text-emerald-800 shrink-0">
                        {isCurrent ? 'Currently Reading' : 'Read Briefing'}
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
