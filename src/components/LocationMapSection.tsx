import { useMemo, useState } from 'react';
import {
  Car,
  ExternalLink,
  Footprints,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Star,
} from 'lucide-react';
import { COMPUMOB_MAPS_PROFILE } from '../data/googleReviews';
import { CONTACT_PHONES } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import { ScrollReveal } from './MotionPrimitives';

interface LocationMapSectionProps {
  locale: Locale;
  copy: UiCopy;
}

type MapViewType = 'm' | 'k';

const MAP_VIEW_LABELS: Record<Locale, { standard: string; satellite: string }> = {
  ar: { standard: 'خريطة', satellite: 'قمر صناعي' },
  en: { standard: 'Map', satellite: 'Satellite' },
  de: { standard: 'Karte', satellite: 'Satellit' },
  fr: { standard: 'Plan', satellite: 'Satellite' },
  ru: { standard: 'Карта', satellite: 'Спутник' },
};

const COMPUMOB_QUERY = COMPUMOB_MAPS_PROFILE.address;

export function LocationMapSection({ locale, copy }: LocationMapSectionProps) {
  const [mapView, setMapView] = useState<MapViewType>('m');
  const [originInput, setOriginInput] = useState('');
  const [travelMode, setTravelMode] = useState<'driving' | 'walking'>('driving');

  const embedUrl = useMemo(() => {
    const params = new URLSearchParams({
      q: 'Compu Mob Dahab',
      hl: locale,
      t: mapView,
      z: '16',
      ie: 'UTF8',
      iwloc: 'B',
      output: 'embed',
    });
    return `https://maps.google.com/maps?${params.toString()}`;
  }, [locale, mapView]);

  const placeLink = COMPUMOB_MAPS_PROFILE.mapsPlaceUrl;

  const directionsLink = useMemo(() => {
    const params = new URLSearchParams({
      api: '1',
      destination: 'Compu Mob Dahab',
      travelmode: travelMode,
    });
    const trimmedOrigin = originInput.trim();
    if (trimmedOrigin) {
      params.set('origin', `${trimmedOrigin}, Dahab, Egypt`);
    }
    return `https://www.google.com/maps/dir/?${params.toString()}`;
  }, [originInput, travelMode]);

  const viewLabels = MAP_VIEW_LABELS[locale];

  return (
    <section
      id="location"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl space-y-2.5 sm:space-y-3">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              {copy.mapSection.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              {copy.mapSection.heading}
            </h2>
            <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {copy.mapSection.subtitle}
            </p>
          </div>

          {/* Standard / Satellite Direct View Switcher */}
          <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setMapView('m')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                mapView === 'm'
                  ? 'bg-[#0052cc] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{viewLabels.standard}</span>
            </button>
            <button
              type="button"
              onClick={() => setMapView('k')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                mapView === 'k'
                  ? 'bg-[#0052cc] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{viewLabels.satellite}</span>
            </button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Direct Keyless Embedded Google Map */}
          <ScrollReveal className="lg:col-span-7 flex">
            <div className="relative h-[300px] sm:h-[420px] lg:h-full lg:min-h-[540px] w-full rounded-2xl sm:rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
              <iframe
                key={`${locale}-${mapView}`}
                title="Compu Mob — Dahab Location Map"
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </ScrollReveal>

          {/* Place Details & Direct Directions Column */}
          <ScrollReveal delay={0.1} className="lg:col-span-5 space-y-5">
            {/* Compu Mob Location Card */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                    Compu Mob — Dahab
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {COMPUMOB_QUERY}
                  </p>
                  <a
                    href="#reviews"
                    className="inline-flex items-center gap-1.5 pt-0.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors"
                  >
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
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5">
                <a
                  href={placeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-xl sm:rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors whitespace-nowrap"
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
                  className="w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-xl sm:rounded-lg text-xs sm:text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.contactSection.whatsappBtn}</span>
                </a>
              </div>
            </div>

            {/* Direct Directions Launcher */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                  {copy.mapSection.calculateRoute}
                </h3>
                <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-50 dark:bg-slate-950">
                  <button
                    type="button"
                    onClick={() => setTravelMode('driving')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      travelMode === 'driving'
                        ? 'bg-[#0052cc] text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <Car className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.mapSection.travelDriving}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTravelMode('walking')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      travelMode === 'walking'
                        ? 'bg-[#0052cc] text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <Footprints className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.mapSection.travelWalking}</span>
                  </button>
                </div>
              </div>

              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={originInput}
                  onChange={(e) => setOriginInput(e.target.value)}
                  placeholder={copy.mapSection.originPlaceholder}
                  aria-label={copy.mapSection.originPlaceholder}
                  className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 ps-10 pe-3.5 py-2.5 text-sm text-slate-950 dark:text-white border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <a
                href={directionsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-[#0052cc] dark:hover:bg-[#003d99] transition-colors"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>{copy.mapSection.calculateRoute}</span>
              </a>
            </div>

            {/* Coverage & Direct Phone Strip */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <p className="text-sm font-bold text-slate-950 dark:text-white">
                {copy.mapSection.serviceCoverageTitle}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {copy.mapSection.serviceCoverageDesc}
              </p>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-4">
                {CONTACT_PHONES.map((contact, idx) => (
                  <a
                    key={contact.display}
                    href={`tel:${contact.display}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors"
                  >
                    <Phone
                      className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <span dir="ltr" className="tabular-nums">
                      {contact.display}
                    </span>
                    <span className="text-slate-400 hidden sm:inline">
                      ({copy.mapSection.phoneLabels[idx]})
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
