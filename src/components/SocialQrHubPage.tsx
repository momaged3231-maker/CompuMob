import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FolderKanban,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  QrCode,
  Share2,
  Sun,
  UserPlus,
} from 'lucide-react';
import { COMPUMOB_MAPS_PROFILE } from '../data/googleReviews';
import { BRAND_ASSETS } from '../data/services';
import type { Locale } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import {
  generatePrintableQrCardDataUrl,
  generateQrDataUrl,
  generateQrSvgString,
  triggerBlobDownload,
  triggerDataUrlDownload,
} from '../utils/qrExport';
import {
  buildSocialHubShareUrl,
  buildVCardString,
  isValidSocialUrl,
  type SocialHubConfig,
} from '../utils/socialHub';
import {
  SOCIAL_PLATFORM_META,
  SocialPlatformIcon,
} from './SocialPlatformIcon';

interface SocialQrHubPageProps {
  config: SocialHubConfig;
  locale: Locale;
  isDark: boolean;
  onToggleTheme: () => void;
  onChangeLocale: (locale: Locale) => void;
  onNavigateHome: (sectionId?: string) => void;
  onOpenProjects: () => void;
}

export function SocialQrHubPage({
  config,
  locale,
  isDark,
  onToggleTheme,
  onChangeLocale,
  onNavigateHome,
  onOpenProjects,
}: SocialQrHubPageProps) {
  const isAr = locale === 'ar';
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloadingCard, setDownloadingCard] = useState(false);

  const shareUrl = useMemo(() => buildSocialHubShareUrl(config), [config]);

  const activePhones = useMemo(
    () => config.phones.filter((p) => p.enabled && p.display.trim().length > 0),
    [config.phones],
  );

  const activeSocials = useMemo(
    () =>
      config.socials.filter(
        (s) => s.enabled && s.url.trim().length > 0 && isValidSocialUrl(s.url),
      ),
    [config.socials],
  );

  useEffect(() => {
    let active = true;
    void generateQrDataUrl(shareUrl, config.qrColor, 640)
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [shareUrl, config.qrColor]);

  const markCopied = (key: string) => {
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  };

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      markCopied(key);
    } catch {
      markCopied(key);
    }
  };

  const handleNativeShare = async () => {
    const shareTitle = `${config.brandName} — ${isAr ? config.taglineAr : config.taglineEn}`;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: shareTitle,
          text: isAr ? config.bioAr : config.bioEn,
          url: shareUrl,
        });
        return;
      } catch {
        // user cancelled or unavailable -> fallback to clipboard copy
      }
    }
    await handleCopyText(shareUrl, 'share-url');
  };

  const handleDownloadVCard = () => {
    const vcf = buildVCardString(config, shareUrl);
    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    triggerBlobDownload(blob, 'Compu-Mob-Dahab.vcf');
    markCopied('vcard');
  };

  const handleDownloadQrPng = async () => {
    const hiRes = await generateQrDataUrl(shareUrl, config.qrColor, 1200);
    triggerDataUrlDownload(hiRes, 'Compu-Mob-QR.png');
  };

  const handleDownloadQrSvg = async () => {
    const svg = await generateQrSvgString(shareUrl, config.qrColor);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    triggerBlobDownload(blob, 'Compu-Mob-QR.svg');
  };

  const handleDownloadPrintableCard = async () => {
    setDownloadingCard(true);
    try {
      const cardUrl = await generatePrintableQrCardDataUrl(
        shareUrl,
        config,
        BRAND_ASSETS.logoDark,
      );
      triggerDataUrlDownload(cardUrl, 'Compu-Mob-QR-Card-Print.png');
    } finally {
      setDownloadingCard(false);
    }
  };

  const whatsappPrefill = isAr
    ? config.whatsappPrefillAr
    : config.whatsappPrefillEn;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      data-testid="social-qr-hub-page"
      className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    >
      {/* Compact Standalone Top Bar (<= 56px for mobile 15% cap) */}
      <header className="sticky top-0 z-30 h-14 border-b border-slate-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigateHome('top')}
            data-testid="qr-hub-back-home"
            className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 -ms-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isAr ? (
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{isAr ? 'الموقع الرئيسي' : 'Main Site'}</span>
          </button>

          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap shrink-0">
            {config.brandName}
            <span className="hidden sm:inline">
              {' '}
              · {isAr ? 'بطاقة التواصل' : 'Contact Hub'}
            </span>
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onChangeLocale(isAr ? 'en' : 'ar')}
              data-testid="qr-hub-lang-toggle"
              aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
              className="min-h-[40px] min-w-[40px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {isAr ? 'EN' : 'عربي'}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              data-testid="qr-hub-theme-toggle"
              aria-label={
                isDark
                  ? isAr
                    ? 'الوضع الفاتح'
                    : 'Light mode'
                  : isAr
                    ? 'الوضع الداكن'
                    : 'Dark mode'
              }
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#0052cc]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              data-testid="qr-hub-share-btn"
              aria-label={isAr ? 'مشاركة رابط البطاقة' : 'Share contact hub link'}
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {copiedKey === 'share-url' ? (
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <Share2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Responsive Canvas: Full 2-column executive layout on Desktop, Thumb-first on Mobile */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div
          className={`grid grid-cols-1 gap-6 lg:gap-8 items-start ${
            config.showQrCardOnPublicPage ? 'lg:grid-cols-12' : 'max-w-3xl mx-auto'
          }`}
        >
          {/* PRIMARY COLUMN: Brand Profile, Direct Phones & Social Channels */}
          <div
            className={
              config.showQrCardOnPublicPage
                ? 'lg:col-span-7 space-y-6'
                : 'space-y-6'
            }
          >
            {/* 1. Brand Identity Card */}
            <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-7 space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3.5 sm:gap-5">
                <div className="w-20 sm:w-28 h-16 sm:h-20 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 flex items-center justify-center p-2 sm:p-2.5 shrink-0">
                  <img
                    src={isDark ? BRAND_ASSETS.logoDark : BRAND_ASSETS.logoLight}
                    alt={config.brandName}
                    width={160}
                    height={90}
                    referrerPolicy="no-referrer"
                    className={`max-h-full w-auto object-contain ${
                      isDark ? 'mix-blend-lighten' : 'mix-blend-multiply'
                    }`}
                  />
                </div>
                <div className="space-y-1 min-w-0">
                  <h1 className="text-xl sm:text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                    {config.brandName}
                  </h1>
                  <p className="text-xs sm:text-base font-semibold text-[#0052cc] dark:text-blue-400 leading-snug">
                    {isAr ? config.taglineAr : config.taglineEn}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 pt-0.5">
                    <span>{isAr ? 'دهب، جنوب سيناء' : 'Dahab, South Sinai'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {isAr ? 'منذ 2006' : 'Since 2006'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-semibold text-amber-600 dark:text-amber-400">
                      {COMPUMOB_MAPS_PROFILE.rating.toFixed(1)} ★ Google
                    </span>
                  </div>
                </div>
              </div>

              {(isAr ? config.bioAr : config.bioEn) && (
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isAr ? config.bioAr : config.bioEn}
                </p>
              )}

              {/* Primary Action Row: Save Contact (vCard) + Copy Hub Link */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                {config.showVCardButton && (
                  <button
                    type="button"
                    onClick={handleDownloadVCard}
                    data-testid="qr-hub-save-vcard"
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === 'vcard' ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {isAr
                            ? 'تم تنزيل جهة الاتصال (.vcf)'
                            : 'Contact Downloaded (.vcf)'}
                        </span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {isAr
                            ? 'حفظ أرقامنا في هاتفك'
                            : 'Save Contact to Phone'}
                        </span>
                      </>
                    )}
                  </button>
                )}

                <div className="flex gap-2.5 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => void handleCopyText(shareUrl, 'copy-link')}
                    data-testid="qr-hub-copy-link"
                    className="flex-1 sm:flex-none min-h-[48px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === 'copy-link' ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        <span>{isAr ? 'تم نسخ الرابط' : 'Link Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{isAr ? 'نسخ الرابط' : 'Copy Link'}</span>
                      </>
                    )}
                  </button>

                  {config.showQrCardOnPublicPage && (
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById('qr-code-section')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                      data-testid="qr-hub-jump-qr"
                      className="lg:hidden min-h-[48px] inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{isAr ? 'كود QR' : 'QR Code'}</span>
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* 2. Direct Phone Numbers & WhatsApp Hub */}
            <section
              aria-labelledby="qr-phones-heading"
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden"
            >
              <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <h2
                  id="qr-phones-heading"
                  className="text-base font-bold text-slate-950 dark:text-white"
                >
                  {isAr ? 'أرقام التواصل المباشر والواتساب' : 'Direct Call & WhatsApp'}
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {activePhones.length} {isAr ? 'أرقام' : 'lines'}
                </span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {activePhones.map((phone) => {
                  const waUrl = buildWhatsAppUrl(
                    phone.international || phone.display,
                    whatsappPrefill,
                  );
                  const copyId = `phone-${phone.id}`;
                  return (
                    <div
                      key={phone.id}
                      data-testid={`qr-phone-row-${phone.id}`}
                      className="p-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {isAr ? phone.labelAr : phone.labelEn}
                        </p>
                        <p
                          dir="ltr"
                          className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white tabular-nums tracking-tight inline-block"
                        >
                          {phone.display}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {phone.enableCall && (
                          <a
                            href={`tel:${phone.display}`}
                            aria-label={`${isAr ? 'اتصال' : 'Call'} ${phone.display}`}
                            className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors whitespace-nowrap"
                          >
                            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{isAr ? 'اتصال' : 'Call'}</span>
                          </a>
                        )}

                        {phone.enableWhatsApp && (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${isAr ? 'واتساب' : 'WhatsApp'} ${phone.display}`}
                            className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors whitespace-nowrap"
                          >
                            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => void handleCopyText(phone.display, copyId)}
                          data-testid={`copy-${copyId}`}
                          aria-label={`${isAr ? 'نسخ الرقم' : 'Copy number'} ${phone.display}`}
                          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
                        >
                          {copiedKey === copyId ? (
                            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          ) : (
                            <Copy className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3. Social Media & Channels Directory */}
            <section
              aria-labelledby="qr-socials-heading"
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden"
            >
              <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <h2
                  id="qr-socials-heading"
                  className="text-base font-bold text-slate-950 dark:text-white"
                >
                  {isAr ? 'صفحاتنا على السوشيال ميديا' : 'Social Media & Official Links'}
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {activeSocials.length} {isAr ? 'قنوات' : 'channels'}
                </span>
              </div>

              {activeSocials.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  {isAr
                    ? 'يمكنك إضافة وتعديل روابط السوشيال ميديا من لوحة التحكم.'
                    : 'Add or update social links from the Admin Dashboard.'}
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {activeSocials.map((link) => {
                    const meta = SOCIAL_PLATFORM_META[link.platform];
                    const isMailOrTel =
                      link.url.startsWith('mailto:') || link.url.startsWith('tel:');
                    return (
                      <a
                        key={link.id}
                        href={link.url}
                        target={isMailOrTel ? undefined : '_blank'}
                        rel={isMailOrTel ? undefined : 'noopener noreferrer'}
                        data-testid={`qr-social-link-${link.id}`}
                        className="group min-h-[64px] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${meta.iconBgClass} ${meta.iconColorClass}`}
                          >
                            <SocialPlatformIcon platform={link.platform} className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                              {isAr ? link.titleAr : link.titleEn}
                            </p>
                            {link.handle && (
                              <p
                                dir="ltr"
                                className="text-xs text-slate-500 dark:text-slate-400 truncate inline-block"
                              >
                                {link.handle}
                              </p>
                            )}
                          </div>
                        </div>

                        <ExternalLink
                          className="w-4 h-4 text-slate-400 group-hover:text-[#0052cc] dark:group-hover:text-blue-400 transition-transform duration-150 group-hover:-translate-y-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}

                  {config.email.trim() && (
                    <a
                      href={`mailto:${config.email.trim()}`}
                      className="group min-h-[64px] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          <Mail className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            {isAr ? 'البريد الإلكتروني' : 'Email'}
                          </p>
                          <p
                            dir="ltr"
                            className="text-xs text-slate-500 dark:text-slate-400 truncate inline-block"
                          >
                            {config.email.trim()}
                          </p>
                        </div>
                      </div>
                      <ExternalLink
                        className="w-4 h-4 text-slate-400 group-hover:text-[#0052cc] dark:group-hover:text-blue-400 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              )}
            </section>

            {/* 4. Quick Site Actions */}
            {config.showQuickSiteActions && (
              <section
                aria-label={isAr ? 'روابط سريعة للموقع' : 'Quick Website Links'}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                <button
                  type="button"
                  onClick={() => onNavigateHome('top')}
                  className="min-h-[52px] px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc] dark:hover:border-blue-500 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Globe className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'الموقع الرئيسي' : 'Full Website'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateHome('estimator')}
                  className="min-h-[52px] px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc] dark:hover:border-blue-500 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calculator className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'حاسبة التكلفة' : 'Cost Estimator'}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenProjects}
                  className="min-h-[52px] px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc] dark:hover:border-blue-500 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FolderKanban className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'معرض أعمالنا' : 'Our Portfolio'}</span>
                </button>
              </section>
            )}
          </div>

          {/* SECONDARY COLUMN: Scannable QR Code Card & Location Info */}
          {config.showQrCardOnPublicPage && (
            <aside
              id="qr-code-section"
              className="lg:col-span-5 lg:sticky lg:top-20 scroll-mt-16 space-y-6"
            >
              {/* Scannable QR Card */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0">
                    <QrCode className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-950 dark:text-white">
                      {isAr ? 'كود QR لهذه الصفحة' : 'QR Code for This Page'}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {isAr
                        ? 'جاهز للمسح الفوري والطباعة على الكروت واللافتات'
                        : 'Ready to scan or print on business cards & flyers'}
                    </p>
                  </div>
                </div>

                {/* High-contrast white frame ensures instant scanning in dark mode too */}
                <div className="rounded-2xl bg-white p-5 border border-slate-200 flex flex-col items-center justify-center">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={
                        isAr
                          ? `رمز QR للتواصل مع ${config.brandName}`
                          : `QR Code for ${config.brandName}`
                      }
                      data-testid="qr-code-image"
                      width={260}
                      height={260}
                      className="w-56 h-56 sm:w-64 sm:h-64 object-contain"
                    />
                  ) : (
                    <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-xl bg-slate-100 animate-pulse" />
                  )}
                  <p className="mt-3 text-xs font-semibold text-slate-600 text-center">
                    {isAr
                      ? 'وجّه كاميرا الهاتف لفتح جميع الأرقام والسوشيال'
                      : 'Point any phone camera to open all contacts'}
                  </p>
                </div>

                {/* Download & Print Actions */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    disabled={downloadingCard}
                    onClick={() => void handleDownloadPrintableCard()}
                    data-testid="qr-download-print-card"
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-slate-950 hover:bg-slate-800 dark:bg-[#0052cc] dark:hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {downloadingCard
                        ? isAr
                          ? 'جاري تجهيز البطاقة...'
                          : 'Preparing Card...'
                        : isAr
                          ? 'تحميل بطاقة QR جاهزة للطباعة (PNG)'
                          : 'Download Print-Ready QR Card (PNG)'}
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => void handleDownloadQrPng()}
                      data-testid="qr-download-png"
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isAr ? 'كود PNG عالي الدقة' : 'HD QR PNG'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDownloadQrSvg()}
                      data-testid="qr-download-svg"
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isAr ? 'ملف SVG للطباعة' : 'Vector SVG'}</span>
                    </button>
                  </div>
                </div>

                {/* Direct Encoded URL Strip */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 px-3 py-2">
                    <code
                      dir="ltr"
                      className="flex-1 text-[11px] font-mono text-slate-600 dark:text-slate-300 truncate"
                    >
                      {shareUrl}
                    </code>
                    <button
                      type="button"
                      onClick={() => void handleCopyText(shareUrl, 'qr-url-box')}
                      aria-label={isAr ? 'نسخ الرابط' : 'Copy URL'}
                      className="text-xs font-bold text-[#0052cc] dark:text-blue-400 hover:underline cursor-pointer shrink-0"
                    >
                      {copiedKey === 'qr-url-box'
                        ? isAr
                          ? 'تم النسخ'
                          : 'Copied'
                        : isAr
                          ? 'نسخ'
                          : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Branch Location & Working Hours */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#0052cc] dark:text-blue-400 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {isAr ? 'عنوان المقر' : 'Branch Address'}
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? config.addressAr : config.addressEn}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#0052cc] dark:text-blue-400 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {isAr ? 'ساعات العمل' : 'Working Hours'}
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                      {isAr ? config.hoursAr : config.hoursEn}
                    </p>
                  </div>
                </div>

                <a
                  href={COMPUMOB_MAPS_PROFILE.mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0052cc] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isAr
                      ? 'افتح الاتجاهات على Google Maps'
                      : 'Open Directions on Google Maps'}
                  </span>
                </a>
              </div>
            </aside>
          )}
        </div>
      </main>

      {/* Quiet Minimal Footer */}
      <footer className="py-5 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/80 dark:border-slate-800/80">
        <span>
          {config.brandName} · IT &amp; Smart Security System Solution · Trusted Since 2006
        </span>
      </footer>
    </div>
  );
}
