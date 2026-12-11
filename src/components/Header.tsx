import { useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '../data/services';
import { PORTFOLIO_UI } from '../data/projects';
import { SUPPORTED_LOCALES, type Locale, type UiCopy } from '../i18n/types';
import { PRECISION_EASE, ScrollProgressBar } from './MotionPrimitives';

interface HeaderProps {
  isDark: boolean;
  locale: Locale;
  copy: UiCopy;
  activeRoute: 'home' | 'service' | 'projects' | 'admin';
  onToggleTheme: () => void;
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
  onToggleTheme,
  onChangeLocale,
  onNavigateHome,
  onOpenProjects,
  onRequestConsultation,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const estimatorNavLabels: Record<Locale, string> = {
    ar: 'حاسبة التكلفة',
    en: 'Cost Estimator',
    de: 'Kostenrechner',
    fr: 'Estimateur',
    ru: 'Калькулятор',
  };

  const navItems: {
    id: string;
    label: string;
    href: string;
    isProjects?: boolean;
  }[] = [
    { id: 'top', label: copy.nav.home, href: '#top' },
    { id: 'services', label: copy.nav.services, href: '#services' },
    { id: 'estimator', label: estimatorNavLabels[locale], href: '#estimator' },
    {
      id: 'projects',
      label: PORTFOLIO_UI[locale].navLabel,
      href: '#/projects',
      isProjects: true,
    },
    { id: 'location', label: copy.nav.location, href: '#location' },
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

  const themeToggleLabel = isDark
    ? copy.footer.switchToLight
    : copy.footer.switchToDark;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/90 bg-white/[0.98] dark:bg-slate-950/[0.98]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2.5 sm:gap-4 lg:gap-6">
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
            width={180}
            height={100}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className={`h-10 sm:h-12 w-auto object-contain transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] ${
              isDark ? 'mix-blend-lighten' : 'mix-blend-multiply'
            }`}
          />
        </a>

        {/* Zone 2: Clean single-line text navigation links with sliding hover underline */}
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
                className={`group/nav relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xs ${
                  isCurrent
                    ? 'text-slate-950 dark:text-white font-semibold'
                    : 'hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#0052cc] dark:bg-blue-400 origin-center transition-transform duration-200 ease-out ${
                    isCurrent
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover/nav:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Language Switcher + Primary Action + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Dark / Light Mode Toggle with Smooth Icon Rotation */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={onToggleTheme}
            data-testid="header-theme-toggle"
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700/90 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-blue-400/70 dark:hover:border-blue-500/60 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <motion.span
              key={isDark ? 'sun' : 'moon'}
              initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: PRECISION_EASE }}
              className="inline-flex items-center justify-center"
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px] text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-[18px] h-[18px] text-[#0052cc]" aria-hidden="true" />
              )}
            </motion.span>
          </motion.button>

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
              className="appearance-none h-10 rounded-lg border border-slate-200 dark:border-slate-700/90 bg-slate-50 dark:bg-slate-900 ps-8 pe-2.5 sm:pe-3 text-xs font-bold text-slate-800 dark:text-slate-100 hover:border-blue-400/70 dark:hover:border-blue-500/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 max-w-[106px] sm:max-w-none truncate"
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
            className="cta-sheen hidden sm:inline-flex items-center justify-center px-4 xl:px-5 h-10 text-xs xl:text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-lg shadow-sm shadow-blue-600/15 hover:shadow-md hover:shadow-blue-600/25 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-slate-950"
          >
            {copy.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700/90 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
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
            className="lg:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-lg"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-1 px-4 py-4"
            >
              {navItems.map((item) => {
                const isCurrent =
                  (activeRoute === 'home' && item.id === 'top') ||
                  (activeRoute === 'projects' && item.isProjects);
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item);
                    }}
                    className={`px-3.5 py-3 rounded-lg text-base font-medium transition-colors ${
                      isCurrent
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-[#0052cc] dark:text-blue-400 font-semibold'
                        : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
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
