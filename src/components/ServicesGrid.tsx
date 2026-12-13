import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { CONTACT_PHONES, type ServiceItem } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import { prefetchImage } from '../utils/imageOptimization';
import {
  AnimatedHairline,
  ScrollReveal,
  SpotlightCard,
  StaggerContainer,
} from './MotionPrimitives';
import { getServiceImageSrc } from './ServiceMediaFrame';
import { ServiceIcon } from './ServiceIcon';

import type { BuiltInSectionOverride } from '../utils/pageSections';

interface ServicesGridProps {
  locale: Locale;
  copy: UiCopy;
  services: ServiceItem[];
  sectionOverride?: BuiltInSectionOverride;
  serviceImageOverrides?: Record<string, string>;
  onSelectService: (slug: string) => void;
  highlightedSlugs?: string[];
  activeSectorLabel?: string | null;
  onClearSectorFilter?: () => void;
}

export function ServicesGrid({
  locale,
  copy,
  services,
  sectionOverride,
  serviceImageOverrides,
  onSelectService,
  highlightedSlugs,
  activeSectorLabel,
  onClearSectorFilter,
}: ServicesGridProps) {
  const hasFilter = Boolean(highlightedSlugs && highlightedSlugs.length > 0);
  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const pickOverride = (ar?: string, en?: string) =>
    (isRtl ? ar : en)?.trim() || (isRtl ? en : ar)?.trim() || '';

  const customEyebrow =
    pickOverride(sectionOverride?.eyebrowAr, sectionOverride?.eyebrowEn) ||
    copy.servicesSection.eyebrow;
  const customHeading =
    pickOverride(sectionOverride?.headingAr, sectionOverride?.headingEn) ||
    copy.servicesSection.heading;
  const customSubtitle = pickOverride(
    sectionOverride?.subtitleAr,
    sectionOverride?.subtitleEn,
  );

  return (
    <section
      id="services"
      className="scroll-mt-20 py-14 sm:py-18 lg:py-24 tech-bg-band border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl space-y-2">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              {customEyebrow}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              {customHeading}
            </h2>
            {customSubtitle && (
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {customSubtitle}
              </p>
            )}
          </div>

          {hasFilter && activeSectorLabel && onClearSectorFilter && (
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <span>
                {copy.servicesSection.recommendedFor}{' '}
                <strong className="text-slate-950 dark:text-white">
                  {activeSectorLabel}
                </strong>
              </span>
              <button
                type="button"
                onClick={onClearSectorFilter}
                className="text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.servicesSection.showAll}
              </button>
            </div>
          )}
        </ScrollReveal>

        <AnimatedHairline
          isRtl={isRtl}
          className="h-px w-full bg-gradient-to-r from-[#0052cc]/30 via-slate-200 dark:via-slate-800 to-transparent mb-8"
        />

        {/* Clean Symmetrical 3x3 Services Grid */}
        <StaggerContainer
          testId="services-grid"
          staggerDelay={0.05}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service: ServiceItem) => {
            const isDimmed =
              hasFilter && !highlightedSlugs?.includes(service.slug);
            const customImg = serviceImageOverrides?.[service.slug]?.trim();

            return (
              <SpotlightCard
                key={service.slug}
                as="article"
                testId={`service-card-${service.slug}`}
                className={`group flex flex-col justify-between rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc]/60 dark:hover:border-blue-500/60 ${
                  isDimmed ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectService(service.slug)}
                  onMouseEnter={() =>
                    prefetchImage(customImg || getServiceImageSrc(service.slug))
                  }
                  onFocus={() =>
                    prefetchImage(customImg || getServiceImageSrc(service.slug))
                  }
                  aria-label={service.title}
                  className="block w-full flex-1 p-5 sm:p-6 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                >
                  <div className="space-y-3.5">
                    <span className="inline-flex w-11 h-11 rounded-xl bg-blue-50/90 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/70 text-[#0052cc] dark:text-blue-400 items-center justify-center group-hover:bg-[#0052cc] group-hover:text-white group-hover:border-[#0052cc] transition-colors duration-200">
                      <ServiceIcon icon={service.icon} className="w-5 h-5" />
                    </span>

                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white leading-snug group-hover:text-[#0052cc] dark:group-hover:text-blue-400 transition-colors">
                        {service.shortTitle}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                        {service.cardSummary}
                      </p>
                    </div>
                  </div>
                </button>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.slug)}
                    aria-label={`${copy.servicesSection.detailsBtn}: ${service.title}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:text-[#003d99] dark:hover:text-blue-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xs"
                  >
                    <span>{copy.servicesSection.detailsBtn}</span>
                    <ForwardArrow
                      className={`w-4 h-4 transition-transform duration-150 ${
                        isRtl
                          ? 'group-hover:-translate-x-1'
                          : 'group-hover:translate-x-1'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      CONTACT_PHONES[0].international,
                      service.whatsappPrefill,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`service-check-price-${service.slug}`}
                    aria-label={`${copy.servicesSection.checkPriceBtn}: ${service.title}`}
                    className="cta-sheen inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/70 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 dark:hover:bg-emerald-600 dark:hover:text-white active:scale-[0.97] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.servicesSection.checkPriceBtn}</span>
                  </a>
                </div>
              </SpotlightCard>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
