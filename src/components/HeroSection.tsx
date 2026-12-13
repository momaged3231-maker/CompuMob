import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { CONTACT_PHONES, type ServiceItem } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { prefetchImage } from '../utils/imageOptimization';
import {
  getNextHeroSlideIndex,
  resolveHeroSlidesConfig,
  type BuiltInSectionOverride,
} from '../utils/pageSections';
import {
  InteractiveTiltStage,
  MagneticWrap,
  PRECISION_EASE,
} from './MotionPrimitives';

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

  const { slides, intervalSec } = useMemo(
    () => resolveHeroSlidesConfig(sectionOverride),
    [sectionOverride],
  );
  const slidesSignature = slides.join('|');

  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Keep slide index valid when slides change
  useEffect(() => {
    setSlideIndex((prev) => (prev >= slides.length ? 0 : prev));
  }, [slidesSignature, slides.length]);

  // Warm secondary slides in cache so 10-second transitions are instantaneous
  useEffect(() => {
    slides.slice(1).forEach((url) => prefetchImage(url));
  }, [slidesSignature]);

  // Automatic slide rotation every `intervalSec` (default: 10s)
  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => getNextHeroSlideIndex(prev, slides.length, 1));
    }, intervalSec * 1000);
    return () => window.clearInterval(timer);
  }, [slides.length, slidesSignature, intervalSec, isPaused, slideIndex]);

  const activeSlideSrc = slides[slideIndex] ?? slides[0];

  const handleStepSlide = (step: 1 | -1) => {
    setSlideIndex((prev) => getNextHeroSlideIndex(prev, slides.length, step));
  };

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

          {/* 3D Interactive Tilt + Glare + Auto-Rotating Slideshow Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.62, delay: 0.08, ease: PRECISION_EASE }}
            className="lg:col-span-5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <InteractiveTiltStage maxTilt={6.5} parallaxOffset={24}>
              <div
                data-testid="hero-slideshow"
                data-slide-index={slideIndex}
                data-slide-count={slides.length}
                data-interval-sec={intervalSec}
                className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-900/10 dark:shadow-black/45"
              >
                <AnimatePresence mode="sync" initial={false}>
                  <motion.img
                    key={`${slideIndex}:${activeSlideSrc}`}
                    src={activeSlideSrc}
                    alt={`Compu Mob — IT & Smart Security System Solutions showcase (${slideIndex + 1})`}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    fetchPriority={slideIndex === 0 ? 'high' : 'auto'}
                    initial={{ opacity: 0, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: PRECISION_EASE }}
                    className="absolute inset-0 w-full h-full object-cover object-center will-change-transform group-hover/tilt:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </AnimatePresence>

                {/* Subtle bottom scrim & interactive controls when multiple slides exist */}
                {slides.length > 1 && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/45 via-slate-950/15 to-transparent z-10"
                    />

                    <button
                      type="button"
                      data-testid="hero-slide-prev"
                      aria-label={isRtl ? 'الصورة السابقة' : 'Previous photo'}
                      onClick={() => handleStepSlide(-1)}
                      className="absolute start-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-slate-950/55 hover:bg-[#0052cc] border border-white/20 text-white inline-flex items-center justify-center opacity-0 group-hover/tilt:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer"
                    >
                      {isRtl ? (
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      data-testid="hero-slide-next"
                      aria-label={isRtl ? 'الصورة التالية' : 'Next photo'}
                      onClick={() => handleStepSlide(1)}
                      className="absolute end-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-slate-950/55 hover:bg-[#0052cc] border border-white/20 text-white inline-flex items-center justify-center opacity-0 group-hover/tilt:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer"
                    >
                      {isRtl ? (
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>

                    <div
                      className="absolute bottom-3 inset-x-0 z-20 flex items-center justify-center gap-1.5"
                      role="tablist"
                      aria-label={isRtl ? 'صور العرض الرئيسي' : 'Hero slides'}
                    >
                      {slides.map((src, idx) => {
                        const isActive = idx === slideIndex;
                        return (
                          <button
                            key={`${idx}:${src.slice(0, 48)}`}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`${isRtl ? 'صورة' : 'Slide'} ${idx + 1}`}
                            data-testid={`hero-slide-dot-${idx}`}
                            onClick={() => setSlideIndex(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                              isActive
                                ? 'w-7 bg-white shadow-sm'
                                : 'w-2 bg-white/50 hover:bg-white/80'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </InteractiveTiltStage>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
