import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Layers,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { projectPortfolio, ProjectAsset } from '../data/siteData';
import { MetricCounter } from '../MetricCounter';
import { PageId, SITE_THEME } from '../types';

interface PortfolioPageProps {
  onNavigate: (page: PageId) => void;
  onFactsheetInquiry: (project: ProjectAsset) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onNavigate,
  onFactsheetInquiry,
}) => {
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedProject, setExpandedProject] = useState<string>(projectPortfolio[0].name);

  const filterTabs = [
    { id: 'all', label: 'All Projects', count: projectPortfolio.length },
    {
      id: 'hybrid',
      label: 'Hydro-Solar Hybrid',
      count: projectPortfolio.filter((p) => p.category === 'hybrid').length,
    },
    {
      id: 'floating',
      label: 'Floating Solar',
      count: projectPortfolio.filter((p) => p.category === 'floating').length,
    },
    {
      id: 'solar',
      label: 'Solar PV',
      count: projectPortfolio.filter((p) => p.category === 'solar').length,
    },
    {
      id: 'hydro',
      label: 'Hydropower',
      count: projectPortfolio.filter((p) => p.category === 'hydro').length,
    },
  ];

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectPortfolio.filter((p) => {
      const matchesCategory = projectFilter === 'all' || p.category === projectFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [projectFilter, searchQuery]);

  const flagshipKariba = projectPortfolio[0];

  return (
    <main className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <PageHeader
        badge="Defensible Track Record"
        breadcrumbLabel="Track Record"
        title="Project Portfolio & Representative Assets"
        description="Complete bankable project repository spanning floating solar PV, utility-scale ground-mount solar, run-of-river mini-hydro, and agro-industrial hybridisation across Zimbabwe and Southern Africa."
        onNavigate={onNavigate}
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} inline-flex items-center gap-2`}
          >
            <span>Request Due Diligence</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      {/* Portfolio Metrics Strip */}
      <section className="grid sm:grid-cols-3 gap-5 mb-10">
        <div className="p-6 rounded-2xl bg-white/95 border border-emerald-200 shadow-md">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Combined Portfolio Scale
          </span>
          <p className="mt-1.5 text-3xl font-black font-display text-slate-900">
            <MetricCounter value="1,000+" /> MW
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Utility, hybrid &amp; industrial generation pipeline
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-white/95 border border-emerald-200 shadow-md">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Representative Assets
          </span>
          <p className="mt-1.5 text-3xl font-black font-display text-slate-900">
            <MetricCounter value={String(projectPortfolio.length)} /> Mandates
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Across 4 core clean-energy asset categories
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-white/95 border border-emerald-200 shadow-md">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Engineering Basis
          </span>
          <p className="mt-1.5 text-3xl font-black font-display text-slate-900">Class 5</p>
          <p className="mt-1 text-xs text-slate-600">
            CAPEX benchmarking, P50/P90 yields &amp; ESIA screening
          </p>
        </div>
      </section>

      {/* Flagship Spotlight Banner */}
      <section className="mb-10 p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 text-white shadow-2xl border border-emerald-700/60">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
              <Sparkles className="w-3.5 h-3.5" /> Flagship Utility Concept
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold font-display">
              {flagshipKariba.name}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-emerald-50/90 leading-relaxed max-w-2xl">
              {flagshipKariba.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-emerald-100">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                <MapPin className="w-3.5 h-3.5 text-emerald-300" /> {flagshipKariba.location}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                <Layers className="w-3.5 h-3.5 text-emerald-300" /> {flagshipKariba.advisoryScope}
              </span>
            </div>
          </div>
          <div className="lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
              Target Capacity Envelope
            </span>
            <p className="mt-1 text-3xl font-black font-display text-white">
              {flagshipKariba.size}
            </p>
            <button
              type="button"
              onClick={() => onFactsheetInquiry(flagshipKariba)}
              className="mt-4 w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold uppercase tracking-wider transition-colors"
            >
              Inquire About Kariba Scope
            </button>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="mb-8 p-5 rounded-2xl bg-[#fdfbf7]/95 backdrop-blur-md border border-emerald-200 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setProjectFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                projectFilter === tab.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  projectFilter === tab.id
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 text-slate-600 font-semibold'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search site or province..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
            {filteredProjects.length} of {projectPortfolio.length}
          </span>
        </div>
      </section>

      {/* Full Static / Filterable Project Cards Grid */}
      {filteredProjects.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white border border-emerald-200 text-center shadow-lg">
          <p className="text-base font-bold text-slate-900">
            No projects match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setProjectFilter('all');
              setSearchQuery('');
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
          >
            Reset Portfolio Filters
          </button>
        </div>
      ) : (
        <section className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const isExpanded = expandedProject === project.name;
            return (
              <article
                key={project.name}
                className="p-6 sm:p-7 rounded-3xl bg-white border border-emerald-200/90 hover:border-emerald-400 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold">
                      {project.type}
                    </span>
                    <span className="text-slate-600 flex items-center gap-1 text-xs font-medium">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" /> {project.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold font-display text-slate-900">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Advisory Metadata Box */}
                  <div className="mt-5 p-4 rounded-2xl bg-[#fdfbf7] border border-slate-200 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                        Advisory Scope
                      </span>
                      <span className="font-semibold text-emerald-800">{project.advisoryScope}</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                        Off-Taker Context
                      </span>
                      <span className="font-medium text-slate-700">{project.offtakerContext}</span>
                    </div>

                    {isExpanded && (
                      <div className="pt-2.5 mt-2.5 border-t border-slate-200/80 space-y-1.5">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Key Technical Deliverables
                        </span>
                        {project.keyDeliverables.map((del) => (
                          <div key={del} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">
                      Capacity
                    </span>
                    <span className="text-lg font-black text-emerald-700">{project.size}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedProject(isExpanded ? '' : project.name)
                      }
                      className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                    >
                      {isExpanded ? 'Hide Scope' : 'View Deliverables'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onFactsheetInquiry(project)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition-colors"
                    >
                      <span>Factsheet Inquiry</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
};
