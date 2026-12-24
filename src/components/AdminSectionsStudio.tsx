import { useState, type ChangeEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  GripVertical,
  ImagePlus,
  Layers,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { MAX_SERVICE_GALLERY_IMAGES } from '../data/serviceGallery';
import { uploadAdminImage } from '../utils/cmsService';
import { ALL_HOME_SECTIONS, type HomeSectionId } from '../utils/cmsValidation';
import {
  clampHeroSliderInterval,
  createFreestyleSectionFromTemplate,
  DEFAULT_BUILTIN_OVERRIDE,
  DEFAULT_HERO_SLIDER_INTERVAL_SEC,
  isSafeSectionMediaUrl,
  MAX_CUSTOM_SECTIONS,
  MAX_HERO_SLIDES,
  reorderSectionList,
  resolveEffectiveHiddenSections,
  resolveEffectiveSectionOrder,
  resolveHeroSlidesConfig,
  type BuiltInSectionOverride,
  type FreestyleSection,
  type FreestyleTemplateId,
  type PageSectionsConfig,
  type SectionPaddingPreset,
  type SectionSurfaceTone,
} from '../utils/pageSections';
import { FreestyleCanvasEditor } from './FreestyleCanvasEditor';
import { SERVICE_MEDIA_MAP } from './ServiceMediaFrame';

interface AdminSectionsStudioProps {
  draft: PageSectionsConfig;
  fallbackBuiltInOrder: HomeSectionId[];
  fallbackHiddenSections: HomeSectionId[];
  saving: boolean;
  feedback: { type: 'success' | 'error'; text: string } | null;
  onChange: (next: PageSectionsConfig) => void;
  onSave: () => void;
  onResetDefaults: () => void;
}

const BUILTIN_SECTION_META: Record<
  HomeSectionId,
  { title: string; subtitle: string; hasHeroPhoto?: boolean; hasServiceImages?: boolean }
> = {
  hero: {
    title: 'القسم الرئيسي (Hero)',
    subtitle: 'العنوان، الوصف، الأزرار، والصورة الرئيسية في أعلى الموقع',
    hasHeroPhoto: true,
  },
  services: {
    title: 'خدماتنا الـ 9 المتكاملة',
    subtitle: 'عناوين القسم + تغيير أو رفع صور كل خدمة على حدة',
    hasServiceImages: true,
  },
  mobileAccessories: {
    title: 'معرض إكسسوارات الموبايل (فرع دهب)',
    subtitle: 'معروض داخل صفحة خدمة إكسسوارات الموبايل — تخصيص العناوين والنصوص الترحيبية للمعرض',
  },
  estimator: {
    title: 'حاسبة تكلفة الكاميرات والشبكات',
    subtitle: 'الأداة التفاعلية لحساب التكلفة التقديرية للعملاء في دهب',
  },
  whyProcess: {
    title: 'لماذا Compu Mob وخطوات التنفيذ',
    subtitle: 'مميزات الشركة وآلية المعاينة والتسليم',
  },
  sectors: {
    title: 'القطاعات التي نخدمها',
    subtitle: 'الفنادق، المطاعم، الفيلات، المحلات، ومراكز الغوص',
  },
  portfolio: {
    title: 'معرض أعمالنا المختارة',
    subtitle: 'أحدث المشاريع المصوّرة في الصفحة الرئيسية',
  },
  articles: {
    title: 'المواضيع والأدلة التقنية',
    subtitle: 'المقالات والتحديثات المنشورة من لوحة التحكم',
  },
  reviews: {
    title: 'تقييمات عملائنا على Google Maps',
    subtitle: 'آراء العملاء وتقييمات خرائط جوجل',
  },
  location: {
    title: 'موقعنا على الخريطة وساعات العمل',
    subtitle: 'خريطة المقر في دهب وزر الاتجاهات المباشر',
  },
  faq: {
    title: 'الأسئلة الشائعة',
    subtitle: 'إجابات سريعة حول الضمان والمعاينة والتركيب',
  },
  contact: {
    title: 'نموذج التواصل وطلب المعاينة',
    subtitle: 'نموذج الواتساب والاتصال المباشر',
  },
};

const SERVICE_SLUGS_META: { slug: string; label: string }[] = [
  { slug: 'cctv', label: '01. كاميرات المراقبة (Tiandy)' },
  { slug: 'networking', label: '02. الشبكات والواي فاي' },
  { slug: 'smart-security', label: '03. الأنظمة الأمنية الذكية' },
  { slug: 'it-support', label: '04. صيانة الكمبيوتر و IT' },
  { slug: 'audio-pa', label: '05. الأنظمة الصوتية PA' },
  { slug: 'pos', label: '06. أنظمة الكاشير POS' },
  { slug: 'printing-office', label: '07. الطباعة وخدمات المكاتب' },
  { slug: 'ups-power', label: '08. أنظمة الطاقة UPS' },
  { slug: 'mobile-accessories', label: '09. إكسسوارات الموبايل والصوتيات' },
];

const SURFACE_TONE_OPTIONS: { id: SectionSurfaceTone; label: string }[] = [
  { id: 'default', label: 'افتراضي' },
  { id: 'surface', label: 'خلفية صافية' },
  { id: 'band', label: 'خلفية مميزة' },
  { id: 'tinted', label: 'مسحة زرقاء' },
  { id: 'dark', label: 'داكن احترافي' },
];

const PADDING_OPTIONS: { id: SectionPaddingPreset; label: string }[] = [
  { id: 'compact', label: 'مضغوط' },
  { id: 'normal', label: 'قياسي' },
  { id: 'spacious', label: 'واسع' },
];

export function AdminSectionsStudio({
  draft,
  fallbackBuiltInOrder,
  fallbackHiddenSections,
  saving,
  feedback,
  onChange,
  onSave,
  onResetDefaults,
}: AdminSectionsStudioProps) {
  const effectiveOrder = resolveEffectiveSectionOrder(draft, fallbackBuiltInOrder);
  const effectiveHidden = resolveEffectiveHiddenSections(
    draft,
    fallbackHiddenSections,
  );

  const [selectedSectionId, setSelectedSectionId] = useState<string>('hero');
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [uploadErr, setUploadErr] = useState<string | null>(null);
  const [newHeroSlideUrl, setNewHeroSlideUrl] = useState<string>('');

  const selectedCustomSection = draft.customSections.find(
    (s) => s.id === selectedSectionId,
  );
  const isBuiltInSelected = ALL_HOME_SECTIONS.includes(
    selectedSectionId as HomeSectionId,
  );
  const selectedBuiltInId = isBuiltInSelected
    ? (selectedSectionId as HomeSectionId)
    : null;

  const currentOverride: BuiltInSectionOverride = selectedBuiltInId
    ? {
        ...DEFAULT_BUILTIN_OVERRIDE,
        ...(draft.builtInOverrides[selectedBuiltInId] ?? {}),
      }
    : DEFAULT_BUILTIN_OVERRIDE;

  const updateOrder = (nextOrder: string[]) => {
    onChange({
      ...draft,
      sectionOrder: nextOrder,
      hiddenSections: effectiveHidden,
    });
  };

  const handleMoveSection = (idx: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    updateOrder(reorderSectionList(effectiveOrder, idx, targetIdx));
  };

  const handleToggleSectionHidden = (sectionId: string) => {
    if (sectionId === 'hero') return;
    const isHidden = effectiveHidden.includes(sectionId);
    const nextHidden = isHidden
      ? effectiveHidden.filter((id) => id !== sectionId)
      : [...effectiveHidden, sectionId];
    onChange({
      ...draft,
      sectionOrder: effectiveOrder,
      hiddenSections: nextHidden,
    });
  };

  const handleCreateCustomSection = (templateId: FreestyleTemplateId) => {
    if (draft.customSections.length >= MAX_CUSTOM_SECTIONS) return;
    const created = createFreestyleSectionFromTemplate(templateId);
    const nextOrder = [...effectiveOrder];
    const heroIdx = nextOrder.indexOf('hero');
    if (heroIdx !== -1) {
      nextOrder.splice(heroIdx + 1, 0, created.id);
    } else {
      nextOrder.unshift(created.id);
    }
    onChange({
      ...draft,
      sectionOrder: nextOrder,
      hiddenSections: effectiveHidden,
      customSections: [...draft.customSections, created],
    });
    setSelectedSectionId(created.id);
  };

  const handleUpdateCustomSection = (updated: FreestyleSection) => {
    onChange({
      ...draft,
      customSections: draft.customSections.map((s) =>
        s.id === updated.id ? updated : s,
      ),
    });
  };

  const handleDuplicateCustomSection = (section: FreestyleSection) => {
    if (draft.customSections.length >= MAX_CUSTOM_SECTIONS) return;
    const newId = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
    const copy: FreestyleSection = {
      ...section,
      id: newId,
      title: `${section.title} (نسخة)`.slice(0, 80),
      elements: section.elements.map((el, i) => ({
        ...el,
        id: `${newId}-el-${i + 1}`,
      })),
    };
    const nextOrder = [...effectiveOrder];
    const srcIdx = nextOrder.indexOf(section.id);
    if (srcIdx !== -1) {
      nextOrder.splice(srcIdx + 1, 0, newId);
    } else {
      nextOrder.push(newId);
    }
    onChange({
      ...draft,
      sectionOrder: nextOrder,
      customSections: [...draft.customSections, copy],
    });
    setSelectedSectionId(newId);
  };

  const handleDeleteCustomSection = (sectionId: string) => {
    const remaining = draft.customSections.filter((s) => s.id !== sectionId);
    const nextOrder = effectiveOrder.filter((id) => id !== sectionId);
    const nextHidden = effectiveHidden.filter((id) => id !== sectionId);
    onChange({
      ...draft,
      sectionOrder: nextOrder,
      hiddenSections: nextHidden,
      customSections: remaining,
    });
    if (selectedSectionId === sectionId) {
      setSelectedSectionId(remaining[0]?.id ?? 'hero');
    }
  };

  const updateBuiltInField = <K extends keyof BuiltInSectionOverride>(
    key: K,
    value: BuiltInSectionOverride[K],
  ) => {
    if (!selectedBuiltInId) return;
    const nextOverride: BuiltInSectionOverride = {
      ...currentOverride,
      [key]: value,
    };
    onChange({
      ...draft,
      builtInOverrides: {
        ...draft.builtInOverrides,
        [selectedBuiltInId]: nextOverride,
      },
    });
  };

  const resetSelectedBuiltIn = () => {
    if (!selectedBuiltInId) return;
    const nextOverrides = { ...draft.builtInOverrides };
    delete nextOverrides[selectedBuiltInId];
    onChange({
      ...draft,
      builtInOverrides: nextOverrides,
    });
  };

  const handleUploadBuiltInImage = async (
    e: ChangeEvent<HTMLInputElement>,
    field: 'imageUrl' | 'bannerImageUrl' | `service:${string}`,
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingKey(field);
    setUploadErr(null);
    try {
      const url = await uploadAdminImage(file);
      if (field.startsWith('service:')) {
        const slug = field.replace('service:', '');
        onChange({
          ...draft,
          serviceImageOverrides: {
            ...draft.serviceImageOverrides,
            [slug]: url,
          },
        });
      } else {
        updateBuiltInField(field as 'imageUrl' | 'bannerImageUrl', url);
      }
    } catch (err) {
      setUploadErr(
        err instanceof Error
          ? err.message
          : 'تعذر رفع الصورة، يمكنك لصق رابط الصورة مباشرة.',
      );
    } finally {
      setUploadingKey(null);
    }
  };

  const handleUploadServiceGallery = async (
    e: ChangeEvent<HTMLInputElement>,
    slug: string,
  ) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    setUploadingKey(`service-gallery:${slug}`);
    setUploadErr(null);
    try {
      const existing = draft.serviceGalleryOverrides?.[slug] ?? [];
      const room = MAX_SERVICE_GALLERY_IMAGES - existing.length;
      if (room <= 0) {
        setUploadErr(
          `الحد الأقصى ${MAX_SERVICE_GALLERY_IMAGES} صور لكل خدمة. احذف صورة أولاً.`,
        );
        return;
      }
      const uploaded: string[] = [];
      for (const file of files.slice(0, room)) {
        uploaded.push(await uploadAdminImage(file));
      }
      onChange({
        ...draft,
        serviceGalleryOverrides: {
          ...draft.serviceGalleryOverrides,
          [slug]: [...existing, ...uploaded].slice(
            0,
            MAX_SERVICE_GALLERY_IMAGES,
          ),
        },
      });
    } catch (err) {
      setUploadErr(
        err instanceof Error
          ? err.message
          : 'تعذر رفع صور المعرض، يمكنك لصق الروابط مباشرة من Firestore.',
      );
    } finally {
      setUploadingKey(null);
    }
  };

  const heroOverride = draft.builtInOverrides.hero ?? DEFAULT_BUILTIN_OVERRIDE;
  const heroResolved = resolveHeroSlidesConfig(heroOverride);
  const heroSlidesList = heroResolved.slides;
  const heroIntervalSec = clampHeroSliderInterval(
    heroOverride.heroSliderIntervalSec,
  );
  const hasCustomHeroSlides = Boolean(
    heroOverride.heroSlides && heroOverride.heroSlides.length > 0,
  );

  const commitHeroSlides = (nextSlides: string[]) => {
    const clean = nextSlides
      .map((u) => u.trim())
      .filter((u) => Boolean(u) && isSafeSectionMediaUrl(u))
      .slice(0, MAX_HERO_SLIDES);
    onChange({
      ...draft,
      builtInOverrides: {
        ...draft.builtInOverrides,
        hero: {
          ...DEFAULT_BUILTIN_OVERRIDE,
          ...heroOverride,
          heroSlides: clean,
          imageUrl: clean[0] ?? '',
        },
      },
    });
  };

  const handleUploadHeroSlides = async (
    e: ChangeEvent<HTMLInputElement>,
    replaceIndex?: number,
  ) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    setUploadingKey(
      replaceIndex !== undefined ? `hero-slide-${replaceIndex}` : 'hero-slides-add',
    );
    setUploadErr(null);
    try {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const url = await uploadAdminImage(file);
        if (url) uploadedUrls.push(url);
      }
      if (uploadedUrls.length === 0) return;

      const base = [...heroSlidesList];
      if (replaceIndex !== undefined && replaceIndex >= 0 && replaceIndex < base.length) {
        base[replaceIndex] = uploadedUrls[0];
        commitHeroSlides(base);
      } else {
        commitHeroSlides([...base, ...uploadedUrls]);
      }
    } catch (err) {
      setUploadErr(
        err instanceof Error
          ? err.message
          : 'تعذر رفع الصورة، يمكنك لصق رابط الصورة مباشرة.',
      );
    } finally {
      setUploadingKey(null);
    }
  };

  const handleAddHeroSlideByUrl = () => {
    const trimmed = newHeroSlideUrl.trim();
    if (!trimmed) return;
    if (!isSafeSectionMediaUrl(trimmed)) {
      setUploadErr('الرابط غير صالح. استخدم رابطاً يبدأ بـ https:// أو /');
      return;
    }
    setUploadErr(null);
    commitHeroSlides([...heroSlidesList, trimmed]);
    setNewHeroSlideUrl('');
  };

  const handleMoveHeroSlide = (idx: number, dir: 'up' | 'down') => {
    const target = dir === 'up' ? idx - 1 : idx + 1;
    if (target < 0 || target >= heroSlidesList.length) return;
    const next = [...heroSlidesList];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    commitHeroSlides(next);
  };

  const handleRemoveHeroSlide = (idx: number) => {
    if (heroSlidesList.length <= 1) return;
    commitHeroSlides(heroSlidesList.filter((_, i) => i !== idx));
  };

  const handleRestoreDefaultHeroSlides = () => {
    onChange({
      ...draft,
      builtInOverrides: {
        ...draft.builtInOverrides,
        hero: {
          ...DEFAULT_BUILTIN_OVERRIDE,
          ...heroOverride,
          imageUrl: '',
          heroSlides: [],
          heroSliderIntervalSec: DEFAULT_HERO_SLIDER_INTERVAL_SEC,
        },
      },
    });
    setUploadErr(null);
  };

  return (
    <div className="space-y-6" data-testid="admin-sections-studio">
      {/* Top Action Bar */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5 text-[#0052cc] dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
                استوديو الأقسام والتحريك الفري ستايل
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                عدّل نصوص وصور كل أقسام الموقع، أعد ترتيبها بالسحب والإفلات، أو أنشئ أقسام «فري ستايل» جديدة برفع الصور والنصوص والأزرار وتحريكها وتغيير حجمها بحرية كاملة.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onResetDefaults}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RotateCcw className="w-4 h-4" />
              <span>استعادة الافتراضي</span>
            </button>
            <button
              type="button"
              onClick={onSave}
              disabled={saving}
              data-testid="sections-save-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{saving ? 'جاري الحفظ...' : 'حفظ وتطبيق الأقسام'}</span>
            </button>
          </div>
        </div>

        {/* Create New Freestyle Section Quick Templates */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50/75 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 px-4 py-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-blue-950 dark:text-blue-200">
            <Sparkles className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0" />
            <span>
              إضافة قسم فري ستايل جديد ({draft.customSections.length}/{MAX_CUSTOM_SECTIONS}):
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={draft.customSections.length >= MAX_CUSTOM_SECTIONS}
              data-testid="create-template-promo"
              onClick={() => handleCreateCustomSection('promo-banner')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0052cc] text-white hover:bg-[#003d99] disabled:opacity-45 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>بانر عرض خاص</span>
            </button>
            <button
              type="button"
              disabled={draft.customSections.length >= MAX_CUSTOM_SECTIONS}
              data-testid="create-template-split"
              onClick={() => handleCreateCustomSection('split-showcase')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-[#0052cc] disabled:opacity-45 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>قسم صور ونص حر</span>
            </button>
            <button
              type="button"
              disabled={draft.customSections.length >= MAX_CUSTOM_SECTIONS}
              data-testid="create-template-blank"
              onClick={() => handleCreateCustomSection('blank-canvas')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-[#0052cc] disabled:opacity-45 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>كانفاس فارغ تماماً</span>
            </button>
          </div>
        </div>

        {feedback && (
          <div
            role="status"
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold border ${
              feedback.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedback.text}</span>
          </div>
        )}
      </div>

      {/* ================================================================
          MAIN 2-COLUMN WORKSPACE: DRAG ORDER LIST + LIVE SECTION EDITOR
          ================================================================ */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Column 1: Draggable Unified Section Order List */}
        <div className="xl:col-span-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="pb-2.5 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-extrabold text-slate-950 dark:text-white">
              أقسام الصفحة والترتيب (اسحب للتبديل)
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              اسحب أي قسم لأعلى أو لأسفل أو اضغط عليه لفتح محرر النصوص والصور والفري ستايل.
            </p>
          </div>

          <div className="space-y-2" data-testid="sections-order-list">
            {effectiveOrder.map((secId, idx) => {
              const customSec = draft.customSections.find((s) => s.id === secId);
              const builtInMeta = BUILTIN_SECTION_META[secId as HomeSectionId];
              if (!customSec && !builtInMeta) return null;

              const isSelected = selectedSectionId === secId;
              const isHidden = effectiveHidden.includes(secId);
              const hasOverride =
                !customSec && Boolean(draft.builtInOverrides[secId as HomeSectionId]);

              return (
                <div
                  key={secId}
                  draggable
                  onDragStart={() => setDraggedIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (draggedIdx !== null && draggedIdx !== idx) {
                      updateOrder(reorderSectionList(effectiveOrder, draggedIdx, idx));
                    }
                    setDraggedIdx(null);
                  }}
                  onDragEnd={() => setDraggedIdx(null)}
                  className={`rounded-xl border p-2.5 transition-all flex items-center gap-2 ${
                    isSelected
                      ? 'border-[#0052cc] bg-blue-50/70 dark:bg-blue-950/40 ring-1 ring-[#0052cc]/25'
                      : isHidden
                        ? 'border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/50 opacity-70'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span
                    title="اسحب لتغيير الترتيب"
                    className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 shrink-0"
                  >
                    <GripVertical className="w-4 h-4" />
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedSectionId(secId)}
                    className="flex-1 text-start min-w-0 cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                        {customSec ? customSec.title : builtInMeta.title}
                      </span>
                      {customSec && (
                        <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#0052cc] text-white">
                          فري ستايل
                        </span>
                      )}
                      {hasOverride && (
                        <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                          معدّل
                        </span>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMoveSection(idx, 'up')}
                      aria-label="لأعلى"
                      className="p-1 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === effectiveOrder.length - 1}
                      onClick={() => handleMoveSection(idx, 'down')}
                      aria-label="لأسفل"
                      className="p-1 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      disabled={secId === 'hero'}
                      onClick={() => handleToggleSectionHidden(secId)}
                      aria-label={isHidden ? 'إظهار' : 'إخفاء'}
                      className={`p-1 rounded border cursor-pointer disabled:opacity-30 ${
                        isHidden
                          ? 'border-amber-300 bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                      }`}
                    >
                      {isHidden ? (
                        <EyeOff className="w-3 h-3" />
                      ) : (
                        <Eye className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 2: Active Section Editor (Freestyle Canvas OR Built-in Editor) */}
        <div className="xl:col-span-8">
          {selectedCustomSection ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex-1 space-y-1">
                  <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    اسم القسم المخصص (فري ستايل)
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    value={selectedCustomSection.title}
                    onChange={(e) =>
                      handleUpdateCustomSection({
                        ...selectedCustomSection,
                        title: e.target.value,
                      })
                    }
                    className="w-full max-w-md rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm font-extrabold text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateCustomSection({
                        ...selectedCustomSection,
                        enabled: !selectedCustomSection.enabled,
                      })
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                      selectedCustomSection.enabled
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                    }`}
                  >
                    {selectedCustomSection.enabled ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>مفعّل</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>مخفي</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={draft.customSections.length >= MAX_CUSTOM_SECTIONS}
                    onClick={() =>
                      handleDuplicateCustomSection(selectedCustomSection)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>تكرار</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteCustomSection(selectedCustomSection.id)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>حذف القسم</span>
                  </button>
                </div>
              </div>

              <FreestyleCanvasEditor
                section={selectedCustomSection}
                onChange={handleUpdateCustomSection}
              />
            </div>
          ) : selectedBuiltInId ? (
            <div
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6"
              data-testid={`builtin-editor-${selectedBuiltInId}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
                    تعديل قسم: {BUILTIN_SECTION_META[selectedBuiltInId].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {BUILTIN_SECTION_META[selectedBuiltInId].subtitle} — اترك أي حقل فارغاً للاحتفاظ بالنص الافتراضي المترجم تلقائياً للغات الخمس.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetSelectedBuiltIn}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة القسم للافتراضي</span>
                </button>
              </div>

              {uploadErr && (
                <div className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 px-4 py-2.5 text-xs font-semibold text-red-700 dark:text-red-300">
                  {uploadErr}
                </div>
              )}

              {/* Texts Override Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    الشعار العلوي / Eyebrow (عربي)
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={currentOverride.eyebrowAr}
                    onChange={(e) =>
                      updateBuiltInField('eyebrowAr', e.target.value)
                    }
                    placeholder="اتركه فارغاً للافتراضي"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Eyebrow (English / أجنبي)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    maxLength={120}
                    value={currentOverride.eyebrowEn}
                    onChange={(e) =>
                      updateBuiltInField('eyebrowEn', e.target.value)
                    }
                    placeholder="Leave empty for default"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    العنوان الرئيسي للقسم (عربي)
                  </label>
                  <input
                    type="text"
                    maxLength={200}
                    value={currentOverride.headingAr}
                    onChange={(e) =>
                      updateBuiltInField('headingAr', e.target.value)
                    }
                    placeholder="عنوان مخصص بالعربية"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Heading (English / أجنبي)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    maxLength={200}
                    value={currentOverride.headingEn}
                    onChange={(e) =>
                      updateBuiltInField('headingEn', e.target.value)
                    }
                    placeholder="Custom heading"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    الوصف / النص الفرعي (عربي)
                  </label>
                  <textarea
                    rows={2}
                    maxLength={500}
                    value={currentOverride.subtitleAr}
                    onChange={(e) =>
                      updateBuiltInField('subtitleAr', e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Subtitle (English / أجنبي)
                  </label>
                  <textarea
                    rows={2}
                    dir="ltr"
                    maxLength={500}
                    value={currentOverride.subtitleEn}
                    onChange={(e) =>
                      updateBuiltInField('subtitleEn', e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>
              </div>

              {/* Hero Specific CTA & Rotating Multi-Photo Slideshow Manager */}
              {selectedBuiltInId === 'hero' && (
                <div className="rounded-xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/40 dark:bg-blue-950/20 p-4 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                        سلايدر صور القسم الرئيسي (Hero) والأزرار
                      </h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                        أضف أو غيّر أو رتّب صور الهيرو المتحركة تلقائياً، وحدد مدة التبديل بالثواني ثم اضغط «حفظ وتطبيق الأقسام».
                      </p>
                    </div>
                    {(hasCustomHeroSlides ||
                      currentOverride.imageUrl ||
                      heroIntervalSec !== DEFAULT_HERO_SLIDER_INTERVAL_SEC) && (
                      <button
                        type="button"
                        onClick={handleRestoreDefaultHeroSlides}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-red-300 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer shrink-0"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>استعادة الصور الافتراضية</span>
                      </button>
                    )}
                  </div>

                  {/* Hero CTA Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      maxLength={60}
                      value={currentOverride.primaryCtaAr}
                      onChange={(e) =>
                        updateBuiltInField('primaryCtaAr', e.target.value)
                      }
                      placeholder="نص الزر الرئيسي (عربي)"
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white"
                    />
                    <input
                      type="text"
                      dir="ltr"
                      maxLength={60}
                      value={currentOverride.primaryCtaEn}
                      onChange={(e) =>
                        updateBuiltInField('primaryCtaEn', e.target.value)
                      }
                      placeholder="Primary CTA (EN)"
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white"
                    />
                    <input
                      type="text"
                      maxLength={60}
                      value={currentOverride.secondaryCtaAr}
                      onChange={(e) =>
                        updateBuiltInField('secondaryCtaAr', e.target.value)
                      }
                      placeholder="نص الزر الثانوي (عربي)"
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white"
                    />
                    <input
                      type="text"
                      dir="ltr"
                      maxLength={60}
                      value={currentOverride.secondaryCtaEn}
                      onChange={(e) =>
                        updateBuiltInField('secondaryCtaEn', e.target.value)
                      }
                      placeholder="Secondary CTA (EN)"
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white"
                    />
                  </div>

                  {/* Auto-Rotation Timer Control */}
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                        سرعة التبديل التلقائي بين صور الـ Hero
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        الوضع الافتراضي: تتغير الصور تلقائياً كل {DEFAULT_HERO_SLIDER_INTERVAL_SEC} ثواني (من 3 إلى 60 ثانية)
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <input
                        type="range"
                        min={3}
                        max={60}
                        value={heroIntervalSec}
                        onChange={(e) =>
                          updateBuiltInField(
                            'heroSliderIntervalSec',
                            clampHeroSliderInterval(e.target.value),
                          )
                        }
                        aria-label="سرعة التبديل التلقائي بالثواني"
                        className="w-32 accent-[#0052cc] cursor-pointer"
                      />
                      <span
                        dir="ltr"
                        className="inline-flex items-center justify-center min-w-[64px] px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-xs font-extrabold text-[#0052cc] dark:text-blue-300 tabular-nums"
                      >
                        {heroIntervalSec}s
                      </span>
                    </div>
                  </div>

                  {/* Active Hero Slides List */}
                  <div className="space-y-2.5" data-testid="admin-hero-slides-manager">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                        صور الهيرو الحالية ({heroSlidesList.length} / {MAX_HERO_SLIDES})
                      </span>
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] cursor-pointer shadow-sm">
                        {uploadingKey === 'hero-slides-add' ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                        <span>إضافة صورة أو أكثر</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={(e) => void handleUploadHeroSlides(e)}
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {heroSlidesList.map((slideSrc, idx) => (
                        <div
                          key={`${idx}:${slideSrc.slice(0, 48)}`}
                          data-testid={`admin-hero-slide-${idx}`}
                          className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 flex items-center gap-3"
                        >
                          <div className="relative w-24 h-16 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 shrink-0">
                            <img
                              src={slideSrc}
                              alt={`Hero slide ${idx + 1}`}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-1 start-1 px-1.5 py-0.5 rounded bg-slate-950/80 text-white text-[10px] font-extrabold tabular-nums">
                              #{idx + 1}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0 space-y-2">
                            <p
                              dir="ltr"
                              className="text-[11px] text-slate-500 dark:text-slate-400 truncate"
                            >
                              {slideSrc}
                            </p>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => handleMoveHeroSlide(idx, 'up')}
                                title="تقديم للأول"
                                aria-label="تقديم للأول"
                                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === heroSlidesList.length - 1}
                                onClick={() => handleMoveHeroSlide(idx, 'down')}
                                title="تأخير للأسفل"
                                aria-label="تأخير للأسفل"
                                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>

                              <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-[#0052cc] dark:hover:text-blue-300 cursor-pointer transition-colors">
                                {uploadingKey === `hero-slide-${idx}` ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                  <Upload className="w-3 h-3" />
                                )}
                                <span>تغيير</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    void handleUploadHeroSlides(e, idx)
                                  }
                                />
                              </label>

                              <button
                                type="button"
                                disabled={heroSlidesList.length <= 1}
                                onClick={() => handleRemoveHeroSlide(idx)}
                                title="حذف الصورة"
                                aria-label="حذف الصورة"
                                className="p-1.5 rounded-lg border border-red-200/80 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 disabled:opacity-35 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add slide via direct URL */}
                    <div className="flex flex-col sm:flex-row gap-2 pt-1">
                      <input
                        type="url"
                        dir="ltr"
                        value={newHeroSlideUrl}
                        onChange={(e) => setNewHeroSlideUrl(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddHeroSlideByUrl();
                          }
                        }}
                        placeholder="أو الصق رابط صورة لإضافتها للسلايدر https://... أو /assets/..."
                        className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={handleAddHeroSlideByUrl}
                        disabled={!newHeroSlideUrl.trim()}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-[#0052cc] dark:text-blue-300 bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-950/50 disabled:opacity-45 cursor-pointer shrink-0"
                      >
                        <ImagePlus className="w-3.5 h-3.5" />
                        <span>إضافة رابط صورة</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Services Cards Image Overrides Manager */}
              {selectedBuiltInId === 'services' && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-3">
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <ImagePlus className="w-4 h-4 text-[#0052cc] dark:text-blue-400" />
                    <span>تغيير ورفع صور بطاقات الخدمات الـ 9</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SERVICE_SLUGS_META.map(({ slug, label }) => {
                      const customSrc = draft.serviceImageOverrides[slug] || '';
                      const previewSrc =
                        customSrc || SERVICE_MEDIA_MAP[slug]?.src || '';
                      const gallery = draft.serviceGalleryOverrides?.[slug] ?? [];
                      return (
                        <div
                          key={slug}
                          className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 space-y-2"
                        >
                          <div className="flex items-center gap-3">
                            {previewSrc && (
                              <img
                                src={previewSrc}
                                alt={label}
                                className="w-16 h-12 rounded-lg object-cover shrink-0 bg-slate-100 dark:bg-slate-800"
                              />
                            )}
                            <div className="flex-1 min-w-0 space-y-1.5">
                              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {label}
                              </p>
                              <div className="flex items-center gap-1.5">
                                <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#0052cc] text-white hover:bg-[#003d99] cursor-pointer">
                                  {uploadingKey === `service:${slug}` ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                  ) : (
                                    <Upload className="w-3 h-3" />
                                  )}
                                  <span>رفع صورة</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) =>
                                      void handleUploadBuiltInImage(
                                        e,
                                        `service:${slug}`,
                                      )
                                    }
                                  />
                                </label>
                                {customSrc && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const nextMap = {
                                        ...draft.serviceImageOverrides,
                                      };
                                      delete nextMap[slug];
                                      onChange({
                                        ...draft,
                                        serviceImageOverrides: nextMap,
                                      });
                                    }}
                                    className="px-2 py-1 rounded-md text-[11px] font-bold text-red-600 border border-red-200 cursor-pointer"
                                  >
                                    افتراضي
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                صور المعرض ({gallery.length}/
                                {MAX_SERVICE_GALLERY_IMAGES})
                              </p>
                              <div className="flex items-center gap-1.5">
                                <label className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-emerald-700 text-white hover:bg-emerald-600 cursor-pointer">
                                  {uploadingKey === `service-gallery:${slug}` ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                  ) : (
                                    <ImagePlus className="w-3 h-3" />
                                  )}
                                  <span>رفع صور للمعرض</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    className="hidden"
                                    onChange={(e) =>
                                      void handleUploadServiceGallery(e, slug)
                                    }
                                  />
                                </label>
                                {gallery.length > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const nextMap = {
                                        ...draft.serviceGalleryOverrides,
                                      };
                                      delete nextMap[slug];
                                      onChange({
                                        ...draft,
                                        serviceGalleryOverrides: nextMap,
                                      });
                                    }}
                                    className="px-2 py-1 rounded-md text-[11px] font-bold text-red-600 border border-red-200 cursor-pointer"
                                  >
                                    مسح المعرض
                                  </button>
                                )}
                              </div>
                            </div>
                            {gallery.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {gallery.map((src, idx) => (
                                  <div key={`${src}-${idx}`} className="relative">
                                    <img
                                      src={src}
                                      alt={`صورة المعرض ${idx + 1}`}
                                      className="w-14 h-10 rounded object-cover bg-slate-100 dark:bg-slate-800"
                                    />
                                    <button
                                      type="button"
                                      aria-label="حذف الصورة من المعرض"
                                      onClick={() => {
                                        onChange({
                                          ...draft,
                                          serviceGalleryOverrides: {
                                            ...draft.serviceGalleryOverrides,
                                            [slug]: gallery.filter(
                                              (_, i) => i !== idx,
                                            ),
                                          },
                                        });
                                      }}
                                      className="absolute -top-1 -end-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] leading-none flex items-center justify-center cursor-pointer"
                                    >
                                      ×
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Optional Banner Image, Extra Note & Visual Styling for ANY Built-in Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    خلفية القسم
                  </label>
                  <select
                    value={currentOverride.surfaceTone}
                    onChange={(e) =>
                      updateBuiltInField(
                        'surfaceTone',
                        e.target.value as SectionSurfaceTone,
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white"
                  >
                    {SURFACE_TONE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    المساحة الرأسية (Padding)
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {PADDING_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateBuiltInField('padding', opt.id)}
                        className={`py-2 rounded-lg border text-xs font-bold cursor-pointer ${
                          currentOverride.padding === opt.id
                            ? 'border-[#0052cc] bg-[#0052cc] text-white'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    محاذاة عناوين القسم
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateBuiltInField('textAlign', 'start')}
                      className={`py-2 rounded-lg border text-xs font-bold cursor-pointer ${
                        currentOverride.textAlign === 'start'
                          ? 'border-[#0052cc] bg-[#0052cc] text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      بداية السطر
                    </button>
                    <button
                      type="button"
                      onClick={() => updateBuiltInField('textAlign', 'center')}
                      className={`py-2 rounded-lg border text-xs font-bold cursor-pointer ${
                        currentOverride.textAlign === 'center'
                          ? 'border-[#0052cc] bg-[#0052cc] text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      في المنتصف
                    </button>
                  </div>
                </div>
              </div>

              {/* Optional Top Banner Image & Promo Note on Built-in Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    صورة بانر إضافية أعلى هذا القسم (اختياري)
                  </label>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] cursor-pointer shrink-0">
                      {uploadingKey === 'bannerImageUrl' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Upload className="w-3.5 h-3.5" />
                      )}
                      <span>رفع بانر</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          void handleUploadBuiltInImage(e, 'bannerImageUrl')
                        }
                      />
                    </label>
                    <input
                      type="url"
                      dir="ltr"
                      value={currentOverride.bannerImageUrl}
                      onChange={(e) =>
                        updateBuiltInField('bannerImageUrl', e.target.value)
                      }
                      placeholder="https://..."
                      className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    شريط ملاحظة / عرض إضافي أعلى القسم (عربي)
                  </label>
                  <input
                    type="text"
                    maxLength={360}
                    value={currentOverride.extraNoteAr}
                    onChange={(e) =>
                      updateBuiltInField('extraNoteAr', e.target.value)
                    }
                    placeholder="مثال: معاينة مجانية داخل دهب خلال 24 ساعة"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
