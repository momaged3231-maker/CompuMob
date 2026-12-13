import { CheckCircle2, Compass, Headphones, MessageSquare, Wrench } from 'lucide-react';
import type { UiCopy } from '../i18n/types';
import {
  AnimatedHairline,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';

const PROCESS_ICONS = [MessageSquare, Compass, Wrench, Headphones];

interface WhyAndProcessSectionProps {
  copy: UiCopy;
}

export function WhyAndProcessSection({ copy }: WhyAndProcessSectionProps) {
  return (
    <>
      {/* 3) Why Compu Mob */}
      <section
        id="why-us"
        className="scroll-mt-20 py-12 sm:py-16 lg:py-24 tech-bg-surface border-b border-slate-200 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <ScrollReveal className="lg:col-span-4 space-y-3 sm:space-y-4">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                {copy.whySection.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
                {copy.whySection.heading}
              </h2>
              <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {copy.whySection.subtitle}
              </p>
            </ScrollReveal>

            <StaggerContainer
              staggerDelay={0.07}
              className="lg:col-span-8 divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800"
            >
              {copy.whySection.items.map((item) => (
                <StaggerItem
                  key={item.number}
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-center gap-3">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 4) How We Work (4 Steps) */}
      <section
        id="process"
        className="scroll-mt-20 py-12 sm:py-16 lg:py-24 tech-bg-band border-b border-slate-200 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl space-y-2.5 sm:space-y-3 mb-7 sm:mb-8">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              {copy.processSection.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              {copy.processSection.heading}
            </h2>
          </ScrollReveal>

          {/* Progressive Architectural Step Line */}
          <AnimatedHairline className="hidden lg:block h-px w-full bg-gradient-to-r from-[#0052cc]/60 via-blue-400/50 to-slate-200 dark:to-slate-800 mb-6" />

          <StaggerContainer
            as="ol"
            staggerDelay={0.09}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
          >
            {copy.processSection.steps.map((step, idx) => {
              const StepIcon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
              return (
                <StaggerItem
                  key={step.number}
                  as="li"
                  className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0052cc]/50 dark:hover:border-blue-500/50"
                >
                  <div className="space-y-3">
                    <span className="inline-flex w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-900 text-[#0052cc] dark:text-blue-400 items-center justify-center">
                      <StepIcon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
