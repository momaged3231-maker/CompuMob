import { useState } from 'react';
import {
  ExternalLink,
  EyeOff,
  Globe,
  Menu,
  Moon,
  Phone,
  QrCode,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS, CONTACT_PHONES } from '../data/services';
import { PORTFOLIO_UI } from '../data/projects';
import { SUPPORTED_LOCALES, type Locale, type UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import {
  DEFAULT_HEADER_CONFIG,
  type HeaderConfig,
  type HeaderNavItem,
} from '../utils/headerConfig';
import { PRECISION_EASE, ScrollProgressBar } from './MotionPrimitives';

interface HeaderProps {
  isDark: boolean;
  locale: Locale;
  copy: UiCopy;
  activeRoute: 'home' | 'service' | 'projects' | 'admin';
  headerConfig?: HeaderConfig;
  onToggleTheme: () => void;
  onChangeLocale: (locale: Locale) => void;
  onNavigateHome: (sectionId?: string) => void;
  onOpenProjects: () => void;
  onOpenSocialHub: () => void;
  onRequestConsultation: () => void;
}

const BUILTIN_NAV_LABELS: Record<string, Record<Locale, string>> = {
  'mobile-accessories': {
    ar: 'إكسسوارات الموبايل',
    en: 'Mobile Accessories',
    de: 'Handyzubehör',
    fr: 'Accessoires Mobile',
    ru: 'Аксессуары',
    zh: '手机配件',
    ko: '모바일 액세서리',
    ja: 'スマホアクセサリー',
  },
  estimator: {
    ar: 'حاسبة التكلفة',
    en: 'Cost Estimator',
    de: 'Kostenrechner',
    fr: 'Estimateur',
    ru: 'Калькулятор',
    zh: '费用估算',
    ko: '비용 계산기',
    ja: '費用見積もり',
  },
  connect: {
    ar: 'بطاقة التواصل و QR',
    en: 'Social & QR Card',
    de: 'Kontakt- & QR-Karte',
    fr: 'Carte Contact & QR',
    ru: 'Визитка и QR',
    zh: '联系与二维码',
    ko: '연락처 및 QR',
    ja: '連絡先 & QR',
  },
  contact: {
    ar: 'تواصل معنا',
    en: 'Contact Us',
    de: 'Kontakt',
    fr: 'Contact',
    ru: 'Контакты',
    zh: '联系我们',
    ko: '문의하기',
    ja: 'お問い合わせ',
  },
  reviews: {
    ar: 'تقييمات العملاء',
    en: 'Reviews',
    de: 'Bewertungen',
    fr: 'Avis',
    ru: 'Отзывы',
    zh: '客户评价',
    ko: '고객 후기',
    ja: 'お客様の声',
  },
  articles: {
    ar: 'المقالات',
    en: 'Articles',
    de: 'Artikel',
    fr: 'Articles',
    ru: 'Статьи',
    zh: '技术文章',
    ko: '기술 가이드',
    ja: '記事・ガイド',
  },
  portfolio: {
    ar: 'أعمالنا',
    en: 'Portfolio',
    de: 'Projekte',
    fr: 'Projets',
    ru: 'Проекты',
    zh: '案例展示',
    ko: '시공 사례',
    ja: '施工事例',
  },
};

const QUICK_ACTION_LABELS: Record<
  Locale,
  { call: string; qrCard: string; hiddenPreview: string }
> = {
  ar: {
    call: 'اتصال مباشر',
    qrCard: 'بطاقة التواصل و QR',
    hiddenPreview: 'الهيدر مخفي حالياً عن الزوار (معاينة الإدارة فقط)',
  },
  en: {
    call: 'Direct Call',
    qrCard: 'Social & QR Card',
    hiddenPreview: 'Header is currently hidden for public visitors (Admin Preview)',
  },
  de: {
    call: 'Direktanruf',
    qrCard: 'Kontakt- & QR-Karte',
    hiddenPreview: 'Header ist für Besucher ausgeblendet (Admin-Vorschau)',
  },
  fr: {
    call: 'Appel direct',
    qrCard: 'Carte Contact & QR',
    hiddenPreview: 'En-tête masqué pour les visiteurs (Aperçu admin)',
  },
  ru: {
    call: 'Позвонить',
    qrCard: 'Визитка и QR-код',
    hiddenPreview: 'Шапка скрыта для посетителей (предпросмотр админа)',
  },
  zh: {
    call: '直接致电',
    qrCard: '联系与二维码',
    hiddenPreview: '顶部导航当前对访客隐藏（管理员预览）',
  },
  ko: {
    call: '전화 걸기',
    qrCard: '연락처 및 QR 카드',
    hiddenPreview: '헤더가 현재 방문자에게 숨겨져 있습니다 (관리자 미리보기)',
  },
  ja: {
    call: '電話をかける',
    qrCard: '連絡先 & QRカード',
    hiddenPreview: 'ヘッダーは現在非表示です（管理者プレビュー）',
  },
};

function resolveNavLabel(
  item: HeaderNavItem,
  locale: Locale,
  copy: UiCopy,
): string {
  if (locale === 'ar' && item.labelAr.trim()) return item.labelAr.trim();
  if (locale !== 'ar' && item.labelEn.trim()) return item.labelEn.trim();
  // Fall back to custom label if only one language was entered
  if (item.labelAr.trim() && locale === 'ar') return item.labelAr.trim();

  if (item.targetType === 'projects' || item.id === 'projects') {
    return PORTFOLIO_UI[locale].navLabel;
  }
  if (item.targetType === 'connect' || item.id === 'connect') {
    return BUILTIN_NAV_LABELS.connect[locale];
  }
  if (item.targetType === 'section') {
    switch (item.targetValue) {
      case 'top':
        return copy.nav.home;
      case 'services':
        return copy.nav.services;
      case 'location':
        return copy.nav.location;
      case 'faq':
        return copy.nav.faq;
      default:
        if (BUILTIN_NAV_LABELS[item.targetValue]) {
          return BUILTIN_NAV_LABELS[item.targetValue][locale];
        }
    }
  }
  return item.labelAr.trim() || item.labelEn.trim() || item.targetValue || item.id;
}

function resolveNavHref(item: HeaderNavItem): string {
  if (item.targetType === 'projects') return '#/projects';
  if (item.targetType === 'connect') return '#/connect';
  if (item.targetType === 'external') return item.targetValue || '#top';
  return `#${item.targetValue || 'top'}`;
}

export function Header({
  isDark,
  locale,
  copy,
  activeRoute,
  headerConfig = DEFAULT_HEADER_CONFIG,
  onToggleTheme,
  onChangeLocale,
  onNavigateHome,
  onOpenProjects,
  onOpenSocialHub,
  onRequestConsultation,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If hidden by admin: completely hide on public pages, show faded admin preview notice on #/admin
  if (!headerConfig.visible && activeRoute !== 'admin') {
    return null;
  }

  const activeNavItems = headerConfig.navItems.filter(
    (item) =>
      item.enabled &&
      (item.targetType !== 'external' || item.targetValue.trim().length > 0),
  );

  const isTinted = headerConfig.surfaceStyle === 'tinted';
  const isFloating = headerConfig.surfaceStyle === 'floating';
  const isGlass = headerConfig.surfaceStyle === 'glass';

  const handleNavClick = (item: HeaderNavItem) => {
    setMobileMenuOpen(false);
    if (item.targetType === 'projects') {
      onOpenProjects();
      return;
    }
    if (item.targetType === 'connect') {
      onOpenSocialHub();
      return;
    }
    if (item.targetType === 'external') {
      if (!item.targetValue) return;
      if (item.openInNewTab) {
        window.open(item.targetValue, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = item.targetValue;
      }
      return;
    }
    onNavigateHome(item.targetValue || 'top');
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    switch (headerConfig.ctaTarget) {
      case 'estimator':
        onNavigateHome('estimator');
        return;
      case 'connect':
        onOpenSocialHub();
        return;
      case 'whatsapp': {
        const waUrl = buildWhatsAppUrl(
          CONTACT_PHONES[0].international,
          copy.contactSection.quickWhatsAppPrefill,
        );
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      case 'contact':
      default:
        onRequestConsultation();
    }
  };

  const ctaLabel =
    locale === 'ar'
      ? headerConfig.ctaLabelAr.trim() || copy.nav.cta
      : headerConfig.ctaLabelEn.trim() || copy.nav.cta;

  const themeToggleLabel = isDark
    ? copy.footer.switchToLight
    : copy.footer.switchToDark;

  const quickLabels = QUICK_ACTION_LABELS[locale];

  const heightClass =
    headerConfig.heightPreset === 'compact'
      ? 'h-14 sm:h-[58px]'
      : headerConfig.heightPreset === 'spacious'
        ? 'h-[72px] sm:h-20'
        : 'h-16 sm:h-[72px]';

  const logoHeightClass =
    headerConfig.logoSize === 'sm'
      ? 'h-10 sm:h-11'
      : headerConfig.logoSize === 'lg'
        ? 'h-14 sm:h-16'
        : 'h-12 sm:h-14';

  const navAlignmentClass =
    headerConfig.navAlignment === 'start'
      ? 'justify-start me-auto'
      : headerConfig.navAlignment === 'end'
        ? 'justify-end ms-auto'
        : 'justify-center';

  const headerPositionClass = headerConfig.sticky ? 'sticky top-0' : 'relative';

  const surfaceContainerClass = isFloating
    ? 'max-w-7xl mx-auto px-3 sm:px-5 pt-2.5'
    : '';

  const surfaceBarClass = isTinted
    ? 'bg-[#0052cc] text-white border-b border-blue-500/35 shadow-md shadow-blue-950/15'
    : isGlass
      ? 'border-b border-slate-200/70 dark:border-slate-800/80 bg-white/75 dark:bg-slate-950/75 backdrop-blur-xl'
      : isFloating
        ? 'rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl shadow-lg shadow-slate-900/5 dark:shadow-black/30'
        : 'border-b border-slate-200/80 dark:border-slate-800/90 bg-white/[0.98] dark:bg-slate-950/[0.98]';

  const controlButtonClass = isTinted
    ? 'border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-white/40'
    : 'border-slate-200 dark:border-slate-700/90 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-blue-400/70 dark:hover:border-blue-500/60';

  const ctaButtonClass = (() => {
    const shape = headerConfig.ctaStyle === 'pill' ? 'rounded-full' : 'rounded-lg';
    if (headerConfig.ctaStyle === 'outline') {
      return isTinted
        ? `${shape} border-2 border-white/80 text-white hover:bg-white hover:text-[#0052cc]`
        : `${shape} border-2 border-[#0052cc] text-[#0052cc] dark:text-blue-400 dark:border-blue-400 hover:bg-[#0052cc] hover:text-white dark:hover:bg-blue-500 dark:hover:text-white`;
    }
    return isTinted
      ? `${shape} bg-white text-[#0052cc] hover:bg-blue-50 shadow-sm`
      : `cta-sheen ${shape} text-white bg-[#0052cc] hover:bg-[#003d99] shadow-sm shadow-blue-600/15 hover:shadow-md hover:shadow-blue-600/25`;
  })();

  const useDarkLogo = isDark || isTinted;

  return (
    <header
      data-testid="site-header"
      data-header-surface={headerConfig.surfaceStyle}
      data-header-height={headerConfig.heightPreset}
      className={`${headerPositionClass} z-40 transition-all duration-200 ${
        !headerConfig.visible ? 'opacity-60 ring-2 ring-amber-400/80' : ''
      } ${surfaceContainerClass}`}
    >
      {!headerConfig.visible && activeRoute === 'admin' && (
        <div
          dir="rtl"
          className="bg-amber-500 text-slate-950 text-[11px] font-bold px-3 py-1 flex items-center justify-center gap-1.5"
        >
          <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{quickLabels.hiddenPreview}</span>
        </div>
      )}

      <div className={surfaceBarClass}>
        <div
          className={`max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 ${heightClass} flex items-center justify-between gap-2.5 sm:gap-4 lg:gap-6`}
        >
          {/* Zone 1: Brand Mark */}
          {(headerConfig.showLogo || headerConfig.showBrandText) && (
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigateHome('top');
              }}
              aria-label={`Compu Mob — ${copy.nav.home}`}
              className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
            >
              {headerConfig.showLogo && (
                <img
                  src={useDarkLogo ? BRAND_ASSETS.logoDark : BRAND_ASSETS.logoLight}
                  alt="Compu Mob — IT & Smart Security System Solutions"
                  width={180}
                  height={100}
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className={`${logoHeightClass} w-auto object-contain transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] ${
                    useDarkLogo ? 'mix-blend-screen' : 'mix-blend-multiply'
                  }`}
                />
              )}
              {headerConfig.showBrandText && (
                <span
                  className={`${
                    headerConfig.showLogo ? 'hidden sm:inline' : 'inline'
                  } text-sm sm:text-base font-extrabold tracking-tight whitespace-nowrap ${
                    isTinted ? 'text-white' : 'text-slate-950 dark:text-white'
                  }`}
                >
                  Compu Mob
                </span>
              )}
            </a>
          )}

          {/* Zone 2: Editable, Reorderable Single-Line Navigation Links */}
          {activeNavItems.length > 0 && (
            <nav
              aria-label="Primary Navigation"
              className={`hidden lg:flex flex-1 items-center gap-4 xl:gap-6 text-sm font-medium ${navAlignmentClass} ${
                isTinted ? 'text-blue-100' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {activeNavItems.map((item) => {
                const label = resolveNavLabel(item, locale, copy);
                const href = resolveNavHref(item);
                const isCurrent =
                  (activeRoute === 'home' &&
                    item.targetType === 'section' &&
                    item.targetValue === 'top') ||
                  (activeRoute === 'projects' && item.targetType === 'projects');

                const linkStyleClass =
                  headerConfig.navLinkStyle === 'pill'
                    ? isCurrent
                      ? isTinted
                        ? 'px-3 py-1.5 rounded-full bg-white/20 text-white font-semibold'
                        : 'px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 text-[#0052cc] dark:text-blue-300 font-semibold'
                      : isTinted
                        ? 'px-3 py-1.5 rounded-full hover:bg-white/15 hover:text-white'
                        : 'px-3 py-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-950 dark:hover:text-white'
                    : isCurrent
                      ? isTinted
                        ? 'py-1.5 text-white font-semibold'
                        : 'py-1.5 text-slate-950 dark:text-white font-semibold'
                      : isTinted
                        ? 'py-1.5 hover:text-white'
                        : 'py-1.5 hover:text-slate-950 dark:hover:text-white';

                return (
                  <a
                    key={item.id}
                    href={href}
                    target={
                      item.targetType === 'external' && item.openInNewTab
                        ? '_blank'
                        : undefined
                    }
                    rel={
                      item.targetType === 'external' && item.openInNewTab
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    data-testid={`nav-link-${item.id}`}
                    onClick={(e) => {
                      if (item.targetType !== 'external') {
                        e.preventDefault();
                        handleNavClick(item);
                      } else {
                        setMobileMenuOpen(false);
                      }
                    }}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`group/nav relative inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xs ${linkStyleClass}`}
                  >
                    <span>{label}</span>
                    {item.targetType === 'external' && (
                      <ExternalLink
                        className="w-3 h-3 opacity-70"
                        aria-hidden="true"
                      />
                    )}
                    {headerConfig.navLinkStyle === 'underline' && (
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full origin-center transition-transform duration-200 ease-out ${
                          isTinted
                            ? 'bg-white'
                            : 'bg-[#0052cc] dark:bg-blue-400'
                        } ${
                          isCurrent
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover/nav:scale-x-100'
                        }`}
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          )}

          {/* Zone 3: Optional Shortcuts + Theme + Language + CTA + Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {headerConfig.showQuickCallButton && activeRoute !== 'admin' && (
              <a
                href={`tel:${CONTACT_PHONES[0].display}`}
                data-testid="header-quick-call"
                aria-label={`${quickLabels.call} ${CONTACT_PHONES[0].display}`}
                title={`${quickLabels.call} ${CONTACT_PHONES[0].display}`}
                className={`hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${controlButtonClass}`}
              >
                <Phone className="w-[17px] h-[17px]" aria-hidden="true" />
              </a>
            )}

            {headerConfig.showQrHubButton && activeRoute !== 'admin' && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSocialHub();
                }}
                data-testid="header-qr-hub-btn"
                aria-label={quickLabels.qrCard}
                title={quickLabels.qrCard}
                className={`hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${controlButtonClass}`}
              >
                <QrCode className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            )}

            {headerConfig.showThemeToggle && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={onToggleTheme}
                data-testid="header-theme-toggle"
                aria-label={themeToggleLabel}
                title={themeToggleLabel}
                className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${controlButtonClass}`}
              >
                <motion.span
                  key={isDark ? 'sun' : 'moon'}
                  initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, ease: PRECISION_EASE }}
                  className="inline-flex items-center justify-center"
                >
                  {isDark ? (
                    <Sun
                      className={`w-[18px] h-[18px] ${
                        isTinted ? 'text-amber-300' : 'text-amber-400'
                      }`}
                      aria-hidden="true"
                    />
                  ) : (
                    <Moon
                      className={`w-[18px] h-[18px] ${
                        isTinted ? 'text-white' : 'text-[#0052cc]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </motion.span>
              </motion.button>
            )}

            {headerConfig.showLanguageSwitcher && (() => {
              const currentLoc =
                SUPPORTED_LOCALES.find((l) => l.code === locale) ??
                SUPPORTED_LOCALES[0];
              return (
                <div
                  className={`relative inline-flex items-center gap-1.5 h-10 px-2.5 sm:px-3 rounded-lg border text-xs font-bold transition-colors focus-within:ring-2 focus-within:ring-blue-600 shrink-0 ${
                    isTinted
                      ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                      : 'border-slate-200 dark:border-slate-700/90 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-blue-400/70 dark:hover:border-blue-500/60'
                  }`}
                >
                  <Globe
                    className={`w-3.5 h-3.5 shrink-0 pointer-events-none ${
                      isTinted
                        ? 'text-blue-100'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="sm:hidden pointer-events-none whitespace-nowrap">
                    {currentLoc.shortLabel}
                  </span>
                  <span className="hidden sm:inline pointer-events-none whitespace-nowrap">
                    {currentLoc.shortLabel} · {currentLoc.nativeName}
                  </span>
                  <select
                    data-testid="language-switcher"
                    aria-label={copy.nav.languageLabel}
                    value={locale}
                    onChange={(e) => onChangeLocale(e.target.value as Locale)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-slate-900"
                  >
                    {SUPPORTED_LOCALES.map((loc) => (
                      <option key={loc.code} value={loc.code}>
                        {loc.shortLabel} · {loc.nativeName}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })()}

            {headerConfig.showCtaButton && activeRoute !== 'admin' && (
              <button
                type="button"
                onClick={handleCtaClick}
                data-testid="header-cta-btn"
                className={`hidden sm:inline-flex items-center justify-center px-4 xl:px-5 h-10 text-xs xl:text-sm font-semibold hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-slate-950 ${ctaButtonClass}`}
              >
                {ctaLabel}
              </button>
            )}

            {(activeNavItems.length > 0 ||
              headerConfig.showCtaButton ||
              headerConfig.showQuickCallButton ||
              headerConfig.showQrHubButton) && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
                className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${controlButtonClass}`}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            )}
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
              className={`lg:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-lg ${
                isFloating ? 'rounded-b-2xl' : ''
              }`}
            >
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col gap-1 px-4 py-4"
              >
                {activeNavItems.map((item) => {
                  const label = resolveNavLabel(item, locale, copy);
                  const href = resolveNavHref(item);
                  const isCurrent =
                    (activeRoute === 'home' &&
                      item.targetType === 'section' &&
                      item.targetValue === 'top') ||
                    (activeRoute === 'projects' && item.targetType === 'projects');

                  return (
                    <a
                      key={item.id}
                      href={href}
                      target={
                        item.targetType === 'external' && item.openInNewTab
                          ? '_blank'
                          : undefined
                      }
                      rel={
                        item.targetType === 'external' && item.openInNewTab
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      onClick={(e) => {
                        if (item.targetType !== 'external') {
                          e.preventDefault();
                          handleNavClick(item);
                        } else {
                          setMobileMenuOpen(false);
                        }
                      }}
                      className={`px-3.5 py-3 rounded-lg text-base font-medium transition-colors flex items-center justify-between ${
                        isCurrent
                          ? 'bg-blue-50 dark:bg-blue-950/60 text-[#0052cc] dark:text-blue-400 font-semibold'
                          : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900'
                      }`}
                    >
                      <span>{label}</span>
                      {item.targetType === 'external' && (
                        <ExternalLink className="w-4 h-4 opacity-60" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
                {(headerConfig.showCtaButton ||
                  headerConfig.showQuickCallButton ||
                  headerConfig.showQrHubButton) && (
                  <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
                    {(headerConfig.showQuickCallButton ||
                      headerConfig.showQrHubButton) && (
                      <div className="grid grid-cols-2 gap-2">
                        {headerConfig.showQuickCallButton && (
                          <a
                            href={`tel:${CONTACT_PHONES[0].display}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-100"
                          >
                            <Phone className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400" />
                            <span>{quickLabels.call}</span>
                          </a>
                        )}
                        {headerConfig.showQrHubButton && (
                          <button
                            type="button"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              onOpenSocialHub();
                            }}
                            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-100 cursor-pointer"
                          >
                            <QrCode className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400" />
                            <span>{quickLabels.qrCard}</span>
                          </button>
                        )}
                      </div>
                    )}
                    {headerConfig.showCtaButton && (
                      <button
                        type="button"
                        onClick={handleCtaClick}
                        className="w-full py-3 px-4 rounded-lg text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer"
                      >
                        {ctaLabel}
                      </button>
                    )}
                  </div>
                )}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Precision Scroll Depth Progress Indicator */}
        {headerConfig.showScrollProgress && (
          <ScrollProgressBar isRtl={locale === 'ar'} />
        )}
      </div>
    </header>
  );
}
