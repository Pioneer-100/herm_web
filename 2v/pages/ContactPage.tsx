import React from 'react';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone, Shield } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageId, SITE_THEME } from '../types';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  contactName: string;
  setContactName: (v: string) => void;
  contactEmail: string;
  setContactEmail: (v: string) => void;
  contactSector: string;
  setContactSector: (v: string) => void;
  contactPackage: string;
  setContactPackage: (v: string) => void;
  inquiryScope: string;
  setInquiryScope: (v: string) => void;
  formStatus: 'idle' | 'submitting' | 'success' | 'error';
  setFormStatus: (status: 'idle' | 'submitting' | 'success' | 'error') => void;
  formFeedback: string;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  contactName,
  setContactName,
  contactEmail,
  setContactEmail,
  contactSector,
  setContactSector,
  contactPackage,
  setContactPackage,
  inquiryScope,
  setInquiryScope,
  formStatus,
  setFormStatus,
  formFeedback,
  onSubmit,
}) => {
  return (
    <main className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <PageHeader
        badge="Harare Office & Operations"
        breadcrumbLabel="Contact"
        title="Connect With Our Advisory Team"
        description="Advancing sustainable power solutions across Africa. Reach out to request a feasibility assessment, explore hydro-solar hybridisation, or discuss project development support."
        onNavigate={onNavigate}
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('process')}
            className="px-5 py-3 rounded-xl bg-white border border-emerald-300 hover:border-emerald-500 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm inline-flex items-center gap-2 transition-all"
          >
            <span>Feasibility Checklist</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Harare Office & Onboarding Expectations */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-7 rounded-3xl bg-[#f7f3eb]/95 border border-amber-900/15 shadow-xl space-y-5">
            <h2 className="text-xl font-extrabold font-display text-slate-900">
              Direct Office Channels
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200">
                <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase font-bold text-slate-500">Physical Address</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    20 Aintree Road Highlands, Harare
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200">
                <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase font-bold text-slate-500">Direct Telephone</p>
                  <a
                    href="tel:+263786184696"
                    className="text-sm font-bold text-slate-900 hover:text-emerald-700 mt-0.5 block"
                  >
                    +263786184696
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200">
                <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase font-bold text-slate-500">
                    Corporate Enquiries
                  </p>
                  <a
                    href="mailto:info@hermitsustainability.co.zw"
                    className="text-sm font-bold text-slate-900 hover:text-emerald-700 mt-0.5 block break-all"
                  >
                    info@hermitsustainability.co.zw
                  </a>
                  <a
                    href="mailto:hermitinfopack@gmail.com"
                    className="text-sm font-semibold text-slate-700 hover:text-emerald-700 mt-0.5 block break-all"
                  >
                    hermitinfopack@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="p-7 rounded-3xl bg-white/95 border border-emerald-200 shadow-lg space-y-4">
            <h3 className="text-base font-extrabold font-display text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-700" />
              <span>What Happens After You Submit</span>
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-slate-600">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <p>
                  <strong className="text-slate-900">24-Hour Engineering Review:</strong> Our lead engineer reviews your site context, sector, and target capacity.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <p>
                  <strong className="text-slate-900">Inception &amp; Data Alignment:</strong> We align on available drawings, grid tie-in details, and off-take parameters.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <p>
                  <strong className="text-slate-900">Structured Scope Proposal:</strong> Clear milestones, Class 5 deliverables, and timeline to bankable outputs.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Advisory Form */}
        <div className="lg:col-span-7 bg-white/95 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-emerald-500/25 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
              Request Advisory Briefing or Proposal
            </h2>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <Shield className="w-3.5 h-3.5" /> Direct Dispatch
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            Our engineering and financial team typically responds within 24 business hours.
          </p>

          {formStatus === 'success' && (
            <div className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1">
                    Advisory Briefing Dispatched
                  </h3>
                  <p className="text-xs text-emerald-800 leading-relaxed mb-3">{formFeedback}</p>
                  <button
                    type="button"
                    onClick={() => setFormStatus('idle')}
                    className="text-xs text-emerald-900 underline font-bold hover:text-emerald-700"
                  >
                    Submit another project request &rarr;
                  </button>
                </div>
              </div>
            </div>
          )}

          {formStatus === 'error' && (
            <div className="mb-6 p-5 rounded-2xl bg-rose-50 border border-rose-300 text-rose-900">
              <div className="flex items-start space-x-3">
                <div className="text-rose-600 font-bold shrink-0 mt-0.5">!</div>
                <div className="w-full">
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Notice</h3>
                  <p className="text-xs text-rose-800 leading-relaxed mb-3">{formFeedback}</p>
                  <a
                    href={`mailto:info@hermitsustainability.co.zw?cc=hermitinfopack@gmail.com&subject=${encodeURIComponent(
                      `Advisory Request - ${contactName || 'Project Sponsor'}`
                    )}&body=${encodeURIComponent(
                      `Name: ${contactName}\nEmail: ${contactEmail}\nSector: ${contactSector}\nPackage: ${contactPackage}\n\nProject Scope:\n${inquiryScope}`
                    )}`}
                    className="inline-flex items-center px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-semibold shadow transition-colors"
                  >
                    Send Directly via Email Client &rarr;
                  </a>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Name
                </label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="E.g. Tendai Moyo"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="tendai@organization.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Client Sector
                </label>
                <select
                  value={contactSector}
                  onChange={(e) => setContactSector(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                >
                  <option>Power Utility / IPP</option>
                  <option>Government / Ministry</option>
                  <option>Mining &amp; Heavy Industry</option>
                  <option>Commercial Agriculture &amp; Food</option>
                  <option>Institutional Pension Fund / DFI</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Advisory Package
                </label>
                <select
                  value={contactPackage}
                  onChange={(e) => setContactPackage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                >
                  <option>Pre-Feasibility Study</option>
                  <option>Floating Solar / Hydro-Hybrid Study</option>
                  <option>Detailed Feasibility &amp; Grid Impact</option>
                  <option>SPV &amp; EPC Tender Documentation</option>
                  <option>Independent Design Review</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Project Details / Scope
              </label>
              <textarea
                rows={5}
                required
                value={inquiryScope}
                onChange={(e) => setInquiryScope(e.target.value)}
                placeholder="Share details regarding site location, capacity target (MW), grid interconnect, or specific objectives..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={formStatus === 'submitting'}
              className={`w-full py-3.5 text-sm font-bold ${SITE_THEME.primaryBtn} disabled:opacity-60 disabled:cursor-not-allowed rounded-xl shadow-lg transition-all uppercase tracking-wider font-display flex items-center justify-center space-x-2`}
            >
              {formStatus === 'submitting' ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Transmitting to Hermit Advisory...</span>
                </>
              ) : (
                <span>Submit Advisory Request</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};
