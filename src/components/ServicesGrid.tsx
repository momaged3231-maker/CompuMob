import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { prefetchImage } from '../utils/imageOptimization';
import {
  AnimatedHairline,
  ScrollReveal,
  SpotlightCard,
  StaggerContainer,
} from './MotionPrimitives';
import { getServiceImageSrc, ServiceMediaFrame } from './ServiceMediaFrame';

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

        {/* Clean Symmetrical 4-Column Services Grid */}
        <StaggerContainer
          testId="services-grid"
          staggerDelay={0.05}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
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
                <div>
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
                    className="block w-full text-start cursor-pointer focus-visible:outline-none"
                  >
                    <ServiceMediaFrame
                      slug={service.slug}
                      alt={service.title}
                      variant="card"
                      minimal
                      overrideSrc={customImg}
                    />
                  </button>

                  <div className="p-5 space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white leading-snug">
                      {service.shortTitle}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {service.cardSummary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.slug)}
                    aria-label={`${copy.servicesSection.detailsBtn}: ${service.title}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:text-[#003d99] dark:hover:text-blue-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xs"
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
                </div>
              </SpotlightCard>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
