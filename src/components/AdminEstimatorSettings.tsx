import { useMemo, useState } from 'react';
import {
  BatteryCharging,
  Calculator,
  Camera,
  CheckCircle2,
  Loader2,
  Percent,
  Plus,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Wifi,
} from 'lucide-react';
import {
  applyGlobalPriceAdjustment,
  calculateSystemEstimate,
  DAHAB_ESTIMATOR_PRESETS,
  DEFAULT_ESTIMATOR_INPUT,
  formatEgp,
  type CameraTierId,
  type CostEstimatorConfig,
  type DahabAreaId,
  type EstimatorPreset,
  type EstimatorRoundingStep,
  type EstimatorSystemMode,
  type NetworkTierId,
  type PropertyTypeId,
  type RecordingDays,
} from '../utils/costEstimator';

interface AdminEstimatorSettingsProps {
  config: CostEstimatorConfig;
  saving: boolean;
  feedback: { type: 'success' | 'error'; text: string } | null;
  onChange: (next: CostEstimatorConfig) => void;
  onSave: () => void;
  onResetDefault: () => void;
}

type SettingsSubTab = 'pricing' | 'cctv' | 'network' | 'presets' | 'display';

const SUB_TABS: { id: SettingsSubTab; label: string; icon: typeof Percent }[] = [
  { id: 'pricing', label: 'الخصومات والعملة', icon: Percent },
  { id: 'cctv', label: 'الكاميرات والـ NVR والهارد', icon: Camera },
  { id: 'network', label: 'الشبكات والتركيب والـ UPS', icon: Wifi },
  { id: 'presets', label: 'النماذج الجاهزة', icon: Sparkles },
  { id: 'display', label: 'العرض والحدود والنصوص', icon: SlidersHorizontal },
];

const CAMERA_TIER_IDS: { id: CameraTierId; badge: string }[] = [
  { id: 'tiandy_2mp', badge: 'الفئة الاقتصادية (2MP)' },
  { id: 'tiandy_4mp_color', badge: 'الفئة المتوسطة (4MP)' },
  { id: 'tiandy_8mp_ai', badge: 'الفئة الاحترافية (8MP / 4K)' },
];

const NETWORK_TIER_IDS: { id: NetworkTierId; badge: string }[] = [
  { id: 'home_mesh', badge: 'الفئة المنزلية (Mesh)' },
  { id: 'business_pro', badge: 'الفئة التجارية (Pro)' },
  { id: 'resort_dual_wan', badge: 'فئة الفنادق (Dual-WAN)' },
];

const PROPERTY_LABELS: Record<PropertyTypeId, string> = {
  shop: 'محل / مكتب',
  villa: 'فيلا / منزل',
  cafe: 'كافيه / مطعم',
  hotel: 'فندق / كامب',
};

const AREA_LABELS: Record<DahabAreaId, string> = {
  mashraba: 'المشربة',
  assalah: 'العسلة',
  lighthouse: 'الممشى / اللايت هاوس',
  lagoon: 'اللاجونا / المسبط',
  other_sinai: 'خارج دهب (جنوب سيناء)',
};

function parseNum(value: string, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  suffix,
  hint,
  id,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  hint?: string;
  id?: string;
}) {
  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          type="number"
          dir="ltr"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseNum(e.target.value, min))}
          className="w-full px-3 py-2 rounded-lg text-sm font-semibold tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
        />
        {suffix && (
          <span className="absolute end-3 text-[11px] font-semibold text-slate-400 pointer-events-none">
            {suffix}
          </span>
        )}
      </div>
      {hint && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
          {hint}
        </p>
      )}
    </div>
  );
}

function ToggleRow({
  label,
  description,
  checked,
  onToggle,
}: {
  label: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="w-full flex items-center justify-between gap-4 py-3 text-start cursor-pointer group"
    >
      <div className="min-w-0">
        <p className="text-sm font-bold text-slate-900 dark:text-white">{label}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
          {description}
        </p>
      </div>
      <span
        aria-hidden="true"
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-[#0052cc]' : 'bg-slate-300 dark:bg-slate-700'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform mt-0.5 ${
            checked ? '-translate-x-5.5' : '-translate-x-0.5'
          }`}
        />
      </span>
    </button>
  );
}

export function AdminEstimatorSettings({
  config,
  saving,
  feedback,
  onChange,
  onSave,
  onResetDefault,
}: AdminEstimatorSettingsProps) {
  const [subTab, setSubTab] = useState<SettingsSubTab>('pricing');

  const villaBenchmark = useMemo(
    () => calculateSystemEstimate(DAHAB_ESTIMATOR_PRESETS[0].input, 'ar', config),
    [config],
  );
  const hotelBenchmark = useMemo(
    () => calculateSystemEstimate(DAHAB_ESTIMATOR_PRESETS[1].input, 'ar', config),
    [config],
  );

  const currencyAr = config.pricingRules.currencyLabelAr || 'ج.م';

  const handleBulkAdjust = (percent: number) => {
    onChange(applyGlobalPriceAdjustment(config, percent));
  };

  const updatePreset = (index: number, nextPreset: EstimatorPreset) => {
    const nextList = config.presets.map((p, i) => (i === index ? nextPreset : p));
    onChange({ ...config, presets: nextList });
  };

  const addPreset = () => {
    if (config.presets.length >= 6) return;
    const nextIndex = config.presets.length + 1;
    const created: EstimatorPreset = {
      id: `custom_preset_${Date.now().toString(36)}`,
      labelAr: `باقة مخصصة ${nextIndex} (6 كاميرات)`,
      labelEn: `Custom Setup ${nextIndex} (6 cams)`,
      propertyType: 'villa',
      input: { ...DEFAULT_ESTIMATOR_INPUT },
    };
    onChange({ ...config, presets: [...config.presets, created] });
  };

  const removePreset = (index: number) => {
    onChange({
      ...config,
      presets: config.presets.filter((_, i) => i !== index),
    });
  };

  return (
    <div data-testid="admin-estimator-settings" className="space-y-6">
      {/* Top Control & Live Benchmark Bar */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0052cc] dark:text-blue-400">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>التحكم الكامل في حاسبة التكلفة التقديرية</span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
              إدارة الأسعار، الفئات، الخصومات، القوالب، والنصوص
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              أي تعديل هنا يُحدّث المعاينة الفورية بالأسفل، وعند الضغط على «حفظ وتطبيق» ينعكس مباشرة لكل زوار الموقع.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onResetDefault}
              data-testid="estimator-settings-reset"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>استعادة الافتراضي</span>
            </button>
            <button
              type="button"
              onClick={onSave}
              disabled={saving}
              data-testid="estimator-settings-save"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{saving ? 'جاري الحفظ...' : 'حفظ وتطبيق على الحاسبة'}</span>
            </button>
          </div>
        </div>

        {/* Live Recalculated Benchmark Strip */}
        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="space-y-0.5">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              معاينة حية · فيلا في العسلة (6 كاميرات + 5 غرف)
            </p>
            <p
              data-testid="admin-estimator-villa-preview"
              className="text-base font-extrabold tabular-nums text-slate-950 dark:text-white"
            >
              {villaBenchmark.minTotalEgp === villaBenchmark.maxTotalEgp
                ? formatEgp(villaBenchmark.estimatedTotalEgp, 'ar', config)
                : `${formatEgp(villaBenchmark.minTotalEgp, 'ar', config)} – ${formatEgp(villaBenchmark.maxTotalEgp, 'ar', config)}`}
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              معاينة حية · فندق في المشربة (16 كاميرا + 24 غرفة)
            </p>
            <p
              data-testid="admin-estimator-hotel-preview"
              className="text-base font-extrabold tabular-nums text-[#0052cc] dark:text-blue-400"
            >
              {hotelBenchmark.minTotalEgp === hotelBenchmark.maxTotalEgp
                ? formatEgp(hotelBenchmark.estimatedTotalEgp, 'ar', config)
                : `${formatEgp(hotelBenchmark.minTotalEgp, 'ar', config)} – ${formatEgp(hotelBenchmark.maxTotalEgp, 'ar', config)}`}
            </p>
          </div>

          {/* Quick Global Price Shift Toolbar */}
          <div className="flex flex-wrap items-center md:justify-end gap-1.5">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 me-1">
              تعديل جماعي للأسعار:
            </span>
            {([-10, -5, 5, 10, 15] as const).map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => handleBulkAdjust(pct)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold tabular-nums border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:border-[#0052cc] hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors cursor-pointer"
                dir="ltr"
              >
                {pct > 0 ? `+${pct}%` : `${pct}%`}
              </button>
            ))}
          </div>
        </div>

        {feedback && (
          <div
            data-testid="estimator-settings-feedback"
            className={`p-3.5 rounded-xl text-xs sm:text-sm font-semibold border flex items-center gap-2 ${
              feedback.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
            }`}
          >
            {feedback.type === 'success' && (
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>

      {/* Sub-Tabs Bar */}
      <div
        role="tablist"
        aria-label="أقسام إعدادات الحاسبة"
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
      >
        {SUB_TABS.map(({ id, label, icon: Icon }) => {
          const active = subTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={`estimator-subtab-${id}`}
              onClick={() => setSubTab(id)}
              className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#0052cc] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================
          SUB-TAB 1: PRICING RULES, DISCOUNTS & CURRENCY
          ================================================================ */}
      {subTab === 'pricing' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-7">
          <div className="space-y-4">
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
              قواعد الخصم، نطاق السعر، والانتقالات
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <NumberField
                id="est-bundle-discount"
                label="خصم الباقة المتكاملة (كاميرات + شبكات)"
                value={config.pricingRules.bundleDiscountPercent}
                min={0}
                max={50}
                suffix="%"
                hint="ضع 0 لإلغاء الخصم تماماً"
                onChange={(v) =>
                  onChange({
                    ...config,
                    pricingRules: {
                      ...config.pricingRules,
                      bundleDiscountPercent: v,
                    },
                  })
                }
              />

              <NumberField
                id="est-variance-pct"
                label="هامش التذبذب التقديري (±%)"
                value={config.pricingRules.estimateVariancePercent}
                min={0}
                max={30}
                suffix="±%"
                hint="ضع 0 لإظهار سعر واحد ثابت بدل نطاق من/إلى"
                onChange={(v) =>
                  onChange({
                    ...config,
                    pricingRules: {
                      ...config.pricingRules,
                      estimateVariancePercent: v,
                    },
                  })
                }
              />

              <div className="space-y-1">
                <label
                  htmlFor="est-rounding-step"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  تقريب الناتج النهائي لأقرب
                </label>
                <select
                  id="est-rounding-step"
                  value={config.pricingRules.roundingStep}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      pricingRules: {
                        ...config.pricingRules,
                        roundingStep: Number(e.target.value) as EstimatorRoundingStep,
                      },
                    })
                  }
                  className="w-full h-[38px] px-3 rounded-lg text-sm font-semibold tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                >
                  {([50, 100, 250, 500] as EstimatorRoundingStep[]).map((step) => (
                    <option key={step} value={step}>
                      {step} {currencyAr}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  يجعل الأرقام النهائية مرتبة وسهلة القراءة
                </p>
              </div>

              <NumberField
                id="est-outside-fee"
                label="بدل انتقال خارج دهب (جنوب سيناء)"
                value={config.pricingRules.outsideDahabFeeEgp}
                min={0}
                max={50000}
                step={100}
                suffix={currencyAr}
                hint="ضع 0 لجعل الانتقالات مجانية أيضاً"
                onChange={(v) =>
                  onChange({
                    ...config,
                    pricingRules: {
                      ...config.pricingRules,
                      outsideDahabFeeEgp: v,
                    },
                  })
                }
              />
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
              العملة ورقم واتساب استقبال عروض الأسعار
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  رمز العملة (بالعربي)
                </label>
                <input
                  type="text"
                  maxLength={16}
                  value={config.pricingRules.currencyLabelAr}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      pricingRules: {
                        ...config.pricingRules,
                        currencyLabelAr: e.target.value,
                      },
                    })
                  }
                  placeholder="ج.م"
                  className="w-full px-3 py-2 rounded-lg text-sm font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  رمز العملة (للغات الأجنبية)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  maxLength={16}
                  value={config.pricingRules.currencyLabelEn}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      pricingRules: {
                        ...config.pricingRules,
                        currencyLabelEn: e.target.value,
                      },
                    })
                  }
                  placeholder="EGP"
                  className="w-full px-3 py-2 rounded-lg text-sm font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  رقم واتساب مخصص للحاسبة (اختياري)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  maxLength={24}
                  value={config.pricingRules.whatsappNumber}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      pricingRules: {
                        ...config.pricingRules,
                        whatsappNumber: e.target.value,
                      },
                    })
                  }
                  placeholder="201000512227 (اتركه فارغاً للرقم الرئيسي)"
                  className="w-full px-3 py-2 rounded-lg text-sm font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
                معامل صعوبة التركيب والتأسيس حسب نوع المنشأة
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                يُضرب في تكلفة الكابلات والتركيب فقط (1.00 = السعر القياسي · 1.12 = +12% للفنادق).
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {(['shop', 'villa', 'cafe', 'hotel'] as PropertyTypeId[]).map(
                (propId) => (
                  <NumberField
                    key={propId}
                    label={PROPERTY_LABELS[propId]}
                    value={config.pricingRules.propertyComplexity[propId]}
                    min={0.5}
                    max={2.5}
                    step={0.05}
                    suffix="x"
                    onChange={(v) =>
                      onChange({
                        ...config,
                        pricingRules: {
                          ...config.pricingRules,
                          propertyComplexity: {
                            ...config.pricingRules.propertyComplexity,
                            [propId]: v,
                          },
                        },
                      })
                    }
                  />
                ),
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          SUB-TAB 2: CCTV CAMERAS, NVR & STORAGE HDD
          ================================================================ */}
      {subTab === 'cctv' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-8">
          {/* Camera Tiers */}
          <div className="space-y-4">
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
              أسعار ومواصفات فئات الكاميرات
            </h3>
            <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
              {CAMERA_TIER_IDS.map(({ id, badge }) => {
                const tier = config.cameraTiers[id];
                return (
                  <div key={id} className="py-5 first:pt-0 last:pb-0 space-y-3">
                    <p className="text-xs font-bold text-[#0052cc] dark:text-blue-400">
                      {badge}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
                      <div className="lg:col-span-2 space-y-1">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          اسم الفئة (عربي)
                        </label>
                        <input
                          type="text"
                          maxLength={60}
                          value={tier.nameAr}
                          onChange={(e) =>
                            onChange({
                              ...config,
                              cameraTiers: {
                                ...config.cameraTiers,
                                [id]: { ...tier, nameAr: e.target.value },
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg text-sm font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                        />
                      </div>

                      <div className="lg:col-span-2 space-y-1">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          وصف مختصر تحت الفئة
                        </label>
                        <input
                          type="text"
                          maxLength={120}
                          value={tier.descAr}
                          onChange={(e) =>
                            onChange({
                              ...config,
                              cameraTiers: {
                                ...config.cameraTiers,
                                [id]: { ...tier, descAr: e.target.value },
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                        />
                      </div>

                      <NumberField
                        label="سعر الداخلية"
                        value={tier.indoorPrice}
                        step={50}
                        suffix={currencyAr}
                        onChange={(v) =>
                          onChange({
                            ...config,
                            cameraTiers: {
                              ...config.cameraTiers,
                              [id]: { ...tier, indoorPrice: v },
                            },
                          })
                        }
                      />

                      <NumberField
                        label="سعر الخارجية IP67"
                        value={tier.outdoorPrice}
                        step={50}
                        suffix={currencyAr}
                        onChange={(v) =>
                          onChange({
                            ...config,
                            cameraTiers: {
                              ...config.cameraTiers,
                              [id]: { ...tier, outdoorPrice: v },
                            },
                          })
                        }
                      />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-1">
                      <NumberField
                        label="استهلاك التخزين (GB / كاميرا / يوم)"
                        value={tier.gbPerCamPerDay}
                        min={1}
                        max={200}
                        suffix="GB"
                        onChange={(v) =>
                          onChange({
                            ...config,
                            cameraTiers: {
                              ...config.cameraTiers,
                              [id]: { ...tier, gbPerCamPerDay: v },
                            },
                          })
                        }
                      />
                      <NumberField
                        label="معامل سعر جهاز NVR لهذه الفئة"
                        value={tier.nvrMultiplier}
                        min={0.5}
                        max={3}
                        step={0.05}
                        suffix="x"
                        onChange={(v) =>
                          onChange({
                            ...config,
                            cameraTiers: {
                              ...config.cameraTiers,
                              [id]: { ...tier, nvrMultiplier: v },
                            },
                          })
                        }
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* NVR Prices */}
          <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
              أسعار أجهزة التسجيل (NVR) الأساسية
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {(
                [
                  { key: 'ch4', label: 'NVR 4 قنوات' },
                  { key: 'ch8', label: 'NVR 8 قنوات' },
                  { key: 'ch16', label: 'NVR 16 قناة' },
                  { key: 'ch32', label: 'NVR 32 قناة' },
                ] as const
              ).map(({ key, label }) => (
                <NumberField
                  key={key}
                  label={label}
                  value={config.nvrPrices[key]}
                  step={100}
                  suffix={currencyAr}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      nvrPrices: { ...config.nvrPrices, [key]: v },
                    })
                  }
                />
              ))}
            </div>
          </div>

          {/* Surveillance HDD Storage Prices */}
          <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
              أسعار هاردات المراقبة (Surveillance HDD)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
              {(
                [
                  { key: 'tb1', label: '1 TB' },
                  { key: 'tb2', label: '2 TB' },
                  { key: 'tb4', label: '4 TB' },
                  { key: 'tb6', label: '6 TB' },
                  { key: 'tb8', label: '8 TB' },
                  { key: 'tb12', label: '12 TB' },
                  { key: 'tb16', label: '16 TB' },
                ] as const
              ).map(({ key, label }) => (
                <NumberField
                  key={key}
                  label={`هارد ${label}`}
                  value={config.storagePrices[key]}
                  step={100}
                  suffix={currencyAr}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      storagePrices: { ...config.storagePrices, [key]: v },
                    })
                  }
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          SUB-TAB 3: NETWORKING, POE SWITCHES, CABLING & UPS
          ================================================================ */}
      {subTab === 'network' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-8">
          {/* Network Tiers */}
          <div className="space-y-4">
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
              أسعار ومواصفات فئات الشبكات و WiFi 6
            </h3>
            <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
              {NETWORK_TIER_IDS.map(({ id, badge }) => {
                const tier = config.networkTiers[id];
                return (
                  <div key={id} className="py-5 first:pt-0 last:pb-0 space-y-3">
                    <p className="text-xs font-bold text-[#0052cc] dark:text-blue-400">
                      {badge}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                      <div className="space-y-1">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          اسم الباقة (عربي)
                        </label>
                        <input
                          type="text"
                          maxLength={60}
                          value={tier.nameAr}
                          onChange={(e) =>
                            onChange({
                              ...config,
                              networkTiers: {
                                ...config.networkTiers,
                                [id]: { ...tier, nameAr: e.target.value },
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg text-sm font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                        />
                      </div>

                      <div className="sm:col-span-2 lg:col-span-3 space-y-1">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          وصف مختصر تحت الباقة
                        </label>
                        <input
                          type="text"
                          maxLength={120}
                          value={tier.descAr}
                          onChange={(e) =>
                            onChange({
                              ...config,
                              networkTiers: {
                                ...config.networkTiers,
                                [id]: { ...tier, descAr: e.target.value },
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                      <NumberField
                        label="نقطة WiFi داخلية (AP)"
                        value={tier.indoorApPrice}
                        step={50}
                        suffix={currencyAr}
                        onChange={(v) =>
                          onChange({
                            ...config,
                            networkTiers: {
                              ...config.networkTiers,
                              [id]: { ...tier, indoorApPrice: v },
                            },
                          })
                        }
                      />
                      <NumberField
                        label="نقطة خارجية IP67"
                        value={tier.outdoorApPrice}
                        step={50}
                        suffix={currencyAr}
                        onChange={(v) =>
                          onChange({
                            ...config,
                            networkTiers: {
                              ...config.networkTiers,
                              [id]: { ...tier, outdoorApPrice: v },
                            },
                          })
                        }
                      />
                      <NumberField
                        label="سعر الراوتر الرئيسي"
                        value={tier.routerPrice}
                        step={100}
                        suffix={currencyAr}
                        onChange={(v) =>
                          onChange({
                            ...config,
                            networkTiers: {
                              ...config.networkTiers,
                              [id]: { ...tier, routerPrice: v },
                            },
                          })
                        }
                      />
                      <NumberField
                        label="عدد الغرف لكل نقطة AP"
                        value={tier.roomsPerAp}
                        min={0.5}
                        max={20}
                        step={0.5}
                        suffix="غرفة"
                        onChange={(v) =>
                          onChange({
                            ...config,
                            networkTiers: {
                              ...config.networkTiers,
                              [id]: { ...tier, roomsPerAp: v },
                            },
                          })
                        }
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* PoE Switch Prices */}
          <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
              أسعار سويتشات PoE
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
              {(
                [
                  { key: 'p4', label: '4 منافذ PoE' },
                  { key: 'p8', label: '8 منافذ PoE' },
                  { key: 'p16', label: '16 منفذ PoE' },
                  { key: 'p24', label: '24 منفذ PoE' },
                  { key: 'p48', label: '48 منفذ PoE' },
                ] as const
              ).map(({ key, label }) => (
                <NumberField
                  key={key}
                  label={label}
                  value={config.poeSwitchPrices[key]}
                  step={100}
                  suffix={currencyAr}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      poeSwitchPrices: { ...config.poeSwitchPrices, [key]: v },
                    })
                  }
                />
              ))}
            </div>
          </div>

          {/* Cabling & Installation Labor */}
          <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
              تكلفة الكابلات (Cat6) والمواسير ومصنعية التركيب
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <NumberField
                label="تأسيس وتركيب لكل كاميرا"
                value={config.cablingLabor.perCameraEgp}
                step={20}
                suffix={currencyAr}
                onChange={(v) =>
                  onChange({
                    ...config,
                    cablingLabor: { ...config.cablingLabor, perCameraEgp: v },
                  })
                }
              />
              <NumberField
                label="تأسيس وتركيب لكل نقطة WiFi"
                value={config.cablingLabor.perApEgp}
                step={20}
                suffix={currencyAr}
                onChange={(v) =>
                  onChange({
                    ...config,
                    cablingLabor: { ...config.cablingLabor, perApEgp: v },
                  })
                }
              />
              <NumberField
                label="بداية احتساب الغرف الإضافية بعد"
                value={config.cablingLabor.extraRoomThreshold}
                min={0}
                max={100}
                suffix="غرفة"
                onChange={(v) =>
                  onChange({
                    ...config,
                    cablingLabor: {
                      ...config.cablingLabor,
                      extraRoomThreshold: v,
                    },
                  })
                }
              />
              <NumberField
                label="تكلفة تمديد لكل غرفة إضافية"
                value={config.cablingLabor.perExtraRoomEgp}
                step={20}
                suffix={currencyAr}
                onChange={(v) =>
                  onChange({
                    ...config,
                    cablingLabor: { ...config.cablingLabor, perExtraRoomEgp: v },
                  })
                }
              />
            </div>
          </div>

          {/* UPS Backup Tiers */}
          <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white flex items-center gap-2">
              <BatteryCharging
                className="w-4 h-4 text-[#0052cc] dark:text-blue-400"
                aria-hidden="true"
              />
              <span>فئات وأسعار أجهزة الحماية الاحتياطية (UPS)</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(
                [
                  {
                    title: 'الحجم الصغير (حتى 4 كاميرات)',
                    priceKey: 'smallEgp',
                    labelKey: 'smallLabel',
                  },
                  {
                    title: 'الحجم المتوسط (5 إلى 12 كاميرا)',
                    priceKey: 'mediumEgp',
                    labelKey: 'mediumLabel',
                  },
                  {
                    title: 'الحجم الكبير (فنادق / +12 كاميرا)',
                    priceKey: 'heavyEgp',
                    labelKey: 'heavyLabel',
                  },
                ] as const
              ).map(({ title, priceKey, labelKey }) => (
                <div
                  key={priceKey}
                  className="p-4 rounded-xl bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-3"
                >
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {title}
                  </p>
                  <div className="space-y-1">
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      اسم الجهاز في العرض
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      maxLength={60}
                      value={config.upsConfig[labelKey]}
                      onChange={(e) =>
                        onChange({
                          ...config,
                          upsConfig: {
                            ...config.upsConfig,
                            [labelKey]: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                    />
                  </div>
                  <NumberField
                    label="السعر"
                    value={config.upsConfig[priceKey]}
                    step={50}
                    suffix={currencyAr}
                    onChange={(v) =>
                      onChange({
                        ...config,
                        upsConfig: { ...config.upsConfig, [priceKey]: v },
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          SUB-TAB 4: DAHAB QUICK PRESETS MANAGER
          ================================================================ */}
      {subTab === 'presets' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
                النماذج الجاهزة السريعة ({config.presets.length} / 6)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                الأزرار التي تظهر أعلى الحاسبة لتسهيل الاختيار السريع للعملاء في دهب.
              </p>
            </div>
            <button
              type="button"
              onClick={addPreset}
              disabled={config.presets.length >= 6}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>إضافة نموذج جديد</span>
            </button>
          </div>

          {config.presets.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-slate-300 dark:border-slate-700 rounded-xl space-y-2">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                لا توجد نماذج جاهزة حالياً
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                اضغط على «إضافة نموذج جديد» لإنشاء أول قالب سريع.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
              {config.presets.map((preset, index) => {
                const preview = calculateSystemEstimate(preset.input, 'ar', config);
                return (
                  <div key={preset.id} className="py-5 first:pt-2 last:pb-0 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span className="text-[#0052cc] dark:text-blue-400">
                          نموذج #{index + 1}
                        </span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                          ·
                        </span>
                        <span className="tabular-nums text-slate-950 dark:text-white">
                          التكلفة المحسوبة: {formatEgp(preview.estimatedTotalEgp, 'ar', config)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removePreset(index)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>حذف النموذج</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="space-y-1">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          اسم الزر (بالعربي)
                        </label>
                        <input
                          type="text"
                          maxLength={90}
                          value={preset.labelAr}
                          onChange={(e) =>
                            updatePreset(index, {
                              ...preset,
                              labelAr: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg text-sm font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          اسم الزر (إنجليزي / أجنبي)
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          maxLength={90}
                          value={preset.labelEn}
                          onChange={(e) =>
                            updatePreset(index, {
                              ...preset,
                              labelEn: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                      <div className="space-y-1">
                        <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          النظام
                        </label>
                        <select
                          value={preset.input.mode}
                          onChange={(e) =>
                            updatePreset(index, {
                              ...preset,
                              input: {
                                ...preset.input,
                                mode: e.target.value as EstimatorSystemMode,
                              },
                            })
                          }
                          className="w-full h-[38px] px-2.5 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white"
                        >
                          <option value="bundle">كاميرات + شبكات</option>
                          <option value="cctv">كاميرات فقط</option>
                          <option value="networking">شبكات فقط</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          المنشأة
                        </label>
                        <select
                          value={preset.input.propertyType}
                          onChange={(e) => {
                            const prop = e.target.value as PropertyTypeId;
                            updatePreset(index, {
                              ...preset,
                              propertyType: prop,
                              input: { ...preset.input, propertyType: prop },
                            });
                          }}
                          className="w-full h-[38px] px-2.5 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white"
                        >
                          {(['villa', 'hotel', 'cafe', 'shop'] as PropertyTypeId[]).map(
                            (p) => (
                              <option key={p} value={p}>
                                {PROPERTY_LABELS[p]}
                              </option>
                            ),
                          )}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          المنطقة
                        </label>
                        <select
                          value={preset.input.dahabArea}
                          onChange={(e) =>
                            updatePreset(index, {
                              ...preset,
                              input: {
                                ...preset.input,
                                dahabArea: e.target.value as DahabAreaId,
                              },
                            })
                          }
                          className="w-full h-[38px] px-2.5 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white"
                        >
                          {(Object.keys(AREA_LABELS) as DahabAreaId[]).map((a) => (
                            <option key={a} value={a}>
                              {AREA_LABELS[a]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <NumberField
                        label="كاميرات داخلية"
                        value={preset.input.indoorCameras}
                        min={0}
                        max={config.limits.maxIndoorCameras}
                        onChange={(v) =>
                          updatePreset(index, {
                            ...preset,
                            input: { ...preset.input, indoorCameras: v },
                          })
                        }
                      />

                      <NumberField
                        label="كاميرات خارجية"
                        value={preset.input.outdoorCameras}
                        min={0}
                        max={config.limits.maxOutdoorCameras}
                        onChange={(v) =>
                          updatePreset(index, {
                            ...preset,
                            input: { ...preset.input, outdoorCameras: v },
                          })
                        }
                      />

                      <NumberField
                        label="عدد الغرف"
                        value={preset.input.roomsCount}
                        min={1}
                        max={config.limits.maxRooms}
                        onChange={(v) =>
                          updatePreset(index, {
                            ...preset,
                            input: { ...preset.input, roomsCount: v },
                          })
                        }
                      />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-end">
                      <NumberField
                        label="الطوابق"
                        value={preset.input.floorsCount}
                        min={1}
                        max={config.limits.maxFloors}
                        onChange={(v) =>
                          updatePreset(index, {
                            ...preset,
                            input: { ...preset.input, floorsCount: v },
                          })
                        }
                      />
                      <NumberField
                        label="مساحات خارجية"
                        value={preset.input.outdoorZones}
                        min={0}
                        max={config.limits.maxOutdoorZones}
                        onChange={(v) =>
                          updatePreset(index, {
                            ...preset,
                            input: { ...preset.input, outdoorZones: v },
                          })
                        }
                      />

                      <div className="space-y-1">
                        <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          فئة الكاميرا
                        </label>
                        <select
                          value={preset.input.cameraTier}
                          onChange={(e) =>
                            updatePreset(index, {
                              ...preset,
                              input: {
                                ...preset.input,
                                cameraTier: e.target.value as CameraTierId,
                              },
                            })
                          }
                          className="w-full h-[38px] px-2.5 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white"
                        >
                          <option value="tiandy_2mp">2MP</option>
                          <option value="tiandy_4mp_color">4MP Color</option>
                          <option value="tiandy_8mp_ai">8MP AI</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          فئة الشبكة
                        </label>
                        <select
                          value={preset.input.networkTier}
                          onChange={(e) =>
                            updatePreset(index, {
                              ...preset,
                              input: {
                                ...preset.input,
                                networkTier: e.target.value as NetworkTierId,
                              },
                            })
                          }
                          className="w-full h-[38px] px-2.5 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white"
                        >
                          <option value="home_mesh">WiFi 6 Mesh</option>
                          <option value="business_pro">Business Pro</option>
                          <option value="resort_dual_wan">Resort Dual-WAN</option>
                        </select>
                      </div>

                      <label className="inline-flex items-center gap-2 h-[38px] px-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preset.input.includeUps}
                          onChange={(e) =>
                            updatePreset(index, {
                              ...preset,
                              input: { ...preset.input, includeUps: e.target.checked },
                            })
                          }
                          className="w-4 h-4 accent-[#0052cc]"
                        />
                        <span>يشمل UPS</span>
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================================================================
          SUB-TAB 5: DISPLAY TOGGLES, LIMITS, DEFAULTS & COPY OVERRIDES
          ================================================================ */}
      {subTab === 'display' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Feature Toggles */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-2">
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white pb-2">
              عناصر وخيارات الحاسبة الظاهرة للعملاء
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              <ToggleRow
                label="باقة الكاميرات + الشبكات معاً"
                description="السماح للعميل باختيار الباقة المدمجة مع الخصم"
                checked={config.enabledFeatures.allowBundle}
                onToggle={() =>
                  onChange({
                    ...config,
                    enabledFeatures: {
                      ...config.enabledFeatures,
                      allowBundle: !config.enabledFeatures.allowBundle,
                    },
                  })
                }
              />
              <ToggleRow
                label="وضع كاميرات المراقبة فقط"
                description="السماح بحساب منظومة الكاميرات بشكل مستقل"
                checked={config.enabledFeatures.allowCctv}
                onToggle={() =>
                  onChange({
                    ...config,
                    enabledFeatures: {
                      ...config.enabledFeatures,
                      allowCctv: !config.enabledFeatures.allowCctv,
                    },
                  })
                }
              />
              <ToggleRow
                label="وضع الشبكات و WiFi فقط"
                description="السماح بحساب شبكات الواي فاي بشكل مستقل"
                checked={config.enabledFeatures.allowNetworking}
                onToggle={() =>
                  onChange({
                    ...config,
                    enabledFeatures: {
                      ...config.enabledFeatures,
                      allowNetworking: !config.enabledFeatures.allowNetworking,
                    },
                  })
                }
              />
              <ToggleRow
                label="خيار جهاز الحماية الاحتياطية (UPS)"
                description="إظهار أو إخفاء زر إضافة الـ UPS داخل الحاسبة"
                checked={config.enabledFeatures.allowUps}
                onToggle={() =>
                  onChange({
                    ...config,
                    enabledFeatures: {
                      ...config.enabledFeatures,
                      allowUps: !config.enabledFeatures.allowUps,
                    },
                  })
                }
              />
              <ToggleRow
                label="شريط النماذج الجاهزة في دهب"
                description="إظهار أزرار الفيلا والفندق والكافيه أعلى الحاسبة"
                checked={config.enabledFeatures.showPresets}
                onToggle={() =>
                  onChange({
                    ...config,
                    enabledFeatures: {
                      ...config.enabledFeatures,
                      showPresets: !config.enabledFeatures.showPresets,
                    },
                  })
                }
              />
              <ToggleRow
                label="تفصيل البنود والأسعار الجزئية"
                description="إظهار كل بند وسعره التقديري أو الاكتفاء بالإجمالي فقط"
                checked={config.enabledFeatures.showBreakdown}
                onToggle={() =>
                  onChange({
                    ...config,
                    enabledFeatures: {
                      ...config.enabledFeatures,
                      showBreakdown: !config.enabledFeatures.showBreakdown,
                    },
                  })
                }
              />
              <ToggleRow
                label="زر إرسال التسعيرة على واتساب"
                description="فتح محادثة واتساب مجهزة بتفاصيل الحاسبة"
                checked={config.enabledFeatures.showWhatsAppCta}
                onToggle={() =>
                  onChange({
                    ...config,
                    enabledFeatures: {
                      ...config.enabledFeatures,
                      showWhatsAppCta: !config.enabledFeatures.showWhatsAppCta,
                    },
                  })
                }
              />
              <ToggleRow
                label="زر تثبيت الطلب للمعاينة المجانية"
                description="ملء نموذج التواصل بالموقع تلقائياً بتفاصيل العميل"
                checked={config.enabledFeatures.showBookingCta}
                onToggle={() =>
                  onChange({
                    ...config,
                    enabledFeatures: {
                      ...config.enabledFeatures,
                      showBookingCta: !config.enabledFeatures.showBookingCta,
                    },
                  })
                }
              />
              <ToggleRow
                label="زر نسخ ملخص التسعيرة"
                description="السماح للعميل بنسخ التفاصيل كنص جاهز"
                checked={config.enabledFeatures.showCopyBtn}
                onToggle={() =>
                  onChange({
                    ...config,
                    enabledFeatures: {
                      ...config.enabledFeatures,
                      showCopyBtn: !config.enabledFeatures.showCopyBtn,
                    },
                  })
                }
              />
            </div>
          </div>

          {/* Limits, Initial Defaults & Copy Overrides */}
          <div className="lg:col-span-7 space-y-6">
            {/* Slider Limits */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
                الحدود القصوى لشرائط التمرير (Sliders)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                <NumberField
                  label="أقصى كاميرات داخلية"
                  value={config.limits.maxIndoorCameras}
                  min={1}
                  max={64}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      limits: { ...config.limits, maxIndoorCameras: v },
                    })
                  }
                />
                <NumberField
                  label="أقصى كاميرات خارجية"
                  value={config.limits.maxOutdoorCameras}
                  min={1}
                  max={64}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      limits: { ...config.limits, maxOutdoorCameras: v },
                    })
                  }
                />
                <NumberField
                  label="أقصى عدد غرف"
                  value={config.limits.maxRooms}
                  min={1}
                  max={150}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      limits: { ...config.limits, maxRooms: v },
                    })
                  }
                />
                <NumberField
                  label="أقصى طوابق"
                  value={config.limits.maxFloors}
                  min={1}
                  max={12}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      limits: { ...config.limits, maxFloors: v },
                    })
                  }
                />
                <NumberField
                  label="أقصى مناطق خارجية"
                  value={config.limits.maxOutdoorZones}
                  min={0}
                  max={20}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      limits: { ...config.limits, maxOutdoorZones: v },
                    })
                  }
                />
              </div>
            </div>

            {/* Initial Default Selection */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
                القيم الافتراضية عند فتح الزائر للحاسبة
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    الوضع الافتراضي
                  </label>
                  <select
                    value={config.defaults.mode}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        defaults: {
                          ...config.defaults,
                          mode: e.target.value as EstimatorSystemMode,
                        },
                      })
                    }
                    className="w-full h-[38px] px-2.5 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white"
                  >
                    <option value="bundle">كاميرات + شبكات</option>
                    <option value="cctv">كاميرات فقط</option>
                    <option value="networking">شبكات فقط</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    المنطقة الافتراضية
                  </label>
                  <select
                    value={config.defaults.dahabArea}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        defaults: {
                          ...config.defaults,
                          dahabArea: e.target.value as DahabAreaId,
                        },
                      })
                    }
                    className="w-full h-[38px] px-2.5 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white"
                  >
                    {(Object.keys(AREA_LABELS) as DahabAreaId[]).map((a) => (
                      <option key={a} value={a}>
                        {AREA_LABELS[a]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    مدة التسجيل
                  </label>
                  <select
                    value={config.defaults.recordingDays}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        defaults: {
                          ...config.defaults,
                          recordingDays: Number(e.target.value) as RecordingDays,
                        },
                      })
                    }
                    className="w-full h-[38px] px-2.5 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white"
                  >
                    <option value={15}>15 يوم</option>
                    <option value={30}>30 يوم</option>
                    <option value={60}>60 يوم</option>
                  </select>
                </div>

                <NumberField
                  label="كاميرات داخلية"
                  value={config.defaults.indoorCameras}
                  min={0}
                  max={config.limits.maxIndoorCameras}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      defaults: { ...config.defaults, indoorCameras: v },
                    })
                  }
                />

                <NumberField
                  label="كاميرات خارجية"
                  value={config.defaults.outdoorCameras}
                  min={0}
                  max={config.limits.maxOutdoorCameras}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      defaults: { ...config.defaults, outdoorCameras: v },
                    })
                  }
                />

                <NumberField
                  label="الغرف"
                  value={config.defaults.roomsCount}
                  min={1}
                  max={config.limits.maxRooms}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      defaults: { ...config.defaults, roomsCount: v },
                    })
                  }
                />

                <NumberField
                  label="الطوابق"
                  value={config.defaults.floorsCount}
                  min={1}
                  max={config.limits.maxFloors}
                  onChange={(v) =>
                    onChange({
                      ...config,
                      defaults: { ...config.defaults, floorsCount: v },
                    })
                  }
                />

                <label className="inline-flex items-center gap-2 h-[38px] mt-auto px-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.defaults.includeUps}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        defaults: { ...config.defaults, includeUps: e.target.checked },
                      })
                    }
                    className="w-4 h-4 accent-[#0052cc]"
                  />
                  <span>تفعيل UPS تلقائياً</span>
                </label>
              </div>
            </div>

            {/* Arabic Copy Overrides */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
                  تخصيص النصوص والعناوين العربية للحاسبة
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  اترك أي خانة فارغة لاستخدام النص الافتراضي.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    العنوان الصغير العلوي
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={config.copyOverrides.eyebrowAr}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        copyOverrides: {
                          ...config.copyOverrides,
                          eyebrowAr: e.target.value,
                        },
                      })
                    }
                    placeholder="حاسبة التكلفة التقديرية · دهب وجنوب سيناء"
                    className="w-full px-3 py-2 rounded-lg text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    العنوان الرئيسي للحاسبة
                  </label>
                  <input
                    type="text"
                    maxLength={180}
                    value={config.copyOverrides.headingAr}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        copyOverrides: {
                          ...config.copyOverrides,
                          headingAr: e.target.value,
                        },
                      })
                    }
                    placeholder="احسب التكلفة التقديرية لكاميرات المراقبة أو الشبكة فوراً"
                    className="w-full px-3 py-2 rounded-lg text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    الوصف التوضيحي تحت العنوان
                  </label>
                  <textarea
                    rows={2}
                    maxLength={360}
                    value={config.copyOverrides.subtitleAr}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        copyOverrides: {
                          ...config.copyOverrides,
                          subtitleAr: e.target.value,
                        },
                      })
                    }
                    placeholder="حدّد عدد الكاميرات أو الغرف والطوابق ومستوى التجهيز..."
                    className="w-full px-3 py-2 rounded-lg text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ملاحظة المعاينة داخل دهب
                  </label>
                  <input
                    type="text"
                    maxLength={160}
                    value={config.copyOverrides.freeInspectionNoteAr}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        copyOverrides: {
                          ...config.copyOverrides,
                          freeInspectionNoteAr: e.target.value,
                        },
                      })
                    }
                    placeholder="تشمل المعاينة الفنية المجانية داخل دهب"
                    className="w-full px-3 py-2 rounded-lg text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ملاحظة الانتقالات خارج دهب
                  </label>
                  <input
                    type="text"
                    maxLength={160}
                    value={config.copyOverrides.outsideDahabNoteAr}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        copyOverrides: {
                          ...config.copyOverrides,
                          outsideDahabNoteAr: e.target.value,
                        },
                      })
                    }
                    placeholder="تشمل بدل انتقال فريق التركيب لخارج دهب"
                    className="w-full px-3 py-2 rounded-lg text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ملاحظة إخلاء المسؤولية أسفل عرض السعر
                  </label>
                  <textarea
                    rows={2}
                    maxLength={360}
                    value={config.copyOverrides.disclaimerAr}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        copyOverrides: {
                          ...config.copyOverrides,
                          disclaimerAr: e.target.value,
                        },
                      })
                    }
                    placeholder="الأسعار تقديرية استرشادية بالجنيه المصري وتخضع للمعاينة المجانية..."
                    className="w-full px-3 py-2 rounded-lg text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
