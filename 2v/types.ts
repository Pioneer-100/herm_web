export type PageId =
  | 'home'
  | 'about'
  | 'nexus'
  | 'hybrid'
  | 'portfolio'
  | 'process'
  | 'partnerships'
  | 'news'
  | 'faq'
  | 'contact';

export interface RouteState {
  page: PageId;
  articleId: string | null;
}

export const SITE_THEME = {
  name: 'Light Modern',
  bgRoot: 'bg-[#fdfbf7]',
  sectionAlt: 'bg-[#f7f3eb]/75 backdrop-blur-[2px] border-y border-amber-900/10',
  sectionTranslucent: 'bg-[#f7f3eb]/50',
  badge: 'border-emerald-400/70 bg-emerald-100 text-emerald-800 font-semibold',
  headlineGradient: 'from-white via-emerald-100 to-emerald-200',
  primaryBtn:
    'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 font-bold',
  secondaryBtn:
    'border-2 border-slate-700 text-slate-700 hover:bg-slate-700 hover:text-white',
  accentText: 'text-emerald-800',
  accentSecondary: 'text-slate-900',
  cardBg:
    'bg-white border border-emerald-200 hover:border-emerald-400 shadow-md hover:shadow-xl hover:shadow-emerald-950/10',
  cardInner:
    'bg-white border border-slate-200/90 shadow-md hover:shadow-lg transition-all text-slate-900',
  navBg: 'bg-white/95 border-slate-200',
  inputBg:
    'bg-white border border-slate-300 text-slate-900 focus:ring-emerald-500 focus:border-emerald-500',
  sliderAccent: 'accent-emerald-600',
  pillActive: 'bg-emerald-600 text-white shadow-sm',
  pillInactive:
    'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400',
} as const;
