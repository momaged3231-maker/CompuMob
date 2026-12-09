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
import { CONTACT_PHONES, type ServiceItem } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import {
  buildWhatsAppUrl,
  formatConsultationWhatsAppMessage,
  loadSavedRequests,
  persistConsultationRequest,
  validateConsultationForm,
  type ConsultationFormErrors,
  type SavedConsultationRequest,
} from '../utils/contact';
import { ScrollReveal } from './MotionPrimitives';

interface ContactSectionProps {
  locale: Locale;
  copy: UiCopy;
  services: ServiceItem[];
  preselectedService?: string;
}

export function ContactSection({
  locale,
  copy,
  services,
  preselectedService,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    preselectedService || services[0]?.title || '',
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

  // Keep selected service title valid if the user switches languages
  useEffect(() => {
    const validOptions = [
      ...services.map((s) => s.title),
      copy.contactSection.generalOption,
    ];
    if (!validOptions.includes(service)) {
      setService(preselectedService || services[0]?.title || '');
    }
  }, [services, copy.contactSection.generalOption, service, preselectedService]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateConsultationForm(
      {
        name,
        phone,
        service,
        message,
      },
      copy.contactSection.validation,
    );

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
    const formatted = formatConsultationWhatsAppMessage(record, locale);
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
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Direct Contact & WhatsApp Numbers */}
          <ScrollReveal className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-2.5 sm:space-y-3">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                {copy.contactSection.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                {copy.contactSection.heading}
              </h2>
              <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {copy.contactSection.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-200">
                {copy.contactSection.directPhonesHeading}
              </h3>
              <div className="space-y-3">
                {CONTACT_PHONES.map((contact, idx) => {
                  const quickWhatsApp = buildWhatsAppUrl(
                    contact.international,
                    copy.contactSection.quickWhatsAppPrefill,
                  );
                  return (
                    <div
                      key={contact.display}
                      className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs text-slate-600 dark:text-slate-400">
                          {copy.mapSection.phoneLabels[idx] ?? contact.label}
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
                          <Phone
                            className="w-4 h-4 text-[#0052cc] dark:text-blue-400"
                            aria-hidden="true"
                          />
                          <span>{copy.contactSection.callBtn}</span>
                        </a>
                        <a
                          href={quickWhatsApp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>{copy.contactSection.whatsappBtn}</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 space-y-1.5">
              <p className="font-semibold text-slate-900 dark:text-slate-200">
                {copy.contactSection.coverageHeading}
              </p>
              <p>{copy.contactSection.coverageText}</p>
            </div>
          </ScrollReveal>

          {/* Validated Consultation Form + Persisted Confirmation */}
          <ScrollReveal delay={0.09} className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-8">
              <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-1">
                {copy.contactSection.formTitle}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                {copy.contactSection.formSubtitle}
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5"
                    >
                      {copy.contactSection.nameLabel}{' '}
                      <span className="text-red-600">*</span>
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
                      placeholder={copy.contactSection.namePlaceholder}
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
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5"
                    >
                      {copy.contactSection.phoneLabel}{' '}
                      <span className="text-red-600">*</span>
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
                      placeholder={copy.contactSection.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? 'error-phone' : undefined
                      }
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
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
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
                    {copy.contactSection.serviceLabel}{' '}
                    <span className="text-red-600">*</span>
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
                    {services.map((item) => (
                      <option key={item.slug} value={item.title}>
                        {item.index}. {item.title}
                      </option>
                    ))}
                    <option value={copy.contactSection.generalOption}>
                      {copy.contactSection.generalOption}
                    </option>
                  </select>
                  {errors.service && (
                    <p
                      id="error-service"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5"
                  >
                    {copy.contactSection.messageLabel}{' '}
                    <span className="text-red-600">*</span>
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
                    placeholder={copy.contactSection.messagePlaceholder}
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
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-xl sm:rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-slate-900"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.contactSection.submitBtn}</span>
                  </button>
                  <p className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-start">
                    {copy.contactSection.freeNote}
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
                        {copy.contactSection.confirmHeading(
                          submittedRequest.name,
                        )}
                      </h4>
                      <p className="text-sm text-emerald-900/80 dark:text-emerald-200/90">
                        {copy.contactSection.confirmBodyPrefix}{' '}
                        <strong>{submittedRequest.service}</strong>{' '}
                        {copy.contactSection.confirmBodySuffix}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {CONTACT_PHONES.map((contact) => {
                      const waLink = buildWhatsAppUrl(
                        contact.international,
                        formatConsultationWhatsAppMessage(
                          submittedRequest,
                          locale,
                        ),
                      );
                      return (
                        <a
                          key={contact.display}
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors whitespace-nowrap"
                        >
                          <MessageCircle
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                          <span>{copy.contactSection.sendToWhatsApp}</span>
                          <span dir="ltr" className="tabular-nums">
                            {contact.display}
                          </span>
                        </a>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => void handleCopySummary(submittedRequest)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-100/60 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check
                            className="w-4 h-4 text-emerald-700 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{copy.contactSection.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>{copy.contactSection.copyDetails}</span>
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
                    {copy.contactSection.recentHeading(recentRequests.length)}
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
                    {copy.contactSection.clearHistory}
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
                          formatConsultationWhatsAppMessage(req, locale),
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                      >
                        {copy.contactSection.followUpWhatsApp}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
