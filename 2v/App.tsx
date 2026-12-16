import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import logoImg from './logo.png';
import siteBgImg from './site-leaves-bg.png';
import { newsItems } from './newsData';
import { NewsPage } from './NewsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { HybridPage } from './pages/HybridPage';
import { NexusPage } from './pages/NexusPage';
import { PartnersPage } from './pages/PartnersPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProcessPage } from './pages/ProcessPage';
import { ProjectAsset } from './data/siteData';
import { PageId, RouteState, SITE_THEME } from './types';

const DEFAULT_PAGE_TITLE =
  'Hermit | Clean Energy, Climate Resilience & Infrastructure Solutions';

const PAGE_TITLES: Record<PageId, string> = {
  home: DEFAULT_PAGE_TITLE,
  about: 'About Hermit | Hermit Sustainability Advisory',
  nexus: 'The Quad Nexus Framework | Hermit Sustainability Advisory',
  hybrid: 'Floating Solar & Hydro-Hybridisation | Hermit Sustainability Advisory',
  portfolio: 'Project Portfolio & Track Record | Hermit Sustainability Advisory',
  process: 'Six-Stage Engagement Process | Hermit Sustainability Advisory',
  partnerships: 'Strategic Partnerships | Hermit Sustainability Advisory',
  news: 'Updates & Energy News | Hermit Sustainability Advisory',
  faq: 'Frequently Asked Questions | Hermit Sustainability Advisory',
  contact: 'Contact Harare Office | Hermit Sustainability Advisory',
};

const VALID_PAGES: Exclude<PageId, 'home' | 'news'>[] = [
  'about',
  'nexus',
  'hybrid',
  'portfolio',
  'process',
  'partnerships',
  'faq',
  'contact',
];

function parseRoute(): RouteState {
  if (typeof window === 'undefined') {
    return { page: 'home', articleId: null };
  }

  const params = new URLSearchParams(window.location.search);
  const queryNews = params.get('news');
  if (queryNews !== null) {
    return { page: 'news', articleId: queryNews.trim() || null };
  }

  const hash = (window.location.hash || '').trim();
  if (hash === '#/news' || hash === '#/news/') {
    return { page: 'news', articleId: null };
  }
  if (hash.startsWith('#/news/')) {
    const id = decodeURIComponent(hash.slice('#/news/'.length)).trim();
    return { page: 'news', articleId: id || null };
  }

  const cleanHash = hash.replace(/^#\/?/, '').replace(/\/$/, '').toLowerCase();
  if (cleanHash === 'news') {
    return { page: 'news', articleId: null };
  }
  if (VALID_PAGES.includes(cleanHash as Exclude<PageId, 'home' | 'news'>)) {
    return { page: cleanHash as PageId, articleId: null };
  }

  const pathname = (window.location.pathname || '').replace(/\/$/, '').toLowerCase();
  if (pathname === '/news') {
    return { page: 'news', articleId: null };
  }
  if (pathname.startsWith('/news/')) {
    const id = decodeURIComponent(window.location.pathname.slice('/news/'.length))
      .replace(/\/$/, '')
      .trim();
    return { page: 'news', articleId: id || null };
  }
  const cleanPath = pathname.replace(/^\//, '');
  if (VALID_PAGES.includes(cleanPath as Exclude<PageId, 'home' | 'news'>)) {
    return { page: cleanPath as PageId, articleId: null };
  }

  return { page: 'home', articleId: null };
}

function getHashForRoute(page: PageId, articleId: string | null = null): string {
  if (page === 'home') return '#/';
  if (page === 'news') {
    return articleId ? `#/news/${encodeURIComponent(articleId)}` : '#/news';
  }
  return `#/${page}`;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [route, setRoute] = useState<RouteState>(() => parseRoute());

  // Inquiry prefill message and form submission state
  const [inquiryScope, setInquiryScope] = useState<string>('');
  const [contactName, setContactName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [contactSector, setContactSector] = useState<string>('Power Utility / IPP');
  const [contactPackage, setContactPackage] = useState<string>('Pre-Feasibility Study');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formFeedback, setFormFeedback] = useState<string>('');

  // Hero video loading state
  const [isVideoLoaded, setIsVideoLoaded] = useState<boolean>(false);
  const [isMobileScreen, setIsMobileScreen] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobileScreen(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const syncRouteFromUrl = () => {
      setRoute(parseRoute());
    };
    window.addEventListener('hashchange', syncRouteFromUrl);
    window.addEventListener('popstate', syncRouteFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncRouteFromUrl);
      window.removeEventListener('popstate', syncRouteFromUrl);
    };
  }, []);

  useEffect(() => {
    if (route.page !== 'home') {
      setIsVideoLoaded(false);
    }

    if (route.page === 'news') {
      const article = route.articleId
        ? newsItems.find((item) => item.id === route.articleId)
        : null;
      document.title = article
        ? `${article.title} | Hermit News`
        : PAGE_TITLES.news;
    } else {
      document.title = PAGE_TITLES[route.page];
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  const navigateToPage = (page: PageId, articleId: string | null = null) => {
    setMobileMenuOpen(false);
    const targetHash = getHashForRoute(page, articleId);
    const baseUrl = `${window.location.pathname}${window.location.search}`;
    const nextUrl = page === 'home' ? `${baseUrl}#/` : `${baseUrl}${targetHash}`;

    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', nextUrl);
    }
    setRoute({ page, articleId });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    setFormFeedback('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/info@hermitsustainability.co.zw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          client_sector: contactSector,
          advisory_package: contactPackage,
          project_scope: inquiryScope,
          _subject: `[Hermit Advisory] New Inception Request from ${contactName} (${contactSector})`,
          _cc: 'hermitinfopack@gmail.com',
          _template: 'table',
        }),
      });

      const result = await response.json();
      if (response.ok && (result.success === 'true' || result.success === true || result.message)) {
        setFormStatus('success');
        setFormFeedback(
          'Thank you. Your advisory request has been delivered to Hermit Advisory (info@hermitsustainability.co.zw). Our lead engineer will reach out within 24 business hours.'
        );
        setContactName('');
        setContactEmail('');
        setInquiryScope('');
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      console.warn('Direct form delivery failed, providing mailto fallback:', err);
      setFormStatus('error');
      setFormFeedback(
        'Could not deliver directly via web service. Click below to launch your email client or send directly to info@hermitsustainability.co.zw.'
      );
    }
  };

  const handleInquireSector = (sectorTitle: string) => {
    setInquiryScope(`Advisory inquiry regarding Quad Nexus pillar: ${sectorTitle}.`);
    navigateToPage('contact');
  };

  const handleRequestHybridScoping = () => {
    setContactPackage('Floating Solar / Hydro-Hybrid Study');
    setInquiryScope(
      'Requesting site-specific feasibility scoping for a Floating Solar & Hydro-Solar Hybrid project.'
    );
    navigateToPage('contact');
  };

  const handleFactsheetInquiry = (project: ProjectAsset) => {
    setInquiryScope(
      `Inquiry regarding factsheet and advisory scope for ${project.name} (${project.size} ${project.type}, located in ${project.location}).`
    );
    navigateToPage('contact');
  };

  const handleSelectPackageInquiry = (packageName: string, note?: string) => {
    setContactPackage(packageName);
    if (note) {
      setInquiryScope(note);
    } else {
      setInquiryScope(`Requesting advisory proposal under the ${packageName} engagement package.`);
    }
    navigateToPage('contact');
  };

  const handleDiscussNewsTopic = (topicTitle: string) => {
    setInquiryScope(`Advisory inquiry regarding briefing: "${topicTitle}".`);
    navigateToPage('contact');
  };

  const navLinks: Array<{ page: PageId; label: string; mobileLabel: string }> = [
    { page: 'home', label: 'Home', mobileLabel: 'Home' },
    { page: 'about', label: 'About', mobileLabel: 'About Hermit' },
    { page: 'nexus', label: 'Quad Nexus', mobileLabel: 'Quad Nexus Solutions' },
    { page: 'hybrid', label: 'Hybrid Solutions', mobileLabel: 'Hydro-Solar Hybrid Case' },
    { page: 'portfolio', label: 'Track Record', mobileLabel: 'Project Portfolio' },
    { page: 'process', label: 'Engagement', mobileLabel: 'Engagement Process' },
    { page: 'partnerships', label: 'Partners', mobileLabel: 'Strategic Partnerships' },
    { page: 'news', label: 'News', mobileLabel: 'Updates & Energy News' },
    { page: 'faq', label: 'FAQ', mobileLabel: 'Frequently Asked Questions' },
  ];

  const renderActivePage = () => {
    switch (route.page) {
      case 'about':
        return <AboutPage onNavigate={(p) => navigateToPage(p)} />;
      case 'nexus':
        return (
          <NexusPage
            onNavigate={(p) => navigateToPage(p)}
            onInquireSector={handleInquireSector}
          />
        );
      case 'hybrid':
        return (
          <HybridPage
            onNavigate={(p) => navigateToPage(p)}
            onRequestHybridScoping={handleRequestHybridScoping}
          />
        );
      case 'portfolio':
        return (
          <PortfolioPage
            onNavigate={(p) => navigateToPage(p)}
            onFactsheetInquiry={handleFactsheetInquiry}
          />
        );
      case 'process':
        return (
          <ProcessPage
            onNavigate={(p) => navigateToPage(p)}
            onSelectPackageInquiry={handleSelectPackageInquiry}
          />
        );
      case 'partnerships':
        return <PartnersPage onNavigate={(p) => navigateToPage(p)} />;
      case 'news':
        return (
          <NewsPage
            selectedArticleId={route.articleId}
            onSelectArticle={(articleId) => navigateToPage('news', articleId)}
            onBackHome={() => navigateToPage('home')}
            onDiscussTopic={handleDiscussNewsTopic}
          />
        );
      case 'faq':
        return <FaqPage onNavigate={(p) => navigateToPage(p)} />;
      case 'contact':
        return (
          <ContactPage
            onNavigate={(p) => navigateToPage(p)}
            contactName={contactName}
            setContactName={setContactName}
            contactEmail={contactEmail}
            setContactEmail={setContactEmail}
            contactSector={contactSector}
            setContactSector={setContactSector}
            contactPackage={contactPackage}
            setContactPackage={setContactPackage}
            inquiryScope={inquiryScope}
            setInquiryScope={setInquiryScope}
            formStatus={formStatus}
            setFormStatus={setFormStatus}
            formFeedback={formFeedback}
            onSubmit={handleContactSubmit}
          />
        );
      case 'home':
      default:
        return (
          <HomePage
            isVideoLoaded={isVideoLoaded}
            isMobileScreen={isMobileScreen}
            videoRef={videoRef}
            onVideoLoaded={() => {
              if (videoRef.current) videoRef.current.playbackRate = 0.75;
              setIsVideoLoaded(true);
            }}
            onNavigate={(p) => navigateToPage(p)}
            onOpenNewsArticle={(articleId) => navigateToPage('news', articleId)}
          />
        );
    }
  };

  return (
    <div
      className={`relative isolate min-h-screen ${SITE_THEME.bgRoot} text-slate-900 font-sans selection:bg-emerald-500 selection:text-white transition-colors duration-500`}
    >
      {/* Fullscreen Foliage Background */}
      <div
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none flex items-center justify-center bg-slate-950"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100vw',
          height: '100vh',
          transform: 'translateZ(0)',
          WebkitTransform: 'translateZ(0)',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          contain: 'strict',
        }}
        aria-hidden="true"
      >
        <img
          src={siteBgImg}
          alt="Green botanical foliage background"
          className="w-full h-full object-cover object-center pointer-events-none blur-md scale-110 opacity-65 brightness-90"
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Main Navbar */}
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="sticky top-0 z-50 overflow-hidden border-b border-emerald-200 shadow-sm transition-colors bg-emerald-100"
        >
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
            {/* Left Column: Mobile logo */}
            <div className="col-start-1 justify-self-start flex items-center">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('home');
                }}
                className="lg:hidden flex items-center"
                aria-label="Hermit Sustainability Advisory Home"
              >
                <img
                  src={logoImg}
                  alt="Hermit Sustainability Advisory"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl object-cover object-center shadow-lg shadow-emerald-600/25 ring-2 ring-emerald-500/20"
                />
              </a>
            </div>

            {/* Center Column: Brand Identity */}
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigateToPage('home');
              }}
              className="col-start-2 justify-self-center flex items-center lg:space-x-3"
            >
              <img
                src={logoImg}
                alt="Hermit Sustainability Advisory"
                className="hidden lg:block w-14 h-14 rounded-2xl object-cover object-center shadow-xl shadow-emerald-600/25 ring-2 ring-emerald-500/20"
              />
              <div className="text-center lg:text-left">
                <span className="text-xl sm:text-2xl font-black tracking-tight font-display text-slate-900">
                  HERMIT
                </span>
                <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-emerald-600 whitespace-nowrap">
                  Sustainability Advisory
                </span>
              </div>
            </a>

            {/* Right Column: Initiate Study CTA & Mobile Menu Button */}
            <div className="col-start-3 justify-self-end flex items-center gap-2">
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('contact');
                }}
                className={`hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap ${
                  route.page === 'contact'
                    ? 'bg-emerald-800 text-white shadow-lg ring-2 ring-emerald-400/50'
                    : SITE_THEME.primaryBtn
                } rounded-xl transition-all transform hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/40`}
              >
                <span>Initiate Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-slate-700 hover:text-slate-900"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Desktop Navigation Links Row */}
          <div className="hidden lg:flex items-center justify-center border-t border-emerald-200/80 h-11 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-6 xl:space-x-8 text-sm font-semibold text-slate-700 whitespace-nowrap">
              {navLinks.map((item) => {
                const isActive = route.page === item.page;
                return (
                  <a
                    key={item.page}
                    href={getHashForRoute(item.page)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage(item.page);
                    }}
                    className={`transition-colors ${
                      isActive
                        ? 'text-emerald-700 font-bold underline decoration-emerald-500 decoration-2 underline-offset-8'
                        : 'hover:text-emerald-600'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Mobile menu dropdown */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-b border-emerald-200 bg-emerald-100 px-6 py-6 space-y-2 font-medium shadow-lg">
              {navLinks.map((item) => {
                const isActive = route.page === item.page;
                return (
                  <a
                    key={item.page}
                    href={getHashForRoute(item.page)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage(item.page);
                    }}
                    className={`block py-2 transition-colors ${
                      isActive
                        ? 'text-emerald-800 font-bold'
                        : 'text-slate-700 hover:text-emerald-600'
                    }`}
                  >
                    {item.mobileLabel}
                  </a>
                );
              })}
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('contact');
                }}
                className={`block py-3 mt-4 text-center ${SITE_THEME.primaryBtn} rounded-xl font-bold`}
              >
                Contact Harare Office
              </a>
            </div>
          )}
        </motion.nav>

        {/* Active Page Content */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${route.page}-${route.articleId ?? 'index'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderActivePage()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Persistent Footer */}
        <footer className="bg-gradient-to-b from-emerald-100/95 via-emerald-100/85 to-emerald-50/90 text-slate-700 py-14 border-t border-emerald-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-emerald-200/80">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('home');
                }}
                className="flex items-center space-x-3"
              >
                <img
                  src={logoImg}
                  alt="Hermit Sustainability Advisory"
                  className="w-9 h-9 rounded-xl object-cover object-center shadow-sm"
                />
                <div>
                  <span className="text-xl font-extrabold font-display text-slate-900 tracking-tight">
                    HERMIT
                  </span>
                  <span className="block text-[9px] uppercase tracking-widest text-emerald-700 font-bold">
                    Sustainability Advisory
                  </span>
                </div>
              </a>

              <div className="flex flex-wrap justify-center gap-5 sm:gap-6 text-sm font-semibold text-slate-700">
                {[
                  { page: 'home' as PageId, label: 'Home' },
                  { page: 'about' as PageId, label: 'About' },
                  { page: 'nexus' as PageId, label: 'Quad Nexus' },
                  { page: 'hybrid' as PageId, label: 'Hydro-Solar Hybrid' },
                  { page: 'portfolio' as PageId, label: 'Portfolio' },
                  { page: 'process' as PageId, label: 'Process' },
                  { page: 'partnerships' as PageId, label: 'Partners' },
                  { page: 'news' as PageId, label: 'News' },
                  { page: 'faq' as PageId, label: 'FAQ' },
                  { page: 'contact' as PageId, label: 'Contact' },
                ].map((link) => (
                  <a
                    key={link.page}
                    href={getHashForRoute(link.page)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage(link.page);
                    }}
                    className={`transition-colors ${
                      route.page === link.page
                        ? 'text-emerald-800 font-bold underline underline-offset-4'
                        : 'hover:text-emerald-800'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-4">
              <p>
                © {new Date().getFullYear()} Hermit Sustainability Advisory. Zimbabwean-Owned •
                Africa-Facing.
              </p>
              <p className="text-slate-600">20 Aintree Road Highlands, Harare</p>
              <div className="flex space-x-4">
                <a
                  href="http://www.hermitsustainability.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-700 font-semibold hover:text-emerald-800 hover:underline"
                >
                  www.hermitsustainability.com
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
