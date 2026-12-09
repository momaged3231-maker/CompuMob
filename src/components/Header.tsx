import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '../data/services';
import { PORTFOLIO_UI } from '../data/projects';
import { SUPPORTED_LOCALES, type Locale, type UiCopy } from '../i18n/types';
import { PRECISION_EASE, ScrollProgressBar } from './MotionPrimitives';

interface HeaderProps {
  isDark: boolean;
  locale: Locale;
  copy: UiCopy;
  activeRoute: 'home' | 'service' | 'projects';
  onChangeLocale: (locale: Locale) => void;
  onNavigateHome: (sectionId?: string) => void;
  onOpenProjects: () => void;
  onRequestConsultation: () => void;
}

export function Header({
  isDark,
  locale,
  copy,
  activeRoute,
  onChangeLocale,
  onNavigateHome,
  onOpenProjects,
  onRequestConsultation,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    href: string;
    isProjects?: boolean;
  }[] = [
    { id: 'top', label: copy.nav.home, href: '#top' },
    { id: 'services', label: copy.nav.services, href: '#services' },
    {
      id: 'projects',
      label: PORTFOLIO_UI[locale].navLabel,
      href: '#/projects',
      isProjects: true,
    },
    { id: 'location', label: copy.nav.location, href: '#location' },
    { id: 'faq', label: copy.nav.faq, href: '#faq' },
  ];

  const handleNavClick = (item: (typeof navItems)[number]) => {
    setMobileMenuOpen(false);
    if (item.isProjects) {
      onOpenProjects();
      return;
    }
    onNavigateHome(item.id);
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onRequestConsultation();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/90 bg-white/95 dark:bg-black/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Single-element Brand Mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome('top');
          }}
          aria-label={`Compu Mob — ${copy.nav.home}`}
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
        >
          <img
            src={isDark ? BRAND_ASSETS.logoDark : BRAND_ASSETS.logoLight}
            alt="Compu Mob — IT & Smart Security System Solution"
            referrerPolicy="no-referrer"
            className="h-11 sm:h-[48px] w-auto object-contain"
          />
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {navItems.map((item) => {
            const isCurrent =
              (activeRoute === 'home' && item.id === 'top') ||
              (activeRoute === 'projects' && item.isProjects);
            return (
              <a
                key={item.id}
                href={item.href}
                data-testid={`nav-link-${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                aria-current={isCurrent ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xs ${
                  isCurrent
                    ? 'border-[#0052cc] text-slate-950 dark:text-white font-semibold'
                    : 'border-transparent hover:border-blue-600 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Compact 5-Language Switcher */}
          <div className="relative inline-flex items-center">
            <Globe
              className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 absolute start-2.5 pointer-events-none"
              aria-hidden="true"
            />
            <select
              data-testid="language-switcher"
              aria-label={copy.nav.languageLabel}
              value={locale}
              onChange={(e) => onChangeLocale(e.target.value as Locale)}
              className="appearance-none rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 ps-8 pe-3 py-2 text-xs font-bold text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {SUPPORTED_LOCALES.map((loc) => (
                <option key={loc.code} value={loc.code}>
                  {loc.shortLabel} · {loc.nativeName}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-xs xl:text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-black"
          >
            {copy.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: PRECISION_EASE }}
            className="lg:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-1 px-4 py-4"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  className="px-3 py-3 rounded-lg text-base font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handleCtaClick}
                  className="w-full py-3 px-4 rounded-lg text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer"
                >
                  {copy.nav.cta}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Precision Scroll Depth Progress Indicator */}
      <ScrollProgressBar isRtl={locale === 'ar'} />
    </header>
  );
}
