import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Plus,
  QrCode,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { BRAND_ASSETS } from '../data/services';
import {
  generatePrintableQrCardDataUrl,
  generateQrDataUrl,
  generateQrSvgString,
  triggerBlobDownload,
  triggerDataUrlDownload,
} from '../utils/qrExport';
import {
  ALLOWED_SOCIAL_PLATFORMS,
  buildSocialHubShareUrl,
  MAX_SOCIAL_HUB_LINKS,
  MAX_SOCIAL_HUB_PHONES,
  normalizeDigitsForInternational,
  type QrFgColor,
  type SocialHubConfig,
  type SocialHubLink,
  type SocialHubPhone,
  type SocialPlatformId,
} from '../utils/socialHub';
import {
  SOCIAL_PLATFORM_META,
  SocialPlatformIcon,
} from './SocialPlatformIcon';

interface AdminSocialHubSettingsProps {
  draft: SocialHubConfig;
  saving: boolean;
  feedback: { type: 'success' | 'error'; text: string } | null;
  onChange: (next: SocialHubConfig) => void;
  onSave: () => void;
  onResetDefaults: () => void;
  onOpenPublicHub: () => void;
}

const QR_COLOR_SWATCHES: { hex: QrFgColor; label: string }[] = [
  { hex: '#0f172a', label: 'أسود كلاسيكي' },
  { hex: '#0052cc', label: 'أزرق Compu Mob' },
  { hex: '#0f766e', label: 'فيروزي هندسي' },
  { hex: '#b91c1c', label: 'أحمر داكن' },
];

export function AdminSocialHubSettings({
  draft,
  saving,
  feedback,
  onChange,
  onSave,
  onResetDefaults,
  onOpenPublicHub,
}: AdminSocialHubSettingsProps) {
  const [qrPreviewUrl, setQrPreviewUrl] = useState('');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [exportingCard, setExportingCard] = useState(false);

  const shareUrl = useMemo(() => buildSocialHubShareUrl(draft), [draft]);

  useEffect(() => {
    let active = true;
    void generateQrDataUrl(shareUrl, draft.qrColor, 560)
      .then((url) => {
        if (active) setQrPreviewUrl(url);
      })
      .catch(() => {
        if (active) setQrPreviewUrl('');
      });
    return () => {
      active = false;
    };
  }, [shareUrl, draft.qrColor]);

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(true);
    }
  };

  const handleDownloadQrPng = async () => {
    const hiRes = await generateQrDataUrl(shareUrl, draft.qrColor, 1200);
    triggerDataUrlDownload(hiRes, 'Compu-Mob-QR.png');
  };

  const handleDownloadQrSvg = async () => {
    const svg = await generateQrSvgString(shareUrl, draft.qrColor);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    triggerBlobDownload(blob, 'Compu-Mob-QR.svg');
  };

  const handleDownloadPrintCard = async () => {
    setExportingCard(true);
    try {
      const cardUrl = await generatePrintableQrCardDataUrl(
        shareUrl,
        draft,
        BRAND_ASSETS.logoDark,
      );
      triggerDataUrlDownload(cardUrl, 'Compu-Mob-QR-Print-Card.png');
    } finally {
      setExportingCard(false);
    }
  };

  // --- Phone Helpers ---
  const updatePhone = (index: number, patch: Partial<SocialHubPhone>) => {
    const next = draft.phones.map((p, idx) => {
      if (idx !== index) return p;
      const merged = { ...p, ...patch };
      if (patch.display !== undefined && patch.international === undefined) {
        merged.international = normalizeDigitsForInternational(patch.display);
      }
      return merged;
    });
    onChange({ ...draft, phones: next });
  };

  const addPhone = () => {
    if (draft.phones.length >= MAX_SOCIAL_HUB_PHONES) return;
    const nextIndex = draft.phones.length + 1;
    onChange({
      ...draft,
      phones: [
        ...draft.phones,
        {
          id: `phone-${Date.now().toString(36)}`,
          display: '01000000000',
          international: '201000000000',
          labelAr: `خط التواصل ${nextIndex}`,
          labelEn: `Contact Line ${nextIndex}`,
          enableCall: true,
          enableWhatsApp: true,
          enabled: true,
        },
      ],
    });
  };

  const removePhone = (index: number) => {
    if (draft.phones.length <= 1) return;
    onChange({
      ...draft,
      phones: draft.phones.filter((_, i) => i !== index),
    });
  };

  const movePhone = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= draft.phones.length) return;
    const next = [...draft.phones];
    [next[index], next[target]] = [next[target], next[index]];
    onChange({ ...draft, phones: next });
  };

  // --- Social Link Helpers ---
  const updateSocial = (index: number, patch: Partial<SocialHubLink>) => {
    const next = draft.socials.map((s, idx) => {
      if (idx !== index) return s;
      const updated = { ...s, ...patch };
      if (patch.platform && patch.platform !== s.platform) {
        const meta = SOCIAL_PLATFORM_META[patch.platform];
        if (!s.titleAr || s.titleAr === SOCIAL_PLATFORM_META[s.platform].labelAr) {
          updated.titleAr = meta.labelAr;
        }
        if (!s.titleEn || s.titleEn === SOCIAL_PLATFORM_META[s.platform].labelEn) {
          updated.titleEn = meta.labelEn;
        }
      }
      return updated;
    });
    onChange({ ...draft, socials: next });
  };

  const addSocial = (platform: SocialPlatformId = 'instagram') => {
    if (draft.socials.length >= MAX_SOCIAL_HUB_LINKS) return;
    const meta = SOCIAL_PLATFORM_META[platform];
    onChange({
      ...draft,
      socials: [
        ...draft.socials,
        {
          id: `social-${Date.now().toString(36)}`,
          platform,
          titleAr: meta.labelAr,
          titleEn: meta.labelEn,
          handle: meta.placeholderHandle,
          url: meta.placeholderUrl,
          enabled: true,
        },
      ],
    });
  };

  const removeSocial = (index: number) => {
    onChange({
      ...draft,
      socials: draft.socials.filter((_, i) => i !== index),
    });
  };

  const moveSocial = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= draft.socials.length) return;
    const next = [...draft.socials];
    [next[index], next[target]] = [next[target], next[index]];
    onChange({ ...draft, socials: next });
  };

  return (
    <div dir="rtl" className="space-y-6" data-testid="admin-social-hub-settings">
      {/* Top Action & Status Bar */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0052cc] dark:text-blue-400">
            <QrCode className="w-4 h-4" />
            <span>بطاقة التواصل الرقمية والـ QR</span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <span dir="ltr" className="font-mono text-slate-500 dark:text-slate-400">
              #/connect
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
            التحكم في صفحة السوشيال ميديا وأرقام التواصل وطباعة كود QR
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            عدّل روابط صفحاتك وأرقام التليفون والواتساب في أي وقت، وسيظل نفس كود QR المطبوع يعمل ويُحدَّث تلقائياً!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenPublicHub}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0052cc] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" />
            <span>فتح صفحة QR مباشرة</span>
          </button>
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>الافتراضي</span>
          </button>
          <button
            type="button"
            onClick={onSave}
            disabled={saving}
            data-testid="admin-save-social-hub"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{saving ? 'جاري الحفظ...' : 'حفظ ونشر التعديلات'}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-xl px-4 py-3 text-sm font-semibold flex items-center gap-2 border ${
            feedback.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Main 2-Column Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT/END: Live QR Export Studio */}
        <div className="lg:col-span-5 lg:sticky lg:top-6 space-y-5">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                استوديو كود QR الجاهز للطباعة
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                دقة عالية (Level H)
              </span>
            </div>

            <div className="rounded-2xl bg-white p-5 border border-slate-200 flex flex-col items-center">
              {qrPreviewUrl ? (
                <img
                  src={qrPreviewUrl}
                  alt="معاينة كود QR لصفحة التواصل"
                  width={240}
                  height={240}
                  className="w-56 h-56 object-contain"
                />
              ) : (
                <div className="w-56 h-56 rounded-xl bg-slate-100 animate-pulse" />
              )}
              <p className="mt-2 text-xs font-semibold text-slate-600 text-center">
                جرّب مسحه بكاميرا موبايلك الآن للتأكد!
              </p>
            </div>

            {/* QR Foreground Color */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                لون كود الـ QR
              </label>
              <div className="grid grid-cols-2 gap-2">
                {QR_COLOR_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => onChange({ ...draft, qrColor: swatch.hex })}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      draft.qrColor === swatch.hex
                        ? 'border-[#0052cc] bg-blue-50/70 dark:bg-blue-950/50 text-slate-950 dark:text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full shrink-0 border border-black/10"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="truncate">{swatch.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Domain / URL Override */}
            <div className="space-y-1.5">
              <label
                htmlFor="qr-custom-url"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                رابط مخصص للـ QR (اختياري — اتركه فارغاً للرابط التلقائي)
              </label>
              <input
                id="qr-custom-url"
                type="text"
                dir="ltr"
                value={draft.customShareUrl}
                onChange={(e) =>
                  onChange({ ...draft, customShareUrl: e.target.value })
                }
                placeholder="https://yourdomain.com/#/connect"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0052cc]"
              />
              <div className="flex items-center gap-2 pt-1">
                <code
                  dir="ltr"
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300 truncate"
                >
                  {shareUrl}
                </code>
                <button
                  type="button"
                  onClick={() => void handleCopyShareUrl()}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-[#0052cc] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 cursor-pointer shrink-0"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Export Buttons */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                disabled={exportingCard}
                onClick={() => void handleDownloadPrintCard()}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-slate-950 hover:bg-slate-800 dark:bg-[#0052cc] dark:hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>
                  {exportingCard
                    ? 'جاري تجهيز بوستر الطباعة...'
                    : 'تحميل بوستر/ستاند QR جاهز للطباعة (PNG)'}
                </span>
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => void handleDownloadQrPng()}
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>كود QR (PNG 1200px)</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleDownloadQrSvg()}
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>ملف فيكتور SVG</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT/START: Profile, Phones & Social Links Editors */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Direct Phone Numbers Manager */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  أرقام التليفون والواتساب ({draft.phones.length}/{MAX_SOCIAL_HUB_PHONES})
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  تظهر مباشرة بأزرار الاتصال والواتساب والنسخ وتُضاف تلقائياً لملف حفظ جهة الاتصال (.vcf).
                </p>
              </div>
              <button
                type="button"
                disabled={draft.phones.length >= MAX_SOCIAL_HUB_PHONES}
                onClick={addPhone}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة رقم</span>
              </button>
            </div>

            <div className="space-y-3">
              {draft.phones.map((phone, idx) => (
                <div
                  key={phone.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={phone.enabled}
                        onChange={(e) =>
                          updatePhone(idx, { enabled: e.target.checked })
                        }
                        className="rounded border-slate-300 text-[#0052cc] focus:ring-[#0052cc]"
                      />
                      <span>مفعّل على الصفحة</span>
                    </label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => movePhone(idx, -1)}
                        disabled={idx === 0}
                        aria-label="تحريك لأعلى"
                        className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => movePhone(idx, 1)}
                        disabled={idx === draft.phones.length - 1}
                        aria-label="تحريك لأسفل"
                        className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      {draft.phones.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removePhone(idx)}
                          aria-label="حذف الرقم"
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        رقم الهاتف (للعرض والاتصال)
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={phone.display}
                        onChange={(e) =>
                          updatePhone(idx, { display: e.target.value })
                        }
                        placeholder="01000512227"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        الرقم الدولي للواتساب (بكود الدولة)
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={phone.international}
                        onChange={(e) =>
                          updatePhone(idx, { international: e.target.value })
                        }
                        placeholder="201000512227"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        وصف الخط (عربي)
                      </label>
                      <input
                        type="text"
                        value={phone.labelAr}
                        onChange={(e) =>
                          updatePhone(idx, { labelAr: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        وصف الخط (English)
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={phone.labelEn}
                        onChange={(e) =>
                          updatePhone(idx, { labelEn: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={phone.enableCall}
                        onChange={(e) =>
                          updatePhone(idx, { enableCall: e.target.checked })
                        }
                        className="rounded border-slate-300 text-[#0052cc]"
                      />
                      <span>زر اتصال مباشر</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={phone.enableWhatsApp}
                        onChange={(e) =>
                          updatePhone(idx, { enableWhatsApp: e.target.checked })
                        }
                        className="rounded border-slate-300 text-emerald-600"
                      />
                      <span>زر واتساب مباشر</span>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Social Media Channels Manager */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  روابط السوشيال ميديا ({draft.socials.length}/{MAX_SOCIAL_HUB_LINKS})
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  فيسبوك، إنستجرام، تيك توك، يوتيوب، خرائط جوجل، تيليجرام، وغيرها.
                </p>
              </div>
              <button
                type="button"
                disabled={draft.socials.length >= MAX_SOCIAL_HUB_LINKS}
                onClick={() => addSocial('instagram')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0052cc] hover:bg-[#003d99] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة قناة</span>
              </button>
            </div>

            <div className="space-y-3">
              {draft.socials.map((social, idx) => {
                const meta = SOCIAL_PLATFORM_META[social.platform];
                return (
                  <div
                    key={social.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${meta.iconBgClass} ${meta.iconColorClass}`}
                        >
                          <SocialPlatformIcon
                            platform={social.platform}
                            className="w-4 h-4"
                          />
                        </div>
                        <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={social.enabled}
                            onChange={(e) =>
                              updateSocial(idx, { enabled: e.target.checked })
                            }
                            className="rounded border-slate-300 text-[#0052cc]"
                          />
                          <span>ظاهر للعملاء</span>
                        </label>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveSocial(idx, -1)}
                          disabled={idx === 0}
                          aria-label="تحريك لأعلى"
                          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveSocial(idx, 1)}
                          disabled={idx === draft.socials.length - 1}
                          aria-label="تحريك لأسفل"
                          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeSocial(idx)}
                          aria-label="حذف القناة"
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          المنصة
                        </label>
                        <select
                          value={social.platform}
                          onChange={(e) =>
                            updateSocial(idx, {
                              platform: e.target.value as SocialPlatformId,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
                        >
                          {ALLOWED_SOCIAL_PLATFORMS.map((p) => (
                            <option key={p} value={p}>
                              {SOCIAL_PLATFORM_META[p].labelAr} (
                              {SOCIAL_PLATFORM_META[p].labelEn})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          اسم الحساب / الهاندل (اختياري)
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={social.handle}
                          onChange={(e) =>
                            updateSocial(idx, { handle: e.target.value })
                          }
                          placeholder={meta.placeholderHandle}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          العنوان بالعربية
                        </label>
                        <input
                          type="text"
                          value={social.titleAr}
                          onChange={(e) =>
                            updateSocial(idx, { titleAr: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          العنوان بالإنجليزية
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={social.titleEn}
                          onChange={(e) =>
                            updateSocial(idx, { titleEn: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          الرابط المباشر (URL)
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={social.url}
                          onChange={(e) =>
                            updateSocial(idx, { url: e.target.value })
                          }
                          placeholder={meta.placeholderUrl}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Brand Profile, Bio, Hours & Display Toggles */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-950 dark:text-white">
              بيانات البطاقة وخيارات العرض
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  الاسم التجاري
                </label>
                <input
                  type="text"
                  value={draft.brandName}
                  onChange={(e) =>
                    onChange({ ...draft, brandName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  البريد الإلكتروني (اختياري)
                </label>
                <input
                  type="email"
                  dir="ltr"
                  value={draft.email}
                  onChange={(e) =>
                    onChange({ ...draft, email: e.target.value })
                  }
                  placeholder="info@compumob.com"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  الشعار التعريفي (عربي)
                </label>
                <input
                  type="text"
                  value={draft.taglineAr}
                  onChange={(e) =>
                    onChange({ ...draft, taglineAr: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  الشعار التعريفي (English)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={draft.taglineEn}
                  onChange={(e) =>
                    onChange({ ...draft, taglineEn: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  نبذة مختصرة (عربي)
                </label>
                <textarea
                  rows={2}
                  value={draft.bioAr}
                  onChange={(e) =>
                    onChange({ ...draft, bioAr: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  العنوان (عربي)
                </label>
                <input
                  type="text"
                  value={draft.addressAr}
                  onChange={(e) =>
                    onChange({ ...draft, addressAr: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  مواعيد العمل (عربي)
                </label>
                <input
                  type="text"
                  value={draft.hoursAr}
                  onChange={(e) =>
                    onChange({ ...draft, hoursAr: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  رسالة الترحيب التلقائية في الواتساب (عربي)
                </label>
                <input
                  type="text"
                  value={draft.whatsappPrefillAr}
                  onChange={(e) =>
                    onChange({ ...draft, whatsappPrefillAr: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
                />
              </div>
            </div>

            {/* Feature Toggles */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.showVCardButton}
                  onChange={(e) =>
                    onChange({ ...draft, showVCardButton: e.target.checked })
                  }
                  className="rounded border-slate-300 text-[#0052cc]"
                />
                <span>زر حفظ جهة الاتصال (.vcf)</span>
              </label>

              <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.showQuickSiteActions}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      showQuickSiteActions: e.target.checked,
                    })
                  }
                  className="rounded border-slate-300 text-[#0052cc]"
                />
                <span>روابط الموقع والحاسبة</span>
              </label>

              <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.showQrCardOnPublicPage}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      showQrCardOnPublicPage: e.target.checked,
                    })
                  }
                  className="rounded border-slate-300 text-[#0052cc]"
                />
                <span>إظهار صندوق QR للزوار</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
