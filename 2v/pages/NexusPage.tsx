import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Droplets, Flame, Leaf, RefreshCw, Zap } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { NexusKey, quadNexus } from '../data/siteData';
import { PageId, SITE_THEME } from '../types';

interface NexusPageProps {
  onNavigate: (page: PageId) => void;
  onInquireSector: (sectorTitle: string) => void;
}

export const NexusPage: React.FC<NexusPageProps> = ({ onNavigate, onInquireSector }) => {
  const [activeNexusTab, setActiveNexusTab] = useState<NexusKey>('energy');

  const pillarTabs: Array<{
    key: NexusKey;
    label: string;
    number: string;
    icon: React.ReactNode;
    accentBadge: string;
  }> = [
    {
      key: 'energy',
      label: 'Energy',
      number: 'Pillar 01',
      icon: <Zap className="w-4 h-4" />,
      accentBadge: 'bg-amber-100 text-amber-800 border-amber-200',
    },
    {
      key: 'water',
      label: 'Water',
      number: 'Pillar 02',
      icon: <Droplets className="w-4 h-4" />,
      accentBadge: 'bg-sky-100 text-sky-800 border-sky-200',
    },
    {
      key: 'food',
      label: 'Food',
      number: 'Pillar 03',
      icon: <Leaf className="w-4 h-4" />,
      accentBadge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    },
    {
      key: 'waste',
      label: 'Waste to Energy',
      number: 'Pillar 04',
      icon: <Flame className="w-4 h-4" />,
      accentBadge: 'bg-orange-100 text-orange-800 border-orange-200',
    },
  ];

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = pillarTabs
      .map((t) => document.getElementById(`nexus-${t.key}`))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const key = visible[0].target.id.replace('nexus-', '') as NexusKey;
          setActiveNexusTab(key);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.15, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpToPillar = (key: NexusKey) => {
    setActiveNexusTab(key);
    const target = document.getElementById(`nexus-${key}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <PageHeader
        badge="Framework For Impact"
        breadcrumbLabel="Quad Nexus"
        title="The Quad Nexus Framework"
        description="Hermit’s specialized advisory addresses the interconnected challenges of Energy, Water, Food, and Waste to Energy through four standalone, sector-tailored lifecycle practices."
        onNavigate={onNavigate}
        rightSlot={
          <button
            type="button"
            onClick={() => onInquireSector(quadNexus[activeNexusTab].title)}
            className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} inline-flex items-center gap-2`}
          >
            <span>Scope a Nexus Study</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      {/* Quick-Jump Quad Nexus Pillar Pills */}
      <div className={`grid grid-cols-2 sm:grid-cols-4 gap-2 p-2 rounded-2xl ${SITE_THEME.cardInner}`}>
        {pillarTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => jumpToPillar(tab.key)}
            className={`flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeNexusTab === tab.key
                ? `${SITE_THEME.pillActive} shadow-sm font-extrabold`
                : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50/60'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Four Standalone Quad Nexus Pillar Sections */}
      <div className="mt-8 space-y-10">
        {pillarTabs.map((tab) => {
          const pillar = quadNexus[tab.key];
          return (
            <section
              key={tab.key}
              id={`nexus-${tab.key}`}
              className={`scroll-mt-36 rounded-3xl p-8 sm:p-12 shadow-xl ${SITE_THEME.cardBg}`}
            >
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${tab.accentBadge}`}
                    >
                      {tab.icon}
                      <span>
                        {tab.number} · {tab.label}
                      </span>
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${SITE_THEME.badge}`}
                    >
                      {pillar.tag}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold font-display text-slate-900">
                    {pillar.title}
                  </h2>
                  <p className={`mt-1.5 text-sm sm:text-base font-semibold ${SITE_THEME.accentText}`}>
                    {pillar.subtitle}
                  </p>
                  <p className="mt-4 text-slate-600 text-base leading-relaxed">
                    {pillar.description}
                  </p>

                  <div className="mt-8 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      What We Deliver In Practice:
                    </h3>
                    {pillar.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 shrink-0 mt-0.5 ${SITE_THEME.accentText}`} />
                        <span className="text-sm font-medium text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-start gap-3">
                    <RefreshCw className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        Cross-Nexus Integration Benefit
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 font-medium mt-0.5 leading-relaxed">
                        {pillar.synergy}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Respective Pillar-Specific Advisory Scope Column */}
                <div className={`lg:col-span-5 p-6 sm:p-8 rounded-2xl ${SITE_THEME.cardInner}`}>
                  <h3 className="font-bold text-base text-slate-900">{pillar.scopeTitle}</h3>
                  <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">
                    {pillar.scopeSubtitle}
                  </p>

                  <div className="mt-6 space-y-4">
                    {pillar.scopeItems.map((scopeItem) => (
                      <div key={scopeItem.title} className={`p-3.5 rounded-xl ${SITE_THEME.cardBg}`}>
                        <p className="text-xs font-bold text-slate-900">{scopeItem.title}</p>
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                          {scopeItem.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {pillar.applications.map((app) => (
                      <span
                        key={app}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#fdfbf7] border border-slate-200 text-slate-700"
                      >
                        {app}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onInquireSector(pillar.title)}
                    className={`mt-6 block w-full py-3 text-center text-xs font-bold rounded-xl uppercase tracking-wider transition-all ${SITE_THEME.primaryBtn}`}
                  >
                    Inquire For {pillar.title}
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
};
