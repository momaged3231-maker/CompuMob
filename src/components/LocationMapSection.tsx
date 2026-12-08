import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  Car,
  Crosshair,
  ExternalLink,
  Footprints,
  Loader2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { CONTACT_PHONES } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

// Dahab, South Sinai geographic center (used strictly as viewport bias & initial camera)
const DAHAB_CENTER = { lat: 28.5009, lng: 34.5136 };

// Google Maps JS API loads once per page; preserve initial language across remounts
let loadedApiLocale: Locale | null = null;

interface MapsLatLng {
  lat(): number;
  lng(): number;
}

interface MapsPolyline {
  setMap(map: unknown): void;
}

interface MapsLatLngBounds {
  extend?: (point: unknown) => void;
}

interface ResolvedPlace {
  id?: string;
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number };
  googleMapsURI: string;
}

interface AutocompleteOption {
  placeId: string;
  primaryText: string;
  secondaryText: string;
  fullText: string;
}

interface RouteSummary {
  distanceText: string;
  durationText: string;
  travelMode: 'DRIVE' | 'WALK';
}

interface LocationMapSectionProps {
  locale: Locale;
  copy: UiCopy;
}

function isQuotaError(err: unknown): boolean {
  const text =
    err instanceof Error
      ? `${err.name} ${err.message}`
      : typeof err === 'string'
        ? err
        : JSON.stringify(err ?? '');
  return /OVER_QUERY_LIMIT|RESOURCE_EXHAUSTED|QuotaExceeded|OverQuotaMapError|\b429\b/i.test(
    text,
  );
}

function formatDistance(meters: number): string {
  if (!Number.isFinite(meters) || meters <= 0) return '—';
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(1)} km`;
  }
  return `${Math.round(meters)} m`;
}

function formatDuration(durationMillis: number): string {
  if (!Number.isFinite(durationMillis) || durationMillis <= 0) return '—';
  const totalMinutes = Math.max(1, Math.round(durationMillis / 60000));
  if (totalMinutes < 60) {
    return `${totalMinutes} min`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} h ${mins} min` : `${hours} h`;
}

interface InnerMapProps {
  copy: UiCopy;
  place: ResolvedPlace | null;
  originCoords: { lat: number; lng: number } | null;
  travelMode: 'DRIVE' | 'WALK';
  routeRequestNonce: number;
  onPlaceResolved: (place: ResolvedPlace | null) => void;
  onPlaceLoadingChange: (loading: boolean) => void;
  onRouteSummaryChange: (summary: RouteSummary | null) => void;
  onRouteErrorChange: (error: string | null) => void;
  onRouteLoadingChange: (loading: boolean) => void;
}

function DahabInteractiveMap({
  copy,
  place,
  originCoords,
  travelMode,
  routeRequestNonce,
  onPlaceResolved,
  onPlaceLoadingChange,
  onRouteSummaryChange,
  onRouteErrorChange,
  onRouteLoadingChange,
}: InnerMapProps) {
  const map = useMap();
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const lastPlaceFetchKeyRef = useRef<string | null>(null);
  const lastRouteKeyRef = useRef<string | null>(null);
  const polylinesRef = useRef<MapsPolyline[]>([]);

  const onPlaceResolvedRef = useRef(onPlaceResolved);
  const onPlaceLoadingRef = useRef(onPlaceLoadingChange);
  const onRouteSummaryRef = useRef(onRouteSummaryChange);
  const onRouteErrorRef = useRef(onRouteErrorChange);
  const onRouteLoadingRef = useRef(onRouteLoadingChange);
  onPlaceResolvedRef.current = onPlaceResolved;
  onPlaceLoadingRef.current = onPlaceLoadingChange;
  onRouteSummaryRef.current = onRouteSummaryChange;
  onRouteErrorRef.current = onRouteErrorChange;
  onRouteLoadingRef.current = onRouteLoadingChange;

  const clearPolylines = useCallback(() => {
    for (const poly of polylinesRef.current) {
      poly.setMap(null);
    }
    polylinesRef.current = [];
  }, []);

  // Fetch live Compu Mob Dahab place data via Places API (New) once per mount
  useEffect(() => {
    if (!placesLib) return;
    const fetchKey = 'compumob-dahab-primary';
    if (lastPlaceFetchKeyRef.current === fetchKey) return;
    lastPlaceFetchKeyRef.current = fetchKey;

    let cancelled = false;
    onPlaceLoadingRef.current(true);

    const runPlaceLookup = async () => {
      try {
        const PlaceClass = (placesLib as unknown as {
          Place: {
            searchByText: (req: Record<string, unknown>) => Promise<{
              places?: Array<{
                id?: string;
                displayName?: string;
                formattedAddress?: string;
                location?: MapsLatLng;
                googleMapsURI?: string;
              }>;
            }>;
          };
        }).Place;

        const fields = [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'googleMapsURI',
        ];

        let result = await PlaceClass.searchByText({
          textQuery: 'Compu Mob Dahab',
          fields,
          locationBias: { center: DAHAB_CENTER, radius: 10000 },
          maxResultCount: 1,
        });

        let first = result.places?.[0];
        if (!first?.location) {
          result = await PlaceClass.searchByText({
            textQuery: 'Dahab, South Sinai, Egypt',
            fields,
            maxResultCount: 1,
          });
          first = result.places?.[0];
        }

        if (cancelled) return;

        if (first?.location) {
          const lat = first.location.lat();
          const lng = first.location.lng();
          const resolved: ResolvedPlace = {
            id: first.id,
            displayName: first.displayName || 'Compu Mob — Dahab',
            formattedAddress: first.formattedAddress || '',
            location: { lat, lng },
            googleMapsURI:
              first.googleMapsURI ||
              `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
          };
          onPlaceResolvedRef.current(resolved);
          if (map) {
            map.panTo(resolved.location);
            map.setZoom(15);
          }
        }
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      } finally {
        if (!cancelled) {
          onPlaceLoadingRef.current(false);
        }
      }
    };

    void runPlaceLookup();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  // Compute driving/walking route using modern Routes API when user requests directions
  const destinationLat = place?.location.lat ?? DAHAB_CENTER.lat;
  const destinationLng = place?.location.lng ?? DAHAB_CENTER.lng;
  const originLat = originCoords?.lat ?? null;
  const originLng = originCoords?.lng ?? null;

  useEffect(() => {
    if (!map || !routesLib || originLat === null || originLng === null) {
      clearPolylines();
      onRouteSummaryRef.current(null);
      lastRouteKeyRef.current = null;
      return;
    }

    const routeKey = `${originLat.toFixed(5)},${originLng.toFixed(5)}->${destinationLat.toFixed(5)},${destinationLng.toFixed(5)}:${travelMode}:${routeRequestNonce}`;
    if (lastRouteKeyRef.current === routeKey) return;
    lastRouteKeyRef.current = routeKey;

    let cancelled = false;
    onRouteLoadingRef.current(true);
    onRouteErrorRef.current(null);
    clearPolylines();

    const compute = async () => {
      try {
        const RouteClass = (routesLib as unknown as {
          Route: {
            computeRoutes: (req: Record<string, unknown>) => Promise<{
              routes?: Array<{
                distanceMeters?: number;
                durationMillis?: number;
                viewport?: MapsLatLngBounds;
                createPolylines: (opts?: Record<string, unknown>) => MapsPolyline[];
              }>;
            }>;
          };
        }).Route;

        const { routes } = await RouteClass.computeRoutes({
          origin: { lat: originLat, lng: originLng },
          destination: { lat: destinationLat, lng: destinationLng },
          travelMode,
          fields: ['path', 'viewport', 'distanceMeters', 'durationMillis'],
        });

        if (cancelled) return;

        const primaryRoute = routes?.[0];
        if (!primaryRoute) {
          onRouteErrorRef.current(copy.mapSection.routeError);
          onRouteSummaryRef.current(null);
          return;
        }

        const polylines = primaryRoute.createPolylines({
          polylineOptions: {
            strokeColor: '#0052cc',
            strokeOpacity: 0.92,
            strokeWeight: 5,
          },
        });

        polylines.forEach((p) => p.setMap(map));
        polylinesRef.current = polylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, 48);
        }

        onRouteSummaryRef.current({
          distanceText: formatDistance(primaryRoute.distanceMeters ?? 0),
          durationText: formatDuration(primaryRoute.durationMillis ?? 0),
          travelMode,
        });
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onRouteErrorRef.current(copy.mapSection.routeError);
        onRouteSummaryRef.current(null);
      } finally {
        if (!cancelled) {
          onRouteLoadingRef.current(false);
        }
      }
    };

    void compute();

    return () => {
      cancelled = true;
      clearPolylines();
    };
  }, [
    map,
    routesLib,
    originLat,
    originLng,
    destinationLat,
    destinationLng,
    travelMode,
    routeRequestNonce,
    clearPolylines,
    copy.mapSection.routeError,
  ]);

  const markerPosition = place?.location ?? DAHAB_CENTER;
  const fallbackMapsUrl = `https://www.google.com/maps/search/?api=1&query=${markerPosition.lat},${markerPosition.lng}`;

  return (
    <div className="relative h-[440px] w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
      {status === APILoadingStatus.LOADING && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-100/90 dark:bg-slate-900/90 text-sm font-medium text-slate-600 dark:text-slate-300 gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-[#0052cc]" aria-hidden="true" />
          <span>{copy.mapSection.loadingMap}</span>
        </div>
      )}

      <GoogleMap
        defaultCenter={DAHAB_CENTER}
        defaultZoom={14}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={markerPosition}
          title={place?.displayName ?? 'Compu Mob — Dahab'}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#0052cc"
            borderColor="#003d99"
            glyphColor="#ffffff"
          />
        </AdvancedMarker>

        {originCoords && (
          <AdvancedMarker position={originCoords}>
            <Pin
              background="#047857"
              borderColor="#065f46"
              glyphColor="#ffffff"
            />
          </AdvancedMarker>
        )}

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 max-w-[240px] text-slate-900 space-y-1.5">
              <p className="text-sm font-bold text-slate-950">
                {place?.displayName ?? 'Compu Mob — Dahab'}
              </p>
              {place?.formattedAddress && (
                <p className="text-xs text-slate-600 leading-relaxed">
                  {place.formattedAddress}
                </p>
              )}
              <a
                href={place?.googleMapsURI || fallbackMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0052cc] hover:underline pt-0.5"
              >
                <span>{copy.mapSection.openInGoogleMaps}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

interface OriginAutocompleteInputProps {
  copy: UiCopy;
  value: string;
  onChange: (value: string) => void;
  onSelectLocation: (coords: { lat: number; lng: number }, label: string) => void;
}

function OriginAutocompleteInput({
  copy,
  value,
  onChange,
  onSelectLocation,
}: OriginAutocompleteInputProps) {
  const placesLib = useMapsLibrary('places');
  const [suggestions, setSuggestions] = useState<AutocompleteOption[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const sessionTokenRef = useRef<object | null>(null);
  const lastQueryRef = useRef('');

  useEffect(() => {
    const trimmed = value.trim();
    if (!placesLib || trimmed.length < 2) {
      setSuggestions([]);
      setOpen(false);
      return;
    }

    if (lastQueryRef.current === trimmed) return;

    const timer = window.setTimeout(async () => {
      lastQueryRef.current = trimmed;
      setLoading(true);
      try {
        const lib = placesLib as unknown as {
          AutocompleteSessionToken: new () => object;
          AutocompleteSuggestion: {
            fetchAutocompleteSuggestions: (req: Record<string, unknown>) => Promise<{
              suggestions?: Array<{
                placePrediction?: {
                  placeId: string;
                  text?: { text?: string };
                  mainText?: { text?: string };
                  secondaryText?: { text?: string };
                };
              }>;
            }>;
          };
        };

        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new lib.AutocompleteSessionToken();
        }

        const { suggestions: raw } =
          await lib.AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: trimmed,
            sessionToken: sessionTokenRef.current,
            locationBias: { center: DAHAB_CENTER, radius: 30000 },
          });

        const parsed: AutocompleteOption[] = (raw ?? [])
          .filter((item) => item.placePrediction?.placeId)
          .slice(0, 5)
          .map((item) => {
            const pred = item.placePrediction!;
            const primaryText = pred.mainText?.text || pred.text?.text || '';
            const secondaryText = pred.secondaryText?.text || '';
            return {
              placeId: pred.placeId,
              primaryText,
              secondaryText,
              fullText: pred.text?.text || primaryText,
            };
          });

        setSuggestions(parsed);
        setOpen(parsed.length > 0);
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [value, placesLib]);

  const handleSelectOption = async (option: AutocompleteOption) => {
    setOpen(false);
    lastQueryRef.current = option.fullText;
    onChange(option.fullText);

    if (!placesLib) return;
    try {
      const PlaceClass = (placesLib as unknown as {
        Place: new (opts: { id: string }) => {
          fetchFields: (req: { fields: string[] }) => Promise<void>;
          location?: MapsLatLng;
        };
      }).Place;

      const selectedPlace = new PlaceClass({ id: option.placeId });
      await selectedPlace.fetchFields({ fields: ['location'] });
      sessionTokenRef.current = null;

      if (selectedPlace.location) {
        onSelectLocation(
          {
            lat: selectedPlace.location.lat(),
            lng: selectedPlace.location.lng(),
          },
          option.fullText,
        );
      }
    } catch (err) {
      if (isQuotaError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
    }
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search
          className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
          }}
          onFocus={() => {
            if (suggestions.length > 0) setOpen(true);
          }}
          placeholder={copy.mapSection.originPlaceholder}
          aria-label={copy.mapSection.originPlaceholder}
          className="w-full rounded-lg bg-white dark:bg-slate-950 ps-10 pe-9 py-2.5 text-sm text-slate-950 dark:text-white border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        {loading && (
          <Loader2
            className="w-4 h-4 animate-spin text-slate-400 absolute top-1/2 -translate-y-1/2 end-3"
            aria-hidden="true"
          />
        )}
      </div>

      {open && suggestions.length > 0 && (
        <ul
          role="listbox"
          className="absolute z-20 mt-1.5 w-full rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden"
        >
          {suggestions.map((option) => (
            <li key={option.placeId}>
              <button
                type="button"
                onClick={() => void handleSelectOption(option)}
                className="w-full text-start px-3.5 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {option.primaryText}
                </p>
                {option.secondaryText && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {option.secondaryText}
                  </p>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function LocationMapSection({ locale, copy }: LocationMapSectionProps) {
  const [initialMapLocale] = useState<Locale>(() => {
    if (!loadedApiLocale) {
      loadedApiLocale = locale;
    }
    return loadedApiLocale;
  });
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [placeLoading, setPlaceLoading] = useState(false);
  const [originQuery, setOriginQuery] = useState('');
  const [originCoords, setOriginCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [travelMode, setTravelMode] = useState<'DRIVE' | 'WALK'>('DRIVE');
  const [routeRequestNonce, setRouteRequestNonce] = useState(0);
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGeoError(copy.mapSection.geoError);
      return;
    }
    setLocating(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setOriginCoords(coords);
        setOriginQuery(
          `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`,
        );
        setRouteRequestNonce((n) => n + 1);
        setLocating(false);
      },
      () => {
        setGeoError(copy.mapSection.geoError);
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const handleClearRoute = () => {
    setOriginCoords(null);
    setOriginQuery('');
    setRouteSummary(null);
    setRouteError(null);
    setGeoError(null);
  };

  const handleRouteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (originCoords) {
      setRouteRequestNonce((n) => n + 1);
    }
  };

  const mapsLink = useMemo(() => {
    if (resolvedPlace?.googleMapsURI) return resolvedPlace.googleMapsURI;
    const target = resolvedPlace?.location ?? DAHAB_CENTER;
    return `https://www.google.com/maps/search/?api=1&query=${target.lat},${target.lng}`;
  }, [resolvedPlace]);

  return (
    <section
      id="location"
      className="scroll-mt-20 py-16 lg:py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10">
          <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
            {copy.mapSection.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {copy.mapSection.heading}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {copy.mapSection.subtitle}
          </p>
        </div>

        {!MAPS_API_KEY ? (
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
            <MapPin className="w-8 h-8 text-[#0052cc] mx-auto" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {copy.mapSection.missingApiKey}
            </p>
          </div>
        ) : (
          <APIProvider apiKey={MAPS_API_KEY} language={initialMapLocale} region="EG">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Interactive Map Column */}
              <div className="lg:col-span-7 space-y-4">
                <DahabInteractiveMap
                  copy={copy}
                  place={resolvedPlace}
                  originCoords={originCoords}
                  travelMode={travelMode}
                  routeRequestNonce={routeRequestNonce}
                  onPlaceResolved={setResolvedPlace}
                  onPlaceLoadingChange={setPlaceLoading}
                  onRouteSummaryChange={setRouteSummary}
                  onRouteErrorChange={setRouteError}
                  onRouteLoadingChange={setRouteLoading}
                />

                {/* Route Distance / Duration Output Bar */}
                {routeSummary && (
                  <div
                    data-testid="map-route-summary"
                    className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-5 py-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="flex flex-wrap items-center gap-6">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {copy.mapSection.routeDistance}
                        </p>
                        <p
                          dir="ltr"
                          className="text-lg font-extrabold tabular-nums text-slate-950 dark:text-white"
                        >
                          {routeSummary.distanceText}
                        </p>
                      </div>
                      <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {copy.mapSection.routeDuration}
                        </p>
                        <p
                          dir="ltr"
                          className="text-lg font-extrabold tabular-nums text-[#0052cc] dark:text-blue-400"
                        >
                          {routeSummary.durationText}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleClearRoute}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.mapSection.clearRoute}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Place Details & Directions Controls Column */}
              <div className="lg:col-span-5 space-y-5">
                {/* Live Resolved Place Card */}
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                          {placeLoading
                            ? copy.mapSection.placeLoading
                            : resolvedPlace?.displayName ?? 'Compu Mob — Dahab'}
                        </h3>
                        {resolvedPlace?.formattedAddress && (
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {resolvedPlace.formattedAddress}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2.5">
                    <a
                      href={mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors whitespace-nowrap"
                    >
                      <Navigation className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.mapSection.openInGoogleMaps}</span>
                    </a>

                    <a
                      href={buildWhatsAppUrl(
                        CONTACT_PHONES[0].international,
                        copy.contactSection.quickWhatsAppPrefill,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.contactSection.whatsappBtn}</span>
                    </a>
                  </div>
                </div>

                {/* Interactive Directions Planner (AutocompleteSuggestion + Geolocation + Routes API) */}
                <form
                  onSubmit={handleRouteSubmit}
                  className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                      {copy.mapSection.calculateRoute}
                    </h3>
                    <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-50 dark:bg-slate-950">
                      <button
                        type="button"
                        onClick={() => setTravelMode('DRIVE')}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          travelMode === 'DRIVE'
                            ? 'bg-[#0052cc] text-white'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                        }`}
                      >
                        <Car className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.mapSection.travelDriving}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTravelMode('WALK')}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          travelMode === 'WALK'
                            ? 'bg-[#0052cc] text-white'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                        }`}
                      >
                        <Footprints className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.mapSection.travelWalking}</span>
                      </button>
                    </div>
                  </div>

                  <OriginAutocompleteInput
                    copy={copy}
                    value={originQuery}
                    onChange={setOriginQuery}
                    onSelectLocation={(coords) => {
                      setOriginCoords(coords);
                      setRouteRequestNonce((n) => n + 1);
                    }}
                  />

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleUseMyLocation}
                      disabled={locating}
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {locating ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Crosshair className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400" aria-hidden="true" />
                      )}
                      <span>
                        {locating
                          ? copy.mapSection.locatingUser
                          : copy.mapSection.useMyLocation}
                      </span>
                    </button>

                    {routeLoading && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        <span>{copy.mapSection.loadingMap}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {copy.mapSection.locationConsentNote}
                  </p>

                  {(geoError || routeError) && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{geoError || routeError}</span>
                    </div>
                  )}
                </form>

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
                        <Phone className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400" aria-hidden="true" />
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
              </div>
            </div>
          </APIProvider>
        )}
      </div>
    </section>
  );
}
