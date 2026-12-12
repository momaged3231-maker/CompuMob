import {
  sanitizeSiteLayoutConfig,
  type CmsArticleRecord,
  type CmsProjectRecord,
  type SiteLayoutConfig,
} from './cmsValidation';
import {
  sanitizeEstimatorConfig,
  type CostEstimatorConfig,
} from './costEstimator';
import {
  sanitizeSocialHubConfig,
  type SocialHubConfig,
} from './socialHub';
import {
  sanitizeHeaderConfig,
  type HeaderConfig,
} from './headerConfig';
import {
  sanitizePageSectionsConfig,
  type PageSectionsConfig,
} from './pageSections';

export const PUBLIC_CMS_CACHE_KEY = 'compumob_public_cms_v1';
export const PUBLIC_CMS_MAX_AGE_MS = 1000 * 60 * 60 * 6; // 6 hours max stale window

export interface CachedPublicCmsPayload {
  savedAt: number;
  layout: SiteLayoutConfig;
  estimatorConfig: CostEstimatorConfig;
  socialHubConfig: SocialHubConfig;
  headerConfig: HeaderConfig;
  pageSectionsConfig: PageSectionsConfig;
  projects: CmsProjectRecord[];
  articles: CmsArticleRecord[];
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getDefaultStorage(): StorageLike | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readCachedPublicCms(
  storage: StorageLike | null = getDefaultStorage(),
  nowMs = Date.now(),
): CachedPublicCmsPayload | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(PUBLIC_CMS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedPublicCmsPayload>;
    if (
      typeof parsed.savedAt !== 'number' ||
      nowMs - parsed.savedAt > PUBLIC_CMS_MAX_AGE_MS
    ) {
      return null;
    }
    return {
      savedAt: parsed.savedAt,
      layout: sanitizeSiteLayoutConfig(parsed.layout),
      estimatorConfig: sanitizeEstimatorConfig(parsed.estimatorConfig),
      socialHubConfig: sanitizeSocialHubConfig(parsed.socialHubConfig),
      headerConfig: sanitizeHeaderConfig(parsed.headerConfig),
      pageSectionsConfig: sanitizePageSectionsConfig(parsed.pageSectionsConfig),
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      articles: Array.isArray(parsed.articles) ? parsed.articles : [],
    };
  } catch {
    return null;
  }
}

export function writeCachedPublicCms(
  payload: Omit<
    CachedPublicCmsPayload,
    'savedAt' | 'estimatorConfig' | 'socialHubConfig' | 'headerConfig' | 'pageSectionsConfig'
  > & {
    estimatorConfig?: CostEstimatorConfig;
    socialHubConfig?: SocialHubConfig;
    headerConfig?: HeaderConfig;
    pageSectionsConfig?: PageSectionsConfig;
  },
  storage: StorageLike | null = getDefaultStorage(),
  nowMs = Date.now(),
): void {
  if (!storage) return;
  try {
    const record: CachedPublicCmsPayload = {
      savedAt: nowMs,
      layout: sanitizeSiteLayoutConfig(payload.layout),
      estimatorConfig: sanitizeEstimatorConfig(payload.estimatorConfig),
      socialHubConfig: sanitizeSocialHubConfig(payload.socialHubConfig),
      headerConfig: sanitizeHeaderConfig(payload.headerConfig),
      pageSectionsConfig: sanitizePageSectionsConfig(payload.pageSectionsConfig),
      projects: payload.projects,
      articles: payload.articles,
    };
    storage.setItem(PUBLIC_CMS_CACHE_KEY, JSON.stringify(record));
  } catch {
    // ignore storage quota errors
  }
}

export function clearCachedPublicCms(
  storage: StorageLike | null = getDefaultStorage(),
): void {
  if (!storage) return;
  try {
    storage.removeItem(PUBLIC_CMS_CACHE_KEY);
  } catch {
    // ignore
  }
}
