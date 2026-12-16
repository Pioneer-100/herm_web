import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Compass,
  Droplets,
  Globe,
  HelpCircle,
  Layers,
  Mail,
  Newspaper,
  Shield,
  Users,
  Waves,
  Zap,
} from 'lucide-react';
import heroPosterImg from '../load-hero.jpg';
import floatingSolarHybridImg from '../floating-solar-hybrid.jpg';
import { MetricCounter } from '../MetricCounter';
import { newsItems } from '../newsData';
import { PageId, SITE_THEME } from '../types';

interface HomePageProps {
  isVideoLoaded: boolean;
  isMobileScreen: boolean;
  videoRef: React.RefObject<HTMLVideoElement>;
  onVideoLoaded: () => void;
  onNavigate: (page: PageId) => void;
  onOpenNewsArticle: (articleId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  isVideoLoaded,
  isMobileScreen,
  videoRef,
  onVideoLoaded,
  onNavigate,
  onOpenNewsArticle,
}) => {
  const pageDirectory: Array<{
    page: PageId;
    label: string;
    title: string;
    desc: string;
    icon: React.ReactNode;
    accent: string;
  }> = [
    {
      page: 'about',
      label: 'Advisory Profile',
      title: 'About Hermit',
      desc: 'Zimbabwean-owned clean energy consultancy bridging technical innovation and bankable capital execution.',
      icon: <Shield className="w-5 h-5" />,
      accent: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    },
    {
      page: 'nexus',
      label: 'Systems Framework',
      title: 'The Quad Nexus',
      desc: 'Integrated solutions across Energy, Water, Food Security, and Waste-to-Energy value chains.',
      icon: <Zap className="w-5 h-5" />,
      accent: 'bg-amber-100 text-amber-800 border-amber-200',
    },
    {
      page: 'hybrid',
      label: 'Flagship Practice',
      title: 'Hydro-Solar Hybridisation',
      desc: 'Explore floating PV dispatch architecture unlocking Zimbabwe’s 10,000+ dams on shared substations.',
      icon: <Waves className="w-5 h-5" />,
      accent: 'bg-sky-100 text-sky-800 border-sky-200',
    },
    {
      page: 'portfolio',
      label: '1,000+ MW Assets',
      title: 'Project Track Record',
      desc: 'Filterable repository from Lake Kariba and Osborne Dam to Midlands solar and Eastern Highlands hydro.',
      icon: <Layers className="w-5 h-5" />,
      accent: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    },
    {
      page: 'process',
      label: '6-Stage Delivery',
      title: 'Engagement Process',
      desc: 'Brief-to-recommendation workflow, four engagement packages, and project inception checklist.',
      icon: <Compass className="w-5 h-5" />,
      accent: 'bg-amber-100 text-amber-800 border-amber-200',
    },
    {
      page: 'partnerships',
      label: 'Regional & DFI Ties',
      title: 'Strategic Partners',
      desc: 'Collaborations across UNIDO, GIZ, IDBZ, SADELEC, REN21, African Union, and national ministries.',
      icon: <Users className="w-5 h-5" />,
      accent: 'bg-sky-100 text-sky-800 border-sky-200',
    },
  ];

  const featuredNews = newsItems.slice(0, 3);

  return (
    <>
      {/* Full-Bleed Hero Section */}
      <section className="relative min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-7.75rem)] flex items-center justify-center py-10 sm:py-14 overflow-hidden w-full">
        <div
          className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none"
          aria-hidden="true"
        >
          <div
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              isVideoLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <img
              src={heroPosterImg}
              alt="Clean renewable energy infrastructure"
              className="absolute inset-0 w-full h-full object-cover object-center min-w-full min-h-full filter brightness-100"
            />
          </div>

          <video
            ref={videoRef}
            className={`absolute inset-0 w-full h-full object-cover object-center min-w-full min-h-full transition-opacity duration-1000 ease-in-out ${
              isVideoLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            autoPlay
            muted
            loop
            playsInline
            preload={isMobileScreen ? 'none' : 'metadata'}
            poster={heroPosterImg}
            onLoadedData={onVideoLoaded}
            onPlaying={onVideoLoaded}
            tabIndex={-1}
          >
            <source src="/hero-background.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-slate-950/30 via-slate-950/20 to-slate-950/55 pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center flex flex-col items-center">
          <div className="py-1">
            <motion.h1
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight font-display max-w-3xl leading-[1.1] sm:leading-[1.08] text-white"
            >
              <span className="text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] font-extrabold">
                ADVANCING SUSTAINABLE ENERGY SOLUTIONS GLOBALLY!
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-5 text-sm sm:text-lg lg:text-xl text-white/95 max-w-2xl leading-relaxed font-medium drop-shadow-md text-center"
          >
            Delivering innovative, bankable, and scalable clean energy solutions grounded in the
            <span className="font-bold text-emerald-300 drop-shadow"> Quad Nexus</span> of Energy,
            Water, Food, and Waste to Energy.
          </motion.p>

          <motion.div
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('hybrid')}
              className={`w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-bold ${SITE_THEME.primaryBtn} rounded-xl shadow-2xl flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 active:scale-[0.98] hover:shadow-emerald-500/50`}
            >
              <span>Explore Floating Solar &amp; Hybrid Case</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-bold border-2 border-white text-white hover:bg-white hover:text-slate-900 rounded-xl transition-all active:scale-[0.98]"
            >
              View 1,000+ MW Portfolio
            </button>
          </motion.div>
        </div>
      </section>

      {/* Executive Impact Metrics Strip */}
      <section className="py-14 bg-[#f7f3eb]/90 backdrop-blur-md border-y border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="p-6 rounded-2xl bg-white border border-emerald-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Representative Portfolio
              </span>
              <div className="mt-2 text-2xl sm:text-4xl font-black font-display text-slate-900">
                <MetricCounter value="1,000+" /> <span className="text-emerald-700 text-xl sm:text-2xl">MW</span>
              </div>
              <p className="mt-1 text-xs text-slate-600 font-medium">
                Utility solar, floating PV &amp; hydro advisory
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-emerald-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                National Water Frontier
              </span>
              <div className="mt-2 text-2xl sm:text-4xl font-black font-display text-slate-900">
                <MetricCounter value="10,000+" />
              </div>
              <p className="mt-1 text-xs text-slate-600 font-medium">
                Zimbabwean water bodies for floating PV
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-emerald-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Delivery Discipline
              </span>
              <div className="mt-2 text-2xl sm:text-4xl font-black font-display text-slate-900">
                <MetricCounter value="6" /> <span className="text-emerald-700 text-xl sm:text-2xl">Stages</span>
              </div>
              <p className="mt-1 text-xs text-slate-600 font-medium">
                Brief to bankable Class 5 recommendation
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-emerald-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Systems Architecture
              </span>
              <div className="mt-2 text-2xl sm:text-4xl font-black font-display text-slate-900">
                <MetricCounter value="4" /> <span className="text-emerald-700 text-xl sm:text-2xl">Pillars</span>
              </div>
              <p className="mt-1 text-xs text-slate-600 font-medium">
                Energy, Water, Food &amp; Waste to Energy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Dedicated Practice Pages Directory */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto p-7 sm:p-9 rounded-3xl bg-[#fdfbf7]/95 backdrop-blur-md border border-amber-900/15 shadow-xl mb-12">
          <span className={`text-xs font-bold uppercase tracking-wider ${SITE_THEME.accentText}`}>
            Advisory Architecture
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-slate-900">
            Explore Hermit’s Specialized Practice Areas
          </h2>
          <p className="mt-3 text-slate-700 text-base font-medium">
            Each pillar of our consultancy has its own dedicated briefing page—dive directly into technical modelling, portfolio assets, methodology, or sector intelligence.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pageDirectory.map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => onNavigate(item.page)}
              className={`text-left p-7 rounded-3xl ${SITE_THEME.cardBg} transition-all group flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className={`p-2.5 rounded-xl border ${item.accent}`}>{item.icon}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold font-display text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                <span>Open Dedicated Page</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Flagship Spotlight & Latest Newsroom Briefings */}
      <section className={`py-20 ${SITE_THEME.sectionAlt}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Flagship Hybrid Highlight Card */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-emerald-200 shadow-xl overflow-hidden flex flex-col justify-between">
            <div className="relative h-56 overflow-hidden">
              <img
                src={floatingSolarHybridImg}
                alt="Floating Solar Array on Hydropower Dam Reservoir"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  Flagship Practice
                </span>
                <h3 className="mt-2 text-xl font-extrabold font-display text-white">
                  Floating Solar &amp; Hydro-Hybridisation
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <p className="text-sm text-slate-600 leading-relaxed">
                Co-locating megawatt-scale floating solar arrays on existing hydropower reservoirs lets utilities share substations, curb evaporation, and conserve water for evening peak dispatch.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('hybrid')}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider ${SITE_THEME.primaryBtn} inline-flex items-center justify-center gap-2`}
                >
                  <span>Inspect Dispatch Model</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Latest Briefings Preview */}
          <div className="lg:col-span-7 rounded-3xl bg-white/95 border border-emerald-200 shadow-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                    <Newspaper className="w-3.5 h-3.5" /> Sector Briefings
                  </span>
                  <h3 className="mt-1 text-2xl font-extrabold font-display text-slate-900">
                    Latest Updates &amp; Energy News
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('news')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold transition-colors"
                >
                  <span>Open Newsroom</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="mt-4 divide-y divide-slate-200/80">
                {featuredNews.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenNewsArticle(item.id)}
                    className="w-full text-left py-4 group flex items-center justify-between gap-4 hover:bg-emerald-50/50 px-3 -mx-3 rounded-xl transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 text-[11px] mb-1">
                        <span className="px-2 py-0.5 rounded font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          {item.category}
                        </span>
                        <span className="text-slate-500 flex items-center gap-1 font-medium">
                          <Calendar className="w-3 h-3" /> {item.date}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                        {item.title}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('faq')}
                className="p-3.5 rounded-2xl bg-[#fdfbf7] border border-slate-200 hover:border-emerald-400 text-left flex items-center justify-between gap-3 transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="text-xs font-bold text-slate-900">Frequently Asked Questions</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="p-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-left flex items-center justify-between gap-3 transition-all shadow-md"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold">Contact Harare Advisory</span>
                </div>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
