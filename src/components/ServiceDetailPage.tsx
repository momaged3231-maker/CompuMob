import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTACT_PHONES, type ServiceItem } from '../data/services';
import { getServiceShowcase } from '../i18n/serviceShowcaseData';
import { getLocalizedRelatedServices } from '../i18n/servicesContent';
import type { Locale, UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import { FaqAccordion } from './FaqAccordion';
import {
  InteractiveTiltStage,
  MagneticWrap,
  PRECISION_EASE,
  ScrollReveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';
import type { BuiltInSectionOverride } from '../utils/pageSections';
import { MobileAccessoriesSection } from './MobileAccessoriesSection';
import { ServiceIcon } from './ServiceIcon';
import { ServiceMediaFrame } from './ServiceMediaFrame';

interface ServiceDetailPageProps {
  locale: Locale;
  copy: UiCopy;
  service: ServiceItem;
  allServices: ServiceItem[];
  serviceImageOverrides?: Record<string, string>;
  mobileAccessoriesOverride?: BuiltInSectionOverride;
  onBackHome: () => void;
  onSelectService: (slug: string) => void;
  onRequestServiceConsultation: (serviceTitle: string) => void;
}

export function ServiceDetailPage({
  locale,
  copy,
  service,
  allServices,
  serviceImageOverrides,
  mobileAccessoriesOverride,
  onBackHome,
  onSelectService,
  onRequestServiceConsultation,
}: ServiceDetailPageProps) {
  const relatedServices = getLocalizedRelatedServices(locale, service.slug, 3);
  const showcase = getServiceShowcase(locale, service.slug);
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);

  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const activeScenario =
    showcase.scenarios[activeScenarioIdx] ?? showcase.scenarios[0];

  useEffect(() => {
    setActiveScenarioIdx(0);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [service.slug]);

  return (
    <article
      key={service.slug}
      data-testid={`service-detail-${service.slug}`}
    >
      {/* 1) Theme-Coherent Editorial Hero with Bespoke Photography & Technical Specs Strip */}
      <section className="relative tech-bg-hero text-slate-950 dark:text-white border-b border-slate-200 dark:border-slate-800 overflow-hidden">

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-12 lg:pb-16">
          {/* Top Breadcrumb & Back Row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: PRECISION_EASE }}
            className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8"
          >
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400"
            >
              <button
                type="button"
                onClick={onBackHome}
                className="hover:text-[#0052cc] dark:hover:text-white transition-colors cursor-pointer"
              >
                {copy.serviceDetail.homeCrumb}
              </button>
              <span aria-hidden="true">/</span>
              <span>{copy.serviceDetail.servicesCrumb}</span>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-slate-950 dark:text-white">
                {service.title}
              </span>
            </nav>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0052cc] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <BackArrow className="w-4 h-4" aria-hidden="true" />
              <span>{copy.serviceDetail.backHome}</span>
            </button>
          </motion.div>

          {/* 12-Col Editorial Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: PRECISION_EASE }}
              className="lg:col-span-6 space-y-4 sm:space-y-5"
            >
              {service.partnerLabel && (
                <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0052cc] dark:text-blue-300">
                  <ShieldCheck
                    className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{service.partnerLabel}</span>
                </div>
              )}

              {/* Service H1 */}
              <h1 className="text-[1.8rem] sm:text-4xl lg:text-[2.65rem] font-extrabold text-slate-950 dark:text-white leading-[1.18] tracking-tight text-balance">
                {service.pageHeadline}
              </h1>

              {/* Punchy Dahab Hook */}
              <p className="text-sm sm:text-base font-semibold text-[#0052cc] dark:text-blue-300 leading-relaxed">
                {showcase.heroTagline}
              </p>

              {/* Brief Intro */}
              <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {service.pageIntro}
              </p>

              {/* Hero Actions — Full-width stacked on mobile, inline on sm+ */}
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-1 sm:pt-2">
                <MagneticWrap className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => onRequestServiceConsultation(service.title)}
                    className="cta-sheen w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-xl sm:rounded-lg shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950 focus-visible:ring-blue-500"
                  >
                    {service.ctaButtonLabel}
                  </button>
                </MagneticWrap>

                <MagneticWrap strength={5} className="w-full sm:w-auto">
                  <a
                    href={buildWhatsAppUrl(
                      CONTACT_PHONES[0].international,
                      service.whatsappPrefill,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-xl sm:rounded-lg shadow-sm shadow-emerald-700/20 hover:shadow-md transition-all duration-150 whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.serviceDetail.whatsappDirect}</span>
                  </a>
                </MagneticWrap>
              </div>
            </motion.div>

            {/* Right/End Visual Media Showcase with 3D tilt + glare + scroll parallax */}
            <InteractiveTiltStage
              maxTilt={5.5}
              parallaxOffset={20}
              className="lg:col-span-6"
            >
              <ServiceMediaFrame
                slug={service.slug}
                alt={service.pageHeadline}
                variant="hero"
                caption={showcase.mediaCaption}
                partnerLabel={service.partnerLabel}
                overrideSrc={serviceImageOverrides?.[service.slug]?.trim()}
              />
            </InteractiveTiltStage>
          </div>

          {/* 3-Column Quantified Technical Specs Strip (Hairline Grid, Zero Pills) */}
          <StaggerContainer
            testId="service-specs-strip"
            staggerDelay={0.08}
            className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-px bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
          >
            {showcase.specs.map((spec) => (
              <StaggerItem
                key={spec.value}
                className="bg-slate-50 dark:bg-slate-900 px-5 sm:px-6 py-4 sm:py-5 flex flex-col justify-between gap-1"
              >
                <span
                  dir="ltr"
                  className="text-xl sm:text-2xl font-extrabold tabular-nums text-slate-950 dark:text-white tracking-tight w-fit"
                >
                  {spec.value}
                </span>
                <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {spec.label}
                </span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 2) Horizontal Quick Service Switcher Strip */}
      <div className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col lg:flex-row lg:items-center gap-2.5">
            <span className="hidden xl:inline-block text-xs font-bold text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
              {copy.serviceDetail.quickSwitchLabel}:
            </span>
            <nav
              aria-label="Services Directory"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar lg:flex-wrap lg:overflow-visible"
            >
              {allServices.map((item) => {
                const isCurrent = item.slug === service.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onSelectService(item.slug)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isCurrent
                        ? 'bg-[#0052cc] text-white'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{item.shortTitle}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {service.slug === 'mobile-accessories' && (
        <MobileAccessoriesSection
          locale={locale}
          sectionOverride={mobileAccessoriesOverride}
        />
      )}

      {/* 3) Interactive "Tailored to Your Place in Dahab" Scenario Configurator */}
      <section
        data-testid="service-scenarios-section"
        className="py-12 sm:py-14 lg:py-20 tech-bg-band border-b border-slate-200 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-8">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                {copy.serviceDetail.scenariosEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                {copy.serviceDetail.scenariosHeading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {copy.serviceDetail.scenariosSubtitle}
              </p>
            </div>

            {/* Interactive Segmented Control Tabs — Single-Row Swipeable on Mobile */}
            <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
              <div
                role="tablist"
                aria-label={copy.serviceDetail.scenariosHeading}
                className="inline-flex flex-nowrap sm:flex-wrap gap-1.5 sm:gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800"
              >
                {showcase.scenarios.map((scenario, idx) => {
                  const isSelected = idx === activeScenarioIdx;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      role="tab"
                      data-testid={`scenario-tab-${scenario.id}`}
                      aria-selected={isSelected}
                      onClick={() => setActiveScenarioIdx(idx)}
                      className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#0052cc] text-white'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {scenario.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Active Scenario Panel with smooth tab crossfade */}
          <ScrollReveal delay={0.06}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeScenario.id}
                role="tabpanel"
                data-testid={`scenario-panel-${activeScenario.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: PRECISION_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch"
              >
                <SpotlightCard
                  as="div"
                  maxTilt={4.5}
                  className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0052cc]/45 dark:hover:border-blue-500/45 p-5 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0052cc] dark:text-blue-400">
                      {activeScenario.tabLabel}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white leading-snug">
                      {activeScenario.headline}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeScenario.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200">
                      {copy.serviceDetail.includedSetupLabel}
                    </p>
                    <ul className="space-y-3">
                      {activeScenario.setupItems.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-5 h-5 text-[#0052cc] dark:text-blue-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>

                <SpotlightCard
                  as="div"
                  maxTilt={5}
                  className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0052cc]/45 dark:hover:border-blue-500/45 p-5 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {copy.serviceDetail.estimatedTimeLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0052cc] dark:text-blue-400 tabular-nums">
                        <Clock
                          className="w-4 h-4 text-[#0052cc] dark:text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{activeScenario.deliveryTime}</span>
                      </span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#0052cc] dark:text-blue-400">
                        {copy.serviceDetail.ctaEyebrow}
                      </p>
                      <p className="text-lg font-bold text-slate-950 dark:text-white leading-snug">
                        {service.ctaTitle}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {service.ctaSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={buildWhatsAppUrl(
                        CONTACT_PHONES[0].international,
                        activeScenario.whatsappMessage,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-sheen w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-xl sm:rounded-lg transition-colors"
                    >
                      <MessageCircle
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{copy.serviceDetail.askScenarioWhatsapp}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        onRequestServiceConsultation(
                          `${service.title} — ${activeScenario.tabLabel}`,
                        )
                      }
                      className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl sm:rounded-lg transition-colors cursor-pointer"
                    >
                      {service.ctaButtonLabel}
                    </button>
                  </div>
                </SpotlightCard>
              </motion.div>
            </AnimatePresence>
          </ScrollReveal>
        </div>
      </section>

      {/* 4) Visual Before → After Contrast + Full Scope of Work */}
      <section className="py-12 sm:py-14 lg:py-20 tech-bg-surface border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Before vs After Contrast */}
          <div className="space-y-6">
            <ScrollReveal className="max-w-3xl space-y-2">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                {copy.serviceDetail.problemEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white leading-snug">
                {copy.serviceDetail.problemHeading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {service.problemStatement}
              </p>
            </ScrollReveal>

            <StaggerContainer
              staggerDelay={0.1}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <SpotlightCard
                as="div"
                className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/45 p-6 sm:p-7 space-y-3"
              >
                <div className="flex items-center gap-2.5 text-amber-700 dark:text-amber-400">
                  <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-bold">
                    {copy.serviceDetail.beforeLabel}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {showcase.beforePoint}
                </p>
              </SpotlightCard>

              <SpotlightCard
                as="div"
                className="rounded-xl bg-blue-50/75 dark:bg-blue-950/35 border border-blue-200/90 dark:border-blue-800/70 hover:border-[#0052cc]/60 dark:hover:border-blue-400/60 p-6 sm:p-7 space-y-3"
              >
                <div className="flex items-center gap-2.5 text-[#0052cc] dark:text-blue-400">
                  <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-bold">
                    {copy.serviceDetail.afterLabel}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-900 dark:text-slate-100 leading-relaxed">
                  {showcase.afterPoint}
                </p>
              </SpotlightCard>
            </StaggerContainer>
          </div>

          {/* Scope of Work — Clean 2x2 Numbered Grid */}
          <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            <ScrollReveal className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                {copy.serviceDetail.scopeEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                {copy.serviceDetail.scopeHeading(service.shortTitle)}
              </h2>
            </ScrollReveal>

            <StaggerContainer
              staggerDelay={0.07}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {service.includes.map((point) => (
                <SpotlightCard
                  key={point}
                  as="div"
                  className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0052cc]/55 dark:hover:border-blue-500/55 p-6 flex items-start gap-4"
                >
                  <span className="w-9 h-9 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed pt-1">
                    {point}
                  </p>
                </SpotlightCard>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Why Us for This Service + Service FAQs */}
      <section className="py-12 sm:py-14 lg:py-20 tech-bg-band border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <ScrollReveal className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                {copy.serviceDetail.whyEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                {copy.serviceDetail.whyHeading}
              </h2>
            </div>
            <ul className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              {service.whyUsPoints.map((point) => (
                <li key={point} className="py-4 flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.09} className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                {copy.serviceDetail.faqEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                {copy.serviceDetail.faqHeading(service.shortTitle)}
              </h2>
            </div>
            <FaqAccordion items={service.faqs} idPrefix={`faq-${service.slug}`} />
          </ScrollReveal>
        </div>
      </section>

      {/* 7) Dedicated Service CTA */}
      <section className="py-12 sm:py-14 lg:py-20 tech-bg-surface border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SpotlightCard
              as="div"
              maxTilt={4.5}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0052cc]/45 dark:hover:border-blue-500/45 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-3">
                <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                  {copy.serviceDetail.ctaEyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white leading-snug">
                  {service.ctaTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {service.ctaSubtitle}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => onRequestServiceConsultation(service.title)}
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-xl sm:rounded-lg transition-colors cursor-pointer"
                >
                  {service.ctaButtonLabel}
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CONTACT_PHONES.map((contact) => (
                    <a
                      key={contact.display}
                      href={buildWhatsAppUrl(
                        contact.international,
                        service.whatsappPrefill,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl sm:rounded-lg text-xs sm:text-sm font-semibold bg-emerald-700 hover:bg-emerald-600 text-white transition-colors whitespace-nowrap"
                    >
                      <MessageCircle
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span dir="ltr" className="tabular-nums">
                        {contact.display}
                      </span>
                    </a>
                  ))}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-center gap-5 text-xs text-slate-600 dark:text-slate-400">
                  {CONTACT_PHONES.map((contact) => (
                    <a
                      key={contact.display}
                      href={`tel:${contact.display}`}
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 tabular-nums font-medium hover:text-[#0052cc] dark:hover:text-white transition-colors"
                    >
                      <Phone
                        className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <span>{contact.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </section>

      {/* 9) Visual Related Services — Cleanly Alternates Into Contact Section */}
      <section className="py-12 sm:py-14 lg:py-20 tech-bg-surface border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <ScrollReveal className="flex items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
              {copy.serviceDetail.relatedHeading}
            </h2>
            <button
              type="button"
              onClick={onBackHome}
              className="text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
            >
              {copy.serviceDetail.allServicesBtn(allServices.length)}
            </button>
          </ScrollReveal>

          <StaggerContainer
            staggerDelay={0.08}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {relatedServices.map((item) => (
              <SpotlightCard
                key={item.slug}
                as="article"
                className="group rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between hover:border-[#0052cc]/60 dark:hover:border-blue-500/60"
              >
                <button
                  type="button"
                  onClick={() => onSelectService(item.slug)}
                  aria-label={item.title}
                  className="block w-full text-start cursor-pointer"
                >
                  <ServiceMediaFrame
                    slug={item.slug}
                    alt={item.title}
                    variant="card"
                    minimal
                    overrideSrc={serviceImageOverrides?.[item.slug]?.trim()}
                  />
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <span className="w-8 h-8 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-[#0052cc] dark:text-blue-400 flex items-center justify-center">
                        <ServiceIcon icon={item.icon} className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.cardSummary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(item.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline cursor-pointer w-fit"
                  >
                    <span>{copy.serviceDetail.detailsBtn}</span>
                    <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </SpotlightCard>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </article>
  );
}
