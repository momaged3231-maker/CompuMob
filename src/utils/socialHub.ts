import { COMPUMOB_MAPS_PROFILE } from '../data/googleReviews';
import { CONTACT_PHONES } from '../data/services';

export type SocialPlatformId =
  | 'facebook'
  | 'instagram'
  | 'tiktok'
  | 'youtube'
  | 'x'
  | 'linkedin'
  | 'telegram'
  | 'snapchat'
  | 'threads'
  | 'maps'
  | 'website'
  | 'email';

export type QrFgColor = '#0f172a' | '#0052cc' | '#0f766e' | '#b91c1c';

export interface SocialHubPhone {
  id: string;
  display: string;
  international: string;
  labelAr: string;
  labelEn: string;
  enableCall: boolean;
  enableWhatsApp: boolean;
  enabled: boolean;
}

export interface SocialHubLink {
  id: string;
  platform: SocialPlatformId;
  titleAr: string;
  titleEn: string;
  handle: string;
  url: string;
  enabled: boolean;
}

export interface SocialHubConfig {
  configVersion: 1;
  brandName: string;
  taglineAr: string;
  taglineEn: string;
  bioAr: string;
  bioEn: string;
  addressAr: string;
  addressEn: string;
  hoursAr: string;
  hoursEn: string;
  email: string;
  whatsappPrefillAr: string;
  whatsappPrefillEn: string;
  customShareUrl: string;
  qrColor: QrFgColor;
  showVCardButton: boolean;
  showQuickSiteActions: boolean;
  showQrCardOnPublicPage: boolean;
  phones: SocialHubPhone[];
  socials: SocialHubLink[];
}

export const ALLOWED_SOCIAL_PLATFORMS: readonly SocialPlatformId[] = [
  'facebook',
  'instagram',
  'tiktok',
  'youtube',
  'x',
  'linkedin',
  'telegram',
  'snapchat',
  'threads',
  'maps',
  'website',
  'email',
] as const;

export const ALLOWED_QR_COLORS: readonly QrFgColor[] = [
  '#0f172a',
  '#0052cc',
  '#0f766e',
  '#b91c1c',
] as const;

export const MAX_SOCIAL_HUB_PHONES = 6;
export const MAX_SOCIAL_HUB_LINKS = 12;

export const DEFAULT_SOCIAL_HUB_CONFIG: SocialHubConfig = {
  configVersion: 1,
  brandName: 'Compu Mob',
  taglineAr: 'حلول تكنولوجيا المعلومات والأنظمة الأمنية الذكية — دهب',
  taglineEn: 'IT & Smart Security System Solutions — Dahab',
  bioAr:
    'وكيل معتمد لكاميرات Tiandy في دهب منذ 2006 — كاميرات مراقبة، شبكات WiFi، أنظمة ذكية، نقاط بيع POS، حلول UPS، صيانة وطباعة سريعة.',
  bioEn:
    'Authorized Tiandy CCTV dealer in Dahab since 2006 — Surveillance, WiFi Networks, Smart Security, POS, UPS Power, IT Support & Fast Printing.',
  addressAr: 'طريق السلام (Peace Rd) · دهب، جنوب سيناء',
  addressEn: 'Peace Rd · Dahab, South Sinai, Egypt',
  hoursAr: 'يومياً 09:30 صباحاً – 10:00 مساءً',
  hoursEn: 'Daily 09:30 AM – 10:00 PM',
  email: 'info@compumob.com',
  whatsappPrefillAr:
    'مرحباً فريق Compu Mob دهب، أتواصل معكم عبر بطاقة التواصل الرقمية (QR).',
  whatsappPrefillEn:
    'Hello Compu Mob Dahab, reaching out via your QR digital contact card.',
  customShareUrl: '',
  qrColor: '#0f172a',
  showVCardButton: true,
  showQuickSiteActions: true,
  showQrCardOnPublicPage: true,
  phones: [
    {
      id: 'phone-1',
      display: CONTACT_PHONES[0].display,
      international: CONTACT_PHONES[0].international,
      labelAr: 'الخط الأول — استشارات ومعاينات',
      labelEn: 'Line 1 — Consultations & Site Visits',
      enableCall: true,
      enableWhatsApp: true,
      enabled: true,
    },
    {
      id: 'phone-2',
      display: CONTACT_PHONES[1].display,
      international: CONTACT_PHONES[1].international,
      labelAr: 'الخط الثاني — الدعم الفني والطلبات',
      labelEn: 'Line 2 — Technical Support & Orders',
      enableCall: true,
      enableWhatsApp: true,
      enabled: true,
    },
  ],
  socials: [
    {
      id: 'social-facebook',
      platform: 'facebook',
      titleAr: 'صفحة فيسبوك الرسمية',
      titleEn: 'Official Facebook Page',
      handle: 'Compu Mob Dahab',
      url: 'https://www.facebook.com/compumobdahab',
      enabled: true,
    },
    {
      id: 'social-instagram',
      platform: 'instagram',
      titleAr: 'إنستجرام',
      titleEn: 'Instagram',
      handle: '@compumob.dahab',
      url: 'https://www.instagram.com/compumob.dahab',
      enabled: true,
    },
    {
      id: 'social-tiktok',
      platform: 'tiktok',
      titleAr: 'تيك توك',
      titleEn: 'TikTok',
      handle: '@compumob.dahab',
      url: 'https://www.tiktok.com/@compumob.dahab',
      enabled: true,
    },
    {
      id: 'social-maps',
      platform: 'maps',
      titleAr: 'موقعنا وتقييماتنا على Google Maps',
      titleEn: 'Location & Reviews on Google Maps',
      handle: '4.5 ★ · Peace Rd, Dahab',
      url: COMPUMOB_MAPS_PROFILE.mapsPlaceUrl,
      enabled: true,
    },
  ],
};

function sanitizeString(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== 'string') return fallback.slice(0, maxLen);
  return value.trim().slice(0, maxLen);
}

function sanitizeId(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.trim().replace(/[^a-zA-Z0-9_-]/g, '');
  return cleaned.length > 0 ? cleaned.slice(0, 48) : fallback;
}

export function normalizeDigitsForInternational(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (!digits) return '';
  // Egyptian mobile like 010xxxxxxxx -> 2010xxxxxxxx
  if (digits.length === 11 && digits.startsWith('01')) {
    return `2${digits}`;
  }
  return digits.slice(0, 20);
}

export function isValidSocialUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:')
  ) {
    return false;
  }
  if (lower.startsWith('mailto:') || lower.startsWith('tel:')) {
    return trimmed.length <= 320;
  }
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      parsed.hostname.includes('.')
    );
  } catch {
    return false;
  }
}

export function normalizeSocialUrl(
  raw: string,
  platform?: SocialPlatformId,
): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:')
  ) {
    return '';
  }
  if (platform === 'email' && !lower.startsWith('mailto:') && trimmed.includes('@')) {
    return `mailto:${trimmed}`.slice(0, 500);
  }
  if (
    lower.startsWith('https://') ||
    lower.startsWith('http://') ||
    lower.startsWith('mailto:') ||
    lower.startsWith('tel:')
  ) {
    return trimmed.slice(0, 500);
  }
  return `https://${trimmed}`.slice(0, 500);
}

export function sanitizeSocialHubConfig(
  raw?: Partial<SocialHubConfig> | null,
): SocialHubConfig {
  const src = raw && typeof raw === 'object' ? raw : {};

  const qrColor: QrFgColor =
    typeof src.qrColor === 'string' &&
    (ALLOWED_QR_COLORS as readonly string[]).includes(src.qrColor)
      ? (src.qrColor as QrFgColor)
      : DEFAULT_SOCIAL_HUB_CONFIG.qrColor;

  const rawPhones = Array.isArray(src.phones)
    ? src.phones
    : DEFAULT_SOCIAL_HUB_CONFIG.phones;

  const phones: SocialHubPhone[] = rawPhones
    .slice(0, MAX_SOCIAL_HUB_PHONES)
    .map((item, idx) => {
      const p = item && typeof item === 'object' ? item : ({} as Partial<SocialHubPhone>);
      const display = sanitizeString(p.display, '', 28);
      const rawIntl = sanitizeString(p.international, '', 24);
      const international = normalizeDigitsForInternational(rawIntl || display);
      return {
        id: sanitizeId(p.id, `phone-${idx + 1}`),
        display,
        international,
        labelAr: sanitizeString(p.labelAr, `خط التواصل ${idx + 1}`, 80),
        labelEn: sanitizeString(p.labelEn, `Contact Line ${idx + 1}`, 80),
        enableCall: typeof p.enableCall === 'boolean' ? p.enableCall : true,
        enableWhatsApp:
          typeof p.enableWhatsApp === 'boolean' ? p.enableWhatsApp : true,
        enabled: typeof p.enabled === 'boolean' ? p.enabled : true,
      };
    })
    .filter((p) => p.display.length > 0);

  const rawSocials = Array.isArray(src.socials)
    ? src.socials
    : DEFAULT_SOCIAL_HUB_CONFIG.socials;

  const socials: SocialHubLink[] = rawSocials
    .slice(0, MAX_SOCIAL_HUB_LINKS)
    .map((item, idx) => {
      const s = item && typeof item === 'object' ? item : ({} as Partial<SocialHubLink>);
      const platform: SocialPlatformId =
        typeof s.platform === 'string' &&
        (ALLOWED_SOCIAL_PLATFORMS as readonly string[]).includes(s.platform)
          ? (s.platform as SocialPlatformId)
          : 'website';
      const normalizedUrl = normalizeSocialUrl(
        typeof s.url === 'string' ? s.url : '',
        platform,
      );
      return {
        id: sanitizeId(s.id, `social-${idx + 1}`),
        platform,
        titleAr: sanitizeString(s.titleAr, platform, 80),
        titleEn: sanitizeString(s.titleEn, platform, 80),
        handle: sanitizeString(s.handle, '', 80),
        url: normalizedUrl,
        enabled: typeof s.enabled === 'boolean' ? s.enabled : true,
      };
    });

  const customShareRaw = sanitizeString(src.customShareUrl, '', 300);
  const customShareUrl =
    customShareRaw && isValidSocialUrl(customShareRaw)
      ? normalizeSocialUrl(customShareRaw)
      : '';

  return {
    configVersion: 1,
    brandName:
      sanitizeString(src.brandName, DEFAULT_SOCIAL_HUB_CONFIG.brandName, 80) ||
      DEFAULT_SOCIAL_HUB_CONFIG.brandName,
    taglineAr: sanitizeString(
      src.taglineAr,
      DEFAULT_SOCIAL_HUB_CONFIG.taglineAr,
      160,
    ),
    taglineEn: sanitizeString(
      src.taglineEn,
      DEFAULT_SOCIAL_HUB_CONFIG.taglineEn,
      160,
    ),
    bioAr: sanitizeString(src.bioAr, DEFAULT_SOCIAL_HUB_CONFIG.bioAr, 360),
    bioEn: sanitizeString(src.bioEn, DEFAULT_SOCIAL_HUB_CONFIG.bioEn, 360),
    addressAr: sanitizeString(
      src.addressAr,
      DEFAULT_SOCIAL_HUB_CONFIG.addressAr,
      140,
    ),
    addressEn: sanitizeString(
      src.addressEn,
      DEFAULT_SOCIAL_HUB_CONFIG.addressEn,
      140,
    ),
    hoursAr: sanitizeString(src.hoursAr, DEFAULT_SOCIAL_HUB_CONFIG.hoursAr, 100),
    hoursEn: sanitizeString(src.hoursEn, DEFAULT_SOCIAL_HUB_CONFIG.hoursEn, 100),
    email: sanitizeString(src.email, DEFAULT_SOCIAL_HUB_CONFIG.email, 160),
    whatsappPrefillAr: sanitizeString(
      src.whatsappPrefillAr,
      DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillAr,
      240,
    ),
    whatsappPrefillEn: sanitizeString(
      src.whatsappPrefillEn,
      DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillEn,
      240,
    ),
    customShareUrl,
    qrColor,
    showVCardButton:
      typeof src.showVCardButton === 'boolean'
        ? src.showVCardButton
        : DEFAULT_SOCIAL_HUB_CONFIG.showVCardButton,
    showQuickSiteActions:
      typeof src.showQuickSiteActions === 'boolean'
        ? src.showQuickSiteActions
        : DEFAULT_SOCIAL_HUB_CONFIG.showQuickSiteActions,
    showQrCardOnPublicPage:
      typeof src.showQrCardOnPublicPage === 'boolean'
        ? src.showQrCardOnPublicPage
        : DEFAULT_SOCIAL_HUB_CONFIG.showQrCardOnPublicPage,
    phones:
      phones.length > 0 ? phones : [...DEFAULT_SOCIAL_HUB_CONFIG.phones],
    socials,
  };
}

/**
 * Resolves the canonical URL that the QR code should encode.
 * Uses the admin's customShareUrl when configured, otherwise current origin + pathname + '#/connect'.
 */
export function buildSocialHubShareUrl(
  config: Pick<SocialHubConfig, 'customShareUrl'>,
  locationLike?: { origin: string; pathname: string } | null,
): string {
  const custom = config.customShareUrl.trim();
  if (custom && isValidSocialUrl(custom)) {
    return normalizeSocialUrl(custom);
  }
  const loc =
    locationLike ??
    (typeof window !== 'undefined'
      ? { origin: window.location.origin, pathname: window.location.pathname }
      : { origin: 'https://compumob.dahab', pathname: '/' });

  const cleanPath = loc.pathname.endsWith('/') ? loc.pathname : `${loc.pathname}`;
  return `${loc.origin}${cleanPath}#/connect`;
}

function escapeVCardText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/**
 * Generates an RFC 2426 / vCard 3.0 UTF-8 string so customers scanning the QR code
 * can save Compu Mob's numbers, address, website, and social channels directly into their phone contacts.
 */
export function buildVCardString(
  config: SocialHubConfig,
  shareUrl: string,
): string {
  const activePhones = config.phones.filter((p) => p.enabled && p.display.trim());
  const activeSocials = config.socials.filter(
    (s) => s.enabled && s.url.trim() && isValidSocialUrl(s.url),
  );

  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCardText(config.brandName)}`,
    `ORG:${escapeVCardText(config.brandName)}`,
    `TITLE:${escapeVCardText(config.taglineEn || config.taglineAr)}`,
  ];

  activePhones.forEach((phone, index) => {
    const intl = phone.international
      ? `+${phone.international.replace(/^\+/, '')}`
      : phone.display;
    const typeAttr = index === 0 ? 'CELL,VOICE,PREF' : 'WORK,VOICE';
    lines.push(`TEL;TYPE=${typeAttr}:${intl}`);
  });

  if (config.email.trim()) {
    lines.push(`EMAIL;TYPE=WORK:${escapeVCardText(config.email.trim())}`);
  }

  if (shareUrl.trim()) {
    lines.push(`URL:${shareUrl.trim()}`);
  }

  if (config.addressEn.trim() || config.addressAr.trim()) {
    lines.push(
      `ADR;TYPE=WORK:;;${escapeVCardText(
        config.addressEn.trim() || config.addressAr.trim(),
      )};Dahab;South Sinai;;Egypt`,
    );
  }

  const noteParts = [
    config.bioEn.trim() || config.bioAr.trim(),
    ...activeSocials.map((s) => `${s.titleEn || s.titleAr}: ${s.url}`),
  ].filter(Boolean);

  if (noteParts.length > 0) {
    lines.push(`NOTE:${escapeVCardText(noteParts.join(' | '))}`);
  }

  lines.push('END:VCARD');
  return lines.join('\r\n');
}

export function isSocialHubHash(hash: string): boolean {
  const clean = hash.trim().toLowerCase();
  return (
    clean === '#/connect' ||
    clean.startsWith('#/connect/') ||
    clean === '#/qr' ||
    clean === '#/links' ||
    clean === '#/social' ||
    clean === '#/card'
  );
}
