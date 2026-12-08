/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SectorsSection } from './components/SectorsSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServicesGrid } from './components/ServicesGrid';
import { WhyAndProcessSection } from './components/WhyAndProcessSection';
import { HOME_FAQS, SECTORS, type SectorId } from './data/services';
import { getServiceBySlug, getServicesForSector } from './utils/contact';

const THEME_STORAGE_KEY = 'compumob_theme_v1';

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
  const [activeServiceSlug, setActiveServiceSlug] = useState<string | null>(() =>
    parseHashServiceSlug(),
  );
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
    ? getServiceBySlug(activeServiceSlug)
    : undefined;

  const activeSectorObj = SECTORS.find((s) => s.id === selectedSector);
  const highlightedSlugs = sectorFilterActive
    ? getServicesForSector(selectedSector).map((s) => s.slug)
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        isDark={isDark}
        activeRoute={activeService ? 'service' : 'home'}
        onNavigateHome={handleNavigateHome}
        onRequestConsultation={() =>
          handleRequestConsultation(activeService?.title)
        }
      />

      <main className="flex-1">
        {activeService ? (
          <ServiceDetailPage
            service={activeService}
            onBackHome={() => handleNavigateHome('services')}
            onSelectService={handleSelectService}
            onRequestServiceConsultation={(title) =>
              handleRequestConsultation(title)
            }
          />
        ) : (
          <>
            <HeroSection
              onRequestConsultation={() => handleRequestConsultation()}
              onExploreServices={() => scrollToElement('services')}
              onSelectService={handleSelectService}
            />

            <ServicesGrid
              onSelectService={handleSelectService}
              highlightedSlugs={highlightedSlugs}
              activeSectorLabel={activeSectorObj?.name ?? null}
              onClearSectorFilter={() => setSectorFilterActive(false)}
            />

            <WhyAndProcessSection />

            <SectorsSection
              selectedSector={selectedSector}
              onSelectSector={handleSelectSector}
              onOpenService={handleSelectService}
            />

            {/* 6) Home FAQ Section */}
            <section
              id="faq"
              className="scroll-mt-20 py-16 lg:py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
            >
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="space-y-3 mb-10">
                  <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                    إجابات واضحة قبل التواصل
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                    الأسئلة الشائعة
                  </h2>
                </div>
                <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
              </div>
            </section>
          </>
        )}

        {/* 7) Persistent Consultation Form & Direct WhatsApp Section (available on Home and at bottom of every Service page) */}
        <ContactSection preselectedService={preselectedContactService} />
      </main>

      <Footer
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateHome={handleNavigateHome}
        onSelectService={handleSelectService}
      />
    </div>
  );
}
