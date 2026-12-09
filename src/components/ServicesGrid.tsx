import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import type { ServiceItem } from '../data/services';
import { getServiceShowcase } from '../i18n/serviceShowcaseData';
import type { Locale, UiCopy } from '../i18n/types';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';
import { ServiceIcon } from './ServiceIcon';
import { ServiceMediaFrame } from './ServiceMediaFrame';

interface ServicesGridProps {
  locale: Locale;
  copy: UiCopy;
  services: ServiceItem[];
  onSelectService: (slug: string) => void;
  highlightedSlugs?: string[];
  activeSectorLabel?: string | null;
  onClearSectorFilter?: () => void;
}

export function ServicesGrid({
  locale,
  copy,
  services,
  onSelectService,
  highlightedSlugs,
  activeSectorLabel,
  onClearSectorFilter,
}: ServicesGridProps) {
  const hasFilter = Boolean(highlightedSlugs && highlightedSlugs.length > 0);
  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="services"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl space-y-2.5 sm:space-y-3">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              {copy.servicesSection.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              {copy.servicesSection.heading}
            </h2>
            <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {copy.servicesSection.subtitle}
            </p>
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

        {/* Balanced Asymmetric 8-Service Visual Grid: 2 marquee services (col-span-3) + 6 structured cards (col-span-2) */}
        <StaggerContainer
          testId="services-grid"
          staggerDelay={0.06}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
        >
          {services.map((service: ServiceItem) => {
            const isDimmed =
              hasFilter && !highlightedSlugs?.includes(service.slug);
            const spanClass = service.featuredSpan
              ? 'lg:col-span-3'
              : 'lg:col-span-2';
            const showcase = getServiceShowcase(locale, service.slug);

            return (
              <StaggerItem
                key={service.slug}
                as="article"
                testId={`service-card-${service.slug}`}
                className={`${spanClass} group flex flex-col justify-between rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5 dark:hover:shadow-black/30 hover:border-[#0052cc]/60 dark:hover:border-blue-500/60 ${
                  isDimmed ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <div>
                  {/* Bespoke Photography / Studio Plate Thumbnail */}
                  <button
                    type="button"
                    onClick={() => onSelectService(service.slug)}
                    aria-label={service.title}
                    className="block w-full text-start cursor-pointer focus-visible:outline-none"
                  >
                    <ServiceMediaFrame
                      slug={service.slug}
                      alt={service.title}
                      variant="card"
                    />
                  </button>

                  <div className="p-6 space-y-3.5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0">
                        <ServiceIcon icon={service.icon} className="w-5 h-5" />
                      </div>
                      <span
                        dir="ltr"
                        className="text-sm font-bold tabular-nums text-slate-400 dark:text-slate-500"
                      >
                        {service.index}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xl font-bold text-slate-950 dark:text-white leading-snug">
                        {service.title}
                      </h3>
                      {service.partnerLabel && (
                        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0052cc] dark:text-blue-400">
                          <ShieldCheck
                            className="w-4 h-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{service.partnerLabel}</span>
                        </p>
                      )}
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {service.cardSummary}
                    </p>

                    {/* Clean unboxed spec highlights (zero pills) */}
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 pt-1">
                      <span className="text-slate-900 dark:text-slate-200 tabular-nums">
                        {showcase.specs[0].value}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <span className="text-slate-900 dark:text-slate-200 tabular-nums">
                        {showcase.specs[1].value}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <span>{showcase.specs[2].value}</span>
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.slug)}
                    aria-label={`${copy.servicesSection.detailsBtn}: ${service.title}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:text-[#003d99] dark:hover:text-blue-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xs"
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

                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {copy.servicesSection.scopeCount(service.includes.length)}
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
