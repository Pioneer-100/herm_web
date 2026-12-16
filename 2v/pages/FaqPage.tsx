import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, HelpCircle, Shield } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FaqCategory, faqItems } from '../data/siteData';
import { PageId, SITE_THEME } from '../types';

interface FaqPageProps {
  onNavigate: (page: PageId) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string>(faqItems[0].id);

  const categories: FaqCategory[] = [
    'All',
    'Floating Solar & Hybrid',
    'Advisory Scope',
    'Bankability & Standards',
  ];

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === 'All') return faqItems;
    return faqItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="py-10 sm:py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <PageHeader
        badge="Client & Technical Clarity"
        breadcrumbLabel="FAQ"
        title="Frequently Asked Questions"
        description="Answers on floating solar engineering, hydro-solar hybridisation, advisory engagement stages, and our independent verification standards."
        onNavigate={onNavigate}
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} inline-flex items-center gap-2`}
          >
            <span>Ask Our Engineers</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      {/* Category Filter Pills */}
      <div className="mb-8 flex flex-wrap gap-2 p-4 rounded-2xl bg-[#fdfbf7]/95 backdrop-blur-md border border-emerald-200 shadow-sm">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === cat
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Interactive Accordion List */}
      <div className="space-y-4">
        {filteredFaqs.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-2xl bg-white border transition-all overflow-hidden ${
                isOpen
                  ? 'border-emerald-500 shadow-lg ring-2 ring-emerald-500/15'
                  : 'border-emerald-200 hover:border-emerald-400 shadow-sm'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full text-left p-6 flex items-center justify-between gap-4"
                aria-expanded={isOpen}
              >
                <div className="flex items-start gap-3">
                  <HelpCircle
                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                      isOpen ? 'text-emerald-700' : 'text-emerald-600'
                    }`}
                  />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-1">
                      {item.category}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">
                      {item.question}
                    </h2>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-emerald-700' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-1 pl-14 border-t border-slate-100">
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Engineering Assurance Card */}
      <section className="mt-12 p-7 sm:p-9 rounded-3xl bg-[#f7f3eb]/95 border border-amber-900/15 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-emerald-600 text-white shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold font-display text-slate-900">
              Need project-specific technical clarity?
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
              Share your site parameters, reservoir location, or third-party study for a direct response from our engineering and financial advisory team in Harare.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <button
            type="button"
            onClick={() => onNavigate('process')}
            className="flex-1 md:flex-initial px-4 py-3 rounded-xl bg-white border border-slate-300 hover:border-emerald-500 text-slate-800 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            View Process
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`flex-1 md:flex-initial px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} inline-flex items-center justify-center gap-2`}
          >
            <span>Contact Team</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </main>
  );
};
