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
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAILS,
  db,
  FIREBASE_PROJECT_ID,
  handleFirestoreError,
  OperationType,
  storage,
} from '../firebase';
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

export async function compressImageFileToDataUrl(
  file: File,
  maxDimension = 1200,
  quality = 0.78,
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

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/data:([^;]+);base64/);
  const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export async function uploadAdminImage(file: File): Promise<string> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('يجب تسجيل الدخول كمسؤول أولاً لرفع الصور.');
  }
  const idToken = await user.getIdToken();
  const dataUrl = await compressImageFileToDataUrl(file);

  // 1) Try local Express /api/upload-image (active in AI Studio & Node deployments)
  try {
    const response = await fetch('/api/upload-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({ dataUrl }),
    });

    if (response.ok) {
      const payload = (await response.json().catch(() => ({}))) as {
        url?: string;
      };
      if (payload.url) {
        return payload.url;
      }
    } else if (response.status !== 404 && response.status !== 405) {
      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      throw new Error(
        payload.error || 'فشل رفع الصورة، يرجى المحاولة مرة أخرى.',
      );
    }
  } catch (error) {
    if (
      error instanceof Error &&
      !error.message.includes('Failed to fetch') &&
      !error.message.includes('NetworkError')
    ) {
      throw error;
    }
  }

  // 2) Fallback for static Vercel hosting: upload compressed JPEG to Firebase Storage
  try {
    const blob = dataUrlToBlob(dataUrl);
    const randomPart = Math.random().toString(36).slice(2, 8);
    const storagePath = `uploads/${user.uid}/${Date.now()}-${randomPart}.jpg`;
    const storageRef = ref(storage, storagePath);
    await uploadBytes(storageRef, blob, { contentType: 'image/jpeg' });
    return await getDownloadURL(storageRef);
  } catch {
    throw new Error(
      `الاستضافة الثابتة على Vercel تحتاج تفعيل Firebase Storage لرفع الملفات مباشرة (console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/storage)، أو يمكنك إضافة رابط الصورة مباشرة في خانة «إضافة رابط» بالأسفل.`,
    );
  }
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

export async function fetchCostEstimatorConfig(): Promise<CostEstimatorConfig> {
  const docPath = 'siteConfig/estimator';
  try {
    const snap = await getDoc(doc(db, 'siteConfig', 'estimator'));
    if (!snap.exists()) {
      return sanitizeEstimatorConfig(null);
    }
    return sanitizeEstimatorConfig(snap.data() as Partial<CostEstimatorConfig>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

export async function saveCostEstimatorConfig(
  config: CostEstimatorConfig,
  uid: string,
): Promise<CostEstimatorConfig> {
  const clean = sanitizeEstimatorConfig(config);
  const docPath = 'siteConfig/estimator';
  try {
    await setDoc(doc(db, 'siteConfig', 'estimator'), {
      ...clean,
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
    return clean;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function fetchSocialHubConfig(): Promise<SocialHubConfig> {
  const docPath = 'siteConfig/socialHub';
  try {
    const snap = await getDoc(doc(db, 'siteConfig', 'socialHub'));
    if (!snap.exists()) {
      return sanitizeSocialHubConfig(null);
    }
    return sanitizeSocialHubConfig(snap.data() as Partial<SocialHubConfig>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

export async function saveSocialHubConfig(
  config: SocialHubConfig,
  uid: string,
): Promise<SocialHubConfig> {
  const clean = sanitizeSocialHubConfig(config);
  const docPath = 'siteConfig/socialHub';
  try {
    await setDoc(doc(db, 'siteConfig', 'socialHub'), {
      ...clean,
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
    return clean;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function fetchHeaderConfig(): Promise<HeaderConfig> {
  const docPath = 'siteConfig/header';
  try {
    const snap = await getDoc(doc(db, 'siteConfig', 'header'));
    if (!snap.exists()) {
      return sanitizeHeaderConfig(null);
    }
    return sanitizeHeaderConfig(snap.data() as Partial<HeaderConfig>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

export async function saveHeaderConfig(
  config: HeaderConfig,
  uid: string,
): Promise<HeaderConfig> {
  const clean = sanitizeHeaderConfig(config);
  const docPath = 'siteConfig/header';
  try {
    await setDoc(doc(db, 'siteConfig', 'header'), {
      ...clean,
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
    return clean;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function savePageSectionsConfig(
  config: PageSectionsConfig,
  uid: string,
): Promise<PageSectionsConfig> {
  const clean = sanitizePageSectionsConfig(config);
  const docPath = 'siteConfig/sections';
  try {
    await setDoc(doc(db, 'siteConfig', 'sections'), {
      ...clean,
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
    return clean;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export interface AdminAccountRecord {
  id: string;
  email: string;
  displayName?: string;
}

const SIMPLE_EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export async function fetchAdminUsers(): Promise<AdminAccountRecord[]> {
  const path = 'admins';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    return snap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        email: String(data.email ?? docSnap.id),
        displayName:
          typeof data.displayName === 'string' ? data.displayName : undefined,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addAdminEmail(
  rawEmail: string,
  rawDisplayName?: string,
): Promise<void> {
  const email = rawEmail.trim().toLowerCase();
  if (!SIMPLE_EMAIL_RE.test(email) || email.length > 200) {
    throw new Error('يرجى إدخال بريد إلكتروني صحيح (مثال: name@gmail.com).');
  }
  if (BOOTSTRAPPED_ADMIN_EMAILS.some((owner) => owner === email)) {
    throw new Error('هذا البريد مُضاف بالفعل كمالك رئيسي للموقع.');
  }
  const displayName = (rawDisplayName || '').trim().slice(0, 120);
  const docPath = `admins/${email}`;
  const docRef = doc(db, 'admins', email);
  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      if (displayName) {
        await updateDoc(docRef, { displayName });
        return;
      }
      throw new Error('هذا البريد الإلكتروني مضاف بالفعل في قائمة المسؤولين.');
    }
    await setDoc(docRef, {
      email,
      ...(displayName ? { displayName } : {}),
      role: 'admin',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('مضاف بالفعل')
    ) {
      throw error;
    }
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function removeAdminEmail(emailId: string): Promise<void> {
  const normalized = emailId.trim().toLowerCase();
  if (BOOTSTRAPPED_ADMIN_EMAILS.some((owner) => owner === normalized)) {
    throw new Error('لا يمكن إزالة المالك الرئيسي للموقع.');
  }
  const docPath = `admins/${emailId}`;
  try {
    await deleteDoc(doc(db, 'admins', emailId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

