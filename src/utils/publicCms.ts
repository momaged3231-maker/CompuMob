import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  Timestamp,
  where,
} from 'firebase/firestore';
import { db } from '../firebaseCore';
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

function timestampToMs(value: unknown): number | undefined {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  return undefined;
}

export async function fetchPublicProjects(): Promise<CmsProjectRecord[]> {
  const q = query(
    collection(db, 'projects'),
    where('published', '==', true),
    limit(50),
  );
  const snap = await getDocs(q);
  return snap.docs.map((docSnap, idx) => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      index: String(idx + 1).padStart(2, '0'),
      title: String(data.title ?? ''),
      category: data.category,
      serviceSlug: String(data.serviceSlug ?? 'cctv'),
      location: String(data.location ?? ''),
      clientType: String(data.clientType ?? ''),
      year: String(data.year ?? '2026'),
      duration: String(data.duration ?? ''),
      specsLine: String(data.specsLine ?? ''),
      summary: String(data.summary ?? ''),
      challenge: String(data.challenge ?? ''),
      solution: String(data.solution ?? ''),
      deliverables: Array.isArray(data.deliverables) ? data.deliverables : [],
      photos: Array.isArray(data.photos) ? data.photos : [],
      sortOrder: Number(data.sortOrder ?? 0),
      published: Boolean(data.published),
      authorUid: String(data.authorUid ?? ''),
      isCustom: true,
      createdAtMs: timestampToMs(data.createdAt),
      updatedAtMs: timestampToMs(data.updatedAt),
    } as CmsProjectRecord;
  });
}

export async function fetchPublicArticles(): Promise<CmsArticleRecord[]> {
  const q = query(
    collection(db, 'articles'),
    where('published', '==', true),
    limit(50),
  );
  const snap = await getDocs(q);
  return snap.docs
    .map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        title: String(data.title ?? ''),
        category: String(data.category ?? ''),
        summary: String(data.summary ?? ''),
        body: String(data.body ?? ''),
        coverImage: String(data.coverImage ?? ''),
        readTime: String(data.readTime ?? ''),
        sortOrder: Number(data.sortOrder ?? 0),
        published: Boolean(data.published),
        authorUid: String(data.authorUid ?? ''),
        createdAtMs: timestampToMs(data.createdAt),
        updatedAtMs: timestampToMs(data.updatedAt),
      } as CmsArticleRecord;
    })
    .sort(
      (a, b) =>
        a.sortOrder - b.sortOrder || (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0),
    );
}

export async function fetchSiteLayoutConfig(): Promise<SiteLayoutConfig> {
  const snap = await getDoc(doc(db, 'siteConfig', 'layout'));
  if (!snap.exists()) {
    return sanitizeSiteLayoutConfig(null);
  }
  return sanitizeSiteLayoutConfig(snap.data() as Partial<SiteLayoutConfig>);
}

export async function fetchCostEstimatorConfig(): Promise<CostEstimatorConfig> {
  const snap = await getDoc(doc(db, 'siteConfig', 'estimator'));
  if (!snap.exists()) {
    return sanitizeEstimatorConfig(null);
  }
  return sanitizeEstimatorConfig(snap.data() as Partial<CostEstimatorConfig>);
}

export async function fetchSocialHubConfig(): Promise<SocialHubConfig> {
  const snap = await getDoc(doc(db, 'siteConfig', 'socialHub'));
  if (!snap.exists()) {
    return sanitizeSocialHubConfig(null);
  }
  return sanitizeSocialHubConfig(snap.data() as Partial<SocialHubConfig>);
}

export async function fetchHeaderConfig(): Promise<HeaderConfig> {
  const snap = await getDoc(doc(db, 'siteConfig', 'header'));
  if (!snap.exists()) {
    return sanitizeHeaderConfig(null);
  }
  return sanitizeHeaderConfig(snap.data() as Partial<HeaderConfig>);
}

export async function fetchPageSectionsConfig(): Promise<PageSectionsConfig> {
  const snap = await getDoc(doc(db, 'siteConfig', 'sections'));
  if (!snap.exists()) {
    return sanitizePageSectionsConfig(null);
  }
  return sanitizePageSectionsConfig(snap.data() as Partial<PageSectionsConfig>);
}
