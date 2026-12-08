import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_PHONES, SERVICES } from '../data/services';
import {
  buildWhatsAppUrl,
  formatConsultationWhatsAppMessage,
  loadSavedRequests,
  persistConsultationRequest,
  validateConsultationForm,
  type ConsultationFormErrors,
  type SavedConsultationRequest,
} from '../utils/contact';

interface ContactSectionProps {
  preselectedService?: string;
}

const GENERAL_SERVICE_OPTION = 'استشارة عامة / مشروع متعدد الخدمات';

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    preselectedService || SERVICES[0].title,
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ConsultationFormErrors>({});
  const [submittedRequest, setSubmittedRequest] =
    useState<SavedConsultationRequest | null>(null);
  const [recentRequests, setRecentRequests] = useState<
    SavedConsultationRequest[]
  >(() => loadSavedRequests());
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateConsultationForm({
      name,
      phone,
      service,
      message,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const saved = persistConsultationRequest({
      name,
      phone,
      service,
      message,
    });
    setSubmittedRequest(saved);
    setRecentRequests((prev) => [saved, ...prev].slice(0, 5));
    setName('');
    setPhone('');
    setMessage('');
  };

  const handleCopySummary = async (record: SavedConsultationRequest) => {
    const formatted = formatConsultationWhatsAppMessage(record);
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 py-16 lg:py-24 bg-white dark:bg-slate-900/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Right Column (RTL Start): Direct Contact & WhatsApp Numbers */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                تواصل معنا في دهب
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                هل لديك مشروع أو عطل تقني؟
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                تواصل معنا اليوم — نصلك ونقيّم احتياجك مجانًا داخل دهب، أو أرسل
                تفاصيل طلبك مباشرة عبر النموذج أو واتساب.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-200">
                أرقام الهاتف والواتساب المباشرة
              </h3>
              <div className="space-y-3">
                {CONTACT_PHONES.map((contact) => {
                  const quickWhatsApp = buildWhatsAppUrl(
                    contact.international,
                    'مرحباً فريق Compu Mob في دهب، أرغب في طلب استشارة ومعاينة مجانية.',
                  );
                  return (
                    <div
                      key={contact.display}
                      className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs text-slate-600 dark:text-slate-400">
                          {contact.label}
                        </span>
                        <span
                          dir="ltr"
                          className="text-lg font-extrabold tabular-nums text-slate-950 dark:text-white"
                        >
                          {contact.display}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={`tel:${contact.display}`}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:border-[#0052cc] transition-colors whitespace-nowrap"
                        >
                          <Phone className="w-4 h-4 text-[#0052cc] dark:text-blue-400" aria-hidden="true" />
                          <span>اتصال مباشر</span>
                        </a>
                        <a
                          href={quickWhatsApp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>واتساب مباشر</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 space-y-1.5">
              <p className="font-semibold text-slate-900 dark:text-slate-200">
                نطاق التغطية الميدانية
              </p>
              <p>دهب وضواحيها بالكامل — وجنوب سيناء للمشاريع حسب الطلب.</p>
            </div>
          </div>

          {/* Left Column (RTL End): Validated Consultation Form + Persisted Confirmation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-1">
                نموذج طلب استشارة أو معاينة مجانية
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                املأ البيانات التالية وسنجهز لك ملخص طلبك للتأكيد والإرسال
                الفوري على واتساب.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5"
                    >
                      الاسم <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="الاسم الكامل أو اسم المنشأة"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`w-full rounded-lg bg-white dark:bg-slate-950 px-4 py-3 text-sm text-slate-950 dark:text-white border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                        errors.name
                          ? 'border-red-600 dark:border-red-500'
                          : 'border-slate-300 dark:border-slate-700'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5"
                    >
                      رقم الهاتف / واتساب <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="010xxxxxxxx"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`w-full rounded-lg bg-white dark:bg-slate-950 px-4 py-3 text-sm text-left tabular-nums text-slate-950 dark:text-white border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                        errors.phone
                          ? 'border-red-600 dark:border-red-500'
                          : 'border-slate-300 dark:border-slate-700'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5"
                  >
                    نوع الخدمة <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) {
                        setErrors((prev) => ({ ...prev, service: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? 'error-service' : undefined
                    }
                    className={`w-full rounded-lg bg-white dark:bg-slate-950 px-4 py-3 text-sm text-slate-950 dark:text-white border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                      errors.service
                        ? 'border-red-600 dark:border-red-500'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {SERVICES.map((item) => (
                      <option key={item.slug} value={item.title}>
                        {item.index}. {item.title}
                      </option>
                    ))}
                    <option value={GENERAL_SERVICE_OPTION}>
                      {GENERAL_SERVICE_OPTION}
                    </option>
                  </select>
                  {errors.service && (
                    <p
                      id="error-service"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5"
                  >
                    رسالتك وتفاصيل الطلب <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="اكتب وصفاً مختصراً لاحتياجك (نوع المكان: فندق، مطعم، فيلا، محل... والمنطقة في دهب)"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'error-message' : undefined
                    }
                    className={`w-full rounded-lg bg-white dark:bg-slate-950 px-4 py-3 text-sm text-slate-950 dark:text-white border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                      errors.message
                        ? 'border-red-600 dark:border-red-500'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-slate-900"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>إرسال طلب الاستشارة</span>
                  </button>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    المعاينة والاستشارة الأولى مجانية داخل دهب.
                  </p>
                </div>
              </form>

              {/* Confirmation Panel After Valid Submission */}
              {submittedRequest && (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="consultation-confirmation"
                  className="mt-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-5 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-emerald-950 dark:text-emerald-100">
                        تم تسجيل طلبك بنجاح يا {submittedRequest.name}
                      </h4>
                      <p className="text-sm text-emerald-900/80 dark:text-emerald-200/90">
                        الخدمة المختارة: <strong>{submittedRequest.service}</strong>{' '}
                        — لتسريع الاستجابة، يمكنك إرسال ملخص طلبك الجاهز مباشرة
                        عبر واتساب لأحد أرقامنا:
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {CONTACT_PHONES.map((contact) => {
                      const waLink = buildWhatsAppUrl(
                        contact.international,
                        formatConsultationWhatsAppMessage(submittedRequest),
                      );
                      return (
                        <a
                          key={contact.display}
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>إرسال إلى واتساب</span>
                          <span dir="ltr" className="tabular-nums">
                            {contact.display}
                          </span>
                        </a>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => handleCopySummary(submittedRequest)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-100/60 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                          <span>تم نسخ الملخص</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>نسخ تفاصيل الطلب</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Persisted Recent Requests Summary */}
            {recentRequests.length > 0 && (
              <div
                data-testid="recent-requests-list"
                className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    طلباتك المسجلة مؤخراً على هذا الجهاز ({recentRequests.length})
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setRecentRequests([]);
                      setSubmittedRequest(null);
                      try {
                        window.localStorage.removeItem(
                          'compumob_dahab_requests_v1',
                        );
                      } catch {
                        // ignore
                      }
                    }}
                    className="text-xs font-medium text-slate-500 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                  >
                    مسح السجل
                  </button>
                </div>

                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {recentRequests.map((req) => (
                    <li
                      key={req.id}
                      className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
                    >
                      <div className="space-y-0.5">
                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                          {req.service}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400">
                          {req.name} ·{' '}
                          <span dir="ltr" className="tabular-nums">
                            {req.normalizedPhone}
                          </span>
                        </p>
                      </div>
                      <a
                        href={buildWhatsAppUrl(
                          CONTACT_PHONES[0].international,
                          formatConsultationWhatsAppMessage(req),
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                      >
                        متابعة عبر واتساب
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
