import { useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowLeftRight,
  Check,
  CheckCircle2,
  Layers,
  Loader2,
  Moon,
  RotateCcw,
  Save,
  Shuffle,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import {
  BACKGROUND_PATTERNS,
  BG_CATEGORIES,
  BG_INTENSITY_OPTIONS,
  BG_PRESET_COMBOS,
  getBackgroundPatternById,
  normalizeBgOverlay,
  pickRandomBackgroundMix,
  type BgIntensityLevel,
  type BgOverlayMode,
  type BgPatternCategoryId,
  type BgPatternMode,
} from '../data/backgroundPatterns';
import { BackgroundPatternLayer } from './SiteBackgroundEngine';

interface AdminBackgroundStudioProps {
  bgPattern: BgPatternMode;
  bgOverlay: BgOverlayMode;
  bgIntensity: BgIntensityLevel;
  siteIsDark: boolean;
  saving: boolean;
  feedback: { type: 'success' | 'error'; text: string } | null;
  onChange: (next: {
    bgPattern: BgPatternMode;
    bgOverlay: BgOverlayMode;
    bgIntensity: BgIntensityLevel;
  }) => void;
  onSave: () => void;
  onResetDefault: () => void;
}

const INTENSITY_PREVIEW_OPACITY: Record<BgIntensityLevel, number> = {
  subtle: 0.58,
  balanced: 0.92,
  vivid: 1,
};

export function AdminBackgroundStudio({
  bgPattern,
  bgOverlay,
  bgIntensity,
  siteIsDark,
  saving,
  feedback,
  onChange,
  onSave,
  onResetDefault,
}: AdminBackgroundStudioProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | BgPatternCategoryId
  >('all');
  const [editingLayer, setEditingLayer] = useState<'base' | 'overlay'>('base');
  const [previewDark, setPreviewDark] = useState<boolean>(siteIsDark);
  const previewBoxRef = useRef<HTMLDivElement>(null);

  const activeBase = getBackgroundPatternById(bgPattern) ?? BACKGROUND_PATTERNS[1];
  const activeOverlay =
    bgOverlay !== 'none' ? getBackgroundPatternById(bgOverlay) : undefined;

  const filteredPatterns = useMemo(() => {
    if (selectedCategory === 'all') return BACKGROUND_PATTERNS;
    return BACKGROUND_PATTERNS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectPattern = (patternId: Exclude<BgPatternMode, 'minimal'>) => {
    if (editingLayer === 'base') {
      onChange({
        bgPattern: patternId,
        bgOverlay: normalizeBgOverlay(patternId, bgOverlay),
        bgIntensity,
      });
    } else {
      const nextOverlay: BgOverlayMode =
        bgOverlay === patternId
          ? 'none'
          : normalizeBgOverlay(bgPattern, patternId);
      onChange({
        bgPattern,
        bgOverlay: nextOverlay,
        bgIntensity,
      });
    }
  };

  const handleSwapLayers = () => {
    if (!activeOverlay) return;
    onChange({
      bgPattern: activeOverlay.id,
      bgOverlay: activeBase.id,
      bgIntensity,
    });
  };

  const handleRandomMix = () => {
    const mix = pickRandomBackgroundMix(bgPattern);
    onChange({
      bgPattern: mix.bgPattern,
      bgOverlay: mix.bgOverlay,
      bgIntensity,
    });
  };

  const handlePreviewPointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = previewBoxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const py = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    el.style.setProperty('--bg-mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--bg-my', `${py.toFixed(1)}%`);
  };

  return (
    <div data-testid="admin-background-studio" className="space-y-6">
      {/* Top Studio Header + Live Interactive Preview Stage */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
              استوديو خلفيات الموقع (25 نمطاً قابلاً للدمج)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              اختر أي خلفية أساسية من الـ 25 نمطاً وادمج معها طبقة ثانية بحرية كاملة، وعاين النتيجة فوراً قبل الحفظ.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRandomMix}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>خلطة عشوائية</span>
            </button>

            <button
              type="button"
              onClick={onResetDefault}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>الافتراضي</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={onSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>حفظ وتطبيق على الموقع</span>
            </button>
          </div>
        </div>

        {feedback && (
          <div
            className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium border flex items-center gap-2 ${
              feedback.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Live Interactive Preview Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div
            ref={previewBoxRef}
            onMouseMove={handlePreviewPointerMove}
            data-testid="bg-studio-live-preview"
            className={`lg:col-span-7 relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 min-h-[220px] flex flex-col justify-between p-5 transition-colors ${
              previewDark
                ? 'bg-slate-950 text-white bg-preview-dark'
                : 'bg-white text-slate-950'
            }`}
          >
            {/* Rendered Base + Overlay Preview Layers */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{ opacity: INTENSITY_PREVIEW_OPACITY[bgIntensity] }}
            >
              <BackgroundPatternLayer
                pattern={activeBase.id}
                isDark={previewDark}
                preview
              />
              {activeOverlay && (
                <BackgroundPatternLayer
                  pattern={activeOverlay.id}
                  isDark={previewDark}
                  isOverlay
                  preview
                />
              )}
            </div>

            {/* Preview Toolbar */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className={`text-xs font-semibold ${
                  previewDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                معاينة حية (حرّك الماوس هنا للتجربة)
              </span>

              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-900/10 dark:bg-white/10 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setPreviewDark(false)}
                  aria-label="معاينة الوضع النهاري"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                    !previewDark
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>نهاري</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDark(true)}
                  aria-label="معاينة الوضع الليلي"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                    previewDark
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>ليلي</span>
                </button>
              </div>
            </div>

            {/* Sample Site Content Overlay for Contrast Check */}
            <div className="relative z-10 my-4 max-w-md space-y-2">
              <p className="text-xs font-bold text-[#0052cc] dark:text-blue-400">
                Compu Mob · دهب، جنوب سيناء
              </p>
              <h3
                className={`text-lg sm:text-xl font-extrabold leading-snug ${
                  previewDark ? 'text-white' : 'text-slate-950'
                }`}
              >
                أنظمة كاميرات المراقبة والشبكات الاحترافية
              </h3>
              <p
                className={`text-xs leading-relaxed ${
                  previewDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                معاينة وضوح النصوص والأزرار فوق التشكيلة الحالية قبل تطبيقها على زوار الموقع.
              </p>
            </div>

            {/* Active Mix Summary Line */}
            <div
              className={`relative z-10 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold pt-2 border-t ${
                previewDark
                  ? 'border-white/10 text-slate-300'
                  : 'border-slate-200/80 text-slate-700'
              }`}
            >
              <span className="tabular-nums">
                الأساسي: {String(activeBase.number).padStart(2, '0')}.{' '}
                {activeBase.titleAr}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {activeOverlay
                  ? `طبقة الدمج: ${String(activeOverlay.number).padStart(2, '0')}. ${activeOverlay.titleAr}`
                  : 'طبقة الدمج: بدون دمج'}
              </span>
            </div>
          </div>

          {/* Active Mix & Intensity Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 sm:p-5">
            {/* Layer 1 & Layer 2 Slot Controls */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <Layers className="w-4 h-4 text-[#0052cc] dark:text-blue-400" />
                  <span>اختر الطبقة التي تريد تعديلها الآن</span>
                </span>
                {activeOverlay && (
                  <button
                    type="button"
                    onClick={handleSwapLayers}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0052cc] dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                    <span>تبديل</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingLayer('base')}
                  className={`text-start p-3 rounded-xl border transition-colors cursor-pointer ${
                    editingLayer === 'base'
                      ? 'border-[#0052cc] bg-white dark:bg-slate-900 ring-1 ring-[#0052cc]'
                      : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 hover:border-slate-300'
                  }`}
                >
                  <p className="text-[11px] font-bold text-[#0052cc] dark:text-blue-400">
                    1. الخلفية الأساسية
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-slate-950 dark:text-white truncate mt-0.5 tabular-nums">
                    {String(activeBase.number).padStart(2, '0')}. {activeBase.titleAr}
                  </p>
                </button>

                <div
                  className={`relative rounded-xl border transition-colors ${
                    editingLayer === 'overlay'
                      ? 'border-[#0052cc] bg-white dark:bg-slate-900 ring-1 ring-[#0052cc]'
                      : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setEditingLayer('overlay')}
                    className="w-full h-full text-start p-3 pe-8 cursor-pointer"
                  >
                    <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      2. طبقة الدمج (اختياري)
                    </p>
                    <p className="text-xs sm:text-sm font-extrabold text-slate-950 dark:text-white truncate mt-0.5 tabular-nums">
                      {activeOverlay
                        ? `${String(activeOverlay.number).padStart(2, '0')}. ${activeOverlay.titleAr}`
                        : 'بدون دمج (طبقة واحدة)'}
                    </p>
                  </button>
                  {activeOverlay && (
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          bgPattern,
                          bgOverlay: 'none',
                          bgIntensity,
                        })
                      }
                      aria-label="إلغاء طبقة الدمج"
                      title="إلغاء طبقة الدمج"
                      className="absolute top-2.5 left-2 w-6 h-6 rounded-md text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/60 flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Intensity Segmented Control */}
            <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400" />
                <span>قوة ووضوح التأثير</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900">
                {BG_INTENSITY_OPTIONS.map((opt) => {
                  const selected = bgIntensity === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange({
                          bgPattern,
                          bgOverlay,
                          bgIntensity: opt.id,
                        })
                      }
                      className={`px-2 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      {opt.labelAr.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curated One-Click Signature Combos */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-extrabold text-slate-950 dark:text-white">
            تشكيلات احترافية جاهزة بضغطة واحدة
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            دمج مدروس بين نمطين
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BG_PRESET_COMBOS.map((combo) => {
            const isCurrent =
              activeBase.id === combo.bgPattern && bgOverlay === combo.bgOverlay;
            return (
              <button
                key={combo.id}
                type="button"
                onClick={() =>
                  onChange({
                    bgPattern: combo.bgPattern,
                    bgOverlay: combo.bgOverlay,
                    bgIntensity: combo.bgIntensity,
                  })
                }
                className={`group text-start rounded-xl border overflow-hidden transition-colors cursor-pointer ${
                  isCurrent
                    ? 'border-[#0052cc] ring-1 ring-[#0052cc] bg-blue-50/40 dark:bg-blue-950/30'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-950'
                }`}
              >
                <div
                  className={`relative h-16 overflow-hidden border-b border-slate-200/80 dark:border-slate-800 ${
                    previewDark ? 'bg-slate-950 bg-preview-dark' : 'bg-white'
                  }`}
                >
                  <BackgroundPatternLayer
                    pattern={combo.bgPattern}
                    isDark={previewDark}
                    preview
                  />
                  {combo.bgOverlay !== 'none' && (
                    <BackgroundPatternLayer
                      pattern={combo.bgOverlay}
                      isDark={previewDark}
                      isOverlay
                      preview
                    />
                  )}
                </div>
                <div className="p-3 space-y-0.5">
                  <p className="text-xs sm:text-sm font-bold text-slate-950 dark:text-white tabular-nums">
                    {combo.titleAr}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                    {combo.descAr}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* All 25 Patterns Library with Category Filter */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
              مكتبة الـ 25 نمطاً —{' '}
              <span className="text-[#0052cc] dark:text-blue-400">
                {editingLayer === 'base'
                  ? 'انقر لاختيار الخلفية الأساسية'
                  : 'انقر لإضافة أو تبديل طبقة الدمج الثانية'}
              </span>
            </h3>
          </div>

          {editingLayer === 'overlay' && bgOverlay !== 'none' && (
            <button
              type="button"
              onClick={() =>
                onChange({ bgPattern, bgOverlay: 'none', bgIntensity })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 hover:bg-red-100 cursor-pointer self-start md:self-auto"
            >
              <X className="w-3.5 h-3.5" />
              <span>إزالة طبقة الدمج</span>
            </button>
          )}
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="تصنيفات الخلفيات"
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800"
        >
          {BG_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {cat.labelAr}
              </button>
            );
          })}
        </div>

        {/* 25-Pattern Swatch Grid */}
        <div
          data-testid="bg-patterns-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5"
        >
          {filteredPatterns.map((item) => {
            const isBase = activeBase.id === item.id;
            const isOverlay = activeOverlay?.id === item.id;
            const isSelectedForActiveSlot =
              editingLayer === 'base' ? isBase : isOverlay;

            return (
              <div
                key={item.id}
                className={`flex flex-col rounded-xl border overflow-hidden transition-colors ${
                  isSelectedForActiveSlot
                    ? 'border-[#0052cc] ring-1 ring-[#0052cc] bg-blue-50/40 dark:bg-blue-950/25'
                    : isBase || isOverlay
                      ? 'border-emerald-500/70 bg-emerald-50/20 dark:bg-emerald-950/15'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  data-testid={`bg-pattern-card-${item.id}`}
                  onClick={() => handleSelectPattern(item.id)}
                  className="text-start flex-1 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0052cc]"
                >
                  {/* Authentic Visual Mini Swatch */}
                  <div
                    className={`relative h-24 w-full overflow-hidden border-b border-slate-200/80 dark:border-slate-800 ${
                      previewDark ? 'bg-slate-950 bg-preview-dark' : 'bg-white'
                    }`}
                  >
                    <BackgroundPatternLayer
                      pattern={item.id}
                      isDark={previewDark}
                      preview
                    />
                    <span
                      dir="ltr"
                      className={`absolute top-2 right-2 text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded-md ${
                        previewDark
                          ? 'bg-slate-900/80 text-slate-200'
                          : 'bg-white/90 text-slate-800'
                      }`}
                    >
                      {String(item.number).padStart(2, '0')}
                    </span>

                    {(isBase || isOverlay) && (
                      <span
                        className={`absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          isBase
                            ? 'bg-[#0052cc] text-white'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        <Check className="w-3 h-3" />
                        <span>{isBase ? 'أساسي' : 'طبقة دمج'}</span>
                      </span>
                    )}
                  </div>

                  {/* Card Text */}
                  <div className="p-3 space-y-1 flex-1">
                    <p className="text-xs sm:text-sm font-extrabold text-slate-950 dark:text-white leading-snug">
                      {item.titleAr}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {item.descAr}
                    </p>
                  </div>
                </button>

                {/* Quick 1-click Layer 2 Mix Action */}
                {!isBase && (
                  <div className="px-3 pb-2.5 pt-1 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          bgPattern,
                          bgOverlay: isOverlay ? 'none' : item.id,
                          bgIntensity,
                        })
                      }
                      className={`text-[11px] font-bold transition-colors cursor-pointer ${
                        isOverlay
                          ? 'text-red-600 dark:text-red-400 hover:underline'
                          : 'text-[#0052cc] dark:text-blue-400 hover:underline'
                      }`}
                    >
                      {isOverlay ? 'إزالة من الدمج' : '+ ادمجه كطبقة ثانية'}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
