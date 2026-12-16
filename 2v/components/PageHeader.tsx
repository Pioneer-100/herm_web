import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PageId, SITE_THEME } from '../types';

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  onNavigate: (page: PageId) => void;
  rightSlot?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  title,
  description,
  breadcrumbLabel,
  onNavigate,
  rightSlot,
}) => {
  return (
    <div className="mb-10 sm:mb-12 space-y-5">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#fdfbf7]/90 backdrop-blur-md border border-emerald-900/10 px-5 py-3.5 rounded-2xl shadow-sm">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 text-slate-700 hover:text-emerald-800 font-semibold transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </button>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-600">Hermit Advisory</span>
          <span className="text-slate-400">/</span>
          <span className="text-emerald-800 font-bold">{breadcrumbLabel}</span>
        </div>

        <span className={`px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${SITE_THEME.badge}`}>
          {badge}
        </span>
      </div>

      {/* Main Page Title Card */}
      <div className="p-7 sm:p-10 rounded-3xl bg-[#fdfbf7]/95 backdrop-blur-md border border-emerald-200/90 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-slate-900 leading-tight">
              {title}
            </h1>
            <p className="mt-4 text-slate-700 text-base sm:text-lg leading-relaxed font-medium">
              {description}
            </p>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </div>
  );
};
