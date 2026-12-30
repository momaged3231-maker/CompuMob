import { SUPPORTED_LOCALES, type Locale } from '../i18n/types';

/**
 * Stores ONLY an explicit manual language choice made by the visitor.
 * Using a dedicated key separate from the old auto-written key ensures
 * first-time device-language auto-detection works cleanly for every visitor.
 */
export const USER_LOCALE_PREF_KEY = 'compumob_lang_user_pref_v2';

const SUPPORTED_LOCALE_SET = new Set<string>(
  SUPPORTED_LOCALES.map((entry) => entry.code),
);

export function isSupportedLocale(value: unknown): value is Locale {
  return typeof value === 'string' && SUPPORTED_LOCALE_SET.has(value);
}

/**
 * Extracts the primary ISO-639-1 language subtag from a BCP-47 tag
 * (e.g. "de-AT" -> "de", "ar_EG" -> "ar", "fr-FR" -> "fr").
 */
export function extractPrimaryLanguageTag(rawTag: string): string {
  const cleaned = rawTag.trim().toLowerCase();
  if (!cleaned) return '';
  const primary = cleaned.split(/[-_]/)[0] ?? '';
  return /^[a-z]{2,3}$/.test(primary) ? primary : '';
}

/**
 * Matches a prioritized list of device/browser language tags against our
 * 8 supported locales (ar, en, de, fr, ru, zh, ko, ja).
 *
 * - Returns the first supported language in the user's preference list.
 * - If the device reports valid foreign language(s) outside the 8 supported
 *   locales (e.g. Italian, Spanish, Polish), falls back to English ('en')
 *   so international visitors in Dahab get a readable LTR interface.
 * - If no device languages are available, falls back to `emptyFallback` ('ar').
 */
export function matchDeviceLocale(
  deviceLanguages: readonly string[] | null | undefined,
  emptyFallback: Locale = 'ar',
): Locale {
  if (!deviceLanguages || deviceLanguages.length === 0) {
    return emptyFallback;
  }

  let sawValidLanguageTag = false;

  for (const tag of deviceLanguages) {
    if (typeof tag !== 'string') continue;
    const primary = extractPrimaryLanguageTag(tag);
    if (!primary) continue;
    sawValidLanguageTag = true;
    if (isSupportedLocale(primary)) {
      return primary;
    }
  }

  return sawValidLanguageTag ? 'en' : emptyFallback;
}

/**
 * Reads an optional explicit `?lang=` override from either `location.search`
 * or a query string appended to a hash route (e.g. `#/connect?lang=de`).
 */
export function parseQueryLocale(
  search = '',
  hash = '',
): Locale | null {
  const tryParams = (queryString: string): Locale | null => {
    if (!queryString) return null;
    try {
      const params = new URLSearchParams(queryString);
      const raw = params.get('lang')?.trim().toLowerCase();
      if (!raw) return null;
      const primary = extractPrimaryLanguageTag(raw);
      return isSupportedLocale(primary) ? primary : null;
    } catch {
      return null;
    }
  };

  const fromSearch = tryParams(search);
  if (fromSearch) return fromSearch;

  const hashQueryIndex = hash.indexOf('?');
  if (hashQueryIndex >= 0) {
    return tryParams(hash.slice(hashQueryIndex + 1));
  }

  return null;
}

export interface LocaleResolutionInput {
  search?: string;
  hash?: string;
  savedUserPref?: string | null;
  deviceLanguages?: readonly string[] | null;
}

export interface LocaleResolutionResult {
  locale: Locale;
  source: 'query' | 'user' | 'device' | 'default';
}

/**
 * Pure locale resolver with deterministic precedence:
 * 1. Explicit URL `?lang=` parameter
 * 2. Visitor's saved manual language choice
 * 3. Visitor's device/browser language list
 * 4. Default fallback ('ar')
 */
export function resolveInitialLocale(
  input: LocaleResolutionInput = {},
): LocaleResolutionResult {
  const queryLocale = parseQueryLocale(input.search ?? '', input.hash ?? '');
  if (queryLocale) {
    return { locale: queryLocale, source: 'query' };
  }

  const saved = input.savedUserPref?.trim().toLowerCase();
  if (isSupportedLocale(saved)) {
    return { locale: saved, source: 'user' };
  }

  const deviceLanguages = input.deviceLanguages ?? [];
  const hasAnyTag = deviceLanguages.some(
    (tag) => typeof tag === 'string' && extractPrimaryLanguageTag(tag) !== '',
  );
  if (hasAnyTag) {
    return {
      locale: matchDeviceLocale(deviceLanguages, 'ar'),
      source: 'device',
    };
  }

  return { locale: 'ar', source: 'default' };
}

export function getBrowserDeviceLanguages(): string[] {
  if (typeof navigator === 'undefined') return [];
  const tags: string[] = [];
  if (Array.isArray(navigator.languages)) {
    for (const lang of navigator.languages) {
      if (typeof lang === 'string' && lang.trim()) {
        tags.push(lang.trim());
      }
    }
  }
  if (typeof navigator.language === 'string' && navigator.language.trim()) {
    const primary = navigator.language.trim();
    if (!tags.includes(primary)) {
      tags.push(primary);
    }
  }
  return tags;
}

export function readUserLocalePreference(): Locale | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(USER_LOCALE_PREF_KEY);
    return isSupportedLocale(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function saveUserLocalePreference(locale: Locale): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(USER_LOCALE_PREF_KEY, locale);
  } catch {
    // ignore storage errors (private mode / quota)
  }
}

export function detectInitialBrowserLocale(): Locale {
  if (typeof window === 'undefined') return 'ar';
  return resolveInitialLocale({
    search: window.location.search,
    hash: window.location.hash,
    savedUserPref: readUserLocalePreference(),
    deviceLanguages: getBrowserDeviceLanguages(),
  }).locale;
}
