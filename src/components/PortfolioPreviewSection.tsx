import { useMemo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getLocalizedProjects, PORTFOLIO_UI } from '../data/projects';
import type { Locale } from '../i18n/types';
import {
  mergePortfolioProjects,
  type CmsProjectRecord,
  type PortfolioDisplayMode,
} from '../utils/cmsValidation';
import {
  AnimatedHairline,
  ScrollReveal,
  SpotlightCard,
  StaggerContainer,
} from './MotionPrimitives';

interface PortfolioPreviewSectionProps {
  locale: Locale;
  customProjects?: CmsProjectRecord[];
  portfolioDisplayMode?: PortfolioDisplayMode;
  onOpenProjects: (projectId?: string) => void;
}

export function PortfolioPreviewSection({
  locale,
  customProjects = [],
  portfolioDisplayMode = 'combined',
  onOpenProjects,
}: PortfolioPreviewSectionProps) {
  const isRtl = locale === 'ar';
  const ui = PORTFOLIO_UI[locale];
  const featuredThree = useMemo(() => {
    const builtIn = getLocalizedProjects(locale);
    return mergePortfolioProjects(
      customProjects,
      builtIn,
      portfolioDisplayMode,
    ).slice(0, 3);
  }, [locale, customProjects, portfolioDisplayMode]);
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="portfolio-preview"
      className="scroll-mt-20 py-14 sm:py-18 lg:py-24 tech-bg-surface border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              {ui.homeTeaser.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight text-balance">
              {ui.homeTeaser.heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenProjects()}
            data-testid="open-projects-from-home"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:text-[#003d99] dark:hover:text-blue-300 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{ui.homeTeaser.viewAllBtn}</span>
            <ForwardArrow className="w-4 h-4" aria-hidden="true" />
          </button>
        </ScrollReveal>

        <AnimatedHairline
          isRtl={isRtl}
          className="h-px w-full bg-gradient-to-r from-[#0052cc]/30 via-slate-200 dark:via-slate-800 to-transparent mb-8"
        />

        <StaggerContainer
          staggerDelay={0.07}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {featuredThree.map((project) => (
            <SpotlightCard
              key={project.id}
              as="article"
              className="group flex flex-col rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc]/60 dark:hover:border-blue-500/60"
            >
              <button
                type="button"
                onClick={() => onOpenProjects(project.id)}
                aria-label={`${ui.viewProjectBtn}: ${project.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <img
                  src={project.photos[0].src}
                  alt={project.photos[0].alt}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallbackApplied) {
                      img.dataset.fallbackApplied = 'true';
                      img.src =
                        '/src/assets/images/service_cctv_tiandy_1796776968492.webp';
                    }
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>

              <div className="flex-1 p-5 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#0052cc] dark:text-blue-400">
                    {ui.categories[project.category]}
                    <span aria-hidden="true" className="mx-1.5 text-slate-400">
                      ·
                    </span>
                    <span className="font-normal text-slate-500 dark:text-slate-400">
                      {project.location}
                    </span>
                  </p>
                  <h3 className="text-base font-bold text-slate-950 dark:text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProjects(project.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline self-start cursor-pointer pt-1"
                >
                  <span>{ui.viewProjectBtn}</span>
                  <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </SpotlightCard>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
