import { useMemo } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import {
  COMPUMOB_MAPS_PROFILE,
  getLocalizedGoogleReviews,
  GOOGLE_REVIEWS_UI,
} from '../data/googleReviews';
import type { Locale } from '../i18n/types';
import {
  ScrollReveal,
  SpotlightCard,
  StaggerContainer,
} from './MotionPrimitives';

interface GoogleReviewsSectionProps {
  locale: Locale;
}

function StarRow({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.4;

  return (
    <div
      className="inline-flex items-center gap-0.5 text-amber-400"
      aria-label={`${rating} / 5`}
    >
      {[1, 2, 3, 4, 5].map((index) => {
        const isFilled = index <= fullStars || (index === fullStars + 1 && hasHalf);
        return (
          <Star
            key={index}
            className={`w-4 h-4 ${
              isFilled
                ? 'fill-amber-400 text-amber-400'
                : 'text-slate-300 dark:text-slate-700'
            }`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

export function GoogleReviewsSection({ locale }: GoogleReviewsSectionProps) {
  const ui = GOOGLE_REVIEWS_UI[locale];
  const topReviews = useMemo(
    () => getLocalizedGoogleReviews(locale).slice(0, 3),
    [locale],
  );

  return (
    <section
      id="reviews"
      data-testid="google-reviews-section"
      className="scroll-mt-20 py-14 sm:py-18 lg:py-24 tech-bg-band border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header with Inline Rating Summary */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              {ui.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              {ui.heading}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-sm text-slate-600 dark:text-slate-400">
              <StarRow rating={COMPUMOB_MAPS_PROFILE.rating} />
              <span
                data-testid="google-maps-rating-score"
                className="font-bold text-slate-950 dark:text-white tabular-nums"
              >
                {COMPUMOB_MAPS_PROFILE.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {ui.basedOnReviews(COMPUMOB_MAPS_PROFILE.totalReviews)}
              </span>
            </div>
          </div>

          <a
            href={COMPUMOB_MAPS_PROFILE.mapsPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="open-google-maps-reviews"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <span>{ui.viewOnGoogleMapsBtn}</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </ScrollReveal>

        {/* Top 3 Curated Review Cards */}
        <StaggerContainer
          staggerDelay={0.07}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {topReviews.map((review) => (
            <SpotlightCard
              key={review.id}
              as="article"
              className="flex flex-col justify-between gap-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc]/50 dark:hover:border-blue-500/50 p-6"
            >
              <div className="space-y-3">
                <StarRow rating={review.rating} />
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  “{review.text}”
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                  {review.author}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {review.roleOrArea}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
