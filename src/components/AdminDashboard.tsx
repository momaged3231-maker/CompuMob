import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Calculator,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  ImagePlus,
  Layers,
  LayoutTemplate,
  Loader2,
  LogOut,
  Palette,
  PanelTop,
  Pencil,
  Plus,
  QrCode,
  RotateCcw,
  Save,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { getBackgroundPatternById } from '../data/backgroundPatterns';
import { AdminBackgroundStudio } from './AdminBackgroundStudio';
import { AdminEstimatorSettings } from './AdminEstimatorSettings';
import { AdminHeaderSettings } from './AdminHeaderSettings';
import { AdminSectionsStudio } from './AdminSectionsStudio';
import { AdminSocialHubSettings } from './AdminSocialHubSettings';
import { BlurSwap, CalmRise, MOTION_TOKENS } from './MotionPrimitives';
import type { ProjectCategoryId, ProjectPhoto } from '../data/projects';
import {
  BOOTSTRAPPED_ADMIN_EMAILS,
  FIREBASE_PROJECT_ID,
  signInWithGoogleAdmin,
  signOutAdmin,
} from '../firebase';
import {
  addAdminEmail,
  deleteCmsArticle,
  deleteCmsProject,
  fetchAdminUsers,
  fetchAllArticlesForAdmin,
  fetchAllProjectsForAdmin,
  removeAdminEmail,
  saveCmsArticle,
  saveCmsProject,
  saveCostEstimatorConfig,
  saveHeaderConfig,
  savePageSectionsConfig,
  saveSiteLayoutConfig,
  saveSocialHubConfig,
  uploadAdminImage,
  type AdminAccountRecord,
} from '../utils/cmsService';
import {
  DEFAULT_SITE_LAYOUT,
  moveSectionInOrder,
  toggleSectionVisibility,
  type ArticleFormInput,
  type BgPatternMode,
  type BrandAccentHex,
  type CmsArticleRecord,
  type CmsProjectRecord,
  type HomeSectionId,
  type PortfolioDisplayMode,
  type ProjectFormInput,
  type SiteLayoutConfig,
} from '../utils/cmsValidation';
import {
  DEFAULT_ESTIMATOR_CONFIG,
  sanitizeEstimatorConfig,
  type CostEstimatorConfig,
} from '../utils/costEstimator';
import {
  DEFAULT_HEADER_CONFIG,
  sanitizeHeaderConfig,
  type HeaderConfig,
} from '../utils/headerConfig';
import {
  DEFAULT_PAGE_SECTIONS_CONFIG,
  extractBuiltInOrderAndHidden,
  sanitizePageSectionsConfig,
  syncLayoutIntoPageSections,
  type PageSectionsConfig,
} from '../utils/pageSections';
import {
  DEFAULT_SOCIAL_HUB_CONFIG,
  sanitizeSocialHubConfig,
  type SocialHubConfig,
} from '../utils/socialHub';

interface AdminDashboardProps {
  authReady: boolean;
  authUser: User | null;
  isAdmin: boolean;
  isOwner?: boolean;
  isDark: boolean;
  layoutConfig: SiteLayoutConfig;
  headerConfig: HeaderConfig;
  pageSectionsConfig: PageSectionsConfig;
  estimatorConfig: CostEstimatorConfig;
  socialHubConfig: SocialHubConfig;
  onPreviewLayout?: (draft: SiteLayoutConfig | null) => void;
  onPreviewHeader?: (draft: HeaderConfig | null) => void;
  onLayoutSaved: (
    nextLayout: SiteLayoutConfig,
    syncedSections?: PageSectionsConfig,
  ) => void;
  onHeaderConfigSaved: (next: HeaderConfig) => void;
  onPageSectionsSaved: (
    nextSections: PageSectionsConfig,
    syncedLayout?: SiteLayoutConfig,
  ) => void;
  onEstimatorConfigSaved: (next: CostEstimatorConfig) => void;
  onSocialHubSaved: (next: SocialHubConfig) => void;
  onDataChanged: () => Promise<void>;
  onBackHome: () => void;
  onOpenProjects: () => void;
  onOpenSocialHub: () => void;
}

type AdminTab =
  | 'projects'
  | 'articles'
  | 'sections'
  | 'layout'
  | 'header'
  | 'backgrounds'
  | 'estimator'
  | 'socialHub'
  | 'admins';

const CATEGORY_OPTIONS: { value: ProjectCategoryId; label: string }[] = [
  { value: 'cctv', label: 'كاميرات المراقبة (CCTV / Tiandy)' },
  { value: 'networking', label: 'الشبكات والـ WiFi والفايبر' },
  { value: 'smart-security', label: 'الأقفال والإنذار والأبواب الذكية' },
  { value: 'audio-pos', label: 'الصوتيات ونقاط البيع (Audio / POS)' },
  { value: 'ups-it', label: 'أنظمة UPS والدعم الفني IT' },
];

const SERVICE_OPTIONS: { value: string; label: string }[] = [
  { value: 'cctv', label: 'كاميرات المراقبة (Tiandy)' },
  { value: 'networking', label: 'الشبكات وتغطية الواي فاي' },
  { value: 'smart-security', label: 'الأنظمة الأمنية والأبواب الذكية' },
  { value: 'it-support', label: 'الدعم الفني وعقود الصيانة IT' },
  { value: 'audio-pa', label: 'الأنظمة الصوتية والإذاعة الداخلية' },
  { value: 'pos', label: 'أنظمة الكاشير ونقاط البيع POS' },
  { value: 'printing-office', label: 'الطابعات ومستلزمات المكاتب' },
  { value: 'ups-power', label: 'أنظمة الطاقة الاحتياطية UPS' },
  { value: 'mobile-accessories', label: 'إكسسوارات الموبايل والصوتيات والتصوير' },
];

const SECTION_LABELS: Record<HomeSectionId, { title: string; desc: string }> = {
  hero: {
    title: 'القسم الرئيسي (Hero)',
    desc: 'العنوان الرئيسي ولوحة الخدمات التفاعلية (ظاهر دائماً)',
  },
  services: {
    title: 'خدماتنا الـ 9 المتكاملة',
    desc: 'شبكة بطاقات خدمات Compu Mob في دهب',
  },
  mobileAccessories: {
    title: 'معرض إكسسوارات الموبايل (فرع دهب)',
    desc: 'قسم إكسسوارات الموبايل بصور المحل الحقيقية (شواحن، جرابات، سماعات، إضاءات)',
  },
  estimator: {
    title: 'حاسبة تكلفة الكاميرات والشبكات',
    desc: 'الأداة التفاعلية لحساب التكلفة التقديرية للعملاء في دهب',
  },
  whyProcess: {
    title: 'لماذا Compu Mob وخطوات التنفيذ',
    desc: 'مميزات الشركة وآلية المعاينة والتسليم',
  },
  sectors: {
    title: 'القطاعات التي نخدمها',
    desc: 'الفنادق، المطاعم، الفيلات، المحلات، ومراكز الغوص',
  },
  portfolio: {
    title: 'معرض أعمالنا المختارة',
    desc: 'أحدث 3 مشاريع مصوّرة مع رابط لصفحة أعمالنا الكاملة',
  },
  articles: {
    title: 'المواضيع والأدلة التقنية',
    desc: 'المقالات والتحديثات التي تكتبها من لوحة التحكم',
  },
  reviews: {
    title: 'تقييمات عملائنا على Google Maps',
    desc: 'آراء العملاء وتقييم 4.9 نجوم',
  },
  location: {
    title: 'موقعنا على الخريطة وساعات العمل',
    desc: 'خريطة المقر في دهب وزر الاتجاهات المباشر',
  },
  faq: {
    title: 'الأسئلة الشائعة',
    desc: 'إجابات سريعة حول الضمان والمعاينة والتركيب',
  },
  contact: {
    title: 'نموذج التواصل وطلب المعاينة',
    desc: 'نموذج الواتساب والاتصال المباشر',
  },
};

const ACCENT_COLOR_OPTIONS: {
  hex: BrandAccentHex;
  label: string;
}[] = [
  { hex: '#0052cc', label: 'أزرق Compu Mob' },
  { hex: '#0f766e', label: 'فيروزي تقني' },
  { hex: '#1d4ed8', label: 'أزرق ملكي' },
  { hex: '#b91c1c', label: 'أحمر هندسي' },
];

function createEmptyProjectForm(): ProjectFormInput {
  return {
    title: '',
    category: 'cctv',
    serviceSlug: 'cctv',
    location: 'دهب، جنوب سيناء',
    clientType: 'فندق / منشأة تجارية',
    year: String(new Date().getFullYear()),
    duration: 'يومان',
    specsLine: 'Tiandy · PoE · Dahab',
    summary: '',
    challenge: '',
    solution: '',
    deliverables: [],
    photos: [],
    sortOrder: 0,
    published: true,
  };
}

function createEmptyArticleForm(): ArticleFormInput {
  return {
    title: '',
    category: 'أدلة تقنية',
    summary: '',
    body: '',
    coverImage: '',
    readTime: '3 دقائق قراءة',
    sortOrder: 0,
    published: true,
  };
}

export function AdminDashboard({
  authReady,
  authUser,
  isAdmin,
  isOwner = false,
  isDark,
  layoutConfig,
  headerConfig,
  pageSectionsConfig,
  estimatorConfig,
  socialHubConfig,
  onPreviewLayout,
  onPreviewHeader,
  onLayoutSaved,
  onHeaderConfigSaved,
  onPageSectionsSaved,
  onEstimatorConfigSaved,
  onSocialHubSaved,
  onDataChanged,
  onBackHome,
  onOpenProjects,
  onOpenSocialHub,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [authError, setAuthError] = useState<{
    code?: string;
    message: string;
    isUnauthorizedDomain?: boolean;
    isProviderDisabled?: boolean;
  } | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authTimedOut, setAuthTimedOut] = useState(false);

  useEffect(() => {
    if (authReady) {
      setAuthTimedOut(false);
      return;
    }
    const timer = window.setTimeout(() => setAuthTimedOut(true), 10000);
    return () => window.clearTimeout(timer);
  }, [authReady]);

  // Admin data lists
  const [projects, setProjects] = useState<CmsProjectRecord[]>([]);
  const [articles, setArticles] = useState<CmsArticleRecord[]>([]);
  const [adminAccounts, setAdminAccounts] = useState<AdminAccountRecord[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [savingAdminEmail, setSavingAdminEmail] = useState(false);
  const [adminEmailFeedback, setAdminEmailFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [confirmRemoveAdminId, setConfirmRemoveAdminId] = useState<string | null>(
    null,
  );
  const [loadingLists, setLoadingLists] = useState(false);

  // Project editor state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState<ProjectFormInput>(() =>
    createEmptyProjectForm(),
  );
  const [deliverablesText, setDeliverablesText] = useState('');
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const [savingProject, setSavingProject] = useState(false);
  const [projectFeedback, setProjectFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [confirmDeleteProjectId, setConfirmDeleteProjectId] = useState<string | null>(
    null,
  );

  // Article editor state
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [articleForm, setArticleForm] = useState<ArticleFormInput>(() =>
    createEmptyArticleForm(),
  );
  const [uploadingCover, setUploadingCover] = useState(false);
  const [savingArticle, setSavingArticle] = useState(false);
  const [articleFeedback, setArticleFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [confirmDeleteArticleId, setConfirmDeleteArticleId] = useState<string | null>(
    null,
  );

  // Layout editor state
  const [layoutDraft, setLayoutDraft] = useState<SiteLayoutConfig>(layoutConfig);
  const [savingLayout, setSavingLayout] = useState(false);
  const [layoutFeedback, setLayoutFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Cost Estimator settings state
  const [estimatorDraft, setEstimatorDraft] =
    useState<CostEstimatorConfig>(estimatorConfig);
  const [savingEstimator, setSavingEstimator] = useState(false);
  const [estimatorFeedback, setEstimatorFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Header settings state
  const [headerDraft, setHeaderDraft] = useState<HeaderConfig>(headerConfig);
  const [savingHeader, setSavingHeader] = useState(false);
  const [headerFeedback, setHeaderFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Page Sections & Freestyle Studio state
  const [sectionsDraft, setSectionsDraft] =
    useState<PageSectionsConfig>(pageSectionsConfig);
  const [savingSections, setSavingSections] = useState(false);
  const [sectionsFeedback, setSectionsFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Social & QR Hub settings state
  const [socialHubDraft, setSocialHubDraft] =
    useState<SocialHubConfig>(socialHubConfig);
  const [savingSocialHub, setSavingSocialHub] = useState(false);
  const [socialHubFeedback, setSocialHubFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    setLayoutDraft(layoutConfig);
  }, [layoutConfig]);

  useEffect(() => {
    setHeaderDraft(headerConfig);
  }, [headerConfig]);

  useEffect(() => {
    setSectionsDraft(pageSectionsConfig);
  }, [pageSectionsConfig]);

  useEffect(() => {
    setEstimatorDraft(estimatorConfig);
  }, [estimatorConfig]);

  useEffect(() => {
    setSocialHubDraft(socialHubConfig);
  }, [socialHubConfig]);

  // Live preview of draft background & accent while working inside the Admin Dashboard
  useEffect(() => {
    if (!isAdmin) return;
    onPreviewLayout?.(layoutDraft);
  }, [isAdmin, layoutDraft, onPreviewLayout]);

  useEffect(() => {
    return () => {
      onPreviewLayout?.(null);
    };
  }, [onPreviewLayout]);

  // Live preview of draft Header settings directly on the site's top Header while editing
  useEffect(() => {
    if (!isAdmin) return;
    onPreviewHeader?.(headerDraft);
  }, [isAdmin, headerDraft, onPreviewHeader]);

  useEffect(() => {
    return () => {
      onPreviewHeader?.(null);
    };
  }, [onPreviewHeader]);

  const loadAdminLists = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingLists(true);
    try {
      const [projList, artList, adminsList] = await Promise.all([
        fetchAllProjectsForAdmin(),
        fetchAllArticlesForAdmin(),
        fetchAdminUsers().catch(() => [] as AdminAccountRecord[]),
      ]);
      setProjects(projList);
      setArticles(artList);
      setAdminAccounts(adminsList);
    } catch (error) {
      console.error('Failed loading admin lists:', error);
    } finally {
      setLoadingLists(false);
    }
  }, [isAdmin]);

  const handleAddAdminEmail = async (e: FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail.trim()) return;
    setSavingAdminEmail(true);
    setAdminEmailFeedback(null);
    try {
      await addAdminEmail(newAdminEmail, newAdminName);
      setNewAdminEmail('');
      setNewAdminName('');
      const updated = await fetchAdminUsers();
      setAdminAccounts(updated);
      setAdminEmailFeedback({
        type: 'success',
        text: 'تمت إضافة البريد الإلكتروني إلى قائمة المسؤولين بنجاح! يمكنه الآن تسجيل الدخول عبر #/admin بحساب Google.',
      });
    } catch (error) {
      setAdminEmailFeedback({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'تعذر إضافة الإيميل، تأكد من صحته وحاول مجدداً.',
      });
    } finally {
      setSavingAdminEmail(false);
    }
  };

  const handleRemoveAdminEmail = async (emailId: string) => {
    setAdminEmailFeedback(null);
    try {
      await removeAdminEmail(emailId);
      setConfirmRemoveAdminId(null);
      setAdminAccounts((prev) => prev.filter((a) => a.id !== emailId));
      setAdminEmailFeedback({
        type: 'success',
        text: 'تمت إزالة صلاحية الإدارة من هذا البريد.',
      });
    } catch {
      setAdminEmailFeedback({
        type: 'error',
        text: 'تعذر إزالة هذا البريد، حاول مرة أخرى.',
      });
    }
  };

  useEffect(() => {
    void loadAdminLists();
  }, [loadAdminLists]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setSigningIn(true);
    try {
      await signInWithGoogleAdmin();
    } catch (error) {
      const errObj = error as { code?: string; message?: string } | null;
      const code = errObj?.code || '';
      const rawMsg = errObj?.message || '';

      if (
        code === 'auth/unauthorized-domain' ||
        rawMsg.includes('unauthorized-domain')
      ) {
        const currentHost =
          typeof window !== 'undefined' ? window.location.hostname : '';
        setAuthError({
          code: 'auth/unauthorized-domain',
          isUnauthorizedDomain: true,
          message: `نطاق الموقع الحالي (${currentHost}) غير مضاف بعد في النطاقات المصرح بها داخل Firebase Authentication.`,
        });
      } else if (
        code === 'auth/popup-closed-by-user' ||
        rawMsg.includes('popup-closed')
      ) {
        setAuthError({
          code,
          message: 'تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية.',
        });
      } else if (
        code === 'auth/popup-blocked' ||
        rawMsg.includes('popup-blocked')
      ) {
        setAuthError({
          code,
          message:
            'المتصفح قام بحظر النافذة المنبثقة لتسجيل الدخول. اسمح بالنوافذ المنبثقة لهذا الموقع ثم أعد المحاولة.',
        });
      } else if (
        code === 'auth/operation-not-allowed' ||
        rawMsg.includes('operation-not-allowed')
      ) {
        setAuthError({
          code: 'auth/operation-not-allowed',
          isProviderDisabled: true,
          message:
            'تسجيل الدخول بحساب Google غير مفعّل بعد في إعدادات Firebase Authentication.',
        });
      } else if (
        code === 'auth/network-request-failed' ||
        rawMsg.includes('network-request-failed')
      ) {
        setAuthError({
          code: 'auth/network-request-failed',
          message:
            'تعذر الاتصال بخدمة تسجيل الدخول. تحقق من اتصال الإنترنت ثم أعد المحاولة.',
        });
      } else {
        setAuthError({
          code: code || undefined,
          message:
            'تعذر إتمام تسجيل الدخول بحساب Google. تأكد من السماح بالنافذة المنبثقة أو من تفعيل النطاق في إعدادات Firebase ثم حاول مرة أخرى.',
        });
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSwitchGoogleAccount = async () => {
    setAuthError(null);
    setSigningIn(true);
    try {
      await signOutAdmin();
      await signInWithGoogleAdmin();
    } catch (error) {
      const errObj = error as { code?: string; message?: string } | null;
      const code = errObj?.code || '';
      setAuthError({
        code: code || undefined,
        message:
          code === 'auth/popup-closed-by-user'
            ? 'تم إغلاق نافذة اختيار الحساب قبل إتمام الدخول.'
            : 'تعذر تبديل الحساب الآن. يمكنك المحاولة مرة أخرى.',
      });
    } finally {
      setSigningIn(false);
    }
  };

  const handleCopyHostname = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.hostname);
      setCopiedDomain(true);
      window.setTimeout(() => setCopiedDomain(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  // --- Project handlers ---
  const resetProjectEditor = () => {
    setEditingProjectId(null);
    setProjectForm(createEmptyProjectForm());
    setDeliverablesText('');
    setPhotoUrlInput('');
    setProjectFeedback(null);
  };

  const startEditProject = (proj: CmsProjectRecord) => {
    setEditingProjectId(proj.id);
    setProjectForm({
      title: proj.title,
      category: proj.category,
      serviceSlug: proj.serviceSlug,
      location: proj.location,
      clientType: proj.clientType,
      year: proj.year,
      duration: proj.duration,
      specsLine: proj.specsLine,
      summary: proj.summary,
      challenge: proj.challenge,
      solution: proj.solution,
      deliverables: proj.deliverables,
      photos: proj.photos,
      sortOrder: proj.sortOrder,
      published: proj.published,
    });
    setDeliverablesText(proj.deliverables.join('\n'));
    setPhotoUrlInput('');
    setProjectFeedback(null);
  };

  const handleProjectPhotoFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;

    const remainingSlots = Math.max(0, 8 - projectForm.photos.length);
    if (remainingSlots === 0) {
      setProjectFeedback({
        type: 'error',
        text: 'الحد الأقصى 8 صور لكل مشروع. يمكنك حذف صورة لإضافة غيرها.',
      });
      return;
    }

    const batch = files.slice(0, remainingSlots);
    setUploadingPhotos(true);
    setProjectFeedback(null);

    try {
      const uploaded: ProjectPhoto[] = [];
      for (const file of batch) {
        const url = await uploadAdminImage(file);
        uploaded.push({
          src: url,
          alt: projectForm.title || 'صورة مشروع Compu Mob في دهب',
          caption: projectForm.title || 'تنفيذ فريق Compu Mob — دهب',
        });
      }
      setProjectForm((prev) => ({
        ...prev,
        photos: [...prev.photos, ...uploaded].slice(0, 8),
      }));
      setProjectFeedback({
        type: 'success',
        text: `تم رفع ${uploaded.length} صورة بنجاح.`,
      });
    } catch (error) {
      setProjectFeedback({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'حدث خطأ أثناء رفع الصورة، حاول مرة أخرى.',
      });
    } finally {
      setUploadingPhotos(false);
    }
  };

  const handleAddPhotoUrl = () => {
    const trimmed = photoUrlInput.trim();
    if (!trimmed) return;
    if (projectForm.photos.length >= 8) {
      setProjectFeedback({
        type: 'error',
        text: 'الحد الأقصى 8 صور لكل مشروع.',
      });
      return;
    }
    setProjectForm((prev) => ({
      ...prev,
      photos: [
        ...prev.photos,
        {
          src: trimmed,
          alt: prev.title || 'صورة مشروع Compu Mob',
          caption: prev.title || 'تنفيذ Compu Mob — دهب',
        },
      ],
    }));
    setPhotoUrlInput('');
  };

  const updatePhotoCaption = (index: number, caption: string) => {
    setProjectForm((prev) => ({
      ...prev,
      photos: prev.photos.map((p, i) =>
        i === index ? { ...p, caption, alt: caption || prev.title || p.alt } : p,
      ),
    }));
  };

  const movePhoto = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= projectForm.photos.length) return;
    setProjectForm((prev) => {
      const next = [...prev.photos];
      [next[index], next[target]] = [next[target], next[index]];
      return { ...prev, photos: next };
    });
  };

  const removePhoto = (index: number) => {
    setProjectForm((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }));
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!authUser) return;
    setSavingProject(true);
    setProjectFeedback(null);

    try {
      const deliverables = deliverablesText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      await saveCmsProject(
        {
          ...projectForm,
          deliverables,
        },
        authUser.uid,
        editingProjectId ?? undefined,
      );

      await Promise.all([loadAdminLists(), onDataChanged()]);
      setProjectFeedback({
        type: 'success',
        text: editingProjectId
          ? 'تم تحديث بيانات المشروع وظهوره في صفحة أعمالنا.'
          : 'تم نشر المشروع الجديد بنجاح في صفحة أعمالنا!',
      });
      if (!editingProjectId) {
        setProjectForm(createEmptyProjectForm());
        setDeliverablesText('');
      }
    } catch (error) {
      setProjectFeedback({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'تعذر حفظ المشروع. تأكد من استكمال الحقول المطلوبة.',
      });
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    try {
      await deleteCmsProject(projectId);
      setConfirmDeleteProjectId(null);
      if (editingProjectId === projectId) {
        resetProjectEditor();
      }
      await Promise.all([loadAdminLists(), onDataChanged()]);
      setProjectFeedback({ type: 'success', text: 'تم حذف المشروع بنجاح.' });
    } catch {
      setProjectFeedback({
        type: 'error',
        text: 'تعذر حذف المشروع، يرجى المحاولة مجدداً.',
      });
    }
  };

  // --- Article handlers ---
  const resetArticleEditor = () => {
    setEditingArticleId(null);
    setArticleForm(createEmptyArticleForm());
    setArticleFeedback(null);
  };

  const startEditArticle = (art: CmsArticleRecord) => {
    setEditingArticleId(art.id);
    setArticleForm({
      title: art.title,
      category: art.category,
      summary: art.summary,
      body: art.body,
      coverImage: art.coverImage,
      readTime: art.readTime,
      sortOrder: art.sortOrder,
      published: art.published,
    });
    setArticleFeedback(null);
  };

  const handleArticleCoverUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingCover(true);
    setArticleFeedback(null);
    try {
      const url = await uploadAdminImage(file);
      setArticleForm((prev) => ({ ...prev, coverImage: url }));
      setArticleFeedback({ type: 'success', text: 'تم رفع صورة الغلاف بنجاح.' });
    } catch (error) {
      setArticleFeedback({
        type: 'error',
        text:
          error instanceof Error ? error.message : 'تعذر رفع صورة الغلاف.',
      });
    } finally {
      setUploadingCover(false);
    }
  };

  const handleSaveArticle = async (e: FormEvent) => {
    e.preventDefault();
    if (!authUser) return;
    setSavingArticle(true);
    setArticleFeedback(null);

    try {
      await saveCmsArticle(articleForm, authUser.uid, editingArticleId ?? undefined);
      await Promise.all([loadAdminLists(), onDataChanged()]);
      setArticleFeedback({
        type: 'success',
        text: editingArticleId
          ? 'تم حفظ تعديلات الموضوع بنجاح.'
          : 'تم نشر الموضوع الجديد في الموقع بنجاح!',
      });
      if (!editingArticleId) {
        setArticleForm(createEmptyArticleForm());
      }
    } catch (error) {
      setArticleFeedback({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'تعذر حفظ الموضوع. تأكد من استكمال العنوان والملخص والمحتوى.',
      });
    } finally {
      setSavingArticle(false);
    }
  };

  const handleDeleteArticle = async (articleId: string) => {
    try {
      await deleteCmsArticle(articleId);
      setConfirmDeleteArticleId(null);
      if (editingArticleId === articleId) {
        resetArticleEditor();
      }
      await Promise.all([loadAdminLists(), onDataChanged()]);
      setArticleFeedback({ type: 'success', text: 'تم حذف الموضوع بنجاح.' });
    } catch {
      setArticleFeedback({
        type: 'error',
        text: 'تعذر حذف الموضوع، يرجى المحاولة مجدداً.',
      });
    }
  };

  // --- Layout handlers ---
  const handleSaveLayout = async () => {
    if (!authUser) return;
    setSavingLayout(true);
    setLayoutFeedback(null);
    try {
      const savedLayout = await saveSiteLayoutConfig(layoutDraft, authUser.uid);
      const nextSectionsDraft = syncLayoutIntoPageSections(
        sectionsDraft,
        savedLayout.sectionOrder,
        savedLayout.hiddenSections,
      );
      let syncedSections: PageSectionsConfig = nextSectionsDraft;
      try {
        syncedSections = await savePageSectionsConfig(
          nextSectionsDraft,
          authUser.uid,
        );
      } catch (syncErr) {
        console.warn('Could not mirror layout order to siteConfig/sections:', syncErr);
      }
      setLayoutDraft(savedLayout);
      setSectionsDraft(syncedSections);
      onLayoutSaved(savedLayout, syncedSections);
      setLayoutFeedback({
        type: 'success',
        text: 'تم حفظ تنسيق وترتيب الصفحة وإظهار/إخفاء الأقسام وتطبيقه مباشرة على الموقع!',
      });
    } catch {
      setLayoutFeedback({
        type: 'error',
        text: 'تعذر حفظ إعدادات التنسيق، يرجى المحاولة مرة أخرى.',
      });
    } finally {
      setSavingLayout(false);
    }
  };

  const handleResetLayout = () => {
    setLayoutDraft({ ...DEFAULT_SITE_LAYOUT });
    setLayoutFeedback(null);
  };

  // --- Estimator Settings handlers ---
  const handleSaveEstimator = async () => {
    if (!authUser) return;
    setSavingEstimator(true);
    setEstimatorFeedback(null);
    try {
      const saved = await saveCostEstimatorConfig(estimatorDraft, authUser.uid);
      setEstimatorDraft(saved);
      onEstimatorConfigSaved(saved);
      setEstimatorFeedback({
        type: 'success',
        text: 'تم حفظ إعدادات حاسبة التكلفة وتطبيقها مباشرة على الموقع!',
      });
    } catch {
      setEstimatorFeedback({
        type: 'error',
        text: 'تعذر حفظ إعدادات الحاسبة، تأكد من اتصال الإنترنت وحاول مرة أخرى.',
      });
    } finally {
      setSavingEstimator(false);
    }
  };

  const handleResetEstimator = () => {
    setEstimatorDraft(sanitizeEstimatorConfig(DEFAULT_ESTIMATOR_CONFIG));
    setEstimatorFeedback(null);
  };

  // --- Social & QR Hub handlers ---
  const handleSaveSocialHub = async () => {
    if (!authUser) return;
    setSavingSocialHub(true);
    setSocialHubFeedback(null);
    try {
      const saved = await saveSocialHubConfig(socialHubDraft, authUser.uid);
      setSocialHubDraft(saved);
      onSocialHubSaved(saved);
      setSocialHubFeedback({
        type: 'success',
        text: 'تم حفظ بيانات صفحة السوشيال ميديا وكود الـ QR وتحديثها مباشرة!',
      });
    } catch {
      setSocialHubFeedback({
        type: 'error',
        text: 'تعذر حفظ إعدادات صفحة الـ QR، تأكد من اتصال الإنترنت وحاول مرة أخرى.',
      });
    } finally {
      setSavingSocialHub(false);
    }
  };

  const handleResetSocialHub = () => {
    setSocialHubDraft(sanitizeSocialHubConfig(DEFAULT_SOCIAL_HUB_CONFIG));
    setSocialHubFeedback(null);
  };

  // --- Header Settings handlers ---
  const handleSaveHeader = async () => {
    if (!authUser) return;
    setSavingHeader(true);
    setHeaderFeedback(null);
    try {
      const saved = await saveHeaderConfig(headerDraft, authUser.uid);
      setHeaderDraft(saved);
      onHeaderConfigSaved(saved);
      setHeaderFeedback({
        type: 'success',
        text: 'تم حفظ إعدادات وتنسيق الهيدر وتطبيقها مباشرة على الموقع!',
      });
    } catch {
      setHeaderFeedback({
        type: 'error',
        text: 'تعذر حفظ إعدادات الهيدر، تأكد من اتصال الإنترنت وحاول مرة أخرى.',
      });
    } finally {
      setSavingHeader(false);
    }
  };

  const handleResetHeader = () => {
    setHeaderDraft(sanitizeHeaderConfig(DEFAULT_HEADER_CONFIG));
    setHeaderFeedback(null);
  };

  // --- Page Sections & Freestyle Studio handlers ---
  const handleSaveSections = async () => {
    if (!authUser) return;
    setSavingSections(true);
    setSectionsFeedback(null);
    try {
      const savedSections = await savePageSectionsConfig(
        sectionsDraft,
        authUser.uid,
      );
      const extracted = extractBuiltInOrderAndHidden(
        savedSections,
        layoutDraft.sectionOrder,
        layoutDraft.hiddenSections,
      );
      const nextLayoutDraft: SiteLayoutConfig = {
        ...layoutDraft,
        sectionOrder: extracted.sectionOrder,
        hiddenSections: extracted.hiddenSections,
      };
      let syncedLayout: SiteLayoutConfig = nextLayoutDraft;
      try {
        syncedLayout = await saveSiteLayoutConfig(nextLayoutDraft, authUser.uid);
      } catch (syncErr) {
        console.warn('Could not mirror sections order to siteConfig/layout:', syncErr);
      }
      setSectionsDraft(savedSections);
      setLayoutDraft(syncedLayout);
      onPageSectionsSaved(savedSections, syncedLayout);
      setSectionsFeedback({
        type: 'success',
        text: 'تم حفظ تعديلات الأقسام والـ Freestyle وتطبيقها مباشرة على الموقع!',
      });
    } catch {
      setSectionsFeedback({
        type: 'error',
        text: 'تعذر حفظ إعدادات الأقسام، تأكد من اتصال الإنترنت وحاول مرة أخرى.',
      });
    } finally {
      setSavingSections(false);
    }
  };

  const handleResetSections = () => {
    setSectionsDraft(sanitizePageSectionsConfig(DEFAULT_PAGE_SECTIONS_CONFIG));
    setSectionsFeedback(null);
  };

  // --- Gate 1: Loading Auth ---
  if (!authReady) {
    return (
      <section
        dir="rtl"
        data-testid="admin-dashboard"
        className="min-h-[70vh] bg-slate-50 dark:bg-slate-950 py-16 px-4 flex items-center justify-center"
      >
        <div className="flex flex-col items-center gap-4 text-center max-w-sm">
          <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 text-sm font-semibold">
            <Loader2 className="w-5 h-5 animate-spin text-[#0052cc] dark:text-blue-400" />
            <span>
              {authTimedOut
                ? 'استغرق التحقق وقتاً أطول من المعتاد.'
                : 'جاري التحقق من جلسة الإدارة...'}
            </span>
          </div>
          {authTimedOut && (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة المحاولة</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  // --- Gate 2: Not Signed In ---
  if (!authUser) {
    const currentHost =
      typeof window !== 'undefined' ? window.location.hostname : '';
    const firebaseAuthSettingsUrl = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/authentication/settings`;
    const firebaseSignInProvidersUrl = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/authentication/providers`;

    return (
      <section
        dir="rtl"
        data-testid="admin-dashboard"
        className="min-h-[calc(100vh-80px)] bg-slate-50 dark:bg-slate-950 py-10 sm:py-16 px-4 flex items-center justify-center"
      >
        <CalmRise className="w-full max-w-md rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5 pb-4 border-b border-slate-100 dark:border-slate-800">
            <p className="text-xs font-semibold text-[#0052cc] dark:text-blue-400">
              Compu Mob — إدارة المحتوى
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              لوحة تحكم الموقع
            </h1>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            سجّل الدخول بحسابك المعتمد لرفع مشاريعك وصور الأعمال، وكتابة المواضيع التقنية، والتحكم الكامل في ترتيب وتنسيق أقسام الموقع مباشرة من الموبايل أو الكمبيوتر.
          </p>

          {authError && (
            <div
              data-testid="admin-auth-error"
              className="p-4 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs sm:text-sm text-red-700 dark:text-red-300 space-y-3 leading-relaxed"
            >
              <p className="font-semibold">{authError.message}</p>

              {authError.isUnauthorizedDomain && currentHost && (
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-red-200/80 dark:border-red-900 text-slate-700 dark:text-slate-200 space-y-2.5 text-xs">
                  <p className="font-bold text-slate-900 dark:text-white">
                    خطوة واحدة لتفعيل الدخول على هذا النطاق (10 ثوانٍ):
                  </p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>افتح إعدادات Authentication في Firebase Console من الزر بالأسفل.</li>
                    <li>
                      اختر تبويب <strong dir="ltr">Authorized domains</strong> ثم اضغط{' '}
                      <strong dir="ltr">Add domain</strong>.
                    </li>
                    <li>
                      أضف النطاق التالي واضغط <strong dir="ltr">Add</strong> ثم أعد تسجيل الدخول هنا:
                    </li>
                  </ol>
                  <div className="flex items-center gap-2 pt-1">
                    <code
                      dir="ltr"
                      className="flex-1 px-2.5 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-mono text-xs truncate"
                    >
                      {currentHost}
                    </code>
                    <button
                      type="button"
                      onClick={() => void handleCopyHostname()}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-bold cursor-pointer shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedDomain ? 'تم النسخ' : 'نسخ'}</span>
                    </button>
                  </div>
                  <a
                    href={firebaseAuthSettingsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0052cc] dark:text-blue-400 font-bold hover:underline pt-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>فتح إعدادات النطاقات المصرح بها في Firebase</span>
                  </a>
                </div>
              )}

              {authError.isProviderDisabled && (
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-red-200/80 dark:border-red-900 text-slate-700 dark:text-slate-200 space-y-2 text-xs">
                  <p className="font-bold text-slate-900 dark:text-white">
                    لتفعيل تسجيل الدخول بحساب Google في Firebase:
                  </p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>افتح تبويب <strong dir="ltr">Sign-in method</strong> من الرابط بالأسفل.</li>
                    <li>فعّل خيار <strong dir="ltr">Google</strong> ثم اضغط <strong dir="ltr">Save</strong>.</li>
                  </ol>
                  <a
                    href={firebaseSignInProvidersUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0052cc] dark:text-blue-400 font-bold hover:underline pt-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>فتح Sign-in method في Firebase</span>
                  </a>
                </div>
              )}

              {authError.code &&
                !authError.isUnauthorizedDomain &&
                !authError.isProviderDisabled && (
                  <p dir="ltr" className="text-[11px] font-mono opacity-80">
                    {authError.code}
                  </p>
                )}
            </div>
          )}

          <div className="space-y-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.985 }}
              transition={{ duration: MOTION_TOKENS.duration.instant, ease: MOTION_TOKENS.ease }}
              onClick={handleGoogleSignIn}
              disabled={signingIn}
              data-testid="admin-google-signin"
              className="w-full inline-flex items-center justify-center gap-3 px-5 py-3.5 rounded-lg text-sm sm:text-base font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-slate-900"
            >
              {signingIn ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <span className="w-6 h-6 rounded-md bg-white flex items-center justify-center shrink-0">
                  <img
                    src="/assets/icons/google.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="w-4 h-4"
                    aria-hidden="true"
                  />
                </span>
              )}
              <BlurSwap swapKey={signingIn ? 'signing-in' : 'idle'}>
                {signingIn
                  ? 'جاري فتح نافذة Google...'
                  : 'تسجيل الدخول بحساب Google'}
              </BlurSwap>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.985 }}
              transition={{ duration: MOTION_TOKENS.duration.instant, ease: MOTION_TOKENS.ease }}
              onClick={onBackHome}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-400 dark:focus-visible:ring-offset-slate-900"
            >
              <ArrowRight className="w-4 h-4" />
              <span>العودة إلى الموقع الرئيسي</span>
            </motion.button>
          </div>

          <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 leading-relaxed">
            مخصص لحسابات الإدارة المعتمدة عبر{' '}
            <code
              dir="ltr"
              className="inline-block font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap"
            >
              #/admin
            </code>
          </p>
        </CalmRise>
      </section>
    );
  }

  // --- Gate 3: Signed In But Unauthorized ---
  if (!isAdmin) {
    return (
      <section
        dir="rtl"
        data-testid="admin-dashboard"
        className="min-h-[calc(100vh-80px)] bg-slate-50 dark:bg-slate-950 py-10 sm:py-16 px-4 flex items-center justify-center"
      >
        <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900 shadow-lg p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/70 border border-red-200 dark:border-red-800 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-950 dark:text-white">
                هذا الحساب غير مصرح له بالإدارة
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5" dir="ltr">
                {authUser.email}
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            لوحة التحكم مخصصة فقط لحسابات إدارة الموقع المعتمدة. يرجى تسجيل الخروج والدخول بالحساب المصرح له، أو إضافة هذا البريد من داخل لوحة التحكم بواسطة مالك الموقع.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => void handleSwitchGoogleAccount()}
              disabled={signingIn}
              data-testid="admin-switch-account"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {signingIn ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ShieldCheck className="w-4 h-4" />
              )}
              <span>الدخول بحساب Google آخر</span>
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-900 hover:bg-red-100 dark:hover:bg-red-950 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>تسجيل الخروج</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <span>الموقع</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // --- Authenticated Admin Workspace ---
  return (
    <div
      dir="rtl"
      data-testid="admin-dashboard"
      className="min-h-screen tech-bg-surface py-8 sm:py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Top Admin Header Bar */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0052cc] dark:text-blue-400">
              <ShieldCheck className="w-4 h-4" />
              <span>لوحة تحكم إدارة موقع Compu Mob</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <span dir="ltr" className="text-slate-500 dark:text-slate-400 font-medium">
                {authUser.email}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
              إدارة الأعمال، المواضيع، وتنسيق الصفحة
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSocialHub}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              <span>صفحة QR والتواصل</span>
            </button>
            <button
              type="button"
              onClick={onOpenProjects}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0052cc] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors cursor-pointer"
            >
              <FolderKanban className="w-4 h-4" />
              <span>معاينة صفحة أعمالنا</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>العودة للموقع</span>
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 hover:bg-red-100 dark:hover:bg-red-950 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="أقسام لوحة التحكم"
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'projects'}
            onClick={() => setActiveTab('projects')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'projects'
                ? 'bg-[#0052cc] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <FolderKanban className="w-4 h-4" />
            <span>الأعمال والصور ({projects.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'articles'}
            onClick={() => setActiveTab('articles')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'articles'
                ? 'bg-[#0052cc] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>المواضيع والمقالات ({articles.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'sections'}
            data-testid="admin-tab-sections"
            onClick={() => setActiveTab('sections')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'sections'
                ? 'bg-[#0052cc] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>
              استوديو الأقسام
              {sectionsDraft.customSections.length > 0
                ? ` (${sectionsDraft.customSections.length})`
                : ''}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'layout'}
            onClick={() => setActiveTab('layout')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'layout'
                ? 'bg-[#0052cc] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <LayoutTemplate className="w-4 h-4" />
            <span>تنسيق وترتيب الصفحة</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'header'}
            data-testid="admin-tab-header"
            onClick={() => setActiveTab('header')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'header'
                ? 'bg-[#0052cc] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <PanelTop className="w-4 h-4" />
            <span>إعدادات الهيدر</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'backgrounds'}
            onClick={() => setActiveTab('backgrounds')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'backgrounds'
                ? 'bg-[#0052cc] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>استوديو الخلفيات (25)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'estimator'}
            data-testid="admin-tab-estimator"
            onClick={() => setActiveTab('estimator')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'estimator'
                ? 'bg-[#0052cc] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>إعدادات الحاسبة</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'socialHub'}
            data-testid="admin-tab-social-hub"
            onClick={() => setActiveTab('socialHub')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'socialHub'
                ? 'bg-[#0052cc] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>بطاقة التواصل والسوشيال</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'admins'}
            data-testid="admin-tab-admins"
            onClick={() => setActiveTab('admins')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'admins'
                ? 'bg-[#0052cc] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>
              المسؤولون (الأدمن) (
              {BOOTSTRAPPED_ADMIN_EMAILS.length +
                adminAccounts.filter(
                  (a) =>
                    !BOOTSTRAPPED_ADMIN_EMAILS.some(
                      (o) => o === a.email.toLowerCase(),
                    ),
                ).length}
              )
            </span>
          </button>
        </div>

        {/* ================================================================
            TAB 1: PROJECTS & PHOTOS MANAGER
            ================================================================ */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Existing Projects List */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                  المشاريع المرفوعة ({projects.length})
                </h2>
                <button
                  type="button"
                  onClick={resetProjectEditor}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>مشروع جديد</span>
                </button>
              </div>

              {loadingLists ? (
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
                  جاري تحميل المشاريع...
                </div>
              ) : projects.length === 0 ? (
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-7 text-center space-y-2">
                  <ImagePlus className="w-8 h-8 mx-auto text-[#0052cc] dark:text-blue-400" />
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    لم يتم رفع مشاريع خاصة بعد
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    استخدم النموذج لرفع أول مشروع وصوره من هاتفك أو الكمبيوتر، وسيظهر فوراً في صفحة أعمالنا.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {projects.map((proj) => (
                    <div
                      key={proj.id}
                      className={`rounded-2xl bg-white dark:bg-slate-900 border p-3.5 transition-colors ${
                        editingProjectId === proj.id
                          ? 'border-[#0052cc] dark:border-blue-500 ring-1 ring-[#0052cc]/20'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex gap-3">
                        {proj.photos[0]?.src ? (
                          <img
                            src={proj.photos[0].src}
                            alt={proj.title}
                            loading="lazy"
                            decoding="async"
                            className="w-20 h-20 rounded-xl object-cover shrink-0 bg-slate-100 dark:bg-slate-800"
                          />
                        ) : (
                          <div className="w-20 h-20 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0" />
                        )}

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                                proj.published
                                  ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              {proj.published ? 'منشور' : 'مسودة مخفية'}
                            </span>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              {proj.photos.length} صور · ترتيب {proj.sortOrder}
                            </span>
                          </div>
                          <h3 className="text-sm font-bold text-slate-950 dark:text-white truncate">
                            {proj.title}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {proj.location} · {proj.year}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => startEditProject(proj)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0052cc] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>تعديل</span>
                        </button>

                        {confirmDeleteProjectId === proj.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void handleDeleteProject(proj.id)}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-red-600 hover:bg-red-700 cursor-pointer"
                            >
                              تأكيد الحذف
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteProjectId(null)}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 cursor-pointer"
                            >
                              إلغاء
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteProjectId(proj.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>حذف</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Project Create / Edit Form */}
            <form
              onSubmit={(e) => void handleSaveProject(e)}
              className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
                  {editingProjectId ? 'تعديل المشروع' : 'إضافة مشروع جديد بصوره'}
                </h2>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={resetProjectEditor}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                  >
                    إلغاء التعديل
                  </button>
                )}
              </div>

              {projectFeedback && (
                <div
                  className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium border flex items-center gap-2 ${
                    projectFeedback.type === 'success'
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                      : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{projectFeedback.text}</span>
                </div>
              )}

              {/* Photo Uploader Box */}
              <div className="space-y-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      صور المشروع ({projectForm.photos.length} / 8)
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      ارفع صورة أو عدة صور من موبايلك مباشرة (يتم ضغطها تلقائياً لسرعة التحميل)
                    </p>
                  </div>

                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer">
                    {uploadingPhotos ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                    <span>{uploadingPhotos ? 'جاري الرفع...' : 'اختر صور من جهازك'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={uploadingPhotos || projectForm.photos.length >= 8}
                      onChange={(e) => void handleProjectPhotoFiles(e)}
                      className="sr-only"
                    />
                  </label>
                </div>

                {/* Optional direct image URL */}
                <div className="flex gap-2">
                  <input
                    type="url"
                    dir="ltr"
                    value={photoUrlInput}
                    onChange={(e) => setPhotoUrlInput(e.target.value)}
                    placeholder="أو الصق رابط صورة مباشر (https://...)"
                    className="flex-1 px-3 py-2 rounded-lg text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                  <button
                    type="button"
                    onClick={handleAddPhotoUrl}
                    className="px-3.5 py-2 rounded-lg text-xs font-bold bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 cursor-pointer shrink-0"
                  >
                    إضافة رابط
                  </button>
                </div>

                {projectForm.photos.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {projectForm.photos.map((photo, idx) => (
                      <div
                        key={`${photo.src}-${idx}`}
                        className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden"
                      >
                        <div className="relative aspect-[16/10] bg-slate-900">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2 end-2 flex items-center gap-1">
                            {idx > 0 && (
                              <button
                                type="button"
                                onClick={() => movePhoto(idx, -1)}
                                title="تحريك للأمام"
                                className="w-7 h-7 rounded-lg bg-black/70 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {idx < projectForm.photos.length - 1 && (
                              <button
                                type="button"
                                onClick={() => movePhoto(idx, 1)}
                                title="تحريك للخلف"
                                className="w-7 h-7 rounded-lg bg-black/70 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => removePhoto(idx)}
                              title="حذف الصورة"
                              className="w-7 h-7 rounded-lg bg-red-600/90 text-white flex items-center justify-center hover:bg-red-700 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          {idx === 0 && (
                            <span className="absolute bottom-2 start-2 px-2 py-0.5 rounded-md bg-[#0052cc] text-white text-[10px] font-bold">
                              صورة الغلاف
                            </span>
                          )}
                        </div>
                        <div className="p-2.5">
                          <input
                            type="text"
                            value={photo.caption}
                            onChange={(e) => updatePhotoCaption(idx, e.target.value)}
                            placeholder="وصف مختصر لهذه الصورة..."
                            className="w-full px-2.5 py-1.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#0052cc]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Project Metadata Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    عنوان المشروع *
                  </label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) =>
                      setProjectForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="مثال: تركيب منظومة كاميرات Tiandy 4K لفندق في الممشى السياحي"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    التصنيف في صفحة أعمالنا
                  </label>
                  <select
                    value={projectForm.category}
                    onChange={(e) =>
                      setProjectForm((prev) => ({
                        ...prev,
                        category: e.target.value as ProjectCategoryId,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    الخدمة المرتبطة
                  </label>
                  <select
                    value={projectForm.serviceSlug}
                    onChange={(e) =>
                      setProjectForm((prev) => ({
                        ...prev,
                        serviceSlug: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    المنطقة / الموقع
                  </label>
                  <input
                    type="text"
                    value={projectForm.location}
                    onChange={(e) =>
                      setProjectForm((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                    placeholder="الممشى، العسلة، اللاجونا، المسبط..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    نوع العميل / المنشأة
                  </label>
                  <input
                    type="text"
                    value={projectForm.clientType}
                    onChange={(e) =>
                      setProjectForm((prev) => ({
                        ...prev,
                        clientType: e.target.value,
                      }))
                    }
                    placeholder="فندق، كافيه، فيلا خاصة، مركز غوص..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    السنة
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={projectForm.year}
                    onChange={(e) =>
                      setProjectForm((prev) => ({ ...prev, year: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    مدة التنفيذ
                  </label>
                  <input
                    type="text"
                    value={projectForm.duration}
                    onChange={(e) =>
                      setProjectForm((prev) => ({
                        ...prev,
                        duration: e.target.value,
                      }))
                    }
                    placeholder="يوم واحد / 3 أيام"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    سطر المواصفات التقنية (يظهر على بطاقة الصورة)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={projectForm.specsLine}
                    onChange={(e) =>
                      setProjectForm((prev) => ({
                        ...prev,
                        specsLine: e.target.value,
                      }))
                    }
                    placeholder="Tiandy 4K · 16 Cameras · PoE NVR · IP67"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    ملخص المشروع *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={projectForm.summary}
                    onChange={(e) =>
                      setProjectForm((prev) => ({
                        ...prev,
                        summary: e.target.value,
                      }))
                    }
                    placeholder="اكتب نبذة واضحة عن الأعمال المنفذة في هذا المشروع..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    التحدي في الموقع (اختياري)
                  </label>
                  <textarea
                    rows={2}
                    value={projectForm.challenge}
                    onChange={(e) =>
                      setProjectForm((prev) => ({
                        ...prev,
                        challenge: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    الحل الذي نفذناه (اختياري)
                  </label>
                  <textarea
                    rows={2}
                    value={projectForm.solution}
                    onChange={(e) =>
                      setProjectForm((prev) => ({
                        ...prev,
                        solution: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    أبرز ما تم تسليمه (سطر لكل بند)
                  </label>
                  <textarea
                    rows={3}
                    value={deliverablesText}
                    onChange={(e) => setDeliverablesText(e.target.value)}
                    placeholder={'تركيب 16 كاميرا Tiandy ColorMaker\nتمديد كابلات Cat6 خارجية مقاومة للشمس\nربط المتابعة الحية على الموبايل'}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    ترتيب الظهور (الأصغر يظهر أولاً)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={10000}
                    value={projectForm.sortOrder}
                    onChange={(e) =>
                      setProjectForm((prev) => ({
                        ...prev,
                        sortOrder: Number(e.target.value) || 0,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={projectForm.published}
                      onChange={(e) =>
                        setProjectForm((prev) => ({
                          ...prev,
                          published: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 rounded accent-[#0052cc]"
                    />
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      نشر المشروع للزوار فوراً
                    </span>
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={savingProject || uploadingPhotos}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {savingProject ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>
                    {editingProjectId ? 'حفظ تعديلات المشروع' : 'نشر المشروع في أعمالنا'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================================================================
            TAB 2: ARTICLES & TOPICS MANAGER
            ================================================================ */}
        {activeTab === 'articles' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Existing Articles List */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                  المواضيع والمقالات ({articles.length})
                </h2>
                <button
                  type="button"
                  onClick={resetArticleEditor}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>موضوع جديد</span>
                </button>
              </div>

              {articles.length === 0 ? (
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-7 text-center space-y-2">
                  <FileText className="w-8 h-8 mx-auto text-[#0052cc] dark:text-blue-400" />
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    لا توجد مواضيع منشورة بعد
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    اكتب أول مقال تقني أو إعلان عن عروضك وسيظهر تلقائياً في قسم المواضيع بالصفحة الرئيسية.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {articles.map((art) => (
                    <div
                      key={art.id}
                      className={`rounded-2xl bg-white dark:bg-slate-900 border p-4 space-y-3 ${
                        editingArticleId === art.id
                          ? 'border-[#0052cc] dark:border-blue-500 ring-1 ring-[#0052cc]/20'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex gap-3">
                        {art.coverImage && (
                          <img
                            src={art.coverImage}
                            alt={art.title}
                            loading="lazy"
                            decoding="async"
                            className="w-16 h-16 rounded-xl object-cover shrink-0"
                          />
                        )}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                                art.published
                                  ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              {art.published ? 'منشور' : 'مسودة'}
                            </span>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              {art.category}
                            </span>
                          </div>
                          <h3 className="text-sm font-bold text-slate-950 dark:text-white line-clamp-2">
                            {art.title}
                          </h3>
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => startEditArticle(art)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0052cc] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>تعديل</span>
                        </button>

                        {confirmDeleteArticleId === art.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void handleDeleteArticle(art.id)}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-red-600 hover:bg-red-700 cursor-pointer"
                            >
                              تأكيد الحذف
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteArticleId(null)}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 cursor-pointer"
                            >
                              إلغاء
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteArticleId(art.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>حذف</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Article Create / Edit Form */}
            <form
              onSubmit={(e) => void handleSaveArticle(e)}
              className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
                  {editingArticleId ? 'تعديل الموضوع' : 'كتابة موضوع أو مقال جديد'}
                </h2>
                {editingArticleId && (
                  <button
                    type="button"
                    onClick={resetArticleEditor}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                  >
                    إلغاء التعديل
                  </button>
                )}
              </div>

              {articleFeedback && (
                <div
                  className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium border flex items-center gap-2 ${
                    articleFeedback.type === 'success'
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                      : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{articleFeedback.text}</span>
                </div>
              )}

              {/* Cover image uploader */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    صورة غلاف الموضوع (اختياري)
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] cursor-pointer">
                    {uploadingCover ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>{uploadingCover ? 'جاري الرفع...' : 'رفع صورة غلاف'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingCover}
                      onChange={(e) => void handleArticleCoverUpload(e)}
                      className="sr-only"
                    />
                  </label>
                </div>

                {articleForm.coverImage && (
                  <div className="relative aspect-[16/8] rounded-xl overflow-hidden bg-slate-900">
                    <img
                      src={articleForm.coverImage}
                      alt="غلاف الموضوع"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setArticleForm((prev) => ({ ...prev, coverImage: '' }))
                      }
                      className="absolute top-2 end-2 px-2.5 py-1 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                    >
                      إزالة الصورة
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    عنوان الموضوع *
                  </label>
                  <input
                    type="text"
                    required
                    value={articleForm.title}
                    onChange={(e) =>
                      setArticleForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="مثال: كيف تختار كاميرات المراقبة المقاومة للرطوبة والحرارة في دهب؟"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    التصنيف
                  </label>
                  <input
                    type="text"
                    value={articleForm.category}
                    onChange={(e) =>
                      setArticleForm((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    placeholder="كاميرات Tiandy / شبكات WiFi / نصائح تقنية"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    مدة القراءة
                  </label>
                  <input
                    type="text"
                    value={articleForm.readTime}
                    onChange={(e) =>
                      setArticleForm((prev) => ({
                        ...prev,
                        readTime: e.target.value,
                      }))
                    }
                    placeholder="3 دقائق قراءة"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    ملخص قصير للبطاقة *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={articleForm.summary}
                    onChange={(e) =>
                      setArticleForm((prev) => ({
                        ...prev,
                        summary: e.target.value,
                      }))
                    }
                    placeholder="سطران يشرحان فائدة المقال للزائر..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    محتوى الموضوع الكامل *
                  </label>
                  <textarea
                    required
                    rows={8}
                    value={articleForm.body}
                    onChange={(e) =>
                      setArticleForm((prev) => ({ ...prev, body: e.target.value }))
                    }
                    placeholder="اكتب المقال أو الخبر بالتفصيل هنا... يمكنك فصل الفقرات بسطر فارغ."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    ترتيب الظهور
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={10000}
                    value={articleForm.sortOrder}
                    onChange={(e) =>
                      setArticleForm((prev) => ({
                        ...prev,
                        sortOrder: Number(e.target.value) || 0,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={articleForm.published}
                      onChange={(e) =>
                        setArticleForm((prev) => ({
                          ...prev,
                          published: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 rounded accent-[#0052cc]"
                    />
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      نشر الموضوع في الموقع
                    </span>
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="submit"
                  disabled={savingArticle || uploadingCover}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {savingArticle ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>
                    {editingArticleId ? 'حفظ التعديلات' : 'نشر الموضوع الآن'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================================================================
            TAB 3: PAGE LAYOUT, ORDERING & STYLING MANAGER
            ================================================================ */}
        {activeTab === 'layout' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Section Order & Visibility */}
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
                  ترتيب وإظهار أقسام الصفحة الرئيسية
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  غيّر ترتيب الأقسام لأعلى أو لأسفل، أو أخفِ أي قسم لا تحتاجه حالياً بضغطة زر.
                </p>
              </div>

              <div className="space-y-2.5">
                {layoutDraft.sectionOrder.map((sectionId, idx) => {
                  const meta = SECTION_LABELS[sectionId];
                  const isHidden = layoutDraft.hiddenSections.includes(sectionId);
                  const isHero = sectionId === 'hero';
                  return (
                    <div
                      key={sectionId}
                      className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-colors ${
                        isHidden
                          ? 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 opacity-65'
                          : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="min-w-0 flex items-center gap-3">
                        <span
                          dir="ltr"
                          className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold tabular-nums flex items-center justify-center shrink-0"
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-950 dark:text-white truncate">
                            {meta.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {meta.desc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() =>
                            setLayoutDraft((prev) => ({
                              ...prev,
                              sectionOrder: moveSectionInOrder(
                                prev.sectionOrder,
                                sectionId,
                                'up',
                              ),
                            }))
                          }
                          aria-label="تحريك لأعلى"
                          className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 disabled:opacity-35 flex items-center justify-center cursor-pointer"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === layoutDraft.sectionOrder.length - 1}
                          onClick={() =>
                            setLayoutDraft((prev) => ({
                              ...prev,
                              sectionOrder: moveSectionInOrder(
                                prev.sectionOrder,
                                sectionId,
                                'down',
                              ),
                            }))
                          }
                          aria-label="تحريك لأسفل"
                          className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 disabled:opacity-35 flex items-center justify-center cursor-pointer"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={isHero}
                          onClick={() =>
                            setLayoutDraft((prev) => ({
                              ...prev,
                              hiddenSections: toggleSectionVisibility(
                                prev.hiddenSections,
                                sectionId,
                              ),
                            }))
                          }
                          aria-label={isHidden ? 'إظهار القسم' : 'إخفاء القسم'}
                          className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-lg text-xs font-bold border transition-colors cursor-pointer disabled:opacity-40 ${
                            isHidden
                              ? 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                              : 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                          }`}
                        >
                          {isHidden ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">مخفي</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">ظاهر</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Visual Style, Portfolio Mode & Texts */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
                  شكل وتنسيق الموقع
                </h2>

                {layoutFeedback && (
                  <div
                    className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium border flex items-center gap-2 ${
                      layoutFeedback.type === 'success'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                        : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{layoutFeedback.text}</span>
                  </div>
                )}

                {/* Background Pattern Studio Shortcut */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    نمط الخلفية الحالي للموقع
                  </p>
                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3">
                    <div className="space-y-1">
                      <p className="text-sm font-extrabold text-slate-950 dark:text-white tabular-nums">
                        {(() => {
                          const base = getBackgroundPatternById(layoutDraft.bgPattern);
                          return base
                            ? `${String(base.number).padStart(2, '0')}. ${base.titleAr}`
                            : 'مخطط هندسي';
                        })()}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {(() => {
                          const ov = getBackgroundPatternById(layoutDraft.bgOverlay);
                          return ov
                            ? `مدمج مع طبقة: ${String(ov.number).padStart(2, '0')}. ${ov.titleAr}`
                            : 'بدون طبقة دمج إضافية · يمكنك الدمج بحرية من استوديو الخلفيات';
                        })()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('backgrounds')}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0052cc] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors cursor-pointer"
                    >
                      <Palette className="w-4 h-4" />
                      <span>فتح استوديو الـ 25 خلفية وتشكيلها بحرية</span>
                    </button>
                  </div>
                </div>

                {/* Brand Accent Color */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    لون الهوية الرئيسي للأزرار والإضاءة
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {ACCENT_COLOR_OPTIONS.map((swatch) => {
                      const selected = layoutDraft.accentColor === swatch.hex;
                      return (
                        <button
                          key={swatch.hex}
                          type="button"
                          onClick={() =>
                            setLayoutDraft((prev) => ({
                              ...prev,
                              accentColor: swatch.hex,
                            }))
                          }
                          className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                            selected
                              ? 'border-slate-900 dark:border-white bg-slate-50 dark:bg-slate-800'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-md shrink-0"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span className="text-slate-800 dark:text-slate-200 truncate">
                            {swatch.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Portfolio Display Mode */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    طريقة عرض المشاريع في صفحة أعمالنا
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {(
                      [
                        {
                          id: 'combined',
                          label: 'عرض أعمالي المرفوعة أولاً + النماذج الجاهزة',
                        },
                        {
                          id: 'customOnly',
                          label: 'عرض أعمالي المرفوعة فقط (إخفاء النماذج)',
                        },
                      ] as { id: PortfolioDisplayMode; label: string }[]
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() =>
                          setLayoutDraft((prev) => ({
                            ...prev,
                            portfolioDisplayMode: mode.id,
                          }))
                        }
                        className={`text-start p-3 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          layoutDraft.portfolioDisplayMode === mode.id
                            ? 'border-[#0052cc] bg-blue-50/70 dark:bg-blue-950/40 text-slate-950 dark:text-white'
                            : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Announcement Bar & Hero Overrides */}
                <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      شريط إعلاني أعلى الموقع (اختياري)
                    </label>
                    <input
                      type="text"
                      value={layoutDraft.announcementText}
                      onChange={(e) =>
                        setLayoutDraft((prev) => ({
                          ...prev,
                          announcementText: e.target.value,
                        }))
                      }
                      placeholder="مثال: عرض خاص على باقات كاميرات Tiandy هذا الشهر في دهب"
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      تعديل العنوان الرئيسي للـ Hero (اتركه فارغاً للافتراضي)
                    </label>
                    <input
                      type="text"
                      value={layoutDraft.heroHeadlineOverride}
                      onChange={(e) =>
                        setLayoutDraft((prev) => ({
                          ...prev,
                          heroHeadlineOverride: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      تعديل الوصف تحت العنوان الرئيسي (اختياري)
                    </label>
                    <textarea
                      rows={2}
                      value={layoutDraft.heroSubtitleOverride}
                      onChange={(e) =>
                        setLayoutDraft((prev) => ({
                          ...prev,
                          heroSubtitleOverride: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                    />
                  </div>

                  <div className="rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      لتغيير أو إضافة أو ترتيب صور الـ Hero المتحركة كل 10 ثواني:
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('sections')}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer shrink-0"
                    >
                      <span>إدارة صور الهيرو</span>
                    </button>
                  </div>
                </div>

                {/* Save / Reset Controls */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={savingLayout}
                    onClick={() => void handleSaveLayout()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {savingLayout ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>حفظ وتطبيق التنسيق</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetLayout}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>افتراضي</span>
                  </button>
                </div>
              </div>

              {/* Quick Shortcut to Dedicated Admins Tab */}
              <div className="rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <UserPlus className="w-5 h-5 text-[#0052cc] dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-950 dark:text-white">
                      إضافة أو إزالة مسؤولين (أدمن) للموقع
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      تم نقل إدارة حسابات المسؤولين لتبويب مستقل لسهولة الوصول والتحكم.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('admins')}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer shrink-0"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>فتح إدارة المسؤولين</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 4: 25-PATTERN BACKGROUND STUDIO & FREE MIXER
            ================================================================ */}
        {activeTab === 'backgrounds' && (
          <AdminBackgroundStudio
            bgPattern={layoutDraft.bgPattern}
            bgOverlay={layoutDraft.bgOverlay}
            bgIntensity={layoutDraft.bgIntensity}
            siteIsDark={isDark}
            saving={savingLayout}
            feedback={layoutFeedback}
            onChange={(nextBg) => {
              setLayoutFeedback(null);
              setLayoutDraft((prev) => ({
                ...prev,
                bgPattern: nextBg.bgPattern,
                bgOverlay: nextBg.bgOverlay,
                bgIntensity: nextBg.bgIntensity,
              }));
            }}
            onSave={() => void handleSaveLayout()}
            onResetDefault={() => {
              setLayoutFeedback(null);
              setLayoutDraft((prev) => ({
                ...prev,
                bgPattern: DEFAULT_SITE_LAYOUT.bgPattern,
                bgOverlay: DEFAULT_SITE_LAYOUT.bgOverlay,
                bgIntensity: DEFAULT_SITE_LAYOUT.bgIntensity,
              }));
            }}
          />
        )}
        {/* ================================================================
            TAB 5: COST ESTIMATOR FULL SETTINGS STUDIO
            ================================================================ */}
        {activeTab === 'estimator' && (
          <AdminEstimatorSettings
            config={estimatorDraft}
            saving={savingEstimator}
            feedback={estimatorFeedback}
            onChange={(next) => {
              setEstimatorFeedback(null);
              setEstimatorDraft(next);
            }}
            onSave={() => void handleSaveEstimator()}
            onResetDefault={handleResetEstimator}
          />
        )}

        {/* ================================================================
            TAB 6: QR DIGITAL CONTACT CARD & SOCIAL MEDIA HUB STUDIO
            ================================================================ */}
        {activeTab === 'socialHub' && (
          <AdminSocialHubSettings
            draft={socialHubDraft}
            saving={savingSocialHub}
            feedback={socialHubFeedback}
            onChange={(next) => {
              setSocialHubFeedback(null);
              setSocialHubDraft(next);
            }}
            onSave={() => void handleSaveSocialHub()}
            onResetDefaults={handleResetSocialHub}
            onOpenPublicHub={onOpenSocialHub}
          />
        )}
        {/* ================================================================
            TAB 7: HEADER APPEARANCE, ORDER & VISIBILITY STUDIO
            ================================================================ */}
        {activeTab === 'header' && (
          <AdminHeaderSettings
            draft={headerDraft}
            saving={savingHeader}
            feedback={headerFeedback}
            onChange={(next) => {
              setHeaderFeedback(null);
              setHeaderDraft(next);
            }}
            onSave={() => void handleSaveHeader()}
            onResetDefaults={handleResetHeader}
          />
        )}

        {/* ================================================================
            TAB 8: SECTIONS & FREESTYLE PAGE BUILDER STUDIO
            ================================================================ */}
        {activeTab === 'sections' && (
          <AdminSectionsStudio
            draft={sectionsDraft}
            fallbackBuiltInOrder={layoutDraft.sectionOrder}
            fallbackHiddenSections={layoutDraft.hiddenSections}
            saving={savingSections}
            feedback={sectionsFeedback}
            onChange={(next) => {
              setSectionsFeedback(null);
              setSectionsDraft(next);
            }}
            onSave={() => void handleSaveSections()}
            onResetDefaults={handleResetSections}
          />
        )}

        {/* ================================================================
            TAB 9: DEDICATED ADMIN ACCOUNTS MANAGEMENT
            ================================================================ */}
        {activeTab === 'admins' && (
          <div
            data-testid="admin-accounts-panel"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Add New Admin Form */}
            <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
                  <UserPlus className="w-5 h-5 text-[#0052cc] dark:text-blue-400" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
                    إضافة أدمن جديد للموقع
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                    أضف بريد Google (Gmail أو Google Workspace) لأي شريك أو موظف لمنحه صلاحية الدخول وإدارة الموقع فوراً.
                  </p>
                </div>
              </div>

              {adminEmailFeedback && (
                <div
                  role="status"
                  data-testid="admin-email-feedback"
                  className={`p-3.5 rounded-xl text-xs sm:text-sm font-semibold border ${
                    adminEmailFeedback.type === 'success'
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                      : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
                  }`}
                >
                  {adminEmailFeedback.text}
                </div>
              )}

              <form
                onSubmit={(e) => void handleAddAdminEmail(e)}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label
                    htmlFor="new-admin-email"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                  >
                    البريد الإلكتروني (حساب Google) *
                  </label>
                  <input
                    id="new-admin-email"
                    type="email"
                    dir="ltr"
                    required
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    placeholder="partner@gmail.com"
                    data-testid="admin-email-input"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="new-admin-name"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                  >
                    اسم المسؤول (اختياري)
                  </label>
                  <input
                    id="new-admin-name"
                    type="text"
                    maxLength={120}
                    value={newAdminName}
                    onChange={(e) => setNewAdminName(e.target.value)}
                    placeholder="مثال: أحمد — مدير المعرض"
                    data-testid="admin-name-input"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingAdminEmail}
                  data-testid="admin-add-submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {savingAdminEmail ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <UserPlus className="w-4 h-4" />
                  )}
                  <span>
                    {savingAdminEmail
                      ? 'جاري إضافة المسؤول...'
                      : 'إضافة إلى قائمة المسؤولين'}
                  </span>
                </button>
              </form>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <p className="font-bold text-slate-800 dark:text-slate-200">
                  كيف يدخل الأدمن الجديد؟
                </p>
                <p>
                  بعد الإضافة هنا، يفتح الأدمن الجديد رابط لوحة التحكم (<code dir="ltr" className="font-mono text-[#0052cc] dark:text-blue-400">#/admin</code>) ويضغط على «تسجيل الدخول بحساب Google» بنفس البريد الإلكتروني المُضاف.
                </p>
              </div>
            </div>

            {/* Active Admin Accounts List */}
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
                    قائمة المسؤولين المعتمدين حالياً
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {isOwner
                      ? 'أنت مسجّل كمالك رئيسي للنظام.'
                      : 'أنت مسجّل كمسؤول معتمد في لوحة التحكم.'}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200 tabular-nums">
                  {BOOTSTRAPPED_ADMIN_EMAILS.length +
                    adminAccounts.filter(
                      (a) =>
                        !BOOTSTRAPPED_ADMIN_EMAILS.some(
                          (o) => o === a.email.toLowerCase(),
                        ),
                    ).length}{' '}
                  حسابات
                </span>
              </div>

              <div className="space-y-2.5">
                {BOOTSTRAPPED_ADMIN_EMAILS.map((ownerEmail) => (
                  <div
                    key={ownerEmail}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                  >
                    <div className="min-w-0">
                      <p
                        dir="ltr"
                        className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 truncate"
                      >
                        {ownerEmail}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        صلاحية دائمة محمية لا يمكن حذفها
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/70 border border-blue-200/70 dark:border-blue-800 text-[#0052cc] dark:text-blue-400 text-xs font-bold shrink-0">
                      مالك رئيسي
                    </span>
                  </div>
                ))}

                {adminAccounts
                  .filter(
                    (a) =>
                      !BOOTSTRAPPED_ADMIN_EMAILS.some(
                        (o) => o === a.email.toLowerCase(),
                      ),
                  )
                  .map((acc) => (
                    <div
                      key={acc.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                    >
                      <div className="min-w-0">
                        {acc.displayName && (
                          <p className="text-xs sm:text-sm font-bold text-slate-950 dark:text-white">
                            {acc.displayName}
                          </p>
                        )}
                        <p
                          dir="ltr"
                          className="font-mono text-xs sm:text-sm text-slate-700 dark:text-slate-300 truncate"
                        >
                          {acc.email}
                        </p>
                      </div>

                      {confirmRemoveAdminId === acc.id ? (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => void handleRemoveAdminEmail(acc.id)}
                            className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
                          >
                            تأكيد الإزالة
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmRemoveAdminId(null)}
                            className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer"
                          >
                            إلغاء
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmRemoveAdminId(acc.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 text-xs font-bold cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>إزالة الصلاحية</span>
                        </button>
                      )}
                    </div>
                  ))}

                {adminAccounts.filter(
                  (a) =>
                    !BOOTSTRAPPED_ADMIN_EMAILS.some(
                      (o) => o === a.email.toLowerCase(),
                    ),
                ).length === 0 && (
                  <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-5 text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    لم يتم إضافة مسؤولين إضافيين بعد. يمكنك إضافة أي بريد Google من النموذج المجاور.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
