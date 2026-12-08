import { useState } from 'react';
import { ArrowLeft, Phone } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_PHONES, SERVICES } from '../data/services';
import { ServiceIcon } from './ServiceIcon';

interface HeroSectionProps {
  onRequestConsultation: () => void;
  onExploreServices: () => void;
  onSelectService: (slug: string) => void;
}

export function HeroSection({
  onRequestConsultation,
  onExploreServices,
  onSelectService,
}: HeroSectionProps) {
  const [previewSlug, setPreviewSlug] = useState(SERVICES[0].slug);
  const activeService =
    SERVICES.find((s) => s.slug === previewSlug) ?? SERVICES[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Primary Editorial Proposition Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-[#0052cc] dark:text-blue-400">
                  دهب، جنوب سيناء
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">موثوق منذ 2006</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="w-full sm:w-auto">
                  معاينة واستشارة أولى مجانية
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.18] max-w-2xl">
                حلول تقنية وأمنية متكاملة في دهب
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Compu Mob — شريكك التقني الموثوق في دهب. من أنظمة المراقبة
                والشبكات وحلول الطاقة UPS إلى صيانة الأجهزة والدعم الفني، نقدم
                حلولاً احترافية للمنازل والمنشآت السياحية والشركات.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onRequestConsultation}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-slate-950"
                >
                  اطلب استشارة مجانية
                </button>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <span>استكشف خدماتنا</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Direct Contact Strip */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="font-medium text-slate-900 dark:text-slate-200">
                تواصل مباشر هاتف / واتساب:
              </span>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {CONTACT_PHONES.map((phone) => (
                  <a
                    key={phone.display}
                    href={`tel:${phone.display}`}
                    dir="ltr"
                    className="inline-flex items-center gap-2 font-semibold tabular-nums text-slate-900 dark:text-white hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#0052cc] dark:text-blue-400" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Architectural Dark Brand & 8-Systems Interactive Showcase Panel */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full rounded-xl bg-black border border-slate-800 overflow-hidden flex flex-col justify-between p-6 sm:p-7 text-slate-100">
              {/* Official Dark Brand Lockup */}
              <div className="pb-5 border-b border-slate-800/90 flex items-center justify-center">
                <img
                  src={BRAND_ASSETS.logoDark}
                  alt="Compu Mob — IT & Smart Security System Solution — Trusted Since 2006"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[320px] h-auto object-contain"
                />
              </div>

              {/* Interactive Specialty Switcher */}
              <div className="py-5 space-y-4">
                <p className="text-xs font-medium text-slate-400">
                  تخصصات المركز الثمانية في دهب — اختر خدمة لمعاينة نطاقها:
                </p>

                <div
                  role="tablist"
                  aria-label="معاينة سريعة للخدمات الثمانية"
                  className="grid grid-cols-2 gap-2"
                >
                  {SERVICES.map((service) => {
                    const isSelected = service.slug === activeService.slug;
                    return (
                      <button
                        key={service.slug}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setPreviewSlug(service.slug)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-right transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                          isSelected
                            ? 'bg-[#0052cc] text-white'
                            : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <ServiceIcon icon={service.icon} className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{service.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Service Quick Summary & Jump Action */}
              <div className="pt-4 border-t border-slate-800/90 flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-base font-bold text-white flex items-baseline gap-2">
                    <span dir="ltr" className="tabular-nums text-blue-400 shrink-0">
                      {activeService.index}.
                    </span>
                    <span>{activeService.title}</span>
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeService.cardSummary}
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectService(activeService.slug)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xs"
                  >
                    <span>عرض تفاصيل الخدمة الكاملة</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Proof Strip Below Hero Split */}
        <div className="mt-9 pt-7 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold tabular-nums text-slate-950 dark:text-white">
              منذ 2006
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              خبرة ميدانية متواصلة في دهب وجنوب سيناء
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold tabular-nums text-slate-950 dark:text-white">
              8 خدمات
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              تخصصات تقنية وأمنية وطاقة تحت سقف واحد
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
              معاينة مجانية
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              زيارة وتقييم فني للموقع داخل دهب قبل التنفيذ
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
              عقود صيانة
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              دعم فني دوري للفنادق والمطاعم والشركات
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
