/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { AiAssistantHub } from './components/AiAssistantHub';
import { ContactSection } from './components/ContactSection';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationMapSection } from './components/LocationMapSection';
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

function parseHashServiceSlug(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (hash.startsWith('#/service/')) {
    const slug = hash.replace('#/service/', '').trim();
    return getServiceBySlug(slug) ? slug : null;
  }
  return null;
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => parseStoredLocale());
  const [activeServiceSlug, setActiveServiceSlug] = useState<string | null>(() =>
    parseHashServiceSlug(),
  );
  const [selectedSector, setSelectedSector] = useState<SectorId>('hotels');
  const [sectorFilterActive, setSectorFilterActive] = useState(false);
  const [preselectedContactService, setPreselectedContactService] = useState<
    string | undefined
  >(undefined);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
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

  // Google Maps Demo Key Quota Exceeded listener
  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  // Listen to browser back/forward hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const slug = parseHashServiceSlug();
      setActiveServiceSlug(slug);
      if (slug) {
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
      setActiveServiceSlug(null);
      if (window.location.hash.startsWith('#/service/')) {
        window.history.pushState(null, '', '#top');
      }
      scrollToElement(sectionId);
    },
    [scrollToElement],
  );

  const handleSelectService = useCallback((slug: string) => {
    if (!getServiceBySlug(slug)) return;
    setActiveServiceSlug(slug);
    window.history.pushState(null, '', `#/service/${slug}`);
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

  const activeService = activeServiceSlug
    ? getLocalizedServiceBySlug(locale, activeServiceSlug)
    : undefined;

  const activeSectorObj = copy.sectorsSection.sectors.find(
    (s) => s.id === selectedSector,
  );
  const highlightedSlugs = sectorFilterActive
    ? getLocalizedServicesForSector(locale, selectedSector).map((s) => s.slug)
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Google Maps Demo Key Quota Exceeded Banner */}
      {quotaExceeded && (
        <div
          role="alert"
          className="sticky top-0 z-50 bg-amber-50 border-b border-amber-300 text-amber-950 px-4 py-2.5 text-xs sm:text-sm"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <AlertTriangle
                className="w-4 h-4 text-amber-700 shrink-0"
                aria-hidden="true"
              />
              <p>
                Google Maps Platform demo key quota has been exceeded. To
                continue using interactive maps and routes without interruption,
                configure your own Cloud project API key:{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline hover:text-amber-800"
                >
                  Resolve Quota Exceeded Errors
                </a>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={() => setQuotaExceeded(false)}
              aria-label="Dismiss banner"
              className="p-1 rounded hover:bg-amber-200/70 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <Header
        isDark={isDark}
        locale={locale}
        copy={copy}
        activeRoute={activeService ? 'service' : 'home'}
        onChangeLocale={setLocale}
        onNavigateHome={handleNavigateHome}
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
        ) : (
          <>
            <HeroSection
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

            {/* Interactive Google Maps Location & Directions in Dahab */}
            <LocationMapSection locale={locale} copy={copy} />

            {/* AI Technical Consultant & Live Speech-to-Speech Translator */}
            <AiAssistantHub locale={locale} copy={copy} />

            {/* Home FAQ Section */}
            <section
              id="faq"
              className="scroll-mt-20 py-16 lg:py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
            >
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="space-y-3 mb-10">
                  <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                    {copy.faqSection.eyebrow}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                    {copy.faqSection.heading}
                  </h2>
                </div>
                <FaqAccordion
                  items={copy.faqSection.items}
                  idPrefix={`home-faq-${locale}`}
                />
              </div>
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
        isDark={isDark}
        copy={copy}
        services={localizedServices}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateHome={handleNavigateHome}
        onSelectService={handleSelectService}
      />
    </div>
  );
}
