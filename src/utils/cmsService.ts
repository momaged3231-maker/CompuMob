import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  generateSafeDocId,
  sanitizeSiteLayoutConfig,
  validateAndSanitizeArticleInput,
  validateAndSanitizeProjectInput,
  type ArticleFormInput,
  type CmsArticleRecord,
  type CmsProjectRecord,
  type ProjectFormInput,
  type SiteLayoutConfig,
} from './cmsValidation';

function timestampToMs(value: unknown): number | undefined {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  return undefined;
}

export async function compressImageFileToDataUrl(
  file: File,
  maxDimension = 1400,
  quality = 0.82,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('تعذر قراءة ملف الصورة.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('ملف الصورة غير صالح.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('تعذر معالجة الصورة في المتصفح.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadAdminImage(file: File): Promise<string> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('يجب تسجيل الدخول كمسؤول أولاً لرفع الصور.');
  }
  const idToken = await user.getIdToken();
  const dataUrl = await compressImageFileToDataUrl(file);

  const response = await fetch('/api/upload-image', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ dataUrl }),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    url?: string;
    error?: string;
  };
  if (!response.ok || !payload.url) {
    throw new Error(payload.error || 'فشل رفع الصورة، يرجى المحاولة مرة أخرى.');
  }
  return payload.url;
}

export async function fetchPublicProjects(): Promise<CmsProjectRecord[]> {
  const path = 'projects';
  try {
    const q = query(
      collection(db, path),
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
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllProjectsForAdmin(): Promise<CmsProjectRecord[]> {
  const path = 'projects';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap, idx) => {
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
      })
      .sort(
        (a, b) => a.sortOrder - b.sortOrder || (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0),
      );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCmsProject(
  input: ProjectFormInput,
  uid: string,
  existingId?: string,
): Promise<string> {
  const validated = validateAndSanitizeProjectInput(input);
  if (validated.ok === false) {
    throw new Error(validated.error);
  }

  const docId = existingId || generateSafeDocId('proj');
  const docPath = `projects/${docId}`;
  const docRef = doc(db, 'projects', docId);

  try {
    if (existingId) {
      await updateDoc(docRef, {
        ...validated.data,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        ...validated.data,
        authorUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      docPath,
    );
  }
}

export async function deleteCmsProject(projectId: string): Promise<void> {
  const docPath = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export async function fetchPublicArticles(): Promise<CmsArticleRecord[]> {
  const path = 'articles';
  try {
    const q = query(
      collection(db, path),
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
        (a, b) => a.sortOrder - b.sortOrder || (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0),
      );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllArticlesForAdmin(): Promise<CmsArticleRecord[]> {
  const path = 'articles';
  try {
    const q = query(collection(db, path), limit(50));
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
        (a, b) => a.sortOrder - b.sortOrder || (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0),
      );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCmsArticle(
  input: ArticleFormInput,
  uid: string,
  existingId?: string,
): Promise<string> {
  const validated = validateAndSanitizeArticleInput(input);
  if (validated.ok === false) {
    throw new Error(validated.error);
  }

  const docId = existingId || generateSafeDocId('art');
  const docPath = `articles/${docId}`;
  const docRef = doc(db, 'articles', docId);

  try {
    if (existingId) {
      await updateDoc(docRef, {
        ...validated.data,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        ...validated.data,
        authorUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      docPath,
    );
  }
}

export async function deleteCmsArticle(articleId: string): Promise<void> {
  const docPath = `articles/${articleId}`;
  try {
    await deleteDoc(doc(db, 'articles', articleId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export async function fetchSiteLayoutConfig(): Promise<SiteLayoutConfig> {
  const docPath = 'siteConfig/layout';
  try {
    const snap = await getDoc(doc(db, 'siteConfig', 'layout'));
    if (!snap.exists()) {
      return sanitizeSiteLayoutConfig(null);
    }
    return sanitizeSiteLayoutConfig(snap.data() as Partial<SiteLayoutConfig>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

export async function saveSiteLayoutConfig(
  config: SiteLayoutConfig,
  uid: string,
): Promise<SiteLayoutConfig> {
  const clean = sanitizeSiteLayoutConfig(config);
  const docPath = 'siteConfig/layout';
  try {
    await setDoc(doc(db, 'siteConfig', 'layout'), {
      ...clean,
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
    return clean;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}
