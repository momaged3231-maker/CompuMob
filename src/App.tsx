/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/ContactSection';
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
import {
  getLocalizedServiceBySlug,
  getLocalizedServices,
  getLocalizedServicesForSector,
} from './i18n/servicesContent';
import { SUPPORTED_LOCALES, type Locale } from './i18n/types';
import { UI_COPY } from './i18n/uiCopy';
import { getServiceBySlug } from './utils/contact';

const THEME_STORAGE_KEY = 'compumob_theme_v1';
const LOCALE_STORAGE_KEY = 'compumob_lang_v1';

type AppRouteState =
  | { view: 'home' }
  | { view: 'service'; slug: string }
  | { view: 'projects'; projectId?: string | null };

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

export default function App() {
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
        window.location.hash.startsWith('#/projects')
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

  const handleRequestConsultation = useCallback(
    (serviceTitle?: string) => {
      if (serviceTitle) {
        setPreselectedContactService(serviceTitle);
      }
      scrollToElement('contact');
    },
    [scrollToElement],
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Header
          isDark={isDark}
          locale={locale}
          copy={copy}
          activeRoute={
            activeService
              ? 'service'
              : route.view === 'projects'
                ? 'projects'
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
          {activeService ? (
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
          ) : route.view === 'projects' ? (
            <ProjectsPage
              locale={locale}
              services={localizedServices}
              initialProjectId={route.projectId}
              onBackHome={() => handleNavigateHome('top')}
              onRequestConsultation={handleRequestConsultation}
            />
          ) : (
            <>
              <HeroSection
                isDark={isDark}
                locale={locale}
                copy={copy}
                services={localizedServices}
                onRequestConsultation={() => handleRequestConsultation()}
                onExploreServices={() => scrollToElement('services')}
                onSelectService={handleSelectService}
              />

              <ServicesGrid
                locale={locale}
                copy={copy}
                services={localizedServices}
                onSelectService={handleSelectService}
                highlightedSlugs={highlightedSlugs}
                activeSectorLabel={activeSectorObj?.name ?? null}
                onClearSectorFilter={() => setSectorFilterActive(false)}
              />

              <WhyAndProcessSection copy={copy} />

              <SectorsSection
                locale={locale}
                copy={copy}
                selectedSector={selectedSector}
                onSelectSector={handleSelectSector}
                onOpenService={handleSelectService}
              />

              {/* Completed Projects & Photography Showcase Teaser */}
              <PortfolioPreviewSection
                locale={locale}
                onOpenProjects={handleOpenProjects}
              />

              {/* Verified Google Maps Customer Reviews */}
              <GoogleReviewsSection locale={locale} />

              {/* Interactive Google Maps Location & Directions in Dahab */}
              <LocationMapSection locale={locale} copy={copy} />

              {/* Home FAQ Section */}
              <section
                id="faq"
                className="scroll-mt-20 py-12 sm:py-16 lg:py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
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
            </>
          )}

          {/* Persistent Consultation Form & Direct WhatsApp Section */}
          <ContactSection
            locale={locale}
            copy={copy}
            services={localizedServices}
            preselectedService={preselectedContactService}
          />
        </main>

        <Footer
          locale={locale}
          copy={copy}
          services={localizedServices}
          onNavigateHome={handleNavigateHome}
          onOpenProjects={() => handleOpenProjects()}
          onSelectService={handleSelectService}
        />
      </div>
    </MotionConfig>
  );
}
