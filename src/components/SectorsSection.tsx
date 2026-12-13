import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { SectorId } from '../data/services';
import { getLocalizedServicesForSector } from '../i18n/servicesContent';
import type { Locale, UiCopy } from '../i18n/types';
import { PRECISION_EASE, ScrollReveal, SpotlightCard } from './MotionPrimitives';
import { ServiceIcon } from './ServiceIcon';

interface SectorsSectionProps {
  locale: Locale;
  copy: UiCopy;
  selectedSector: SectorId;
  onSelectSector: (sectorId: SectorId) => void;
  onOpenService: (slug: string) => void;
}

export function SectorsSection({
  locale,
  copy,
  selectedSector,
  onSelectSector,
  onOpenService,
}: SectorsSectionProps) {
  const sectors = copy.sectorsSection.sectors;
  const activeSector =
    sectors.find((s) => s.id === selectedSector) ?? sectors[0];
  const recommendedServices = getLocalizedServicesForSector(
    locale,
    activeSector.id,
  );
  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="sectors"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 tech-bg-surface border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl space-y-2.5 sm:space-y-3 mb-7 sm:mb-10">
          <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
            {copy.sectorsSection.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {copy.sectorsSection.heading}
          </h2>
          <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {copy.sectorsSection.subtitle}
          </p>
        </ScrollReveal>

        {/* Interactive Sector Tabs — single swipeable row on mobile, clean wrap on tablet+ */}
        <ScrollReveal delay={0.05}>
          <div
            role="tablist"
            aria-label={copy.sectorsSection.heading}
            className="flex flex-nowrap sm:flex-wrap gap-2 pb-5 sm:pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800"
          >
            {sectors.map((sector) => {
              const isSelected = sector.id === activeSector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectSector(sector.id)}
                  className={`px-4 py-2.5 rounded-xl sm:rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? 'bg-[#0052cc] text-white'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {sector.name}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Selected Sector Panel with smooth crossfade */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSector.id}
            role="tabpanel"
            aria-label={activeSector.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: PRECISION_EASE }}
            className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
                {activeSector.name}
              </h3>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeSector.summary}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 tabular-nums pt-1">
                {copy.sectorsSection.matchingCount(recommendedServices.length)}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {recommendedServices.map((service) => (
                <SpotlightCard
                  key={service.slug}
                  as="div"
                  className="rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0052cc]/60 dark:hover:border-blue-500/60"
                >
                  <button
                    type="button"
                    onClick={() => onOpenService(service.slug)}
                    className="group w-full h-full text-start p-4 flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0">
                        <ServiceIcon icon={service.icon} className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {service.title}
                      </span>
                    </div>
                    <ForwardArrow
                      className={`w-4 h-4 text-slate-400 group-hover:text-[#0052cc] dark:group-hover:text-blue-400 shrink-0 transition-transform duration-150 ${
                        isRtl
                          ? 'group-hover:-translate-x-0.5'
                          : 'group-hover:translate-x-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
