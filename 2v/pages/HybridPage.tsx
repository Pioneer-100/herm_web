import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Droplets,
  Layers,
  Moon,
  Shield,
  Sun,
  TrendingUp,
  Waves,
  Zap,
} from 'lucide-react';
import floatingSolarHybridImg from '../floating-solar-hybrid.jpg';
import { PageHeader } from '../components/PageHeader';
import { PageId, SITE_THEME } from '../types';

interface HybridPageProps {
  onNavigate: (page: PageId) => void;
  onRequestHybridScoping: () => void;
}

export const HybridPage: React.FC<HybridPageProps> = ({
  onNavigate,
  onRequestHybridScoping,
}) => {
  const [hybridDispatchMode, setHybridDispatchMode] = useState<'daytime' | 'evening'>('daytime');

  const technicalAdvantages = [
    {
      icon: <Zap className="w-5 h-5" />,
      title: 'Shared Substation & Transmission',
      detail:
        'Uses existing hydro step-up transformers and evacuation corridors, avoiding duplicate high-voltage line CAPEX.',
    },
    {
      icon: <Droplets className="w-5 h-5" />,
      title: 'Evaporation Suppression',
      detail:
        'Reservoir surface shading helps curb evaporative water losses—preserving critical hydro head during dry cycles.',
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Natural Water-Cooling Yield',
      detail:
        'Lower ambient operating temperatures above open water sustain higher PV cell conversion efficiency vs. arid land.',
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: 'Zero Arable Land Competition',
      detail:
        'Unlocks megawatt-scale utility capacity on existing reservoirs without displacing productive agricultural or community land.',
    },
  ];

  const tenderPhases = [
    { phase: 'Inception & Scope', detail: 'Baseline review & stakeholder agreement' },
    { phase: 'Feasibility Study', detail: 'Hydraulic modeling & solar yield' },
    { phase: 'Detailed Preliminary Design', detail: 'Grid impact & hybrid plant architecture' },
    {
      phase: 'Environmental & Social Screening',
      detail: 'ESIA scope, water body co-benefit analysis',
    },
    { phase: 'EPC Tender Documentation', detail: 'Class 5 cost accuracy & procurement package' },
  ];

  return (
    <main className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <PageHeader
        badge="Flagship Technical Practice"
        breadcrumbLabel="Hybrid Solutions"
        title="Floating Solar & Hydro-Hybridisation"
        description="Our floating solar practice hybridises megawatt-scale PV arrays with existing hydro plants, sharing one grid connection to lift a site’s combined output without costly transmission line reinforcement."
        onNavigate={onNavigate}
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="px-5 py-3 rounded-xl bg-white border border-emerald-300 hover:border-emerald-500 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm inline-flex items-center gap-2 transition-all"
          >
            <Layers className="w-4 h-4" />
            <span>View Hybrid Assets</span>
          </button>
        }
      />

      {/* National Frontier Banner + Photo Showcase */}
      <section className="grid lg:grid-cols-12 gap-8 items-center mb-12 p-6 sm:p-8 rounded-3xl bg-[#f7f3eb]/95 border border-amber-900/15 shadow-xl">
        <div className="lg:col-span-7 space-y-5">
          <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-emerald-500 shadow-lg shadow-emerald-500/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Waves className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-emerald-700 block mb-0.5">
                Unlocking Zimbabwe&apos;s Renewable Frontier
              </span>
              <p className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                Zimbabwe has over{' '}
                <span className="text-emerald-700 underline decoration-emerald-500 decoration-2 underline-offset-2">
                  10,000 water bodies
                </span>{' '}
                primed for scalable, high-yield floating solar hybrid deployment.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Lake Kariba Concept
              </span>
              <p className="mt-1 text-xl font-black font-display text-slate-900">250 – 1,000 MW</p>
              <p className="mt-1 text-xs text-slate-600">
                Utility floating PV hybridising with existing hydroelectric generation.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Osborne Dam Mandate
              </span>
              <p className="mt-1 text-xl font-black font-display text-slate-900">100 MW</p>
              <p className="mt-1 text-xs text-slate-600">
                Reservoir solar reducing surface evaporation near Mutare.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-2xl group">
            <img
              src={floatingSolarHybridImg}
              alt="Floating Solar Array on Hydropower Dam Reservoir"
              className="w-full h-60 sm:h-72 object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070d14]/90 via-[#070d14]/20 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs">
              <span className="text-[11px] text-white font-semibold drop-shadow">
                Reservoir-Mounted Floating PV
              </span>
              <span className="text-[10px] text-slate-200 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-md border border-slate-700 font-medium">
                Floating PV Hybrid
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Hybrid Dispatch Architecture + Inception-to-EPC Tender */}
      <section className="grid lg:grid-cols-12 gap-10 items-start">
        <div className={`lg:col-span-7 p-6 sm:p-8 rounded-3xl shadow-xl ${SITE_THEME.cardBg}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-bold text-lg sm:text-xl font-display text-slate-900">
                Hybrid Dispatch Architecture
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                How floating solar PV and existing hydro coordinate across daily and seasonal cycles.
              </p>
            </div>
            <span
              className={`text-[11px] px-2.5 py-1 rounded-full font-semibold border ${SITE_THEME.badge}`}
            >
              Shared Substation Model
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => setHybridDispatchMode('daytime')}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                hybridDispatchMode === 'daytime'
                  ? 'bg-white text-emerald-800 shadow-sm border border-emerald-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sun className="w-4 h-4 text-amber-500" />
              <span>Daytime Solar Peak</span>
            </button>
            <button
              type="button"
              onClick={() => setHybridDispatchMode('evening')}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                hybridDispatchMode === 'evening'
                  ? 'bg-white text-emerald-800 shadow-sm border border-emerald-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Moon className="w-4 h-4 text-sky-600" />
              <span>Evening &amp; Dry-Season</span>
            </button>
          </div>

          <div className="mt-6 grid sm:grid-cols-3 gap-3.5 items-stretch">
            {/* Node 1: Floating Solar PV */}
            <div
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                hybridDispatchMode === 'daytime'
                  ? 'bg-amber-50/80 border-amber-300 shadow-md'
                  : 'bg-slate-50/80 border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="p-2 rounded-xl bg-white border border-amber-200 text-amber-600">
                    <Sun className="w-4 h-4" />
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      hybridDispatchMode === 'daytime'
                        ? 'bg-amber-200/80 text-amber-900'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {hybridDispatchMode === 'daytime' ? 'Primary Feed' : 'Standby'}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">Floating Solar Array</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {hybridDispatchMode === 'daytime'
                    ? 'Supplies daytime load via shared inverters while reservoir cooling sustains panel performance.'
                    : 'Continues shading the reservoir surface to curb evaporation while inverters rest overnight.'}
                </p>
              </div>
            </div>

            {/* Node 2: Existing Hydropower */}
            <div
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                hybridDispatchMode === 'evening'
                  ? 'bg-sky-50/80 border-sky-300 shadow-md'
                  : 'bg-emerald-50/50 border-emerald-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="p-2 rounded-xl bg-white border border-sky-200 text-sky-700">
                    <Waves className="w-4 h-4" />
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      hybridDispatchMode === 'evening'
                        ? 'bg-sky-200/80 text-sky-900'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {hybridDispatchMode === 'evening' ? 'Firming Load' : 'Water Saved'}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">Hydropower Plant</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {hybridDispatchMode === 'daytime'
                    ? 'Throttles daytime turbine discharge so stored reservoir water and head are preserved.'
                    : 'Dispatches conserved reservoir storage to firm evening peaks and dry-season demand.'}
                </p>
              </div>
            </div>

            {/* Node 3: Shared Substation */}
            <div className="p-4 rounded-2xl border border-emerald-400/60 bg-emerald-50/70 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="p-2 rounded-xl bg-white border border-emerald-200 text-emerald-700">
                    <Zap className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                    24/7 Asset
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">Shared Substation</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {hybridDispatchMode === 'daytime'
                    ? 'Routes solar generation over existing transmission lines with no new corridor buildout.'
                    : 'Maintains steady dispatchable grid injection using the exact same transformer and line.'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200">
            <div className={`p-3 rounded-xl ${SITE_THEME.cardInner}`}>
              <span className="text-[10px] text-emerald-700 uppercase font-bold flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5" /> Reservoir Co-Benefit
              </span>
              <p className="text-xs font-semibold text-slate-800 mt-1">
                Reduces surface evaporation &amp; preserves hydro head
              </p>
            </div>
            <div className={`p-3 rounded-xl ${SITE_THEME.cardInner}`}>
              <span className="text-[10px] text-emerald-700 uppercase font-bold flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> Grid Efficiency
              </span>
              <p className="text-xs font-semibold text-slate-800 mt-1">
                Avoids duplicate transmission &amp; substation CAPEX
              </p>
            </div>
            <div className={`p-3 rounded-xl ${SITE_THEME.cardInner}`}>
              <span className="text-[10px] text-emerald-700 uppercase font-bold flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" /> Bankable Design
              </span>
              <p className="text-xs font-semibold text-slate-800 mt-1">
                Site-specific yield &amp; mooring modelled by Hermit
              </p>
            </div>
          </div>

          <div className="pt-5">
            <button
              type="button"
              onClick={onRequestHybridScoping}
              className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} flex items-center justify-center gap-2 transition-all`}
            >
              <span>Request Site-Specific Feasibility Scoping</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Inception-to-EPC Tender Workflow */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#f7f3eb]/95 border border-amber-900/15 shadow-xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Work Package Architecture
          </span>
          <h2 className="font-bold text-xl sm:text-2xl font-display text-slate-900">
            Inception to EPC Tender
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            Hermit structures five rigorous work packages ensuring seamless technical de-risking and bankable tender readiness.
          </p>

          <div className="space-y-3 pt-2">
            {tenderPhases.map((item, idx) => (
              <div
                key={item.phase}
                className="p-4 rounded-2xl bg-white border border-emerald-500/20 flex items-start gap-3.5 shadow-sm"
              >
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.phase}</p>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('partnerships')}
            className="w-full mt-2 py-3 px-4 rounded-xl bg-white border border-emerald-300 hover:border-emerald-500 text-emerald-800 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
          >
            <span>See Bui Hydro-Solar Continental Benchmark</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Engineering & Bankability Advantages */}
      <section className="mt-14 p-7 sm:p-10 rounded-3xl bg-white/95 backdrop-blur-md border border-emerald-200 shadow-xl">
        <div className="max-w-2xl mb-8">
          <span className={`text-xs font-bold uppercase tracking-wider ${SITE_THEME.accentText}`}>
            Engineering Rationale
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
            Why Hydro-Solar Hybridisation Wins on Economics &amp; Resilience
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {technicalAdvantages.map((adv) => (
            <div
              key={adv.title}
              className="p-5 rounded-2xl bg-[#fdfbf7] border border-slate-200 hover:border-emerald-400 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center mb-3.5">
                {adv.icon}
              </div>
              <h3 className="text-base font-bold font-display text-slate-900">{adv.title}</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{adv.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
