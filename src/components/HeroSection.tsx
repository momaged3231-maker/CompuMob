import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_PHONES, type ServiceItem } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { PRECISION_EASE } from './MotionPrimitives';

interface HeroSectionProps {
  isDark: boolean;
  locale: Locale;
  copy: UiCopy;
  services: ServiceItem[];
  headlineOverride?: string;
  subtitleOverride?: string;
  onRequestConsultation: () => void;
  onExploreServices: () => void;
  onSelectService: (slug: string) => void;
}

export function HeroSection({
  locale,
  copy,
  headlineOverride,
  subtitleOverride,
  onRequestConsultation,
  onExploreServices,
}: HeroSectionProps) {
  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="top"
      className="relative overflow-hidden tech-bg-hero border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Calm Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: PRECISION_EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              <span>{copy.hero.locationTag}</span>
              <span aria-hidden="true" className="mx-2 text-slate-400">
                ·
              </span>
              <span className="tabular-nums text-slate-600 dark:text-slate-400 font-medium">
                {copy.hero.sinceTag}
              </span>
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.18] sm:leading-[1.15] max-w-2xl">
              {headlineOverride?.trim() || copy.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              {subtitleOverride?.trim() || copy.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={onRequestConsultation}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-xl sm:rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-slate-950"
              >
                {copy.hero.primaryCta}
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 bg-white/90 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/90 rounded-xl sm:rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>{copy.hero.secondaryCta}</span>
                <ForwardArrow className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Quiet Direct Phone Line */}
            <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              {CONTACT_PHONES.map((phone) => (
                <a
                  key={phone.display}
                  href={`tel:${phone.display}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 font-semibold tabular-nums text-slate-900 dark:text-slate-100 hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors"
                >
                  <Phone
                    className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Single Clean Visual Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: PRECISION_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-lg shadow-slate-900/5 dark:shadow-black/30">
              <img
                src="/src/assets/images/service_cctv_tiandy_1796776968492.jpg"
                alt="Compu Mob — IT & Smart Security Solutions in Dahab"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[18%_45%] scale-[1.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-sm font-bold leading-snug">
                  Compu Mob · {copy.hero.locationTag}
                </p>
                <p className="text-xs text-slate-200/90 mt-0.5">
                  {copy.hero.freeVisitTag}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
