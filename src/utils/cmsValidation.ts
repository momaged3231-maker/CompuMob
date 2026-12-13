import type { PortfolioProject, ProjectCategoryId, ProjectPhoto } from '../data/projects';
import {
  ALL_BG_OVERLAY_IDS,
  ALL_BG_PATTERN_IDS,
  normalizeBgOverlay,
  type BgIntensityLevel,
  type BgOverlayMode,
  type BgPatternMode,
} from '../data/backgroundPatterns';

export type { BgIntensityLevel, BgOverlayMode, BgPatternMode };

export type HomeSectionId =
  | 'hero'
  | 'services'
  | 'mobileAccessories'
  | 'estimator'
  | 'whyProcess'
  | 'sectors'
  | 'portfolio'
  | 'articles'
  | 'reviews'
  | 'location'
  | 'faq'
  | 'contact';

export type BrandAccentHex = '#0052cc' | '#0f766e' | '#1d4ed8' | '#b91c1c';
export type PortfolioDisplayMode = 'combined' | 'customOnly';

export interface SiteLayoutConfig {
  sectionOrder: HomeSectionId[];
  hiddenSections: HomeSectionId[];
  bgPattern: BgPatternMode;
  bgOverlay: BgOverlayMode;
  bgIntensity: BgIntensityLevel;
  accentColor: BrandAccentHex;
  portfolioDisplayMode: PortfolioDisplayMode;
  announcementText: string;
  heroHeadlineOverride: string;
  heroSubtitleOverride: string;
}

export interface CmsProjectRecord extends PortfolioProject {
  sortOrder: number;
  published: boolean;
  authorUid: string;
  isCustom: true;
  createdAtMs?: number;
  updatedAtMs?: number;
}

export interface CmsArticleRecord {
  id: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  coverImage: string;
  readTime: string;
  sortOrder: number;
  published: boolean;
  authorUid: string;
  createdAtMs?: number;
  updatedAtMs?: number;
}

export const ALL_HOME_SECTIONS: HomeSectionId[] = [
  'hero',
  'services',
  'mobileAccessories',
  'estimator',
  'whyProcess',
  'sectors',
  'portfolio',
  'articles',
  'reviews',
  'location',
  'faq',
  'contact',
];

export const DEFAULT_SITE_LAYOUT: SiteLayoutConfig = {
  sectionOrder: [...ALL_HOME_SECTIONS],
  hiddenSections: ['mobileAccessories', 'whyProcess', 'sectors', 'faq'],
  bgPattern: 'dots',
  bgOverlay: 'spotlight',
  bgIntensity: 'balanced',
  accentColor: '#0052cc',
  portfolioDisplayMode: 'combined',
  announcementText: '',
  heroHeadlineOverride: '',
  heroSubtitleOverride: '',
};

const VALID_CATEGORIES = new Set<ProjectCategoryId>([
  'cctv',
  'networking',
  'smart-security',
  'audio-pos',
  'ups-it',
]);

const VALID_SERVICE_SLUGS = new Set([
  'cctv',
  'networking',
  'smart-security',
  'it-support',
  'audio-pa',
  'pos',
  'printing-office',
  'ups-power',
  'mobile-accessories',
]);

const VALID_BG_PATTERNS = new Set<BgPatternMode>(ALL_BG_PATTERN_IDS);
const VALID_BG_OVERLAYS = new Set<BgOverlayMode>(ALL_BG_OVERLAY_IDS);
const VALID_BG_INTENSITIES = new Set<BgIntensityLevel>([
  'subtle',
  'balanced',
  'vivid',
]);
const VALID_ACCENTS = new Set<BrandAccentHex>([
  '#0052cc',
  '#0f766e',
  '#1d4ed8',
  '#b91c1c',
]);
const VALID_PORTFOLIO_MODES = new Set<PortfolioDisplayMode>([
  'combined',
  'customOnly',
]);

export function generateSafeDocId(prefix: string): string {
  const randomPart = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${randomPart}`.replace(
    /[^a-zA-Z0-9_-]/g,
    '',
  );
}

export function truncate(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export function isValidImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 600) return false;
  return (
    trimmed.startsWith('/uploads/') ||
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  );
}

export interface ProjectFormInput {
  title: string;
  category: ProjectCategoryId;
  serviceSlug: string;
  location: string;
  clientType: string;
  year: string;
  duration: string;
  specsLine: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  photos: ProjectPhoto[];
  sortOrder: number;
  published: boolean;
}

export function validateAndSanitizeProjectInput(
  input: ProjectFormInput,
): { ok: true; data: ProjectFormInput } | { ok: false; error: string } {
  const title = truncate(input.title, 180);
  if (title.length < 2) {
    return { ok: false, error: 'يرجى إدخال عنوان المشروع (حرفين على الأقل).' };
  }

  const category = VALID_CATEGORIES.has(input.category) ? input.category : 'cctv';
  const serviceSlug = VALID_SERVICE_SLUGS.has(input.serviceSlug)
    ? input.serviceSlug
    : 'cctv';
  const location = truncate(input.location || 'دهب، جنوب سيناء', 120);
  const clientType = truncate(input.clientType || 'منشأة في دهب', 100);
  const rawYear = (input.year || String(new Date().getFullYear())).trim();
  const year = /^20[0-9]{2}$/.test(rawYear)
    ? rawYear
    : String(new Date().getFullYear());
  const duration = truncate(input.duration || 'يوم واحد', 60);
  const specsLine = truncate(input.specsLine || 'Compu Mob · Dahab', 160);
  const summary = truncate(input.summary, 600);
  if (summary.length < 5) {
    return { ok: false, error: 'يرجى كتابة وصف مختصر للمشروع (5 أحرف على الأقل).' };
  }

  const challenge = truncate(input.challenge || '', 1200);
  const solution = truncate(input.solution || '', 1200);
  const deliverables = input.deliverables
    .map((d) => truncate(d, 240))
    .filter(Boolean)
    .slice(0, 10);

  const photos = input.photos
    .map((p) => ({
      src: truncate(p.src, 600),
      alt: truncate(p.alt || title, 240),
      caption: truncate(p.caption || title, 320),
    }))
    .filter((p) => isValidImageUrl(p.src))
    .slice(0, 8);

  if (photos.length === 0) {
    return { ok: false, error: 'يرجى رفع صورة واحدة على الأقل للمشروع.' };
  }

  const sortOrder = Math.max(
    0,
    Math.min(10000, Number.isFinite(input.sortOrder) ? Math.round(input.sortOrder) : 0),
  );

  return {
    ok: true,
    data: {
      title,
      category,
      serviceSlug,
      location: location.length >= 2 ? location : 'دهب',
      clientType: clientType.length >= 2 ? clientType : 'عميل Compu Mob',
      year,
      duration: duration.length >= 1 ? duration : 'يوم واحد',
      specsLine: specsLine.length >= 2 ? specsLine : 'Compu Mob · Dahab',
      summary,
      challenge,
      solution,
      deliverables,
      photos,
      sortOrder,
      published: Boolean(input.published),
    },
  };
}

export interface ArticleFormInput {
  title: string;
  category: string;
  summary: string;
  body: string;
  coverImage: string;
  readTime: string;
  sortOrder: number;
  published: boolean;
}

export function validateAndSanitizeArticleInput(
  input: ArticleFormInput,
): { ok: true; data: ArticleFormInput } | { ok: false; error: string } {
  const title = truncate(input.title, 200);
  if (title.length < 3) {
    return { ok: false, error: 'يرجى إدخال عنوان الموضوع (3 أحرف على الأقل).' };
  }

  const category = truncate(input.category || 'أدلة تقنية', 60);
  const summary = truncate(input.summary, 500);
  if (summary.length < 10) {
    return { ok: false, error: 'يرجى كتابة ملخص قصير للموضوع (10 أحرف على الأقل).' };
  }

  const body = truncate(input.body, 12000);
  if (body.length < 20) {
    return { ok: false, error: 'يرجى كتابة محتوى الموضوع (20 حرفاً على الأقل).' };
  }

  const coverImage = input.coverImage.trim()
    ? isValidImageUrl(input.coverImage)
      ? truncate(input.coverImage, 600)
      : ''
    : '';

  const readTime = truncate(input.readTime || '3 دقائق قراءة', 40);
  const sortOrder = Math.max(
    0,
    Math.min(10000, Number.isFinite(input.sortOrder) ? Math.round(input.sortOrder) : 0),
  );

  return {
    ok: true,
    data: {
      title,
      category: category.length >= 2 ? category : 'تقنية',
      summary,
      body,
      coverImage,
      readTime,
      sortOrder,
      published: Boolean(input.published),
    },
  };
}

export function sanitizeSiteLayoutConfig(
  input: Partial<SiteLayoutConfig> | null | undefined,
): SiteLayoutConfig {
  if (!input) return { ...DEFAULT_SITE_LAYOUT };

  const rawOrder = Array.isArray(input.sectionOrder) ? input.sectionOrder : [];
  const validUniqueOrder: HomeSectionId[] = [];
  for (const id of rawOrder) {
    if (
      ALL_HOME_SECTIONS.includes(id as HomeSectionId) &&
      !validUniqueOrder.includes(id as HomeSectionId)
    ) {
      validUniqueOrder.push(id as HomeSectionId);
    }
  }
  for (const fallbackId of ALL_HOME_SECTIONS) {
    if (!validUniqueOrder.includes(fallbackId)) {
      if (fallbackId === 'mobileAccessories') {
        const servicesIdx = validUniqueOrder.indexOf('services');
        if (servicesIdx !== -1) {
          validUniqueOrder.splice(servicesIdx + 1, 0, fallbackId);
          continue;
        }
      }
      if (fallbackId === 'estimator') {
        const anchorIdx =
          validUniqueOrder.indexOf('mobileAccessories') !== -1
            ? validUniqueOrder.indexOf('mobileAccessories')
            : validUniqueOrder.indexOf('services');
        if (anchorIdx !== -1) {
          validUniqueOrder.splice(anchorIdx + 1, 0, fallbackId);
          continue;
        }
      }
      validUniqueOrder.push(fallbackId);
    }
  }

  const rawHidden = Array.isArray(input.hiddenSections)
    ? input.hiddenSections
    : [];
  const hiddenSections = rawHidden.filter(
    (id): id is HomeSectionId =>
      ALL_HOME_SECTIONS.includes(id as HomeSectionId) && id !== 'hero',
  );

  const bgPattern: BgPatternMode = VALID_BG_PATTERNS.has(
    input.bgPattern as BgPatternMode,
  )
    ? (input.bgPattern as BgPatternMode)
    : DEFAULT_SITE_LAYOUT.bgPattern;

  const rawOverlay: BgOverlayMode = VALID_BG_OVERLAYS.has(
    input.bgOverlay as BgOverlayMode,
  )
    ? (input.bgOverlay as BgOverlayMode)
    : DEFAULT_SITE_LAYOUT.bgOverlay;

  const bgOverlay = normalizeBgOverlay(bgPattern, rawOverlay);

  const bgIntensity: BgIntensityLevel = VALID_BG_INTENSITIES.has(
    input.bgIntensity as BgIntensityLevel,
  )
    ? (input.bgIntensity as BgIntensityLevel)
    : DEFAULT_SITE_LAYOUT.bgIntensity;

  return {
    sectionOrder: validUniqueOrder.slice(0, 15),
    hiddenSections: Array.from(new Set(hiddenSections)).slice(0, 15),
    bgPattern,
    bgOverlay,
    bgIntensity,
    accentColor: VALID_ACCENTS.has(input.accentColor as BrandAccentHex)
      ? (input.accentColor as BrandAccentHex)
      : DEFAULT_SITE_LAYOUT.accentColor,
    portfolioDisplayMode: VALID_PORTFOLIO_MODES.has(
      input.portfolioDisplayMode as PortfolioDisplayMode,
    )
      ? (input.portfolioDisplayMode as PortfolioDisplayMode)
      : DEFAULT_SITE_LAYOUT.portfolioDisplayMode,
    announcementText: truncate(input.announcementText ?? '', 240),
    heroHeadlineOverride: truncate(input.heroHeadlineOverride ?? '', 180),
    heroSubtitleOverride: truncate(input.heroSubtitleOverride ?? '', 500),
  };
}

export function moveSectionInOrder(
  order: HomeSectionId[],
  sectionId: HomeSectionId,
  direction: 'up' | 'down',
): HomeSectionId[] {
  const next = [...order];
  const idx = next.indexOf(sectionId);
  if (idx === -1) return next;
  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= next.length) return next;
  [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
  return next;
}

export function toggleSectionVisibility(
  hidden: HomeSectionId[],
  sectionId: HomeSectionId,
): HomeSectionId[] {
  if (sectionId === 'hero') return hidden; // Hero is always kept visible
  if (hidden.includes(sectionId)) {
    return hidden.filter((id) => id !== sectionId);
  }
  return [...hidden, sectionId];
}

export function mergePortfolioProjects(
  customProjects: CmsProjectRecord[],
  builtInProjects: PortfolioProject[],
  displayMode: PortfolioDisplayMode,
): PortfolioProject[] {
  const sortedCustom = [...customProjects].sort(
    (a, b) => a.sortOrder - b.sortOrder || (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0),
  );
  if (displayMode === 'customOnly' && sortedCustom.length > 0) {
    return sortedCustom;
  }
  return [...sortedCustom, ...builtInProjects];
}
