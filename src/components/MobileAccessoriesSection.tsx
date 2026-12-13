import { useEffect, useState } from 'react';
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Headphones,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  X,
  Zap,
  ZoomIn,
} from 'lucide-react';
import {
  filterAccessoryCategories,
  getLocalizedMobileAccessories,
  type AccessoryCategoryId,
} from '../data/mobileAccessories';
import { COMPUMOB_MAPS_PROFILE } from '../data/googleReviews';
import { CONTACT_PHONES } from '../data/services';
import type { Locale } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import type { BuiltInSectionOverride } from '../utils/pageSections';
import { ScrollReveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

interface MobileAccessoriesSectionProps {
  locale: Locale;
  sectionOverride?: BuiltInSectionOverride;
}

const CATEGORY_ICONS: Record<
  Exclude<AccessoryCategoryId, 'all'>,
  typeof Zap
> = {
  charging: Zap,
  protection: ShieldCheck,
  audio: Headphones,
  creator: Camera,
};

const CATEGORY_ORDER: AccessoryCategoryId[] = [
  'all',
  'charging',
  'protection',
  'audio',
  'creator',
];

export function MobileAccessoriesSection({
  locale,
  sectionOverride,
}: MobileAccessoriesSectionProps) {
  const data = getLocalizedMobileAccessories(locale);
  const [selectedCategory, setSelectedCategory] =
    useState<AccessoryCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const isArabic = locale === 'ar';
  const eyebrowText =
    (isArabic
      ? sectionOverride?.eyebrowAr?.trim()
      : sectionOverride?.eyebrowEn?.trim()) || data.eyebrow;
  const headingText =
    (isArabic
      ? sectionOverride?.headingAr?.trim()
      : sectionOverride?.headingEn?.trim()) || data.title;
  const subtitleText =
    (isArabic
      ? sectionOverride?.subtitleAr?.trim()
      : sectionOverride?.subtitleEn?.trim()) || data.subtitle;

  const visibleCategories = filterAccessoryCategories(
    data.categories,
    selectedCategory,
  );

  const generalWhatsappHref = buildWhatsAppUrl(
    CONTACT_PHONES[0].international,
    data.generalWhatsappMessage,
  );

  const totalPhotos = data.gallery.length;
  const activeLightboxPhoto =
    lightboxIndex !== null ? data.gallery[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + (isArabic ? -1 : 1) + totalPhotos) % totalPhotos,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + (isArabic ? 1 : -1) + totalPhotos) % totalPhotos,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, isArabic, totalPhotos]);

  return (
    <section
      id="mobile-accessories"
      data-testid="mobile-accessories-section"
      className="scroll-mt-20 py-14 sm:py-20 lg:py-24 tech-bg-band border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0052cc] dark:text-blue-400">
              <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{eyebrowText}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
              {headingText}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {subtitleText}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={generalWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="accessories-whatsapp-cta"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{data.orderWhatsappCta}</span>
            </a>
            <a
              href={COMPUMOB_MAPS_PROFILE.mapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#0052cc] dark:hover:border-blue-500 transition-colors"
            >
              <MapPin
                className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                aria-hidden="true"
              />
              <span>{data.visitShowroomCta}</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Real Compu Mob Dahab Showroom Photo Strip (3 Authentic Portrait Frames) */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
                {data.galleryHeading}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {data.gallerySubheading}
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
              {data.storeBadge}
            </span>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {data.gallery.map((photo, index) => {
              const isHighlighted =
                selectedCategory === 'all' ||
                selectedCategory === photo.category ||
                (selectedCategory === 'creator' &&
                  photo.id === 'audio-creator-showcase');

              return (
                <StaggerItem key={photo.id}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    data-testid={`accessory-photo-card-${photo.id}`}
                    className={`group flex flex-col w-full h-full text-start rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052cc] ${
                      isHighlighted
                        ? 'border-slate-200 dark:border-slate-800 hover:border-[#0052cc] dark:hover:border-blue-500 shadow-sm hover:shadow-xl'
                        : 'border-slate-200/60 dark:border-slate-800/60 opacity-65 hover:opacity-100'
                    }`}
                  >
                    {/* Unobstructed 4:3 Studio Showroom Frame */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      {/* Subtle top-corner zoom indicator only (keeps 100% of shelves & Compu Mob sign unobstructed) */}
                      <div className="absolute top-3 end-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-950/75 backdrop-blur-sm border border-white/15 text-[11px] font-semibold text-white group-hover:bg-[#0052cc] group-hover:border-[#0052cc] transition-colors">
                          <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{data.zoomHint}</span>
                        </span>
                      </div>
                    </div>

                    {/* Clean Editorial Caption Body Below Photo */}
                    <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold text-[#0052cc] dark:text-blue-400">
                          {photo.eyebrow}
                        </p>
                        <h4 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white leading-snug">
                          {photo.title}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                          {photo.caption}
                        </p>
                      </div>

                      <div className="pt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800">
                        {photo.highlights.map((item) => (
                          <span key={item} className="inline-flex items-center gap-1">
                            <Check
                              className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Category Filter Tabs + Structured Product Catalog */}
        <div className="space-y-5">
          <div
            role="tablist"
            aria-label={headingText}
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_ORDER.map((catId) => {
              const active = selectedCategory === catId;
              return (
                <button
                  key={catId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`accessories-tab-${catId}`}
                  onClick={() => setSelectedCategory(catId)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052cc] ${
                    active
                      ? 'bg-[#0052cc] text-white shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-[#0052cc]/60 dark:hover:border-blue-500/60'
                  }`}
                >
                  {data.categoryTabLabels[catId]}
                </button>
              );
            })}
          </div>

          <div
            className={`grid gap-5 ${
              visibleCategories.length === 1
                ? 'grid-cols-1'
                : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {visibleCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              const catWaUrl = buildWhatsAppUrl(
                CONTACT_PHONES[0].international,
                cat.whatsappQuery,
              );

              return (
                <article
                  key={cat.id}
                  data-testid={`accessory-category-card-${cat.id}`}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors hover:border-[#0052cc]/50 dark:hover:border-blue-500/50"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-900 flex items-center justify-center shrink-0">
                          <Icon
                            className="w-5 h-5 text-[#0052cc] dark:text-blue-400"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono font-bold text-[#0052cc] dark:text-blue-400 tabular-nums">
                            {cat.number}
                          </span>
                          <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white leading-snug">
                            {cat.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {cat.subtitle}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {cat.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200"
                        >
                          <Check
                            className="w-4 h-4 text-[#0052cc] dark:text-blue-400 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {cat.brandsNote}
                    </span>
                    <a
                      href={catWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-[#0052cc] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 hover:bg-[#0052cc] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-colors shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{data.askPriceCta}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Showroom Service Guarantees Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-200/80 dark:border-slate-800">
          {data.trustPoints.map((point, idx) => (
            <div
              key={point.label}
              className="rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-4 space-y-1"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#0052cc] dark:text-blue-400 tabular-nums">
                  0{idx + 1}
                </span>
                <h4 className="text-sm font-extrabold text-slate-950 dark:text-white">
                  {point.label}
                </h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {point.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Photo Lightbox Modal */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          data-testid="accessories-lightbox"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[70] bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col md:flex-row shadow-2xl"
          >
            {/* Full Portrait Image View */}
            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[320px] max-h-[58vh] md:max-h-[88vh]">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[58vh] md:max-h-[88vh] w-full object-contain"
              />

              {/* Prev / Next Navigation */}
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + totalPhotos) % totalPhotos)
                }
                aria-label={data.prevPhotoLabel}
                className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/85 border border-white/15 text-white hover:bg-[#0052cc] transition-colors cursor-pointer"
              >
                {isArabic ? (
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % totalPhotos)}
                aria-label={data.nextPhotoLabel}
                className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/85 border border-white/15 text-white hover:bg-[#0052cc] transition-colors cursor-pointer"
              >
                {isArabic ? (
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Info Rail with Dedicated Non-Overlapping Header & Close Button */}
            <div className="w-full md:w-80 shrink-0 p-5 sm:p-6 bg-slate-900 text-white flex flex-col justify-between gap-5 border-t md:border-t-0 md:border-s border-slate-800">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-bold text-blue-400 truncate">
                    {activeLightboxPhoto.eyebrow}
                  </span>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-mono tabular-nums text-slate-300">
                      {lightboxIndex + 1} / {totalPhotos}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      data-testid="accessories-lightbox-close"
                      aria-label={data.closeLightboxLabel}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-800 border border-white/15 text-white hover:bg-white hover:text-slate-950 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <h3 className="text-lg font-extrabold text-white leading-snug">
                  {activeLightboxPhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeLightboxPhoto.caption}
                </p>
                <ul className="space-y-1.5 pt-2 border-t border-slate-800">
                  {activeLightboxPhoto.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-slate-200"
                    >
                      <Check
                        className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(
                  CONTACT_PHONES[0].international,
                  `${data.generalWhatsappMessage} (${activeLightboxPhoto.title})`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{data.askPriceCta}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
