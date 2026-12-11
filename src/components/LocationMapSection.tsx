import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, MapPin, MessageCircle, Star } from 'lucide-react';
import { COMPUMOB_MAPS_PROFILE } from '../data/googleReviews';
import { CONTACT_PHONES } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import {
  ScrollParallaxFrame,
  ScrollReveal,
  SpotlightCard,
} from './MotionPrimitives';

interface LocationMapSectionProps {
  locale: Locale;
  copy: UiCopy;
}

export function LocationMapSection({ locale, copy }: LocationMapSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoadMap) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  const embedUrl = useMemo(() => {
    const params = new URLSearchParams({
      q: 'Compu Mob Dahab',
      hl: locale,
      t: 'm',
      z: '16',
      ie: 'UTF8',
      iwloc: 'B',
      output: 'embed',
    });
    return `https://maps.google.com/maps?${params.toString()}`;
  }, [locale]);

  return (
    <section
      ref={sectionRef}
      id="location"
      className="scroll-mt-20 py-14 sm:py-18 lg:py-24 tech-bg-surface border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-xl space-y-2 mb-10">
          <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
            {copy.mapSection.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {copy.mapSection.heading}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Embedded Google Map (mounted lazily on scroll with subtle depth) */}
          <ScrollParallaxFrame className="lg:col-span-7 flex">
            <div className="relative h-[300px] sm:h-[360px] lg:h-full lg:min-h-[360px] w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 shadow-md shadow-slate-900/5 dark:shadow-black/30">
              {shouldLoadMap ? (
                <iframe
                  key={locale}
                  title="Compu Mob — Dahab Location Map"
                  src={embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-500 dark:text-slate-400">
                  <MapPin className="w-6 h-6 text-[#0052cc] dark:text-blue-400" aria-hidden="true" />
                  <span className="text-sm font-semibold">Compu Mob — Dahab</span>
                </div>
              )}
            </div>
          </ScrollParallaxFrame>

          {/* Single Clean Location Summary Card with Cursor Spotlight */}
          <ScrollReveal delay={0.08} className="lg:col-span-5 flex">
            <SpotlightCard
              as="div"
              enableTilt={false}
              className="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc]/50 dark:hover:border-blue-500/50 p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                      Compu Mob — Dahab
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {COMPUMOB_MAPS_PROFILE.address}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <Star
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    {COMPUMOB_MAPS_PROFILE.rating.toFixed(1)}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="tabular-nums text-slate-500 dark:text-slate-400">
                    {COMPUMOB_MAPS_PROFILE.totalReviews}+ Google Maps
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-3 border-t border-slate-100 dark:border-slate-800">
                  {copy.mapSection.serviceCoverageDesc}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={COMPUMOB_MAPS_PROFILE.mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-sheen flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] shadow-sm shadow-blue-600/20 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-150 whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.mapSection.openInGoogleMaps}</span>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    CONTACT_PHONES[0].international,
                    copy.contactSection.quickWhatsAppPrefill,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-sheen flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm shadow-emerald-700/15 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.contactSection.whatsappBtn}</span>
                </a>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
