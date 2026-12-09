/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { MotionConfig } from 'motion/react';
import { AdminDashboard } from './components/AdminDashboard';
import { ArticlesSection } from './components/ArticlesSection';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationMapSection } from './components/LocationMapSection';
import { ScrollReveal } from './components/MotionPrimitives';
import { PortfolioPreviewSection } from './components/PortfolioPreviewSection';
import { ProjectsPage } from './components/ProjectsPage';
import { SectorsSection } from './components/SectorsSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServicesGrid } from './components/ServicesGrid';
import { WhyAndProcessSection } from './components/WhyAndProcessSection';
import type { SectorId } from './data/services';
import { auth, checkIsAdminUser, isVerifiedAdminUser } from './firebase';
import {
  getLocalizedServiceBySlug,
  getLocalizedServices,
  getLocalizedServicesForSector,
} from './i18n/servicesContent';
import { SUPPORTED_LOCALES, type Locale } from './i18n/types';
import { UI_COPY } from './i18n/uiCopy';
import {
  fetchPublicArticles,
  fetchPublicProjects,
  fetchSiteLayoutConfig,
} from './utils/cmsService';
import {
  DEFAULT_SITE_LAYOUT,
  type CmsArticleRecord,
  type CmsProjectRecord,
  type HomeSectionId,
  type SiteLayoutConfig,
} from './utils/cmsValidation';
import { getServiceBySlug } from './utils/contact';

const THEME_STORAGE_KEY = 'compumob_theme_v1';
const LOCALE_STORAGE_KEY = 'compumob_lang_v1';

type AppRouteState =
  | { view: 'home' }
  | { view: 'service'; slug: string }
  | { view: 'projects'; projectId?: string | null }
  | { view: 'admin' };

function parseStoredLocale(): Locale {
  if (typeof window === 'undefined') return 'ar';
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
    if (saved && SUPPORTED_LOCALES.some((l) => l.code === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'ar';
}

function parseHashRoute(): AppRouteState {
  if (typeof window === 'undefined') return { view: 'home' };
  const hash = window.location.hash;
  if (hash === '#/admin' || hash.startsWith('#/admin/')) {
    return { view: 'admin' };
  }
  if (hash.startsWith('#/service/')) {
    const slug = hash.replace('#/service/', '').trim();
    return getServiceBySlug(slug) ? { view: 'service', slug } : { view: 'home' };
  }
  if (hash === '#/projects' || hash.startsWith('#/projects/')) {
    const projectId = hash.startsWith('#/projects/')
      ? hash.replace('#/projects/', '').trim() || null
      : null;
    return { view: 'projects', projectId };
  }
  return { view: 'home' };
}

function AppContent() {
  const [locale, setLocale] = useState<Locale>(() => parseStoredLocale());
  const [route, setRoute] = useState<AppRouteState>(() => parseHashRoute());
  const [selectedSector, setSelectedSector] = useState<SectorId>('hotels');
  const [sectorFilterActive, setSectorFilterActive] = useState(false);
  const [preselectedContactService, setPreselectedContactService] = useState<
    string | undefined
  >(undefined);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  // Firebase Auth & CMS state
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [customProjects, setCustomProjects] = useState<CmsProjectRecord[]>([]);
  const [publicArticles, setPublicArticles] = useState<CmsArticleRecord[]>([]);
  const [layoutConfig, setLayoutConfig] = useState<SiteLayoutConfig>(
    DEFAULT_SITE_LAYOUT,
  );

  const isOwner = useMemo(() => isVerifiedAdminUser(authUser), [authUser]);

  const copy = UI_COPY[locale];
  const localeMeta = useMemo(
    () =>
      SUPPORTED_LOCALES.find((l) => l.code === locale) ?? SUPPORTED_LOCALES[0],
    [locale],
  );
  const localizedServices = useMemo(
    () => getLocalizedServices(locale),
    [locale],
  );

  // Subscribe to Firebase Authentication state
  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      if (!user) {
        if (active) {
          setIsAdmin(false);
          setAuthReady(true);
        }
        return;
      }
      if (isVerifiedAdminUser(user)) {
        if (active) {
          setIsAdmin(true);
          setAuthReady(true);
        }
        return;
      }
      setAuthReady(false);
      void checkIsAdminUser(user).then((allowed) => {
        if (active) {
          setIsAdmin(allowed);
          setAuthReady(true);
        }
      });
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // Load public CMS data (projects, articles, site layout config) from Firestore
  const refreshCmsData = useCallback(async () => {
    const [projectsRes, articlesRes, layoutRes] = await Promise.allSettled([
      fetchPublicProjects(),
      fetchPublicArticles(),
      fetchSiteLayoutConfig(),
    ]);
    if (projectsRes.status === 'fulfilled') {
      setCustomProjects(projectsRes.value);
    }
    if (articlesRes.status === 'fulfilled') {
      setPublicArticles(articlesRes.value);
    }
    if (layoutRes.status === 'fulfilled') {
      setLayoutConfig(layoutRes.value);
    }
  }, []);

  useEffect(() => {
    void refreshCmsData();
  }, [refreshCmsData]);

  // Sync admin-controlled background pattern & brand accent on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.bgPattern = layoutConfig.bgPattern;
    root.dataset.accent = layoutConfig.accentColor;
  }, [layoutConfig.bgPattern, layoutConfig.accentColor]);

  // Sync <html lang>, <html dir>, and <title> on locale changes
  useEffect(() => {
    const root = document.documentElement;
    root.lang = localeMeta.htmlLang;
    root.dir = localeMeta.dir;
    document.title = copy.documentTitle;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // ignore
    }
  }, [locale, localeMeta, copy.documentTitle]);

  // Sync Tailwind .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  // Listen to browser back/forward hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseHashRoute();
      setRoute(nextRoute);
      if (nextRoute.view !== 'home') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToElement = useCallback((sectionId: string) => {
    window.requestAnimationFrame(() => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId = 'top') => {
      setRoute({ view: 'home' });
      if (
        window.location.hash.startsWith('#/service/') ||
        window.location.hash.startsWith('#/projects') ||
        window.location.hash.startsWith('#/admin')
      ) {
        window.history.pushState(null, '', '#top');
      }
      scrollToElement(sectionId);
    },
    [scrollToElement],
  );

  const handleSelectService = useCallback((slug: string) => {
    if (!getServiceBySlug(slug)) return;
    setRoute({ view: 'service', slug });
    window.history.pushState(null, '', `#/service/${slug}`);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleOpenProjects = useCallback((projectId?: string) => {
    setRoute({ view: 'projects', projectId: projectId ?? null });
    window.history.pushState(
      null,
      '',
      projectId ? `#/projects/${projectId}` : '#/projects',
    );
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleOpenAdmin = useCallback(() => {
    setRoute({ view: 'admin' });
    window.history.pushState(null, '', '#/admin');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleRequestConsultation = useCallback(
    (serviceTitle?: string) => {
      if (serviceTitle) {
        setPreselectedContactService(serviceTitle);
      }
      if (route.view === 'admin') {
        setRoute({ view: 'home' });
        window.history.pushState(null, '', '#contact');
      }
      scrollToElement('contact');
    },
    [route.view, scrollToElement],
  );

  const handleSelectSector = useCallback((sectorId: SectorId) => {
    setSelectedSector(sectorId);
    setSectorFilterActive(true);
  }, []);

  const activeService =
    route.view === 'service'
      ? getLocalizedServiceBySlug(locale, route.slug)
      : undefined;

  const activeSectorObj = copy.sectorsSection.sectors.find(
    (s) => s.id === selectedSector,
  );
  const highlightedSlugs = sectorFilterActive
    ? getLocalizedServicesForSector(locale, selectedSector).map((s) => s.slug)
    : undefined;

  const renderHomeSection = (sectionId: HomeSectionId): ReactNode => {
    if (
      sectionId !== 'hero' &&
      layoutConfig.hiddenSections.includes(sectionId)
    ) {
      return null;
    }

    switch (sectionId) {
      case 'hero':
        return (
          <HeroSection
            key="hero"
            isDark={isDark}
            locale={locale}
            copy={copy}
            services={localizedServices}
            headlineOverride={
              locale === 'ar' ? layoutConfig.heroHeadlineOverride : undefined
            }
            subtitleOverride={
              locale === 'ar' ? layoutConfig.heroSubtitleOverride : undefined
            }
            onRequestConsultation={() => handleRequestConsultation()}
            onExploreServices={() => scrollToElement('services')}
            onSelectService={handleSelectService}
          />
        );
      case 'services':
        return (
          <ServicesGrid
            key="services"
            locale={locale}
            copy={copy}
            services={localizedServices}
            onSelectService={handleSelectService}
            highlightedSlugs={highlightedSlugs}
            activeSectorLabel={activeSectorObj?.name ?? null}
            onClearSectorFilter={() => setSectorFilterActive(false)}
          />
        );
      case 'whyProcess':
        return <WhyAndProcessSection key="whyProcess" copy={copy} />;
      case 'sectors':
        return (
          <SectorsSection
            key="sectors"
            locale={locale}
            copy={copy}
            selectedSector={selectedSector}
            onSelectSector={handleSelectSector}
            onOpenService={handleSelectService}
          />
        );
      case 'portfolio':
        return (
          <PortfolioPreviewSection
            key="portfolio"
            locale={locale}
            customProjects={customProjects}
            portfolioDisplayMode={layoutConfig.portfolioDisplayMode}
            onOpenProjects={handleOpenProjects}
          />
        );
      case 'articles':
        return (
          <ArticlesSection
            key="articles"
            locale={locale}
            articles={publicArticles}
          />
        );
      case 'reviews':
        return <GoogleReviewsSection key="reviews" locale={locale} />;
      case 'location':
        return <LocationMapSection key="location" locale={locale} copy={copy} />;
      case 'faq':
        return (
          <section
            key="faq"
            id="faq"
            className="scroll-mt-20 py-12 sm:py-16 lg:py-24 tech-bg-surface border-b border-slate-200 dark:border-slate-800"
          >
            <ScrollReveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="space-y-3 mb-8 sm:mb-10">
                <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                  {copy.faqSection.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                  {copy.faqSection.heading}
                </h2>
              </div>
              <FaqAccordion
                items={copy.faqSection.items}
                idPrefix={`home-faq-${locale}`}
              />
            </ScrollReveal>
          </section>
        );
      case 'contact':
        return (
          <ContactSection
            key="contact"
            locale={locale}
            copy={copy}
            services={localizedServices}
            preselectedService={preselectedContactService}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        {layoutConfig.announcementText.trim() && route.view !== 'admin' && (
          <div className="bg-[#0052cc] text-white text-xs sm:text-sm font-semibold text-center px-4 py-2">
            {layoutConfig.announcementText}
          </div>
        )}

        <Header
          isDark={isDark}
          locale={locale}
          copy={copy}
          activeRoute={
            activeService
              ? 'service'
              : route.view === 'projects'
                ? 'projects'
                : route.view === 'admin'
                  ? 'admin'
                  : 'home'
          }
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onChangeLocale={setLocale}
          onNavigateHome={handleNavigateHome}
          onOpenProjects={() => handleOpenProjects()}
          onRequestConsultation={() =>
            handleRequestConsultation(activeService?.title)
          }
        />

        <main className="flex-1">
          {route.view === 'admin' ? (
            <AdminDashboard
              authReady={authReady}
              authUser={authUser}
              isAdmin={isAdmin}
              isOwner={isOwner}
              layoutConfig={layoutConfig}
              onLayoutSaved={setLayoutConfig}
              onDataChanged={refreshCmsData}
              onBackHome={() => handleNavigateHome('top')}
              onOpenProjects={() => handleOpenProjects()}
            />
          ) : activeService ? (
            <>
              <ServiceDetailPage
                locale={locale}
                copy={copy}
                service={activeService}
                allServices={localizedServices}
                onBackHome={() => handleNavigateHome('services')}
                onSelectService={handleSelectService}
                onRequestServiceConsultation={(title) =>
                  handleRequestConsultation(title)
                }
              />
              <ContactSection
                locale={locale}
                copy={copy}
                services={localizedServices}
                preselectedService={preselectedContactService}
              />
            </>
          ) : route.view === 'projects' ? (
            <>
              <ProjectsPage
                locale={locale}
                services={localizedServices}
                initialProjectId={route.projectId}
                customProjects={customProjects}
                portfolioDisplayMode={layoutConfig.portfolioDisplayMode}
                onBackHome={() => handleNavigateHome('top')}
                onOpenAdmin={handleOpenAdmin}
                onRequestConsultation={handleRequestConsultation}
              />
              <ContactSection
                locale={locale}
                copy={copy}
                services={localizedServices}
                preselectedService={preselectedContactService}
              />
            </>
          ) : (
            <>{layoutConfig.sectionOrder.map((id) => renderHomeSection(id))}</>
          )}
        </main>

        <Footer
          locale={locale}
          copy={copy}
          services={localizedServices}
          onNavigateHome={handleNavigateHome}
          onOpenProjects={() => handleOpenProjects()}
          onOpenAdmin={handleOpenAdmin}
          onSelectService={handleSelectService}
        />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
      <Analytics />
    </ErrorBoundary>
  );
}
