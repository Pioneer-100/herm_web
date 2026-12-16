import React, { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, ClipboardCheck, Layers } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  advisoryPackages,
  engagementStages,
  feasibilityChecklistItems,
} from '../data/siteData';
import { PageId, SITE_THEME } from '../types';

interface ProcessPageProps {
  onNavigate: (page: PageId) => void;
  onSelectPackageInquiry: (packageName: string, note?: string) => void;
}

export const ProcessPage: React.FC<ProcessPageProps> = ({
  onNavigate,
  onSelectPackageInquiry,
}) => {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const activeStage = engagementStages[activeStageIdx];
  const readyCount = Object.values(checkedItems).filter(Boolean).length;

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleStartWithChecklist = () => {
    const readyTitles = feasibilityChecklistItems
      .filter((item) => checkedItems[item.id])
      .map((item) => `- [Ready] ${item.title}`);
    const note =
      readyTitles.length > 0
        ? `Project Inception Readiness Summary:\n${readyTitles.join('\n')}\n\nAdditional site/capacity details:`
        : 'Requesting an inception briefing to scope our clean energy project.';
    onSelectPackageInquiry('Pre-Feasibility Study', note);
  };

  return (
    <main className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <PageHeader
        badge="How We Work"
        breadcrumbLabel="Engagement"
        title="Our Six-Stage Engagement Process"
        description="Every advisory engagement follows a structured methodology to ensure financier-grade deliverables—from initial brief alignment through bankable recommendation."
        onNavigate={onNavigate}
        rightSlot={
          <button
            type="button"
            onClick={() => onSelectPackageInquiry('Pre-Feasibility Study')}
            className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} inline-flex items-center gap-2`}
          >
            <span>Initiate Brief</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      {/* Interactive 6-Stage Grid */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {engagementStages.map((stage, idx) => {
          const isSelected = activeStageIdx === idx;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveStageIdx(idx)}
              className={`text-left p-6 rounded-2xl relative overflow-hidden group transition-all ${
                isSelected
                  ? 'bg-emerald-50/95 border-2 border-emerald-500 shadow-xl ring-2 ring-emerald-500/15'
                  : `${SITE_THEME.cardBg}`
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className={`text-3xl font-black transition-colors font-display ${
                    isSelected ? 'text-emerald-700' : 'text-emerald-800/40 group-hover:text-emerald-700'
                  }`}
                >
                  {stage.step}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white border border-emerald-200 text-emerald-800">
                  {stage.focus}
                </span>
              </div>
              <h2 className="mt-2.5 text-lg font-bold font-display text-slate-900">
                {stage.name}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{stage.desc}</p>
            </button>
          );
        })}
      </section>

      {/* Selected Stage Deep-Dive Panel */}
      <section className="mt-8 p-7 sm:p-9 rounded-3xl bg-white/95 backdrop-blur-md border border-emerald-200 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Stage {activeStage.step} Deliverable Breakdown
            </span>
            <h3 className="mt-1 text-2xl font-extrabold font-display text-slate-900">
              {activeStage.name} — {activeStage.focus}
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold">
            Click any stage above to inspect
          </span>
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-[#fdfbf7] border border-slate-200">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Client &amp; Site Inputs
            </p>
            <p className="mt-2 text-sm font-medium text-slate-800 leading-relaxed">
              {activeStage.inputs}
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              Financier-Grade Outputs
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900 leading-relaxed">
              {activeStage.outputs}
            </p>
          </div>
        </div>
      </section>

      {/* 4 Ways to Work With Hermit */}
      <section className="mt-14 p-7 sm:p-10 rounded-3xl bg-[#f7f3eb]/95 border border-amber-900/15 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider ${SITE_THEME.accentText}`}>
              Advisory Mandates
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
              Ways to Work With Hermit
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Layers className="w-4 h-4 text-emerald-700" />
            <span>4 Modular Engagement Packages</span>
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          {advisoryPackages.map((pkg) => (
            <div
              key={pkg.number}
              className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 hover:border-emerald-400 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <span className="font-extrabold text-slate-900 block text-base mb-1.5">
                  {pkg.number}. {pkg.title}
                </span>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">{pkg.summary}</p>
                <p className="mt-3 text-[11px] text-emerald-800 font-semibold bg-emerald-50 border border-emerald-200/80 rounded-xl p-2.5">
                  Ideal for: {pkg.idealFor}
                </p>

                <div className="mt-4 space-y-1.5">
                  {pkg.deliverables.map((d) => (
                    <div key={d} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackageInquiry(pkg.packageOption)}
                className="mt-6 w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Select Package</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Feasibility Checklist */}
      <section className="mt-12 p-7 sm:p-10 rounded-3xl bg-[#f7f3eb]/95 border border-amber-900/15 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900 flex items-center gap-2">
              <ClipboardCheck className="w-6 h-6 text-emerald-700" />
              <span>FEASIBILITY CHECKLIST</span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Tick what you already have prepared—or jump straight to our team even if you are at concept stage.
            </p>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-white px-3.5 py-1.5 rounded-full border border-emerald-200 shadow-xs">
            Project Inception Readiness ({readyCount}/{feasibilityChecklistItems.length})
          </span>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {feasibilityChecklistItems.map((item) => {
            const isChecked = !!checkedItems[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleChecklist(item.id)}
                className={`text-left p-5 rounded-2xl shadow-md border transition-all flex items-start gap-3 ${
                  isChecked
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20'
                    : 'bg-white border-emerald-200/80 hover:border-emerald-400'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                    isChecked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-slate-50 border-slate-300 text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900 leading-snug">{item.title}</p>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-amber-900/10">
          <p className="text-xs sm:text-sm font-medium text-slate-700">
            Ready to share your site coordinates, target off-taker, or baseline studies?
          </p>
          <button
            type="button"
            onClick={handleStartWithChecklist}
            className={`w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} inline-flex items-center justify-center gap-2`}
          >
            <span>Send Readiness Brief to Harare Team</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </main>
  );
};
