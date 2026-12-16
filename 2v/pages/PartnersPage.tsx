import React from 'react';
import { ArrowRight, Building2, Globe, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { partnerLogos, partners } from '../data/siteData';
import { PageId, SITE_THEME } from '../types';

interface PartnersPageProps {
  onNavigate: (page: PageId) => void;
}

export const PartnersPage: React.FC<PartnersPageProps> = ({ onNavigate }) => {
  return (
    <main className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <PageHeader
        badge="Collaboration & Recognition"
        breadcrumbLabel="Partners"
        title="Strategic Partnerships & Advisory Roles"
        description="Collaborating with leading regional utilities, multilateral development institutions, institutional investors, and sovereign authorities across Africa."
        onNavigate={onNavigate}
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} inline-flex items-center gap-2`}
          >
            <span>Partner With Hermit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      {/* Featured Continental Reference Benchmark: Bui Hydro-Solar Project */}
      <section className="p-8 sm:p-10 rounded-3xl bg-white/95 backdrop-blur-md border border-emerald-500/25 shadow-xl">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Continental Reference Benchmark
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold font-display text-slate-900">
              Bui Hydro-Solar Hybrid Project (Ghana)
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              A pioneering African hydro-solar precedent that we look up to and benchmark against—demonstrating how floating and utility-scale solar PV can operate alongside existing hydropower infrastructure to strengthen grid stability.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs bg-emerald-50 px-3 py-1 rounded-md font-semibold border border-emerald-200 text-emerald-800">
                Floating Solar PV
              </span>
              <span className="text-xs bg-emerald-50 px-3 py-1 rounded-md font-semibold border border-emerald-200 text-emerald-800">
                Hydro-Solar Hybridisation
              </span>
              <span className="text-xs bg-emerald-50 px-3 py-1 rounded-md font-semibold border border-emerald-200 text-emerald-800">
                African Precedent
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 bg-emerald-50/90 p-6 rounded-2xl border border-emerald-200 text-center">
            <span className="text-4xl font-black text-emerald-700 font-display">100%</span>
            <p className="text-xs font-bold text-slate-900 mt-1">Proven Regional Replicability</p>
            <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">
              Drawing inspiration from Bui Reservoir (Ghana) toward Lake Kariba (Zimbabwe) and scalable African hydro-solar solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Partners Logo Marquee */}
      <section className="mt-12">
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-slate-800 bg-white/95 border border-slate-300 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            Strategic Partners &amp; Multilateral Collaborations
          </span>
        </div>

        <div className="partners-viewport">
          <div className="partners-track">
            {[...partnerLogos, ...partnerLogos].map((p, i) => (
              <div
                key={i}
                className="group flex-shrink-0 flex flex-col items-center justify-between mx-3 px-4 py-5 rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-400 shadow-sm hover:shadow-md transition-all"
                style={{ width: '224px' }}
              >
                <div className="w-full h-28 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={p.src}
                      alt={p.alt}
                      className={`max-h-24 max-w-full object-contain ${p.imgClass ?? ''}`}
                    />
                  </div>
                </div>
                <div className="text-center mt-2">
                  <p className="text-xs font-bold text-slate-900 leading-tight">{p.label}</p>
                  {p.sub && (
                    <p className="text-[10px] text-slate-700 font-medium leading-tight mt-0.5">
                      {p.sub}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Partner & Institutional Directory */}
      <section className="mt-14 p-7 sm:p-10 rounded-3xl bg-[#f7f3eb]/95 border border-amber-900/15 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider ${SITE_THEME.accentText}`}>
              Institutional Ecosystem
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
              Partner Mandates &amp; Policy Alignments
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Globe className="w-4 h-4 text-emerald-700" />
            <span>{partners.length} Institutional &amp; Industry Ties</span>
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-16 h-12 rounded-xl bg-[#fdfbf7] border border-slate-200 flex items-center justify-center p-1.5 overflow-hidden">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <Building2 className="w-6 h-6 text-emerald-700" />
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <MapPin className="w-3 h-3" /> {partner.location}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold font-display text-slate-900">
                  {partner.name}
                </h3>
                <p className="text-xs font-bold text-emerald-700 mt-0.5">{partner.role}</p>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {partner.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
