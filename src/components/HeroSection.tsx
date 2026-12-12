import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CONTACT_PHONES, type ServiceItem } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import {
  InteractiveTiltStage,
  MagneticWrap,
  PRECISION_EASE,
} from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';

import type { BuiltInSectionOverride } from '../utils/pageSections';

interface HeroSectionProps {
  isDark: boolean;
  locale: Locale;
  copy: UiCopy;
  services: ServiceItem[];
  headlineOverride?: string;
  subtitleOverride?: string;
  sectionOverride?: BuiltInSectionOverride;
  onRequestConsultation: () => void;
  onExploreServices: () => void;
  onSelectService: (slug: string) => void;
}

export function HeroSection({
  locale,
  copy,
  headlineOverride,
  subtitleOverride,
  sectionOverride,
  onRequestConsultation,
  onExploreServices,
}: HeroSectionProps) {
  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const pickOverride = (ar?: string, en?: string) =>
    (isRtl ? ar : en)?.trim() || (isRtl ? en : ar)?.trim() || '';

  const customEyebrow = pickOverride(
    sectionOverride?.eyebrowAr,
    sectionOverride?.eyebrowEn,
  );
  const customHeadline =
    pickOverride(sectionOverride?.headingAr, sectionOverride?.headingEn) ||
    headlineOverride?.trim() ||
    copy.hero.headline;
  const customSubtitle =
    pickOverride(sectionOverride?.subtitleAr, sectionOverride?.subtitleEn) ||
    subtitleOverride?.trim() ||
    copy.hero.subtitle;
  const customPrimaryCta =
    pickOverride(sectionOverride?.primaryCtaAr, sectionOverride?.primaryCtaEn) ||
    copy.hero.primaryCta;
  const customSecondaryCta =
    pickOverride(
      sectionOverride?.secondaryCtaAr,
      sectionOverride?.secondaryCtaEn,
    ) || copy.hero.secondaryCta;
  const heroImageSrc =
    sectionOverride?.imageUrl?.trim() ||
    '/src/assets/images/hero_tiandy_dahab_1797013528406.webp';

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden tech-bg-hero border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Editorial Column with Scroll-Linked Depth */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="lg:col-span-7 space-y-6 will-change-transform"
          >
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: PRECISION_EASE }}
              className="text-xs sm:text-sm font-semibold text-[#0052cc] dark:text-blue-400"
            >
              {customEyebrow ? (
                <span>{customEyebrow}</span>
              ) : (
                <>
                  <span>{copy.hero.locationTag}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-400">
                    ·
                  </span>
                  <span className="tabular-nums text-slate-600 dark:text-slate-400 font-medium">
                    {copy.hero.sinceTag}
                  </span>
                </>
              )}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.05, ease: PRECISION_EASE }}
              className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.18] sm:leading-[1.15] max-w-2xl"
            >
              {customHeadline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.11, ease: PRECISION_EASE }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl"
            >
              {customSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.16, ease: PRECISION_EASE }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1"
            >
              <MagneticWrap className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onRequestConsultation}
                  className="cta-sheen w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-xl sm:rounded-lg shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-slate-950"
                >
                  {customPrimaryCta}
                </button>
              </MagneticWrap>

              <MagneticWrap strength={5} className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onExploreServices}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 bg-white/90 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/90 rounded-xl sm:rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <span>{customSecondaryCta}</span>
                  <ForwardArrow
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isRtl
                        ? 'group-hover:-translate-x-1'
                        : 'group-hover:translate-x-1'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </MagneticWrap>
            </motion.div>

            {/* Quiet Direct Phone Line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.22, ease: PRECISION_EASE }}
              className="pt-5 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
            >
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
            </motion.div>
          </motion.div>

          {/* 3D Interactive Tilt + Glare + Scroll Parallax Visual Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.62, delay: 0.08, ease: PRECISION_EASE }}
            className="lg:col-span-5"
          >
            <InteractiveTiltStage maxTilt={6.5} parallaxOffset={24}>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-900/10 dark:shadow-black/45">
                <OptimizedImage
                  key={heroImageSrc}
                  src={heroImageSrc}
                  alt="Tiandy ColorMaker CCTV cameras installed by Compu Mob in Dahab, South Sinai"
                  width={800}
                  height={598}
                  priority
                  sizes="(max-width: 1024px) 94vw, 560px"
                  className="w-full h-full object-cover object-center group-hover/tilt:scale-[1.03]"
                />
              </div>
            </InteractiveTiltStage>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
