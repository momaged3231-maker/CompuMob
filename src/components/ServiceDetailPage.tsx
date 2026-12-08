import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import {
  CONTACT_PHONES,
  SERVICES,
  type ServiceItem,
} from '../data/services';
import { buildWhatsAppUrl, getRelatedServices } from '../utils/contact';
import { FaqAccordion } from './FaqAccordion';
import { ServiceIcon } from './ServiceIcon';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onBackHome: () => void;
  onSelectService: (slug: string) => void;
  onRequestServiceConsultation: (serviceTitle: string) => void;
}

export function ServiceDetailPage({
  service,
  onBackHome,
  onSelectService,
  onRequestServiceConsultation,
}: ServiceDetailPageProps) {
  const relatedServices = getRelatedServices(service.slug, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [service.slug]);

  return (
    <article data-testid={`service-detail-${service.slug}`}>
      {/* 1 & 2) Service Hero: H1 + Brief Description + Breadcrumb */}
      <section className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          {/* Breadcrumb */}
          <nav
            aria-label="مسار التنقل"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-8"
          >
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              الرئيسية
            </button>
            <span aria-hidden="true">/</span>
            <span>خدماتنا</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-slate-900 dark:text-slate-200">
              {service.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <span className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0">
                  <ServiceIcon icon={service.icon} className="w-5 h-5" />
                </span>
                <span className="font-bold tabular-nums text-[#0052cc] dark:text-blue-400">
                  الخدمة {service.index} من {String(SERVICES.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>دهب، جنوب سيناء</span>
              </div>

              {/* 1. عنوان الخدمة (H1) */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-white leading-[1.2] tracking-tight">
                {service.pageHeadline}
              </h1>

              {/* 2. وصف مختصر */}
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                {service.pageIntro}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onRequestServiceConsultation(service.title)}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600"
                >
                  {service.ctaButtonLabel}
                </button>

                <a
                  href={buildWhatsAppUrl(
                    CONTACT_PHONES[0].international,
                    service.whatsappPrefill,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>واتساب مباشر</span>
                </a>

                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors px-2 py-2 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  <span>العودة إلى الرئيسية</span>
                </button>
              </div>
            </div>

            {/* Quick Service Directory Sidebar */}
            <aside className="lg:col-span-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                تصفح جميع خدمات المركز (8)
              </p>
              <nav aria-label="قائمة خدمات Compu Mob" className="space-y-1">
                {SERVICES.map((item) => {
                  const isCurrent = item.slug === service.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => onSelectService(item.slug)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`w-full text-right px-3 py-2.5 rounded-lg text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#0052cc] text-white font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-baseline gap-1.5 min-w-0">
                        <span dir="ltr" className="tabular-nums opacity-75 shrink-0">
                          {item.index}.
                        </span>
                        <span className="truncate">{item.shortTitle}</span>
                      </span>
                      <ArrowLeft className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                    </button>
                  );
                })}
              </nav>
            </aside>
          </div>
        </div>
      </section>

      {/* 3 & 4) Problem We Solve + What's Included */}
      <section className="py-14 lg:py-20 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* 3. المشكلة التي نحلها */}
          <div className="lg:col-span-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 space-y-4">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              المشكلة التي نحلها
            </p>
            <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white leading-snug">
              لماذا تحتاج إلى تنفيذ احترافي لهذه الخدمة؟
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {service.problemStatement}
            </p>
          </div>

          {/* 4. ماذا تشمل الخدمة */}
          <div className="lg:col-span-7 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                نطاق العمل
              </p>
              <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">
                ماذا تشمل خدمة {service.shortTitle}؟
              </h2>
            </div>

            <ul className="space-y-4">
              {service.includes.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#0052cc] dark:text-blue-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5) How We Execute It */}
      <section className="py-14 lg:py-20 bg-white dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              خطوات التنفيذ
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
              كيف ننفذ الخدمة خطوة بخطوة
            </h2>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.executionSteps.map((step) => (
              <li
                key={step.number}
                className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-3"
              >
                <span className="inline-block text-2xl font-extrabold tabular-nums text-[#0052cc] dark:text-blue-400">
                  {step.number}
                </span>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 & 7) Why Us for This Service + Service FAQs */}
      <section className="py-14 lg:py-20 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* 6. لماذا نحن لهذه الخدمة */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                ميزة Compu Mob
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                لماذا تختارنا لهذه الخدمة؟
              </h2>
            </div>
            <ul className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              {service.whyUsPoints.map((point, index) => (
                <li key={point} className="py-4 flex items-baseline gap-3">
                  <span
                    dir="ltr"
                    className="text-sm font-bold tabular-nums text-[#0052cc] dark:text-blue-400 shrink-0"
                  >
                    0{index + 1}.
                  </span>
                  <span className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* 7. أسئلة شائعة خاصة بالخدمة */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                الأسئلة الشائعة
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                أسئلة متكررة حول {service.shortTitle}
              </h2>
            </div>
            <FaqAccordion items={service.faqs} idPrefix={`faq-${service.slug}`} />
          </div>
        </div>
      </section>

      {/* 8) Dedicated Service CTA + Direct WhatsApp on Both Numbers */}
      <section className="py-14 lg:py-20 bg-white dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-slate-950 dark:bg-black border border-slate-800 p-8 sm:p-10 lg:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-sm font-semibold text-blue-400">
                معاينة واستشارة مجانية في دهب
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                {service.ctaTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {service.ctaSubtitle}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onRequestServiceConsultation(service.title)}
                className="w-full inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0052cc] hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
              >
                {service.ctaButtonLabel}
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CONTACT_PHONES.map((contact) => (
                  <a
                    key={contact.display}
                    href={buildWhatsAppUrl(
                      contact.international,
                      service.whatsappPrefill,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-700 hover:bg-emerald-600 text-white transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span dir="ltr" className="tabular-nums">
                      {contact.display}
                    </span>
                  </a>
                ))}
              </div>

              <div className="pt-1 flex items-center justify-center gap-5 text-xs text-slate-400">
                {CONTACT_PHONES.map((contact) => (
                  <a
                    key={contact.display}
                    href={`tel:${contact.display}`}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 tabular-nums hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                    <span>{contact.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Related Services */}
          <div className="mt-14 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                خدمات أخرى قد تهمك في Compu Mob
              </h2>
              <button
                type="button"
                onClick={onBackHome}
                className="text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                كل الخدمات (8)
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((item) => (
                <article
                  key={item.slug}
                  className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="w-9 h-9 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0052cc] dark:text-blue-400 flex items-center justify-center">
                        <ServiceIcon icon={item.icon} className="w-4 h-4" />
                      </span>
                      <span
                        dir="ltr"
                        className="text-xs font-bold tabular-nums text-slate-400"
                      >
                        {item.index}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.cardSummary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectService(item.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline cursor-pointer w-fit"
                  >
                    <span>تفاصيل الخدمة</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
