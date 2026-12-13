export type HeaderSurfaceStyle = 'solid' | 'glass' | 'floating' | 'tinted';
export type HeaderHeightPreset = 'compact' | 'standard' | 'spacious';
export type HeaderLogoSize = 'sm' | 'md' | 'lg';
export type HeaderNavAlignment = 'center' | 'start' | 'end';
export type HeaderNavLinkStyle = 'underline' | 'pill' | 'minimal';
export type HeaderCtaStyle = 'solid' | 'outline' | 'pill';
export type HeaderCtaTarget = 'contact' | 'whatsapp' | 'estimator' | 'connect';
export type HeaderNavTargetType = 'section' | 'projects' | 'connect' | 'external';

export interface HeaderNavItem {
  id: string;
  targetType: HeaderNavTargetType;
  targetValue: string;
  labelAr: string;
  labelEn: string;
  enabled: boolean;
  openInNewTab: boolean;
}

export interface HeaderConfig {
  configVersion: 1;
  visible: boolean;
  sticky: boolean;
  showScrollProgress: boolean;
  showLogo: boolean;
  showBrandText: boolean;
  showThemeToggle: boolean;
  showLanguageSwitcher: boolean;
  showCtaButton: boolean;
  showQuickCallButton: boolean;
  showQrHubButton: boolean;
  surfaceStyle: HeaderSurfaceStyle;
  heightPreset: HeaderHeightPreset;
  logoSize: HeaderLogoSize;
  navAlignment: HeaderNavAlignment;
  navLinkStyle: HeaderNavLinkStyle;
  ctaStyle: HeaderCtaStyle;
  ctaTarget: HeaderCtaTarget;
  ctaLabelAr: string;
  ctaLabelEn: string;
  navItems: HeaderNavItem[];
}

export const MAX_HEADER_NAV_ITEMS = 10;

export const ALLOWED_HEADER_SURFACES: readonly HeaderSurfaceStyle[] = [
  'solid',
  'glass',
  'floating',
  'tinted',
] as const;

export const ALLOWED_HEADER_HEIGHTS: readonly HeaderHeightPreset[] = [
  'compact',
  'standard',
  'spacious',
] as const;

export const ALLOWED_LOGO_SIZES: readonly HeaderLogoSize[] = [
  'sm',
  'md',
  'lg',
] as const;

export const ALLOWED_NAV_ALIGNMENTS: readonly HeaderNavAlignment[] = [
  'center',
  'start',
  'end',
] as const;

export const ALLOWED_NAV_LINK_STYLES: readonly HeaderNavLinkStyle[] = [
  'underline',
  'pill',
  'minimal',
] as const;

export const ALLOWED_CTA_STYLES: readonly HeaderCtaStyle[] = [
  'solid',
  'outline',
  'pill',
] as const;

export const ALLOWED_CTA_TARGETS: readonly HeaderCtaTarget[] = [
  'contact',
  'whatsapp',
  'estimator',
  'connect',
] as const;

export const ALLOWED_NAV_TARGET_TYPES: readonly HeaderNavTargetType[] = [
  'section',
  'projects',
  'connect',
  'external',
] as const;

export const ALLOWED_HEADER_SECTIONS: readonly string[] = [
  'top',
  'services',
  'mobile-accessories',
  'estimator',
  'portfolio',
  'articles',
  'reviews',
  'location',
  'faq',
  'contact',
] as const;

export const DEFAULT_HEADER_NAV_ITEMS: HeaderNavItem[] = [
  {
    id: 'top',
    targetType: 'section',
    targetValue: 'top',
    labelAr: '',
    labelEn: '',
    enabled: true,
    openInNewTab: false,
  },
  {
    id: 'services',
    targetType: 'section',
    targetValue: 'services',
    labelAr: '',
    labelEn: '',
    enabled: true,
    openInNewTab: false,
  },
  {
    id: 'estimator',
    targetType: 'section',
    targetValue: 'estimator',
    labelAr: '',
    labelEn: '',
    enabled: true,
    openInNewTab: false,
  },
  {
    id: 'projects',
    targetType: 'projects',
    targetValue: 'projects',
    labelAr: '',
    labelEn: '',
    enabled: true,
    openInNewTab: false,
  },
  {
    id: 'location',
    targetType: 'section',
    targetValue: 'location',
    labelAr: '',
    labelEn: '',
    enabled: true,
    openInNewTab: false,
  },
  {
    id: 'connect',
    targetType: 'connect',
    targetValue: 'connect',
    labelAr: '',
    labelEn: '',
    enabled: false,
    openInNewTab: false,
  },
  {
    id: 'contact',
    targetType: 'section',
    targetValue: 'contact',
    labelAr: '',
    labelEn: '',
    enabled: false,
    openInNewTab: false,
  },
];

export const DEFAULT_HEADER_CONFIG: HeaderConfig = {
  configVersion: 1,
  visible: true,
  sticky: true,
  showScrollProgress: true,
  showLogo: true,
  showBrandText: false,
  showThemeToggle: true,
  showLanguageSwitcher: true,
  showCtaButton: true,
  showQuickCallButton: false,
  showQrHubButton: false,
  surfaceStyle: 'solid',
  heightPreset: 'standard',
  logoSize: 'md',
  navAlignment: 'center',
  navLinkStyle: 'underline',
  ctaStyle: 'solid',
  ctaTarget: 'contact',
  ctaLabelAr: '',
  ctaLabelEn: '',
  navItems: DEFAULT_HEADER_NAV_ITEMS.map((item) => ({ ...item })),
};

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function sanitizeId(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.trim().replace(/[^a-zA-Z0-9_-]/g, '');
  return cleaned.length > 0 ? cleaned.slice(0, 48) : fallback;
}

export function isSafeHeaderUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 400) return false;
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:')
  ) {
    return false;
  }
  if (lower.startsWith('tel:') || lower.startsWith('mailto:') || lower.startsWith('#')) {
    return true;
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

export function normalizeHeaderExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed || !isSafeHeaderUrl(trimmed)) return '';
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('https://') ||
    lower.startsWith('http://') ||
    lower.startsWith('tel:') ||
    lower.startsWith('mailto:') ||
    lower.startsWith('#')
  ) {
    return trimmed.slice(0, 400);
  }
  return `https://${trimmed}`.slice(0, 400);
}

function pickEnum<T extends string>(
  value: unknown,
  allowed: readonly T[],
  fallback: T,
): T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : fallback;
}

export function sanitizeHeaderConfig(
  raw?: Partial<HeaderConfig> | null,
): HeaderConfig {
  const src = raw && typeof raw === 'object' ? raw : {};

  const rawItems = Array.isArray(src.navItems)
    ? src.navItems
    : DEFAULT_HEADER_NAV_ITEMS;

  const seenIds = new Set<string>();
  const navItems: HeaderNavItem[] = [];

  for (let i = 0; i < rawItems.length && navItems.length < MAX_HEADER_NAV_ITEMS; i += 1) {
    const entry = rawItems[i];
    if (!entry || typeof entry !== 'object') continue;
    const item = entry as Partial<HeaderNavItem>;

    let id = sanitizeId(item.id, `nav-${i + 1}`);
    while (seenIds.has(id)) {
      id = `${id}-${i + 1}`.slice(0, 48);
    }
    seenIds.add(id);

    const targetType = pickEnum(
      item.targetType,
      ALLOWED_NAV_TARGET_TYPES,
      'section',
    );

    let targetValue = sanitizeString(item.targetValue, 400);
    if (targetType === 'section') {
      targetValue = ALLOWED_HEADER_SECTIONS.includes(targetValue)
        ? targetValue
        : 'top';
    } else if (targetType === 'projects') {
      targetValue = 'projects';
    } else if (targetType === 'connect') {
      targetValue = 'connect';
    } else {
      targetValue = normalizeHeaderExternalUrl(targetValue);
    }

    navItems.push({
      id,
      targetType,
      targetValue,
      labelAr: sanitizeString(item.labelAr, 60),
      labelEn: sanitizeString(item.labelEn, 60),
      enabled: typeof item.enabled === 'boolean' ? item.enabled : true,
      openInNewTab:
        targetType === 'external' && typeof item.openInNewTab === 'boolean'
          ? item.openInNewTab
          : targetType === 'external',
    });
  }

  return {
    configVersion: 1,
    visible:
      typeof src.visible === 'boolean'
        ? src.visible
        : DEFAULT_HEADER_CONFIG.visible,
    sticky:
      typeof src.sticky === 'boolean'
        ? src.sticky
        : DEFAULT_HEADER_CONFIG.sticky,
    showScrollProgress:
      typeof src.showScrollProgress === 'boolean'
        ? src.showScrollProgress
        : DEFAULT_HEADER_CONFIG.showScrollProgress,
    showLogo:
      typeof src.showLogo === 'boolean'
        ? src.showLogo
        : DEFAULT_HEADER_CONFIG.showLogo,
    showBrandText:
      typeof src.showBrandText === 'boolean'
        ? src.showBrandText
        : DEFAULT_HEADER_CONFIG.showBrandText,
    showThemeToggle:
      typeof src.showThemeToggle === 'boolean'
        ? src.showThemeToggle
        : DEFAULT_HEADER_CONFIG.showThemeToggle,
    showLanguageSwitcher:
      typeof src.showLanguageSwitcher === 'boolean'
        ? src.showLanguageSwitcher
        : DEFAULT_HEADER_CONFIG.showLanguageSwitcher,
    showCtaButton:
      typeof src.showCtaButton === 'boolean'
        ? src.showCtaButton
        : DEFAULT_HEADER_CONFIG.showCtaButton,
    showQuickCallButton:
      typeof src.showQuickCallButton === 'boolean'
        ? src.showQuickCallButton
        : DEFAULT_HEADER_CONFIG.showQuickCallButton,
    showQrHubButton:
      typeof src.showQrHubButton === 'boolean'
        ? src.showQrHubButton
        : DEFAULT_HEADER_CONFIG.showQrHubButton,
    surfaceStyle: pickEnum(
      src.surfaceStyle,
      ALLOWED_HEADER_SURFACES,
      DEFAULT_HEADER_CONFIG.surfaceStyle,
    ),
    heightPreset: pickEnum(
      src.heightPreset,
      ALLOWED_HEADER_HEIGHTS,
      DEFAULT_HEADER_CONFIG.heightPreset,
    ),
    logoSize: pickEnum(
      src.logoSize,
      ALLOWED_LOGO_SIZES,
      DEFAULT_HEADER_CONFIG.logoSize,
    ),
    navAlignment: pickEnum(
      src.navAlignment,
      ALLOWED_NAV_ALIGNMENTS,
      DEFAULT_HEADER_CONFIG.navAlignment,
    ),
    navLinkStyle: pickEnum(
      src.navLinkStyle,
      ALLOWED_NAV_LINK_STYLES,
      DEFAULT_HEADER_CONFIG.navLinkStyle,
    ),
    ctaStyle: pickEnum(
      src.ctaStyle,
      ALLOWED_CTA_STYLES,
      DEFAULT_HEADER_CONFIG.ctaStyle,
    ),
    ctaTarget: pickEnum(
      src.ctaTarget,
      ALLOWED_CTA_TARGETS,
      DEFAULT_HEADER_CONFIG.ctaTarget,
    ),
    ctaLabelAr: sanitizeString(src.ctaLabelAr, 50),
    ctaLabelEn: sanitizeString(src.ctaLabelEn, 50),
    navItems:
      navItems.length > 0
        ? navItems
        : DEFAULT_HEADER_NAV_ITEMS.map((item) => ({ ...item })),
  };
}

export function moveHeaderNavItem(
  items: HeaderNavItem[],
  itemId: string,
  direction: 'up' | 'down',
): HeaderNavItem[] {
  const next = [...items];
  const idx = next.findIndex((item) => item.id === itemId);
  if (idx === -1) return next;
  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= next.length) return next;
  [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
  return next;
}

export function toggleHeaderNavItem(
  items: HeaderNavItem[],
  itemId: string,
): HeaderNavItem[] {
  return items.map((item) =>
    item.id === itemId ? { ...item, enabled: !item.enabled } : item,
  );
}
