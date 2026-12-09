import { useState } from 'react';
import { ArrowLeft, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BRAND_ASSETS,
  CONTACT_PHONES,
  type ServiceItem,
} from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import {
  PRECISION_EASE,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';
import { ServiceIcon } from './ServiceIcon';

interface HeroSectionProps {
  locale: Locale;
  copy: UiCopy;
  services: ServiceItem[];
  onRequestConsultation: () => void;
  onExploreServices: () => void;
  onSelectService: (slug: string) => void;
}

export function HeroSection({
  locale,
  copy,
  services,
  onRequestConsultation,
  onExploreServices,
  onSelectService,
}: HeroSectionProps) {
  const [previewSlug, setPreviewSlug] = useState(services[0]?.slug ?? 'cctv');
  const activeService =
    services.find((s) => s.slug === previewSlug) ?? services[0];
  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Primary Editorial Proposition Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: PRECISION_EASE }}
            className="lg:col-span-7 flex flex-col justify-between gap-7"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-[#0052cc] dark:text-blue-400">
                  {copy.hero.locationTag}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{copy.hero.sinceTag}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="w-full sm:w-auto">
                  {copy.hero.freeVisitTag}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.16] max-w-2xl">
                {copy.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {copy.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onRequestConsultation}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-slate-950"
                >
                  {copy.hero.primaryCta}
                </button>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <span>{copy.hero.secondaryCta}</span>
                  <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Direct Contact Strip */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="font-medium text-slate-900 dark:text-slate-200">
                {copy.hero.directContactLabel}
              </span>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {CONTACT_PHONES.map((phone) => (
                  <a
                    key={phone.display}
                    href={`tel:${phone.display}`}
                    dir="ltr"
                    className="inline-flex items-center gap-2 font-semibold tabular-nums text-slate-900 dark:text-white hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors"
                  >
                    <Phone
                      className="w-4 h-4 text-[#0052cc] dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Architectural Dark Brand & 8-Systems Interactive Showcase Panel */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: PRECISION_EASE }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="h-full rounded-xl bg-black border border-slate-800 overflow-hidden flex flex-col justify-between p-6 sm:p-7 text-slate-100">
              {/* Official Dark Brand Lockup */}
              <div className="pb-5 border-b border-slate-800/90 flex items-center justify-center">
                <img
                  src={BRAND_ASSETS.logoDark}
                  alt="Compu Mob — IT & Smart Security System Solution — Trusted Since 2006"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[320px] h-auto object-contain"
                />
              </div>

              {/* Interactive Specialty Switcher */}
              <div className="py-5 space-y-4">
                <p className="text-xs font-medium text-slate-400">
                  {copy.hero.showcasePrompt}
                </p>

                <div
                  role="tablist"
                  aria-label={copy.hero.showcasePrompt}
                  className="grid grid-cols-2 gap-2"
                >
                  {services.map((service) => {
                    const isSelected = service.slug === activeService.slug;
                    return (
                      <button
                        key={service.slug}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setPreviewSlug(service.slug)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-start transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                          isSelected
                            ? 'bg-[#0052cc] text-white'
                            : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <ServiceIcon
                          icon={service.icon}
                          className="w-3.5 h-3.5 shrink-0"
                        />
                        <span className="truncate">{service.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Service Quick Summary & Jump Action */}
              <div className="pt-4 border-t border-slate-800/90">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeService.slug}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: PRECISION_EASE }}
                    className="flex flex-col gap-3"
                  >
                    <div className="space-y-1.5">
                      <h2 className="text-base font-bold text-white flex items-baseline gap-2">
                        <span
                          dir="ltr"
                          className="tabular-nums text-blue-400 shrink-0"
                        >
                          {activeService.index}.
                        </span>
                        <span>{activeService.title}</span>
                      </h2>
                      {activeService.partnerLabel && (
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                          <ShieldCheck
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{activeService.partnerLabel}</span>
                        </p>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {activeService.cardSummary}
                    </p>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectService(activeService.slug)}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xs"
                      >
                        <span>{copy.hero.viewFullDetails}</span>
                        <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Proof Strip Below Hero Split */}
        <StaggerContainer
          staggerDelay={0.07}
          className="mt-9 pt-7 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          <StaggerItem>
            <p className="text-2xl sm:text-3xl font-extrabold tabular-nums text-slate-950 dark:text-white">
              {copy.hero.proof.sinceValue}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {copy.hero.proof.sinceDesc}
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="text-2xl sm:text-3xl font-extrabold tabular-nums text-slate-950 dark:text-white">
              {copy.hero.proof.servicesValue}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {copy.hero.proof.servicesDesc}
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
              {copy.hero.proof.freeVisitValue}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {copy.hero.proof.freeVisitDesc}
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
              {copy.hero.proof.contractsValue}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {copy.hero.proof.contractsDesc}
            </p>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
