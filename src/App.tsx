/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react';
import { Analytics } from '@vercel/analytics/react';
import type { User } from 'firebase/auth';
import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/ContactSection';
import { CostEstimatorSection } from './components/CostEstimatorSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import {
  BuiltInSectionEnhancer,
  FreestyleSectionView,
} from './components/FreestyleSectionView';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationMapSection } from './components/LocationMapSection';
import { FloatingContactWidget } from './components/FloatingContactWidget';
import {
  CursorGlowField,
  ScrollReveal,
  ScrollToTopRing,
} from './components/MotionPrimitives';
import { PortfolioPreviewSection } from './components/PortfolioPreviewSection';
import { ServicesGrid } from './components/ServicesGrid';
import { SiteBackgroundEngine } from './components/SiteBackgroundEngine';
import { SocialQrHubPage } from './components/SocialQrHubPage';
import type { SectorId } from './data/services';
import {
  getLocalizedServiceBySlug,
  getLocalizedServices,
  getLocalizedServicesForSector,
} from './i18n/servicesContent';
import { SUPPORTED_LOCALES, type Locale } from './i18n/types';
import { UI_COPY } from './i18n/uiCopy';

function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>,
) {
  return lazy(async () => {
    try {
      return await importer();
    } catch (firstError) {
      // Retry once after a brief delay (recovers from transient Vite dep re-optimization or network hiccup)
      await new Promise((resolve) => window.setTimeout(resolve, 350));
      try {
        return await importer();
      } catch {
        throw firstError;
      }
    }
  });
}

const AdminDashboard = lazyWithRetry(() =>
  import('./components/AdminDashboard').then((m) => ({
    default: m.AdminDashboard,
  })),
);
const ArticlesSection = lazyWithRetry(() =>
  import('./components/ArticlesSection').then((m) => ({
    default: m.ArticlesSection,
  })),
);
const FaqAccordion = lazyWithRetry(() =>
  import('./components/FaqAccordion').then((m) => ({
    default: m.FaqAccordion,
  })),
);
const ProjectsPage = lazyWithRetry(() =>
  import('./components/ProjectsPage').then((m) => ({
    default: m.ProjectsPage,
  })),
);
const SectorsSection = lazyWithRetry(() =>
  import('./components/SectorsSection').then((m) => ({
    default: m.SectorsSection,
  })),
);
const ServiceDetailPage = lazyWithRetry(() =>
  import('./components/ServiceDetailPage').then((m) => ({
    default: m.ServiceDetailPage,
  })),
);
const WhyAndProcessSection = lazyWithRetry(() =>
  import('./components/WhyAndProcessSection').then((m) => ({
    default: m.WhyAndProcessSection,
  })),
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-[55vh] flex items-center justify-center">
      <div
        className="w-8 h-8 rounded-full border-2 border-slate-200 dark:border-slate-800 border-t-[#0052cc] animate-spin"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
import {
  readCachedPublicCms,
  writeCachedPublicCms,
} from './utils/cmsCache';
import {
  DEFAULT_SITE_LAYOUT,
  type CmsArticleRecord,
  type CmsProjectRecord,
  type HomeSectionId,
  type SiteLayoutConfig,
} from './utils/cmsValidation';
import { getServiceBySlug } from './utils/contact';
import {
  DEFAULT_ESTIMATOR_CONFIG,
  type CostEstimatorConfig,
} from './utils/costEstimator';
import {
  DEFAULT_HEADER_CONFIG,
  type HeaderConfig,
} from './utils/headerConfig';
import {
  DEFAULT_PAGE_SECTIONS_CONFIG,
  resolveEffectiveHiddenSections,
  resolveEffectiveSectionOrder,
  type BuiltInSectionOverride,
  type PageSectionsConfig,
} from './utils/pageSections';
import {
  DEFAULT_SOCIAL_HUB_CONFIG,
  isSocialHubHash,
  type SocialHubConfig,
} from './utils/socialHub';
import {
  detectInitialBrowserLocale,
  getBrowserDeviceLanguages,
  matchDeviceLocale,
  parseQueryLocale,
  readUserLocalePreference,
  saveUserLocalePreference,
} from './utils/localeDetection';

const THEME_STORAGE_KEY = 'compumob_theme_v1';

type AppRouteState =
  | { view: 'home' }
  | { view: 'service'; slug: string }
  | { view: 'projects'; projectId?: string | null }
  | { view: 'connect' }
  | { view: 'admin' };

function parseHashRoute(): AppRouteState {
  if (typeof window === 'undefined') return { view: 'home' };
  const hash = window.location.hash.split('?')[0];
  if (hash === '#/admin' || hash.startsWith('#/admin/')) {
    return { view: 'admin' };
  }
  if (isSocialHubHash(hash)) {
    return { view: 'connect' };
  }
  if (hash === '#mobile-accessories') {
    return { view: 'service', slug: 'mobile-accessories' };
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
  const [locale, setLocale] = useState<Locale>(() =>
    detectInitialBrowserLocale(),
  );
  const [route, setRoute] = useState<AppRouteState>(() => parseHashRoute());
  const [selectedSector, setSelectedSector] = useState<SectorId>('hotels');
  const [sectorFilterActive, setSectorFilterActive] = useState(false);
  const [preselectedContactService, setPreselectedContactService] = useState<
    string | undefined
  >(undefined);
  const [prefilledContactMessage, setPrefilledContactMessage] = useState<{
    text: string;
    nonce: number;
  } | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  // Firebase Auth & CMS state (Auth SDK only loads when visiting #/admin)
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [initialCmsCache] = useState(() => readCachedPublicCms());
  const [customProjects, setCustomProjects] = useState<CmsProjectRecord[]>(
    () => initialCmsCache?.projects ?? [],
  );
  const [publicArticles, setPublicArticles] = useState<CmsArticleRecord[]>(
    () => initialCmsCache?.articles ?? [],
  );
  const [layoutConfig, setLayoutConfig] = useState<SiteLayoutConfig>(
    () => initialCmsCache?.layout ?? DEFAULT_SITE_LAYOUT,
  );
  const [headerConfig, setHeaderConfig] = useState<HeaderConfig>(
    () => initialCmsCache?.headerConfig ?? DEFAULT_HEADER_CONFIG,
  );
  const [pageSectionsConfig, setPageSectionsConfig] =
    useState<PageSectionsConfig>(
      () => initialCmsCache?.pageSectionsConfig ?? DEFAULT_PAGE_SECTIONS_CONFIG,
    );
  const [estimatorConfig, setEstimatorConfig] = useState<CostEstimatorConfig>(
    () => initialCmsCache?.estimatorConfig ?? DEFAULT_ESTIMATOR_CONFIG,
  );
  const [socialHubConfig, setSocialHubConfig] = useState<SocialHubConfig>(
    () => initialCmsCache?.socialHubConfig ?? DEFAULT_SOCIAL_HUB_CONFIG,
  );
  const [previewLayout, setPreviewLayout] = useState<SiteLayoutConfig | null>(
    null,
  );
  const [previewHeader, setPreviewHeader] = useState<HeaderConfig | null>(null);

  const effectiveLayout =
    route.view === 'admin' && previewLayout ? previewLayout : layoutConfig;
  const effectiveHeader =
    route.view === 'admin' && previewHeader ? previewHeader : headerConfig;

  const baseCopy = UI_COPY[locale];
  const copy = useMemo(() => {
    const pick = (
      ov: BuiltInSectionOverride | undefined,
      field: 'eyebrow' | 'heading' | 'subtitle',
      fallback: string,
    ): string => {
      if (!ov) return fallback;
      const ar =
        field === 'eyebrow'
          ? ov.eyebrowAr
          : field === 'heading'
            ? ov.headingAr
            : ov.subtitleAr;
      const en =
        field === 'eyebrow'
          ? ov.eyebrowEn
          : field === 'heading'
            ? ov.headingEn
            : ov.subtitleEn;
      const chosen = locale === 'ar' ? ar.trim() : en.trim() || ar.trim();
      return chosen || fallback;
    };

    const ov = pageSectionsConfig.builtInOverrides;
    const hasAny =
      ov.whyProcess || ov.sectors || ov.location || ov.faq || ov.contact;
    if (!hasAny) return baseCopy;

    return {
      ...baseCopy,
      whySection: ov.whyProcess
        ? {
            ...baseCopy.whySection,
            eyebrow: pick(ov.whyProcess, 'eyebrow', baseCopy.whySection.eyebrow),
            heading: pick(ov.whyProcess, 'heading', baseCopy.whySection.heading),
            subtitle: pick(ov.whyProcess, 'subtitle', baseCopy.whySection.subtitle),
          }
        : baseCopy.whySection,
      sectorsSection: ov.sectors
        ? {
            ...baseCopy.sectorsSection,
            eyebrow: pick(ov.sectors, 'eyebrow', baseCopy.sectorsSection.eyebrow),
            heading: pick(ov.sectors, 'heading', baseCopy.sectorsSection.heading),
            subtitle: pick(ov.sectors, 'subtitle', baseCopy.sectorsSection.subtitle),
          }
        : baseCopy.sectorsSection,
      mapSection: ov.location
        ? {
            ...baseCopy.mapSection,
            eyebrow: pick(ov.location, 'eyebrow', baseCopy.mapSection.eyebrow),
            heading: pick(ov.location, 'heading', baseCopy.mapSection.heading),
            subtitle: pick(ov.location, 'subtitle', baseCopy.mapSection.subtitle),
          }
        : baseCopy.mapSection,
      faqSection: ov.faq
        ? {
            ...baseCopy.faqSection,
            eyebrow: pick(ov.faq, 'eyebrow', baseCopy.faqSection.eyebrow),
            heading: pick(ov.faq, 'heading', baseCopy.faqSection.heading),
          }
        : baseCopy.faqSection,
      contactSection: ov.contact
        ? {
            ...baseCopy.contactSection,
            eyebrow: pick(ov.contact, 'eyebrow', baseCopy.contactSection.eyebrow),
            heading: pick(ov.contact, 'heading', baseCopy.contactSection.heading),
            subtitle: pick(ov.contact, 'subtitle', baseCopy.contactSection.subtitle),
          }
        : baseCopy.contactSection,
    };
  }, [baseCopy, locale, pageSectionsConfig.builtInOverrides]);

  const localeMeta = useMemo(
    () =>
      SUPPORTED_LOCALES.find((l) => l.code === locale) ?? SUPPORTED_LOCALES[0],
    [locale],
  );
  const localizedServices = useMemo(
    () => getLocalizedServices(locale),
    [locale],
  );

  // Subscribe to Firebase Authentication only when visiting /admin
  useEffect(() => {
    if (route.view !== 'admin') return;
    let active = true;
    let unsubscribe: (() => void) | undefined;

    void Promise.all([import('firebase/auth'), import('./firebase')]).then(
      ([authMod, firebaseMod]) => {
        if (!active) return;
        unsubscribe = authMod.onAuthStateChanged(firebaseMod.auth, (user) => {
          if (!active) return;
          setAuthUser(user);
          const verifiedOwner = firebaseMod.isVerifiedAdminUser(user);
          setIsOwner(verifiedOwner);
          if (!user) {
            setIsAdmin(false);
            setAuthReady(true);
            return;
          }
          if (verifiedOwner) {
            setIsAdmin(true);
            setAuthReady(true);
            return;
          }
          setAuthReady(false);
          void firebaseMod.checkIsAdminUser(user).then((allowed) => {
            if (active) {
              setIsAdmin(allowed);
              setAuthReady(true);
            }
          });
        });
      },
    );

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [route.view]);

  // Load public CMS data asynchronously after initial render and update local SWR cache
  const refreshCmsData = useCallback(async () => {
    const publicCms = await import('./utils/publicCms');
    const [
      projectsRes,
      articlesRes,
      layoutRes,
      headerRes,
      pageSectionsRes,
      estimatorRes,
      socialHubRes,
    ] = await Promise.allSettled([
      publicCms.fetchPublicProjects(),
      publicCms.fetchPublicArticles(),
      publicCms.fetchSiteLayoutConfig(),
      publicCms.fetchHeaderConfig(),
      publicCms.fetchPageSectionsConfig(),
      publicCms.fetchCostEstimatorConfig(),
      publicCms.fetchSocialHubConfig(),
    ]);
    const existingCache = readCachedPublicCms();
    const nextProjects =
      projectsRes.status === 'fulfilled'
        ? projectsRes.value
        : (existingCache?.projects ?? []);
    const nextArticles =
      articlesRes.status === 'fulfilled'
        ? articlesRes.value
        : (existingCache?.articles ?? []);
    const nextLayout =
      layoutRes.status === 'fulfilled'
        ? layoutRes.value
        : (existingCache?.layout ?? DEFAULT_SITE_LAYOUT);
    const nextHeader =
      headerRes.status === 'fulfilled'
        ? headerRes.value
        : (existingCache?.headerConfig ?? DEFAULT_HEADER_CONFIG);
    const nextPageSections =
      pageSectionsRes.status === 'fulfilled'
        ? pageSectionsRes.value
        : (existingCache?.pageSectionsConfig ?? DEFAULT_PAGE_SECTIONS_CONFIG);
    const nextEstimator =
      estimatorRes.status === 'fulfilled'
        ? estimatorRes.value
        : (existingCache?.estimatorConfig ?? DEFAULT_ESTIMATOR_CONFIG);
    const nextSocialHub =
      socialHubRes.status === 'fulfilled'
        ? socialHubRes.value
        : (existingCache?.socialHubConfig ?? DEFAULT_SOCIAL_HUB_CONFIG);

    if (projectsRes.status === 'fulfilled') {
      setCustomProjects(nextProjects);
    }
    if (articlesRes.status === 'fulfilled') {
      setPublicArticles(nextArticles);
    }
    if (layoutRes.status === 'fulfilled') {
      setLayoutConfig(nextLayout);
    }
    if (headerRes.status === 'fulfilled') {
      setHeaderConfig(nextHeader);
    }
    if (pageSectionsRes.status === 'fulfilled') {
      setPageSectionsConfig(nextPageSections);
    }
    if (estimatorRes.status === 'fulfilled') {
      setEstimatorConfig(nextEstimator);
    }
    if (socialHubRes.status === 'fulfilled') {
      setSocialHubConfig(nextSocialHub);
    }

    if (
      projectsRes.status === 'fulfilled' ||
      articlesRes.status === 'fulfilled' ||
      layoutRes.status === 'fulfilled' ||
      headerRes.status === 'fulfilled' ||
      pageSectionsRes.status === 'fulfilled' ||
      estimatorRes.status === 'fulfilled' ||
      socialHubRes.status === 'fulfilled'
    ) {
      writeCachedPublicCms({
        projects: nextProjects,
        articles: nextArticles,
        layout: nextLayout,
        headerConfig: nextHeader,
        pageSectionsConfig: nextPageSections,
        estimatorConfig: nextEstimator,
        socialHubConfig: nextSocialHub,
      });
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void refreshCmsData();
    }, 50);
    return () => window.clearTimeout(timer);
  }, [refreshCmsData]);

  // Sync admin-controlled background pattern, overlay, intensity & brand accent on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.bgPattern = effectiveLayout.bgPattern;
    root.dataset.bgOverlay = effectiveLayout.bgOverlay;
    root.dataset.bgIntensity = effectiveLayout.bgIntensity;
    root.dataset.accent = effectiveLayout.accentColor;
  }, [
    effectiveLayout.bgPattern,
    effectiveLayout.bgOverlay,
    effectiveLayout.bgIntensity,
    effectiveLayout.accentColor,
  ]);

  // Sync <html lang>, <html dir>, and <title> on locale changes
  useEffect(() => {
    const root = document.documentElement;
    root.lang = localeMeta.htmlLang;
    root.dir = localeMeta.dir;
    document.title = copy.documentTitle;
  }, [locale, localeMeta, copy.documentTitle]);

  // Keep locale synced with OS/browser language changes unless the visitor manually selected a language
  useEffect(() => {
    const handleDeviceLanguageChange = () => {
      if (readUserLocalePreference()) return;
      if (parseQueryLocale(window.location.search, window.location.hash)) return;
      setLocale(matchDeviceLocale(getBrowserDeviceLanguages(), 'ar'));
    };
    window.addEventListener('languagechange', handleDeviceLanguageChange);
    return () => {
      window.removeEventListener('languagechange', handleDeviceLanguageChange);
    };
  }, []);

  // Persist language ONLY when the visitor explicitly switches it via the UI
  const handleChangeLocale = useCallback((nextLocale: Locale) => {
    setLocale(nextLocale);
    saveUserLocalePreference(nextLocale);
  }, []);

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
      if (sectionId === 'mobile-accessories') {
        setRoute({ view: 'service', slug: 'mobile-accessories' });
        window.history.pushState(null, '', '#/service/mobile-accessories');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }
      setRoute({ view: 'home' });
      if (
        window.location.hash.startsWith('#/service/') ||
        window.location.hash.startsWith('#/projects') ||
        window.location.hash.startsWith('#/admin') ||
        isSocialHubHash(window.location.hash)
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

  const handleOpenSocialHub = useCallback(() => {
    setRoute({ view: 'connect' });
    window.history.pushState(null, '', '#/connect');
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

  const handleBookFromEstimator = useCallback(
    (serviceSlug: 'cctv' | 'networking', summaryText: string) => {
      const target = localizedServices.find((s) => s.slug === serviceSlug);
      if (target) {
        setPreselectedContactService(target.title);
      }
      setPrefilledContactMessage({ text: summaryText, nonce: Date.now() });
      scrollToElement('contact');
    },
    [localizedServices, scrollToElement],
  );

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

  const effectiveSectionOrder = useMemo(
    () =>
      resolveEffectiveSectionOrder(
        pageSectionsConfig,
        layoutConfig.sectionOrder,
      ),
    [pageSectionsConfig, layoutConfig.sectionOrder],
  );

  const effectiveHiddenSections = useMemo<string[]>(
    () =>
      resolveEffectiveHiddenSections(
        pageSectionsConfig,
        layoutConfig.hiddenSections,
      ),
    [pageSectionsConfig, layoutConfig.hiddenSections],
  );

  const renderHomeSection = (sectionId: string): ReactNode => {
    if (
      sectionId !== 'hero' &&
      effectiveHiddenSections.includes(sectionId)
    ) {
      return null;
    }

    if (sectionId.startsWith('custom-')) {
      const customSec = pageSectionsConfig.customSections.find(
        (s) => s.id === sectionId,
      );
      if (!customSec) return null;
      return (
        <FreestyleSectionView
          key={customSec.id}
          section={customSec}
          locale={locale}
          copy={copy}
          onNavigateHome={handleNavigateHome}
          onOpenProjects={() => handleOpenProjects()}
          onOpenSocialHub={handleOpenSocialHub}
          onRequestConsultation={() => handleRequestConsultation()}
        />
      );
    }

    const builtInId = sectionId as HomeSectionId;
    const override = pageSectionsConfig.builtInOverrides[builtInId];
    const wrapBuiltIn = (node: ReactNode) => (
      <BuiltInSectionEnhancer
        key={builtInId}
        override={override}
        locale={locale}
      >
        {node}
      </BuiltInSectionEnhancer>
    );

    switch (builtInId) {
      case 'hero':
        return wrapBuiltIn(
          <HeroSection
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
            sectionOverride={override}
            onRequestConsultation={() => handleRequestConsultation()}
            onExploreServices={() => scrollToElement('services')}
            onSelectService={handleSelectService}
          />,
        );
      case 'services':
        return wrapBuiltIn(
          <ServicesGrid
            locale={locale}
            copy={copy}
            services={localizedServices}
            sectionOverride={override}
            serviceImageOverrides={pageSectionsConfig.serviceImageOverrides}
            onSelectService={handleSelectService}
            highlightedSlugs={highlightedSlugs}
            activeSectorLabel={activeSectorObj?.name ?? null}
            onClearSectorFilter={() => setSectorFilterActive(false)}
          />,
        );
      case 'mobileAccessories':
        return null;
      case 'estimator':
        return wrapBuiltIn(
          <CostEstimatorSection
            locale={locale}
            config={estimatorConfig}
            onBookWithEstimate={handleBookFromEstimator}
          />,
        );
      case 'whyProcess':
        return wrapBuiltIn(
          <Suspense fallback={null}>
            <WhyAndProcessSection copy={copy} />
          </Suspense>,
        );
      case 'sectors':
        return wrapBuiltIn(
          <Suspense fallback={null}>
            <SectorsSection
              locale={locale}
              copy={copy}
              selectedSector={selectedSector}
              onSelectSector={handleSelectSector}
              onOpenService={handleSelectService}
            />
          </Suspense>,
        );
      case 'portfolio':
        return wrapBuiltIn(
          <PortfolioPreviewSection
            locale={locale}
            customProjects={customProjects}
            portfolioDisplayMode={layoutConfig.portfolioDisplayMode}
            onOpenProjects={handleOpenProjects}
          />,
        );
      case 'articles':
        return publicArticles.length > 0
          ? wrapBuiltIn(
              <Suspense fallback={null}>
                <ArticlesSection locale={locale} articles={publicArticles} />
              </Suspense>,
            )
          : null;
      case 'reviews':
        return wrapBuiltIn(<GoogleReviewsSection locale={locale} />);
      case 'location':
        return wrapBuiltIn(<LocationMapSection locale={locale} copy={copy} />);
      case 'faq':
        return wrapBuiltIn(
          <section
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
              <Suspense fallback={null}>
                <FaqAccordion
                  items={copy.faqSection.items}
                  idPrefix={`home-faq-${locale}`}
                />
              </Suspense>
            </ScrollReveal>
          </section>,
        );
      case 'contact':
        return wrapBuiltIn(
          <ContactSection
            locale={locale}
            copy={copy}
            services={localizedServices}
            preselectedService={preselectedContactService}
            prefilledMessage={prefilledContactMessage}
          />,
        );
      default:
        return null;
    }
  };

  if (route.view === 'connect') {
    return (
      <MotionConfig reducedMotion="never">
        <div className="relative min-h-screen flex flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
          <SiteBackgroundEngine
            pattern={effectiveLayout.bgPattern}
            overlay={effectiveLayout.bgOverlay}
            intensity={effectiveLayout.bgIntensity}
            isDark={isDark}
          />
          <CursorGlowField />
          <div className="relative z-10 flex-1 flex flex-col">
            <SocialQrHubPage
              config={socialHubConfig}
              locale={locale}
              isDark={isDark}
              onToggleTheme={() => setIsDark((prev) => !prev)}
              onChangeLocale={handleChangeLocale}
              onNavigateHome={handleNavigateHome}
              onOpenProjects={() => handleOpenProjects()}
            />
          </div>
        </div>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="never">
      <div className="relative min-h-screen flex flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <SiteBackgroundEngine
          pattern={effectiveLayout.bgPattern}
          overlay={effectiveLayout.bgOverlay}
          intensity={effectiveLayout.bgIntensity}
          isDark={isDark}
        />
        <CursorGlowField />
        {layoutConfig.announcementText.trim() && route.view !== 'admin' && (
          <div className="relative z-20 bg-[#0052cc] text-white text-xs sm:text-sm font-semibold text-center px-4 py-2">
            {layoutConfig.announcementText}
          </div>
        )}

        <Header
          isDark={isDark}
          locale={locale}
          copy={copy}
          headerConfig={effectiveHeader}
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
          onChangeLocale={handleChangeLocale}
          onNavigateHome={handleNavigateHome}
          onOpenProjects={() => handleOpenProjects()}
          onOpenSocialHub={handleOpenSocialHub}
          onRequestConsultation={() =>
            handleRequestConsultation(activeService?.title)
          }
        />

        <main className="flex-1 relative z-10">
          {route.view === 'admin' ? (
            <Suspense fallback={<RouteLoadingFallback />}>
              <AdminDashboard
                authReady={authReady}
                authUser={authUser}
                isAdmin={isAdmin}
                isOwner={isOwner}
                isDark={isDark}
                layoutConfig={layoutConfig}
                headerConfig={headerConfig}
                pageSectionsConfig={pageSectionsConfig}
                estimatorConfig={estimatorConfig}
                socialHubConfig={socialHubConfig}
                onPreviewLayout={setPreviewLayout}
                onPreviewHeader={setPreviewHeader}
                onLayoutSaved={(nextLayout, syncedSections) => {
                  const nextSections = syncedSections ?? pageSectionsConfig;
                  setLayoutConfig(nextLayout);
                  if (syncedSections) {
                    setPageSectionsConfig(syncedSections);
                  }
                  setPreviewLayout(null);
                  writeCachedPublicCms({
                    layout: nextLayout,
                    headerConfig,
                    pageSectionsConfig: nextSections,
                    estimatorConfig,
                    socialHubConfig,
                    projects: customProjects,
                    articles: publicArticles,
                  });
                }}
                onHeaderConfigSaved={(next) => {
                  setHeaderConfig(next);
                  setPreviewHeader(null);
                  writeCachedPublicCms({
                    layout: layoutConfig,
                    headerConfig: next,
                    pageSectionsConfig,
                    estimatorConfig,
                    socialHubConfig,
                    projects: customProjects,
                    articles: publicArticles,
                  });
                }}
                onPageSectionsSaved={(nextSections, syncedLayout) => {
                  const nextLayout = syncedLayout ?? layoutConfig;
                  setPageSectionsConfig(nextSections);
                  if (syncedLayout) {
                    setLayoutConfig(syncedLayout);
                  }
                  writeCachedPublicCms({
                    layout: nextLayout,
                    headerConfig,
                    pageSectionsConfig: nextSections,
                    estimatorConfig,
                    socialHubConfig,
                    projects: customProjects,
                    articles: publicArticles,
                  });
                }}
                onEstimatorConfigSaved={(next) => {
                  setEstimatorConfig(next);
                  writeCachedPublicCms({
                    layout: layoutConfig,
                    headerConfig,
                    pageSectionsConfig,
                    estimatorConfig: next,
                    socialHubConfig,
                    projects: customProjects,
                    articles: publicArticles,
                  });
                }}
                onSocialHubSaved={(next) => {
                  setSocialHubConfig(next);
                  writeCachedPublicCms({
                    layout: layoutConfig,
                    headerConfig,
                    pageSectionsConfig,
                    estimatorConfig,
                    socialHubConfig: next,
                    projects: customProjects,
                    articles: publicArticles,
                  });
                }}
                onDataChanged={refreshCmsData}
                onBackHome={() => handleNavigateHome('top')}
                onOpenProjects={() => handleOpenProjects()}
                onOpenSocialHub={handleOpenSocialHub}
              />
            </Suspense>
          ) : activeService ? (
            <>
              <Suspense fallback={<RouteLoadingFallback />}>
                <ServiceDetailPage
                  locale={locale}
                  copy={copy}
                  service={activeService}
                  allServices={localizedServices}
                  serviceImageOverrides={pageSectionsConfig.serviceImageOverrides}
                  serviceGalleryOverrides={
                    pageSectionsConfig.serviceGalleryOverrides
                  }
                  mobileAccessoriesOverride={
                    pageSectionsConfig.builtInOverrides.mobileAccessories
                  }
                  onBackHome={() => handleNavigateHome('services')}
                  onSelectService={handleSelectService}
                  onRequestServiceConsultation={(title) =>
                    handleRequestConsultation(title)
                  }
                />
              </Suspense>
              <ContactSection
                locale={locale}
                copy={copy}
                services={localizedServices}
                preselectedService={preselectedContactService}
              />
            </>
          ) : route.view === 'projects' ? (
            <>
              <Suspense fallback={<RouteLoadingFallback />}>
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
              </Suspense>
              <ContactSection
                locale={locale}
                copy={copy}
                services={localizedServices}
                preselectedService={preselectedContactService}
              />
            </>
          ) : (
            <>{effectiveSectionOrder.map((id) => renderHomeSection(id))}</>
          )}
        </main>

        <div className="relative z-10">
          <Footer
            locale={locale}
            copy={copy}
            services={localizedServices}
            onNavigateHome={handleNavigateHome}
            onOpenProjects={() => handleOpenProjects()}
            onOpenSocialHub={handleOpenSocialHub}
            onOpenAdmin={handleOpenAdmin}
            onSelectService={handleSelectService}
          />
        </div>

        <ScrollToTopRing
          isRtl={locale === 'ar'}
          label={
            (
              {
                ar: 'العودة للأعلى',
                en: 'Back to top',
                de: 'Nach oben',
                fr: 'Haut de page',
                ru: 'Наверх',
              } satisfies Record<Locale, string>
            )[locale]
          }
        />

        <FloatingContactWidget locale={locale} copy={copy} />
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
