import { useMemo } from 'react';
import { ArrowLeft, ArrowRight, Camera } from 'lucide-react';
import { getLocalizedProjects, PORTFOLIO_UI } from '../data/projects';
import type { Locale } from '../i18n/types';
import {
  mergePortfolioProjects,
  type CmsProjectRecord,
  type PortfolioDisplayMode,
} from '../utils/cmsValidation';
import { ScrollReveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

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
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 tech-bg-band border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl space-y-2.5 sm:space-y-3">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              {ui.homeTeaser.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight text-balance">
              {ui.homeTeaser.heading}
            </h2>
            <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {ui.homeTeaser.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenProjects()}
            data-testid="open-projects-from-home"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl sm:rounded-lg text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] transition-all duration-150 hover:-translate-y-0.5 self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{ui.homeTeaser.viewAllBtn}</span>
            <ForwardArrow className="w-4 h-4" aria-hidden="true" />
          </button>
        </ScrollReveal>

        <StaggerContainer
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-7"
        >
          {featuredThree.map((project) => (
            <StaggerItem
              key={project.id}
              as="article"
              className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => onOpenProjects(project.id)}
                aria-label={`${ui.viewProjectBtn}: ${project.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <img
                  src={project.photos[0].src}
                  alt={project.photos[0].alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <span className="absolute bottom-3 end-3 inline-flex items-center gap-1 text-xs font-semibold text-white tabular-nums">
                  <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{ui.photosCount(project.photos.length)}</span>
                </span>
              </button>

              <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#0052cc] dark:text-blue-400">
                      {ui.categories[project.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProjects(project.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline self-start cursor-pointer"
                >
                  <span>{ui.viewProjectBtn}</span>
                  <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
