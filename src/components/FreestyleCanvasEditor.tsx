/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, type ChangeEvent } from 'react';
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  ChevronDown,
  ChevronUp,
  Grid,
  ImagePlus,
  Layers,
  Loader2,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { uploadAdminImage } from '../utils/cmsService';
import {
  FREESTYLE_GRADIENT_CSS,
  MAX_ELEMENTS_PER_SECTION,
  type FreestyleBackgroundType,
  type FreestyleElement,
  type FreestyleElementType,
  type FreestyleGradientId,
  type FreestyleSection,
  type SectionPaddingPreset,
} from '../utils/pageSections';
import { OptimizedImage } from './OptimizedImage';

interface FreestyleCanvasEditorProps {
  section: FreestyleSection;
  onChange: (next: FreestyleSection) => void;
}

const ELEMENT_TYPE_LABELS: Record<FreestyleElementType, string> = {
  heading: 'عنوان رئيسي (Heading)',
  text: 'نص عادي (Text)',
  image: 'صورة (Image)',
  button: 'زر تفاعلي (Button)',
  badge: 'شارة / شريط ملون (Badge)',
  shape: 'شكل هندسي خلفي (Shape)',
};

const BACKGROUND_TYPE_OPTIONS: { id: FreestyleBackgroundType; label: string }[] = [
  { id: 'gradient', label: 'تدرج لوني احترافي' },
  { id: 'solid', label: 'لون موحد' },
  { id: 'image', label: 'صورة خلفية' },
];

const GRADIENT_OPTIONS: { id: FreestyleGradientId; label: string }[] = [
  { id: 'ocean-blue', label: 'أزرق محيطي' },
  { id: 'tech-dark', label: 'أسود تقني فاخر' },
  { id: 'sunset-glow', label: 'تدرج هندسي' },
  { id: 'emerald-tech', label: 'فيروزي تكنولوجي' },
  { id: 'sandstone', label: 'رملي فاتح' },
];

export function FreestyleCanvasEditor({
  section,
  onChange,
}: FreestyleCanvasEditorProps) {
  const [activeElId, setActiveElId] = useState<string>(
    () => section.elements[0]?.id ?? '',
  );
  const [snapGrid, setSnapGrid] = useState(true);
  const [uploadingElId, setUploadingElId] = useState<string | null>(null);
  const [uploadingBg, setUploadingBg] = useState(false);
  const [errMessage, setErrMessage] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const activeEl = section.elements.find((e) => e.id === activeElId);

  const updateElement = (updated: FreestyleElement) => {
    const nextEls = section.elements.map((el) =>
      el.id === updated.id ? updated : el,
    );
    onChange({ ...section, elements: nextEls });
  };

  const handleAddElement = (type: FreestyleElementType) => {
    if (section.elements.length >= MAX_ELEMENTS_PER_SECTION) return;
    const newId = `el-${Date.now().toString(36)}`;
    const newEl: FreestyleElement = {
      id: newId,
      type,
      x: 10 + (section.elements.length * 4) % 40,
      y: 15 + (section.elements.length * 6) % 40,
      w: type === 'image' ? 35 : 50,
      h: type === 'heading' ? 25 : type === 'image' ? 50 : 20,
      zIndex: section.elements.length + 2,
      rotation: 0,
      opacity: 100,
      textAr: type === 'heading' ? 'عنوان جديد' : type === 'button' ? 'اطلب الخدمة' : 'اكتب النص هنا...',
      textEn: type === 'heading' ? 'New Heading' : type === 'button' ? 'Request Service' : 'Type text here...',
      imageUrl: type === 'image' ? '/src/assets/images/hero_tiandy_dahab_1797013528406.webp' : '',
      imageFit: 'cover',
      buttonHref: '',
      buttonTarget: type === 'button' ? 'whatsapp' : 'none',
      bgColor: type === 'shape' || type === 'badge' ? '#0052cc' : 'transparent',
      textColor: 'auto',
      borderRadius: 'xl',
      fontSize: type === 'heading' ? 'xl' : 'md',
      fontWeight: type === 'heading' ? 'extrabold' : 'normal',
      textAlign: 'start',
      shadow: type === 'button' || type === 'image' ? 'xl' : 'none',
    };
    onChange({ ...section, elements: [...section.elements, newEl] });
    setActiveElId(newId);
  };

  const handleDeleteElement = (id: string) => {
    const next = section.elements.filter((e) => e.id !== id);
    onChange({ ...section, elements: next });
    if (activeElId === id) {
      setActiveElId(next[0]?.id ?? '');
    }
  };

  const handleMoveZIndex = (id: string, direction: 'up' | 'down') => {
    const idx = section.elements.findIndex((e) => e.id === id);
    if (idx === -1) return;
    const next = [...section.elements];
    const targetIdx = direction === 'up' ? idx + 1 : idx - 1;
    if (targetIdx < 0 || targetIdx >= next.length) return;
    const temp = next[idx];
    next[idx] = next[targetIdx];
    next[targetIdx] = temp;
    // re-assign zIndex order
    const reindexed = next.map((el, i) => ({ ...el, zIndex: i + 2 }));
    onChange({ ...section, elements: reindexed });
  };

  const handleUploadElementImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !activeEl) return;
    setUploadingElId(activeEl.id);
    setErrMessage(null);
    try {
      const url = await uploadAdminImage(file);
      updateElement({ ...activeEl, imageUrl: url });
    } catch (err) {
      setErrMessage(err instanceof Error ? err.message : 'تعذر رفع الصورة.');
    } finally {
      setUploadingElId(null);
    }
  };

  const handleUploadSectionBg = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingBg(true);
    setErrMessage(null);
    try {
      const url = await uploadAdminImage(file);
      onChange({ ...section, bgMode: 'image', bgImageUrl: url });
    } catch (err) {
      setErrMessage(err instanceof Error ? err.message : 'تعذر رفع خلفية القسم.');
    } finally {
      setUploadingBg(false);
    }
  };

  return (
    <div className="space-y-6" data-testid="freestyle-canvas-editor">
      {/* Global Section Background & Stage Settings */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h4 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0052cc]" />
            <span>إعدادات خلفية القسم وارتفاع الكانفاس</span>
          </h4>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSnapGrid(!snapGrid)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                snapGrid
                  ? 'border-[#0052cc] bg-blue-50 text-[#0052cc] dark:bg-blue-950 dark:text-blue-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>{snapGrid ? 'شبكة المحاذاة مفعلة' : 'شبكة المحاذاة معطلة'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              نوع الخلفية
            </label>
            <select
              value={section.bgMode}
              onChange={(e) =>
                onChange({
                  ...section,
                  bgMode: e.target.value as FreestyleBackgroundType,
                })
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-900 dark:text-white"
            >
              {BACKGROUND_TYPE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {section.bgMode === 'gradient' && (
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                التدرج اللوني
              </label>
              <select
                value={section.bgGradient}
                onChange={(e) =>
                  onChange({
                    ...section,
                    bgGradient: e.target.value as FreestyleGradientId,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-900 dark:text-white"
              >
                {GRADIENT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {section.bgMode === 'solid' && (
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                اللون الموحد
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={section.bgColor}
                  onChange={(e) =>
                    onChange({ ...section, bgColor: e.target.value })
                  }
                  className="w-10 h-9 rounded-lg border border-slate-300 dark:border-slate-700 cursor-pointer bg-transparent"
                />
                <input
                  type="text"
                  dir="ltr"
                  value={section.bgColor}
                  onChange={(e) =>
                    onChange({ ...section, bgColor: e.target.value })
                  }
                  className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-mono text-slate-900 dark:text-white"
                />
              </div>
            </div>
          )}

          {section.bgMode === 'image' && (
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                صورة الخلفية
              </label>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] cursor-pointer shrink-0">
                  {uploadingBg ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>رفع خلفية</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleUploadSectionBg(e)}
                  />
                </label>
                <input
                  type="url"
                  dir="ltr"
                  value={section.bgImageUrl}
                  onChange={(e) =>
                    onChange({ ...section, bgImageUrl: e.target.value })
                  }
                  placeholder="https://..."
                  className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              ارتفاع الكانفاس سطح المكتب ({section.minHeightDesktop}px)
            </label>
            <input
              type="range"
              min={320}
              max={850}
              step={20}
              value={section.minHeightDesktop}
              onChange={(e) =>
                onChange({
                  ...section,
                  minHeightDesktop: Number(e.target.value),
                })
              }
              className="w-full accent-[#0052cc]"
            />
          </div>
        </div>
      </div>

      {errMessage && (
        <div className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 px-4 py-3 text-xs font-bold text-red-700 dark:text-red-300">
          {errMessage}
        </div>
      )}

      {/* Add Element Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-blue-50/60 dark:bg-blue-950/25 border border-blue-200/70 dark:border-blue-900/50">
        <span className="text-xs font-bold text-slate-900 dark:text-white">
          أضف عنصراً جديداً ({section.elements.length}/{MAX_ELEMENTS_PER_SECTION}):
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {(['heading', 'text', 'image', 'button', 'badge', 'shape'] as FreestyleElementType[]).map(
            (type) => (
              <button
                key={type}
                type="button"
                disabled={section.elements.length >= MAX_ELEMENTS_PER_SECTION}
                onClick={() => handleAddElement(type)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-[#0052cc] disabled:opacity-40 cursor-pointer shadow-xs"
              >
                <Plus className="w-3 h-3 text-[#0052cc]" />
                <span>
                  {type === 'heading'
                    ? 'عنوان'
                    : type === 'text'
                    ? 'نص'
                    : type === 'image'
                    ? 'صورة'
                    : type === 'button'
                    ? 'زر'
                    : type === 'badge'
                    ? 'شارة'
                    : 'شكل'}
                </span>
              </button>
            ),
          )}
        </div>
      </div>

      {/* WYSIWYG Interactive Stage & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Stage Preview & Visual Selection */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold px-1">
            <span>معاينة تفاعلية (اسحب وأفلت أو عدل من اللوحة الجانبية)</span>
            <span>{section.elements.length} عنصر</span>
          </div>

          <div
            ref={stageRef}
            dir="ltr"
            className="relative w-full rounded-xl overflow-hidden border border-slate-800 shadow-inner"
            style={{
              minHeight: `${Math.max(380, section.minHeightDesktop)}px`,
              ...(section.bgMode === 'solid'
                ? { backgroundColor: section.bgColor }
                : section.bgMode === 'gradient'
                ? { backgroundImage: FREESTYLE_GRADIENT_CSS[section.bgGradient] }
                : section.bgMode === 'image' && section.bgImageUrl
                ? {
                    backgroundImage: `url(${section.bgImageUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }
                : { backgroundColor: '#0f172a' }),
            }}
          >
            {section.elements.length === 0 ? (
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-slate-400 text-xs">
                لا توجد عناصر في هذا القسم بعد. اضغط على أزرار الإضافة بالأعلى لإدراج عنوان، نص، صورة أو زر.
              </div>
            ) : (
              section.elements.map((el) => {
                const isActive = el.id === activeElId;
                return (
                  <div
                    key={el.id}
                    onClick={() => setActiveElId(el.id)}
                    className={`absolute cursor-pointer transition-shadow rounded-lg p-1.5 flex items-center justify-center ${
                      isActive
                        ? 'ring-2 ring-blue-500 bg-blue-500/15 shadow-lg'
                        : 'hover:ring-1 hover:ring-white/40'
                    }`}
                    style={{
                      left: `${el.x}%`,
                      top: `${el.y}%`,
                      width: `${el.w}%`,
                      height: `${el.h}%`,
                      zIndex: el.zIndex,
                      transform: `rotate(${el.rotation}deg)`,
                      opacity: el.opacity / 100,
                    }}
                  >
                    <div
                      dir="rtl"
                      className="w-full h-full overflow-hidden flex items-center justify-center pointer-events-none text-xs text-white"
                    >
                      {el.type === 'heading' ? (
                        <span className="font-extrabold truncate w-full px-1">
                          {el.textAr || el.textEn}
                        </span>
                      ) : el.type === 'text' ? (
                        <span className="truncate w-full px-1">
                          {el.textAr || el.textEn}
                        </span>
                      ) : el.type === 'button' ? (
                        <span className="px-3 py-1 rounded-lg bg-white text-slate-900 font-bold truncate">
                          {el.textAr || el.textEn}
                        </span>
                      ) : el.type === 'badge' ? (
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white font-semibold truncate">
                          {el.textAr || el.textEn}
                        </span>
                      ) : el.type === 'image' ? (
                        el.imageUrl ? (
                          <OptimizedImage
                            src={el.imageUrl}
                            alt=""
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-full h-full bg-slate-800 flex items-center justify-center text-[10px] text-slate-400">
                            صورة
                          </div>
                        )
                      ) : (
                        <div className="w-full h-full bg-blue-600/40 rounded-xl border border-blue-400/30" />
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Element Inspector Panel */}
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <h4 className="text-xs sm:text-sm font-extrabold text-slate-950 dark:text-white">
              مخصص العنصر النشط
            </h4>
            {activeEl && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleMoveZIndex(activeEl.id, 'up')}
                  title="تقديم للأمام"
                  className="p-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveZIndex(activeEl.id, 'down')}
                  title="إرجاع للخلف"
                  className="p-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteElement(activeEl.id)}
                  title="حذف العنصر"
                  className="p-1 rounded bg-red-50 dark:bg-red-950/50 text-red-600 hover:bg-red-100 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {!activeEl ? (
            <div className="py-12 text-center text-xs text-slate-500">
              اختر أي عنصر من المعاينة باليسار أو أضف عنصراً جديداً لتعديل خصائصه هنا.
            </div>
          ) : (
            <div className="space-y-4 max-h-[500px] overflow-y-auto pl-1">
              {/* Type Badge */}
              <div className="flex items-center justify-between text-xs bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-xl font-bold text-slate-700 dark:text-slate-300">
                <span>نوع العنصر:</span>
                <span className="text-[#0052cc] dark:text-blue-400">
                  {ELEMENT_TYPE_LABELS[activeEl.type]}
                </span>
              </div>

              {/* Text Fields */}
              {activeEl.type !== 'shape' && activeEl.type !== 'image' && (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      النص (عربي)
                    </label>
                    <textarea
                      rows={2}
                      value={activeEl.textAr}
                      onChange={(e) =>
                        updateElement({ ...activeEl, textAr: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Text (English)
                    </label>
                    <textarea
                      rows={2}
                      dir="ltr"
                      value={activeEl.textEn}
                      onChange={(e) =>
                        updateElement({ ...activeEl, textEn: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              )}

              {/* Image Uploader */}
              {activeEl.type === 'image' && (
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    صورة العنصر
                  </label>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] cursor-pointer shrink-0">
                      {uploadingElId === activeEl.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Upload className="w-3.5 h-3.5" />
                      )}
                      <span>رفع صورة</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => void handleUploadElementImage(e)}
                      />
                    </label>
                    <input
                      type="url"
                      dir="ltr"
                      value={activeEl.imageUrl}
                      onChange={(e) =>
                        updateElement({ ...activeEl, imageUrl: e.target.value })
                      }
                      placeholder="https://..."
                      className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              )}

              {/* Button Action Target */}
              {activeEl.type === 'button' && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    وظيفة الزر عند النقر
                  </label>
                  <select
                    value={activeEl.buttonTarget}
                    onChange={(e) =>
                      updateElement({
                        ...activeEl,
                        buttonTarget: e.target.value as any,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-900 dark:text-white"
                  >
                    <option value="whatsapp">واتساب مباشر مع رسالة جاهزة</option>
                    <option value="contact">فتح نموذج التواصل في الموقع</option>
                    <option value="estimator">الانتقال لحاسبة التكلفة</option>
                    <option value="projects">الانتقال لمعرض الأعمال</option>
                    <option value="connect">الانتقال لبطاقة التواصل والـ QR</option>
                  </select>
                </div>
              )}

              {/* Coordinates Sliders */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    الموضع الأفقي X ({activeEl.x}%)
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={90}
                    value={activeEl.x}
                    onChange={(e) =>
                      updateElement({ ...activeEl, x: Number(e.target.value) })
                    }
                    className="w-full accent-[#0052cc]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    الموضع الرأسي Y ({activeEl.y}%)
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={90}
                    value={activeEl.y}
                    onChange={(e) =>
                      updateElement({ ...activeEl, y: Number(e.target.value) })
                    }
                    className="w-full accent-[#0052cc]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    العرض W ({activeEl.w}%)
                  </label>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={activeEl.w}
                    onChange={(e) =>
                      updateElement({ ...activeEl, w: Number(e.target.value) })
                    }
                    className="w-full accent-[#0052cc]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    الارتفاع H ({activeEl.h}%)
                  </label>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={activeEl.h}
                    onChange={(e) =>
                      updateElement({ ...activeEl, h: Number(e.target.value) })
                    }
                    className="w-full accent-[#0052cc]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
