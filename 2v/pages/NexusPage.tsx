import React, { useState } from 'react';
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
    icon: React.ReactNode;
    accentBadge: string;
  }> = [
    {
      key: 'energy',
      label: 'Energy',
      icon: <Zap className="w-4 h-4" />,
      accentBadge: 'bg-amber-100 text-amber-800 border-amber-200',
    },
    {
      key: 'water',
      label: 'Water',
      icon: <Droplets className="w-4 h-4" />,
      accentBadge: 'bg-sky-100 text-sky-800 border-sky-200',
    },
    {
      key: 'food',
      label: 'Food',
      icon: <Leaf className="w-4 h-4" />,
      accentBadge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    },
    {
      key: 'waste',
      label: 'Waste to Energy',
      icon: <Flame className="w-4 h-4" />,
      accentBadge: 'bg-orange-100 text-orange-800 border-orange-200',
    },
  ];

  const activePillar = quadNexus[activeNexusTab];

  return (
    <main className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <PageHeader
        badge="Framework For Impact"
        breadcrumbLabel="Quad Nexus"
        title="The Quad Nexus Framework"
        description="Hermit’s specialized advisory addresses the interconnected challenges of Energy, Water, Food, and Waste to Energy through comprehensive lifecycle delivery."
        onNavigate={onNavigate}
        rightSlot={
          <button
            type="button"
            onClick={() => onInquireSector(activePillar.title)}
            className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} inline-flex items-center gap-2`}
          >
            <span>Scope a Nexus Study</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      {/* Interactive Quad Nexus Navigation Pills */}
      <div className={`grid grid-cols-2 sm:grid-cols-4 gap-2 p-2 rounded-2xl ${SITE_THEME.cardInner}`}>
        {pillarTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveNexusTab(tab.key)}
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

      {/* Selected Nexus Pillar Deep Dive */}
      <section className={`mt-8 rounded-3xl p-8 sm:p-12 shadow-xl ${SITE_THEME.cardBg}`}>
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span
              className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${SITE_THEME.badge}`}
            >
              {activePillar.tag}
            </span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold font-display text-slate-900">
              {activePillar.title}
            </h2>
            <p className={`mt-1.5 text-sm sm:text-base font-semibold ${SITE_THEME.accentText}`}>
              {activePillar.subtitle}
            </p>
            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              {activePillar.description}
            </p>

            <div className="mt-8 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                What We Deliver In Practice:
              </h3>
              {activePillar.deliverables.map((item, idx) => (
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
                  {activePillar.synergy}
                </p>
              </div>
            </div>
          </div>

          <div className={`lg:col-span-5 p-6 sm:p-8 rounded-2xl ${SITE_THEME.cardInner}`}>
            <h3 className="font-bold text-base text-slate-900">End-to-End Advisory Scope</h3>
            <p className="text-xs text-slate-600 font-medium mt-1">
              Supporting institutional off-takers from pre-feasibility to commercial commissioning.
            </p>

            <div className="mt-6 space-y-4">
              <div className={`p-3.5 rounded-xl ${SITE_THEME.cardBg}`}>
                <p className="text-xs font-bold text-slate-900">Technical &amp; Financial Studies</p>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Pre-feasibility &amp; feasibility benchmarked to Class 5 cost accuracy.
                </p>
              </div>
              <div className={`p-3.5 rounded-xl ${SITE_THEME.cardBg}`}>
                <p className="text-xs font-bold text-slate-900">Grid Integration Studies</p>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Interconnection design, power factor, and protection coordination.
                </p>
              </div>
              <div className={`p-3.5 rounded-xl ${SITE_THEME.cardBg}`}>
                <p className="text-xs font-bold text-slate-900">Project Structuring &amp; SPV</p>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Special purpose vehicle creation, ownership models &amp; tender documentation.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {activePillar.applications.map((app) => (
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
              onClick={() => onInquireSector(activePillar.title)}
              className={`mt-6 block w-full py-3 text-center text-xs font-bold rounded-xl uppercase tracking-wider transition-all ${SITE_THEME.primaryBtn}`}
            >
              Inquire For {activePillar.title}
            </button>
          </div>
        </div>
      </section>

      {/* Complete 4-Pillar Systems Overview */}
      <section className="mt-14 p-7 sm:p-10 rounded-3xl bg-[#f7f3eb]/95 border border-amber-900/15 shadow-xl">
        <div className="max-w-3xl mb-8">
          <span className={`text-xs font-bold uppercase tracking-wider ${SITE_THEME.accentText}`}>
            Interconnected Resilience
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
            All Four Pillars at a Glance
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Select any pillar below to inspect its detailed deliverables and advisory scope above.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillarTabs.map((tab) => {
            const pillar = quadNexus[tab.key];
            const isSelected = activeNexusTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveNexusTab(tab.key);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-emerald-50/90 border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                    : 'bg-white border-slate-200 hover:border-emerald-400 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`p-2 rounded-xl border ${tab.accentBadge}`}>{tab.icon}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold font-display text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{pillar.synergy}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  {isSelected ? 'Currently Viewing' : 'Inspect Pillar'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
