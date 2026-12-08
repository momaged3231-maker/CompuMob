import { MessageCircle, Moon, Phone, Sun } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_PHONES, SERVICES } from '../data/services';
import { buildWhatsAppUrl } from '../utils/contact';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onSelectService: (slug: string) => void;
}

export function Footer({
  isDark,
  onToggleTheme,
  onNavigateHome,
  onSelectService,
}: FooterProps) {
  return (
    <footer className="bg-black text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Column with Official Dark Logo */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('top');
              }}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
            >
              <img
                src={BRAND_ASSETS.logoDark}
                alt="Compu Mob — IT & Smart Security System Solution — Trusted Since 2006"
                referrerPolicy="no-referrer"
                className="h-20 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              المركز التقني والأمني المتكامل في دهب منذ 2006 — نخدم الفنادق،
              المطاعم، المحلات، الفيلات، المكاتب، المقيمين، والسياح في دهب وجنوب
              سيناء.
            </p>
          </div>

          {/* All 8 Services Links */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="text-sm font-bold text-white">خدمات المركز (8)</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.slug)}
                    className="inline-flex items-baseline gap-1.5 text-right text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <span dir="ltr" className="tabular-nums text-blue-400 shrink-0">
                      {service.index}.
                    </span>
                    <span>{service.shortTitle}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Theme Control */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-sm font-bold text-white">تواصل مباشر</h2>
            <ul className="space-y-3 text-sm">
              {CONTACT_PHONES.map((contact) => (
                <li
                  key={contact.display}
                  className="flex items-center justify-between gap-2"
                >
                  <a
                    href={`tel:${contact.display}`}
                    dir="ltr"
                    className="inline-flex items-center gap-2 tabular-nums text-slate-200 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-blue-400" aria-hidden="true" />
                    <span>{contact.display}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      contact.international,
                      'مرحباً فريق Compu Mob في دهب، أرغب في الاستفسار عن خدماتكم.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`واتساب ${contact.display}`}
                    className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>واتساب</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-slate-800/80">
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
              >
                {isDark ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                    <span>التبديل إلى الوضع النهاري</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-blue-400" aria-hidden="true" />
                    <span>التبديل إلى الوضع الليلي</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Compu Mob — دهب، جنوب سيناء. جميع الحقوق
            محفوظة.
          </p>
          <p className="tabular-nums">
            IT &amp; Smart Security System Solution · Trusted Since 2006
          </p>
        </div>
      </div>
    </footer>
  );
}
