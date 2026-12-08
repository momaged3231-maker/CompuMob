import { ArrowLeft } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/services';
import { ServiceIcon } from './ServiceIcon';

interface ServicesGridProps {
  onSelectService: (slug: string) => void;
  highlightedSlugs?: string[];
  activeSectorLabel?: string | null;
  onClearSectorFilter?: () => void;
}

export function ServicesGrid({
  onSelectService,
  highlightedSlugs,
  activeSectorLabel,
  onClearSectorFilter,
}: ServicesGridProps) {
  const hasFilter = Boolean(highlightedSlugs && highlightedSlugs.length > 0);

  return (
    <section
      id="services"
      className="scroll-mt-20 py-16 lg:py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              خدمات المركز التقني والأمني
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              ثماني خدمات مهنية تغطي كل احتياجاتك التقنية في دهب
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              من تصميم الأنظمة الأمنية والشبكات وحلول الطاقة UPS وحتى الصيانة
              الدورية والخدمات المكتبية — لكل خدمة فريق متخصص وخطة تنفيذ واضحة.
            </p>
          </div>

          {hasFilter && activeSectorLabel && onClearSectorFilter && (
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <span>
                الخدمات الموصى بها لقطاع{' '}
                <strong className="text-slate-950 dark:text-white">
                  {activeSectorLabel}
                </strong>
              </span>
              <button
                type="button"
                onClick={onClearSectorFilter}
                className="text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                عرض الكل
              </button>
            </div>
          )}
        </div>

        {/* Balanced Asymmetric 8-Service Grid: 2 marquee services (col-span-3) + 6 structured cards (col-span-2) */}
        <div
          data-testid="services-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 lg:gap-6"
        >
          {SERVICES.map((service: ServiceItem) => {
            const isDimmed =
              hasFilter && !highlightedSlugs?.includes(service.slug);
            const spanClass = service.featuredSpan
              ? 'lg:col-span-3'
              : 'lg:col-span-2';

            return (
              <article
                key={service.slug}
                data-testid={`service-card-${service.slug}`}
                className={`${spanClass} group flex flex-col justify-between rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 transition-all duration-150 hover:border-[#0052cc]/60 dark:hover:border-blue-500/60 ${
                  isDimmed ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-11 h-11 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0">
                      <ServiceIcon icon={service.icon} className="w-5 h-5" />
                    </div>
                    <span
                      dir="ltr"
                      className="text-sm font-bold tabular-nums text-slate-400 dark:text-slate-500"
                    >
                      {service.index}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-950 dark:text-white leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.cardSummary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.slug)}
                    aria-label={`تفاصيل الخدمة: ${service.title}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:text-[#003d99] dark:hover:text-blue-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xs"
                  >
                    <span>تفاصيل الخدمة</span>
                    <ArrowLeft
                      className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {service.includes.length} محاور تنفيذ
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
