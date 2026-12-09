import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, PenLine, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COMPUMOB_MAPS_PROFILE,
  filterGoogleReviews,
  getLocalizedGoogleReviews,
  GOOGLE_REVIEWS_UI,
  type ReviewTopic,
} from '../data/googleReviews';
import type { Locale } from '../i18n/types';
import { PRECISION_EASE, ScrollReveal } from './MotionPrimitives';

interface GoogleReviewsSectionProps {
  locale: Locale;
}

function GoogleMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.18 7.18 0 0 1 4.9 12c0-.8.14-1.57.38-2.29v-3.1H1.28a12 12 0 0 0 0 10.78l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
      />
    </svg>
  );
}

function StarRow({
  rating,
  size = 'sm',
}: {
  rating: number;
  size?: 'sm' | 'md';
}) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.4;
  const iconClass = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';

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
            className={`${iconClass} ${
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
  const allReviews = useMemo(() => getLocalizedGoogleReviews(locale), [locale]);
  const [topic, setTopic] = useState<ReviewTopic>('all');

  const visibleReviews = useMemo(
    () => filterGoogleReviews(allReviews, topic),
    [allReviews, topic],
  );

  const filterTabs: { id: ReviewTopic; label: string }[] = [
    { id: 'all', label: ui.filterAll },
    { id: 'installations', label: ui.filterInstallations },
    { id: 'support', label: ui.filterSupport },
  ];

  return (
    <section
      id="reviews"
      data-testid="google-reviews-section"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="max-w-2xl space-y-2.5 sm:space-y-3 mb-8 sm:mb-10">
          <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
            {ui.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight text-balance">
            {ui.heading}
          </h2>
          <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {ui.subtitle}
          </p>
        </ScrollReveal>

        {/* Official Google Maps Aggregate Rating Banner */}
        <ScrollReveal className="rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-8 mb-6 sm:mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0">
                  <GoogleMark className="w-6 h-6" />
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span
                    data-testid="google-maps-rating-score"
                    className="text-4xl sm:text-5xl font-extrabold text-slate-950 dark:text-white tabular-nums tracking-tight"
                  >
                    {COMPUMOB_MAPS_PROFILE.rating.toFixed(1)}
                  </span>
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {ui.outOfFive}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 sm:border-s sm:border-slate-200 sm:dark:border-slate-800 sm:ps-7">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5">
                  <StarRow rating={COMPUMOB_MAPS_PROFILE.rating} size="md" />
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {ui.sourceBadge}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {ui.basedOnReviews(COMPUMOB_MAPS_PROFILE.totalReviews)}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400 shrink-0" aria-hidden="true" />
                  <span>{ui.verifiedListingLabel}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href={COMPUMOB_MAPS_PROFILE.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="open-google-maps-reviews"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-xl sm:rounded-lg text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{ui.viewOnGoogleMapsBtn}</span>
              </a>
              <a
                href={COMPUMOB_MAPS_PROFILE.writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-xl sm:rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors whitespace-nowrap"
              >
                <PenLine className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{ui.writeReviewBtn}</span>
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Interactive Topic Filter Tabs — single clean scrollable row on mobile */}
        <div className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
          <div
            role="tablist"
            aria-label={ui.eyebrow}
            className="inline-flex flex-nowrap items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
          >
            {filterTabs.map((tab) => {
              const isSelected = topic === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setTopic(tab.id)}
                  className={`px-3.5 py-2 sm:py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Review Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={topic}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: PRECISION_EASE }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
          >
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between gap-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        aria-hidden="true"
                        className="w-10 h-10 rounded-full bg-slate-900 dark:bg-[#0052cc] text-white text-xs font-bold flex items-center justify-center shrink-0"
                      >
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-950 dark:text-white truncate">
                          {review.author}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {review.roleOrArea}
                        </p>
                      </div>
                    </div>
                    <GoogleMark className="w-4 h-4 shrink-0 mt-0.5" />
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <StarRow rating={review.rating} size="sm" />
                    <span aria-hidden="true">·</span>
                    <span>{review.dateLabel}</span>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    “{review.text}”
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0052cc] dark:text-blue-400 truncate">
                    {review.serviceTag}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 shrink-0">
                    {ui.verifiedOnMapsLabel}
                  </span>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Source Attribution & Live Verification Note */}
        <p className="mt-6 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          {ui.transparencyNote}
        </p>
      </div>
    </section>
  );
}
