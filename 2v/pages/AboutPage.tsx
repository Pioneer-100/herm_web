import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Cpu,
  Globe,
  MapPin,
  Shield,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageId, SITE_THEME } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const coreValues = [
    {
      title: 'Sustainability',
      desc: 'Solutions designed to endure environmentally, operationally, and financially.',
      accent: SITE_THEME.accentText,
    },
    {
      title: 'Innovation',
      desc: 'Applying proven technology in breakthrough combinations, like hydro-solar hybridisation.',
      accent: SITE_THEME.accentSecondary,
    },
    {
      title: 'Integrity',
      desc: 'Defensible findings, Class 5 costing, and bankable metrics investors rely upon.',
      accent: SITE_THEME.accentText,
    },
    {
      title: 'Carbon Stewardship',
      desc: 'Projects that measurably cut emissions and advance African climate commitments.',
      accent: SITE_THEME.accentSecondary,
    },
  ];

  const analyticalPillars = [
    {
      icon: <Cpu className="w-5 h-5" />,
      title: 'Yield & Dispatch Simulation',
      detail:
        'Bankable P50/P90 solar resource modelling for floating PV, ground-mount, and commercial rooftop arrays integrated with substation constraints.',
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: 'First-Principles Hydraulics',
      detail:
        'Run-of-river flow-duration curves, penstock headloss calculations, turbine optimization, and reservoir water-conservation balancing.',
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: 'Class 5 Cost & Bankability',
      detail:
        'Defensible CAPEX/OPEX benchmarking, LCOE modelling, and DFI-ready investment memorandums built on verified inputs rather than assumptions.',
    },
  ];

  const clientSectors = [
    {
      sector: 'Governments & Ministries',
      scope: 'National energy compacts, sovereign power security planning, and renewable resource mapping.',
    },
    {
      sector: 'National Utilities & IPPs',
      scope: 'Hydro-solar hybridisation, grid impact studies, and transmission-constrained plant sizing.',
    },
    {
      sector: 'Mining & Heavy Industry',
      scope: 'Captive solar + storage feasibility, power-factor stability, and diesel displacement economics.',
    },
    {
      sector: 'Commercial Agriculture',
      scope: 'Solar irrigation pumping, cold-chain electrification, and agro-processing energy hubs.',
    },
    {
      sector: 'Pension Funds & DFIs',
      scope: 'Multi-site commercial rooftop portfolio assessments and independent technical due diligence.',
    },
    {
      sector: 'Communities & Institutions',
      scope: 'Decentralized mini-hydro resilience and NSF-certified water purification rollouts.',
    },
  ];

  return (
    <main className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <PageHeader
        badge="Executive Overview"
        breadcrumbLabel="About Hermit"
        title="Empowering Governments, Utilities, & Industries with Real Numbers, Not Assumptions"
        description="Hermit Sustainability is a Zimbabwean-owned renewable energy and sustainability consultancy bridging the gap between clean technology innovation and practical, bankable project execution."
        onNavigate={onNavigate}
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} inline-flex items-center gap-2`}
          >
            <span>Engage Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      {/* Core Narrative + Mission & Vision */}
      <section className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-6 p-7 sm:p-9 rounded-3xl bg-white/95 backdrop-blur-md border border-emerald-200 shadow-xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300">
            Who We Are
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 leading-tight">
            Engineering Rigor Built for African Capital Commitments
          </h2>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium">
            Hermit Sustainability is a Zimbabwean-owned renewable energy and sustainability consultancy.
            We bridge the gap between renewable energy innovation and practical, bankable project execution.
          </p>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium">
            Every recommendation is grounded in rigorous technical and financial modelling, whether that is a{' '}
            <strong className="font-bold text-emerald-800 underline decoration-emerald-400 underline-offset-4">
              simulation
            </strong>{' '}
            of a floating solar array or a{' '}
            <strong className="font-bold text-slate-900 underline decoration-slate-400 underline-offset-4">
              first-principles hydraulic model
            </strong>{' '}
            of an existing hydro plant, so clients and their financiers make decisive capital commitments.
          </p>

          {/* Four Core Values */}
          <div className="pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Four Core Values
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {coreValues.map((val) => (
                <div key={val.title} className={`p-4 rounded-xl ${SITE_THEME.cardInner}`}>
                  <div className={`flex items-center gap-2 font-bold text-sm ${val.accent}`}>
                    <CheckCircle2 className="w-4 h-4 shrink-0" /> {val.title}
                  </div>
                  <p className="text-xs text-slate-700 font-medium mt-1.5 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 sm:p-9 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-xl relative overflow-hidden hover:border-emerald-400 transition-all">
            <div className="absolute top-0 right-0 w-52 h-52 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
              Our Mission
            </span>
            <h3 className="mt-2 text-xl sm:text-2xl font-bold font-display text-slate-900">
              Sustainable Technologies &amp; Bankable Execution
            </h3>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              Our mission is to empower governments, utilities, and industries with sustainable technologies and strategies that drive energy security, environmental stewardship, and economic resilience.
            </p>
          </div>

          <div className="p-8 sm:p-9 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-xl relative overflow-hidden hover:border-emerald-400 transition-all">
            <div className="absolute top-0 right-0 w-52 h-52 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
              Our Vision
            </span>
            <h3 className="mt-2 text-xl sm:text-2xl font-bold font-display text-slate-900">
              Africa’s Leading Catalyst for Renewable Innovation
            </h3>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              Driving sustainable power systems that empower communities, enhance sovereign energy security, and protect the African environment for future generations.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-[#f7f3eb] border border-amber-900/15 shadow-md flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-emerald-600 text-white shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Zimbabwean-Owned • Africa-Facing
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                20 Aintree Road Highlands, Harare
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Serving mandates across Zimbabwe and the broader SADC and African clean-energy corridor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Analytical Rigor Section */}
      <section className="mt-14 p-7 sm:p-10 rounded-3xl bg-[#f7f3eb]/95 border border-amber-900/15 shadow-xl">
        <div className="max-w-2xl mb-8">
          <span className={`text-xs font-bold uppercase tracking-wider ${SITE_THEME.accentText}`}>
            Defensible Methodology
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
            How We Turn Resource Data into Investment Decisions
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {analyticalPillars.map((pillar) => (
            <div key={pillar.title} className="p-6 rounded-2xl bg-white border border-emerald-200 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center mb-4">
                {pillar.icon}
              </div>
              <h3 className="text-lg font-bold font-display text-slate-900">{pillar.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sectors We Serve */}
      <section className="mt-14 p-7 sm:p-10 rounded-3xl bg-white/95 backdrop-blur-md border border-emerald-200 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider ${SITE_THEME.accentText}`}>
              Mandate Coverage
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
              Who Hermit Advises
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 hover:text-emerald-900 hover:underline"
          >
            <Globe className="w-4 h-4" />
            <span>See Representative Assets in Track Record</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {clientSectors.map((item) => (
            <div
              key={item.sector}
              className="p-5 rounded-2xl bg-[#fdfbf7] border border-slate-200 hover:border-emerald-400 transition-all"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Building2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{item.sector}</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{item.scope}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
