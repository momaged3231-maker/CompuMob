import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  Link2,
  Loader2,
  MousePointerClick,
  PanelTop,
  Phone,
  Plus,
  QrCode,
  RotateCcw,
  Save,
  Sparkles,
  SunMoon,
  Trash2,
} from 'lucide-react';
import {
  ALLOWED_HEADER_SECTIONS,
  MAX_HEADER_NAV_ITEMS,
  moveHeaderNavItem,
  toggleHeaderNavItem,
  type HeaderConfig,
  type HeaderCtaStyle,
  type HeaderCtaTarget,
  type HeaderHeightPreset,
  type HeaderLogoSize,
  type HeaderNavAlignment,
  type HeaderNavItem,
  type HeaderNavLinkStyle,
  type HeaderNavTargetType,
  type HeaderSurfaceStyle,
} from '../utils/headerConfig';

interface AdminHeaderSettingsProps {
  draft: HeaderConfig;
  saving: boolean;
  feedback: { type: 'success' | 'error'; text: string } | null;
  onChange: (next: HeaderConfig) => void;
  onSave: () => void;
  onResetDefaults: () => void;
}

const SURFACE_OPTIONS: {
  id: HeaderSurfaceStyle;
  label: string;
  desc: string;
}[] = [
  {
    id: 'solid',
    label: 'صلب أنيق',
    desc: 'خلفية بيضاء / داكنة صافية وحد سفلي دقيق',
  },
  {
    id: 'glass',
    label: 'زجاجي شفاف',
    desc: 'تأثير Blur زجاجي ناعم يكشف الخلفية أسفله',
  },
  {
    id: 'floating',
    label: 'شريط عائم',
    desc: 'إطار دائري عائم بظل خفيف ومظهر عصري',
  },
  {
    id: 'tinted',
    label: 'ملوّن بالعلامة',
    desc: 'لون أزرق احترافي كامل بنصوص وأيقونات بيضاء',
  },
];

const HEIGHT_OPTIONS: { id: HeaderHeightPreset; label: string; hint: string }[] = [
  { id: 'compact', label: 'مضغوط', hint: 'ارتفاع مدمج 56px' },
  { id: 'standard', label: 'قياسي', hint: 'الارتفاع المتوازن 68px' },
  { id: 'spacious', label: 'واسع', hint: 'مساحة مريحة 80px' },
];

const LOGO_SIZE_OPTIONS: { id: HeaderLogoSize; label: string }[] = [
  { id: 'sm', label: 'صغير' },
  { id: 'md', label: 'متوسط' },
  { id: 'lg', label: 'كبير' },
];

const NAV_ALIGNMENT_OPTIONS: { id: HeaderNavAlignment; label: string }[] = [
  { id: 'start', label: 'بداية الشريط' },
  { id: 'center', label: 'في المنتصف' },
  { id: 'end', label: 'نهاية الشريط' },
];

const NAV_LINK_STYLE_OPTIONS: { id: HeaderNavLinkStyle; label: string }[] = [
  { id: 'underline', label: 'خط سفلي أنيق' },
  { id: 'pill', label: 'كبسولة ناعمة' },
  { id: 'minimal', label: 'نص بسيط' },
];

const CTA_STYLE_OPTIONS: { id: HeaderCtaStyle; label: string }[] = [
  { id: 'solid', label: 'ممتلئ بارز' },
  { id: 'outline', label: 'إطار خارجي' },
  { id: 'pill', label: 'دائري (Pill)' },
];

const CTA_TARGET_OPTIONS: { id: HeaderCtaTarget; label: string }[] = [
  { id: 'contact', label: 'الانتقال لنموذج المعاينة والتواصل' },
  { id: 'whatsapp', label: 'فتح محادثة واتساب مباشرة' },
  { id: 'estimator', label: 'الانتقال لحاسبة التكلفة التقديرية' },
  { id: 'connect', label: 'فتح صفحة السوشيال ميديا و QR' },
];

const TARGET_TYPE_LABELS: Record<HeaderNavTargetType, string> = {
  section: 'قسم في الصفحة الرئيسية',
  projects: 'صفحة أعمالنا ومشاريعنا',
  connect: 'صفحة السوشيال ميديا و QR',
  external: 'رابط خارجي (URL)',
};

const SECTION_TARGET_LABELS: Record<string, string> = {
  top: 'أعلى الصفحة (الرئيسية)',
  services: 'خدماتنا',
  'mobile-accessories': 'معرض إكسسوارات الموبايل',
  estimator: 'حاسبة التكلفة',
  portfolio: 'معرض الأعمال',
  articles: 'المقالات والأدلة',
  reviews: 'آراء وتقييمات العملاء',
  location: 'الموقع على الخريطة',
  faq: 'الأسئلة الشائعة',
  contact: 'نموذج التواصل والمعاينة',
};

interface VisibilityToggleItem {
  key: keyof Pick<
    HeaderConfig,
    | 'sticky'
    | 'showScrollProgress'
    | 'showLogo'
    | 'showBrandText'
    | 'showThemeToggle'
    | 'showLanguageSwitcher'
    | 'showCtaButton'
    | 'showQuickCallButton'
    | 'showQrHubButton'
  >;
  label: string;
  desc: string;
}

const ELEMENT_TOGGLES: VisibilityToggleItem[] = [
  {
    key: 'sticky',
    label: 'تثبيت الهيدر أثناء التمرير',
    desc: 'يبقى الشريط ثابتاً أعلى الشاشة عند النزول في الصفحة',
  },
  {
    key: 'showScrollProgress',
    label: 'شريط تقدم التمرير العلوي',
    desc: 'الخط الأزرق الدقيق أسفل الهيدر الذي يعرض نسبة القراءة',
  },
  {
    key: 'showLogo',
    label: 'عرض شعار Compu Mob',
    desc: 'إظهار صورة اللوجو القابلة للنقر للعودة للرئيسية',
  },
  {
    key: 'showBrandText',
    label: 'إظهار اسم العلامة النصي',
    desc: 'عرض نص "Compu Mob" بجوار الشعار لمزيد من الوضوح',
  },
  {
    key: 'showThemeToggle',
    label: 'زر الوضع الداكن / الفاتح',
    desc: 'السماح للزائر بتبديل الإضاءة من الهيدر مباشرة',
  },
  {
    key: 'showLanguageSwitcher',
    label: 'قائمة اللغات الـ 5',
    desc: 'إظهار محوّل اللغة (العربية، الإنجليزية، الألمانية، الفرنسية، الروسية)',
  },
  {
    key: 'showCtaButton',
    label: 'زر الإجراء الرئيسي (CTA)',
    desc: 'الزر المميز مثل "احجز معاينة" أو تواصل واتساب',
  },
  {
    key: 'showQuickCallButton',
    label: 'زر الاتصال الهاتفي السريع',
    desc: 'أيقونة اتصال مباشر برقم الشركة في الهيدر',
  },
  {
    key: 'showQrHubButton',
    label: 'زر بطاقة التواصل و QR',
    desc: 'اختصار مباشر لصفحة أرقام التواصل والسوشيال والـ QR',
  },
];

export function AdminHeaderSettings({
  draft,
  saving,
  feedback,
  onChange,
  onSave,
  onResetDefaults,
}: AdminHeaderSettingsProps) {
  const enabledLinksCount = draft.navItems.filter((item) => item.enabled).length;

  const updateField = <K extends keyof HeaderConfig>(
    key: K,
    value: HeaderConfig[K],
  ) => {
    onChange({ ...draft, [key]: value });
  };

  const updateNavItem = (itemId: string, patch: Partial<HeaderNavItem>) => {
    onChange({
      ...draft,
      navItems: draft.navItems.map((item) => {
        if (item.id !== itemId) return item;
        const merged: HeaderNavItem = { ...item, ...patch };
        if (patch.targetType && patch.targetType !== item.targetType) {
          if (patch.targetType === 'section') {
            merged.targetValue = 'services';
            merged.openInNewTab = false;
          } else if (patch.targetType === 'projects') {
            merged.targetValue = 'projects';
            merged.openInNewTab = false;
          } else if (patch.targetType === 'connect') {
            merged.targetValue = 'connect';
            merged.openInNewTab = false;
          } else if (patch.targetType === 'external') {
            merged.targetValue = 'https://';
            merged.openInNewTab = true;
          }
        }
        return merged;
      }),
    });
  };

  const handleAddNavItem = () => {
    if (draft.navItems.length >= MAX_HEADER_NAV_ITEMS) return;
    const newItem: HeaderNavItem = {
      id: `link-${Date.now().toString(36)}`,
      targetType: 'section',
      targetValue: 'faq',
      labelAr: '',
      labelEn: '',
      enabled: true,
      openInNewTab: false,
    };
    onChange({
      ...draft,
      navItems: [...draft.navItems, newItem],
    });
  };

  const handleDeleteNavItem = (itemId: string) => {
    if (draft.navItems.length <= 1) return;
    onChange({
      ...draft,
      navItems: draft.navItems.filter((item) => item.id !== itemId),
    });
  };

  return (
    <div className="space-y-6" data-testid="admin-header-settings">
      {/* Top Action & Live Preview Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
              <PanelTop className="w-5 h-5 text-[#0052cc] dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
                إعدادات وتنسيق الهيدر (Header)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                تحكّم بالكامل في ظهور الهيدر، ترتيب وتعديل الروابط، شكل الأزرار، والنمط البصري. أي تعديل يظهر فوراً في الهيدر أعلى الصفحة للمعاينة قبل الحفظ.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onResetDefaults}
              disabled={saving}
              data-testid="header-reset-btn"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RotateCcw className="w-4 h-4" />
              <span>استعادة الافتراضي</span>
            </button>
            <button
              type="button"
              onClick={onSave}
              disabled={saving}
              data-testid="header-save-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{saving ? 'جاري الحفظ...' : 'حفظ وتطبيق الهيدر'}</span>
            </button>
          </div>
        </div>

        {/* Live Preview Hint */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 px-4 py-3 text-xs sm:text-sm text-blue-900 dark:text-blue-200">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0" />
            <span>
              <strong>معاينة حية نشطة:</strong> انظر للهيدر أعلى الشاشة لرؤية التغييرات لحظياً، ثم اضغط «حفظ وتطبيق الهيدر» لتعميمها على كل الزوار.
            </span>
          </div>
          <span className="text-xs font-bold text-[#0052cc] dark:text-blue-300">
            الروابط الظاهرة: {enabledLinksCount} / {draft.navItems.length}
          </span>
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
          SECTION 1: VISIBILITY & ELEMENTS CONTROL
          ================================================================ */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
              1. التحكم في الظهور وعناصر الهيدر
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              أظهر أو أخفِ الهيدر بالكامل أو أي زر وعنصر بداخله بضغطة واحدة.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={draft.visible}
            data-testid="header-toggle-visible"
            onClick={() => updateField('visible', !draft.visible)}
            className={`inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              draft.visible
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-200'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              {draft.visible ? (
                <Eye className="w-4 h-4" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
              <span>
                {draft.visible
                  ? 'الهيدر ظاهر للزوار (مفعّل)'
                  : 'الهيدر مخفي عن الزوار'}
              </span>
            </span>
            <span
              className={`inline-flex items-center w-10 h-5 rounded-full p-0.5 transition-colors ${
                draft.visible
                  ? 'bg-emerald-600 justify-end'
                  : 'bg-slate-400 dark:bg-slate-600 justify-start'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-sm" />
            </span>
          </button>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 transition-opacity ${
            draft.visible ? 'opacity-100' : 'opacity-60'
          }`}
        >
          {ELEMENT_TOGGLES.map((item) => {
            const checked = draft[item.key];
            return (
              <button
                key={item.key}
                type="button"
                role="switch"
                aria-checked={checked}
                data-testid={`header-toggle-${item.key}`}
                onClick={() => updateField(item.key, !checked)}
                className={`text-start rounded-xl border p-3.5 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                  checked
                    ? 'bg-blue-50/60 dark:bg-blue-950/30 border-[#0052cc]/40 dark:border-blue-700'
                    : 'bg-slate-50/70 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    {item.key === 'showThemeToggle' && (
                      <SunMoon className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400 shrink-0" />
                    )}
                    {item.key === 'showLanguageSwitcher' && (
                      <Globe className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400 shrink-0" />
                    )}
                    {item.key === 'showQuickCallButton' && (
                      <Phone className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400 shrink-0" />
                    )}
                    {item.key === 'showQrHubButton' && (
                      <QrCode className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400 shrink-0" />
                    )}
                    {item.key === 'showCtaButton' && (
                      <MousePointerClick className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400 shrink-0" />
                    )}
                    <span>{item.label}</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span
                  className={`shrink-0 mt-0.5 inline-flex items-center w-9 h-5 rounded-full p-0.5 transition-colors ${
                    checked
                      ? 'bg-[#0052cc] justify-end'
                      : 'bg-slate-300 dark:bg-slate-700 justify-start'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow-sm" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================
          SECTION 2: VISUAL STYLING, LAYOUT & CTA BUTTON
          ================================================================ */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6">
        <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
            2. التنسيق والمظهر وزر الإجراء الرئيسي
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            خصّص نمط خلفية الهيدر، الارتفاع، حجم الشعار، محاذاة الروابط، وشكل وهدف الزر الرئيسي.
          </p>
        </div>

        {/* Surface Style */}
        <div className="space-y-2.5">
          <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
            نمط خلفية ومظهر الهيدر
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SURFACE_OPTIONS.map((opt) => {
              const active = draft.surfaceStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`header-surface-${opt.id}`}
                  onClick={() => updateField('surfaceStyle', opt.id)}
                  className={`text-start rounded-xl border p-3.5 transition-all cursor-pointer ${
                    active
                      ? 'border-[#0052cc] bg-blue-50/70 dark:bg-blue-950/40 ring-1 ring-[#0052cc]/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {opt.label}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Height, Logo Size, Nav Alignment, Link Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
              ارتفاع الهيدر
            </label>
            <div className="grid grid-cols-3 gap-2">
              {HEIGHT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField('heightPreset', opt.id)}
                  className={`rounded-xl border px-3 py-2.5 text-center transition-colors cursor-pointer ${
                    draft.heightPreset === opt.id
                      ? 'border-[#0052cc] bg-[#0052cc] text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold">{opt.label}</div>
                  <div
                    className={`text-[10px] mt-0.5 ${
                      draft.heightPreset === opt.id
                        ? 'text-blue-100'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {opt.hint}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
              حجم الشعار (Logo)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {LOGO_SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField('logoSize', opt.id)}
                  className={`rounded-xl border px-3 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    draft.logoSize === opt.id
                      ? 'border-[#0052cc] bg-[#0052cc] text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
              محاذاة قائمة الروابط (الشاشات الكبيرة)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {NAV_ALIGNMENT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField('navAlignment', opt.id)}
                  className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    draft.navAlignment === opt.id
                      ? 'border-[#0052cc] bg-[#0052cc] text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
              شكل الروابط عند التمرير والتفعيل
            </label>
            <div className="grid grid-cols-3 gap-2">
              {NAV_LINK_STYLE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField('navLinkStyle', opt.id)}
                  className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    draft.navLinkStyle === opt.id
                      ? 'border-[#0052cc] bg-[#0052cc] text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Button Sub-Section */}
        <div
          className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 sm:p-5 space-y-4 transition-opacity ${
            draft.showCtaButton ? 'opacity-100' : 'opacity-55'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
              تخصيص زر الإجراء الرئيسي (CTA)
            </h4>
            {!draft.showCtaButton && (
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                الزر مخفي حالياً — فعّله من القسم الأول
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                شكل الزر
              </label>
              <div className="grid grid-cols-3 gap-2">
                {CTA_STYLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateField('ctaStyle', opt.id)}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      draft.ctaStyle === opt.id
                        ? 'border-[#0052cc] bg-[#0052cc] text-white'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                وظيفة الزر عند الضغط
              </label>
              <select
                value={draft.ctaTarget}
                onChange={(e) =>
                  updateField('ctaTarget', e.target.value as HeaderCtaTarget)
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
              >
                {CTA_TARGET_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                نص الزر بالعربية (اختياري)
              </label>
              <input
                type="text"
                maxLength={50}
                value={draft.ctaLabelAr}
                onChange={(e) => updateField('ctaLabelAr', e.target.value)}
                placeholder="اتركه فارغاً للنص الافتراضي (احجز معاينة)"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                نص الزر للغات الأجنبية (اختياري)
              </label>
              <input
                type="text"
                dir="ltr"
                maxLength={50}
                value={draft.ctaLabelEn}
                onChange={(e) => updateField('ctaLabelEn', e.target.value)}
                placeholder="Leave empty for automatic 5-language label"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          SECTION 3: NAVIGATION ITEMS ORDER, LABELS & TARGETS
          ================================================================ */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
              3. روابط الهيدر وترتيبها ({draft.navItems.length} / {MAX_HEADER_NAV_ITEMS})
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              رتّب الروابط بالسهمين، أخفِ أو أظهر أي رابط، عدّل اسمه، أو أضف روابط داخلية وخارجية جديدة.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddNavItem}
            disabled={draft.navItems.length >= MAX_HEADER_NAV_ITEMS}
            data-testid="header-add-nav-item"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer disabled:opacity-45 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة رابط جديد</span>
          </button>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5">
          💡 <strong>ملاحظة الترجمة التلقائية:</strong> اترك خانتي الاسم العربي والأجنبي فارغتين في الروابط الداخلية للحفاظ على الترجمة التلقائية لجميع اللغات الخمس (العربية، الإنجليزية، الألمانية، الفرنسية، الروسية)، أو اكتب نصاً مخصصاً لتغييره.
        </p>

        <div className="space-y-3" data-testid="header-nav-items-list">
          {draft.navItems.map((item, idx) => (
            <div
              key={item.id}
              data-testid={`header-nav-editor-${item.id}`}
              className={`rounded-xl border p-4 transition-colors space-y-3 ${
                item.enabled
                  ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                  : 'border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/50 opacity-75'
              }`}
            >
              {/* Item Row Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-300">
                    {idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white inline-flex items-center gap-1.5">
                    {item.targetType === 'external' ? (
                      <ExternalLink className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400" />
                    ) : (
                      <Link2 className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400" />
                    )}
                    <span>
                      {item.labelAr.trim() ||
                        (item.targetType === 'section'
                          ? SECTION_TARGET_LABELS[item.targetValue] || item.targetValue
                          : TARGET_TYPE_LABELS[item.targetType])}
                    </span>
                  </span>
                  {!item.enabled && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      مخفي
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() =>
                      onChange({
                        ...draft,
                        navItems: moveHeaderNavItem(draft.navItems, item.id, 'up'),
                      })
                    }
                    aria-label="تحريك لأعلى"
                    title="تحريك لأعلى"
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === draft.navItems.length - 1}
                    onClick={() =>
                      onChange({
                        ...draft,
                        navItems: moveHeaderNavItem(draft.navItems, item.id, 'down'),
                      })
                    }
                    aria-label="تحريك لأسفل"
                    title="تحريك لأسفل"
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...draft,
                        navItems: toggleHeaderNavItem(draft.navItems, item.id),
                      })
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      item.enabled
                        ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {item.enabled ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>ظاهر</span>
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
                    disabled={draft.navItems.length <= 1}
                    onClick={() => handleDeleteNavItem(item.id)}
                    aria-label="حذف الرابط"
                    title="حذف الرابط"
                    className="p-2 rounded-lg border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 disabled:opacity-35 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Item Form Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    نوع الرابط
                  </label>
                  <select
                    value={item.targetType}
                    onChange={(e) =>
                      updateNavItem(item.id, {
                        targetType: e.target.value as HeaderNavTargetType,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  >
                    {(
                      Object.keys(TARGET_TYPE_LABELS) as HeaderNavTargetType[]
                    ).map((t) => (
                      <option key={t} value={t}>
                        {TARGET_TYPE_LABELS[t]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    {item.targetType === 'external'
                      ? 'الرابط الخارجي (URL)'
                      : 'الوجهة المستهدفة'}
                  </label>
                  {item.targetType === 'section' ? (
                    <select
                      value={item.targetValue}
                      onChange={(e) =>
                        updateNavItem(item.id, { targetValue: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                    >
                      {ALLOWED_HEADER_SECTIONS.map((sec) => (
                        <option key={sec} value={sec}>
                          {SECTION_TARGET_LABELS[sec] ?? sec}
                        </option>
                      ))}
                    </select>
                  ) : item.targetType === 'external' ? (
                    <input
                      type="url"
                      dir="ltr"
                      maxLength={400}
                      value={item.targetValue}
                      onChange={(e) =>
                        updateNavItem(item.id, { targetValue: e.target.value })
                      }
                      placeholder="https://example.com"
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                    />
                  ) : (
                    <div
                      dir="ltr"
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/70 px-2.5 py-2 text-xs font-mono text-slate-600 dark:text-slate-300"
                    >
                      {item.targetType === 'projects' ? '#/projects' : '#/connect'}
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    الاسم بالعربية (اختياري)
                  </label>
                  <input
                    type="text"
                    maxLength={60}
                    value={item.labelAr}
                    onChange={(e) =>
                      updateNavItem(item.id, { labelAr: e.target.value })
                    }
                    placeholder={
                      item.targetType === 'external'
                        ? 'مثال: متجرنا أو عرض خاص'
                        : 'تلقائي حسب القسم'
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    الاسم للغات الأجنبية (اختياري)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    maxLength={60}
                    value={item.labelEn}
                    onChange={(e) =>
                      updateNavItem(item.id, { labelEn: e.target.value })
                    }
                    placeholder={
                      item.targetType === 'external'
                        ? 'e.g. Offers or Link'
                        : 'Auto-translated (5 langs)'
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
                  />
                </div>
              </div>

              {item.targetType === 'external' && (
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.openInNewTab}
                    onChange={(e) =>
                      updateNavItem(item.id, { openInNewTab: e.target.checked })
                    }
                    className="rounded border-slate-300 text-[#0052cc] focus:ring-[#0052cc]"
                  />
                  <span>فتح الرابط الخارجي في نافذة جديدة</span>
                </label>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
