import { MessageCircle, Moon, Phone, Sun } from 'lucide-react';
import { COMPUMOB_MAPS_PROFILE, GOOGLE_REVIEWS_UI } from '../data/googleReviews';
import { PORTFOLIO_UI } from '../data/projects';
import {
  BRAND_ASSETS,
  CONTACT_PHONES,
  type ServiceItem,
} from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';

interface FooterProps {
  isDark: boolean;
  locale: Locale;
  copy: UiCopy;
  services: ServiceItem[];
  onToggleTheme: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onOpenProjects: () => void;
  onSelectService: (slug: string) => void;
}

export function Footer({
  isDark,
  locale,
  copy,
  services,
  onToggleTheme,
  onNavigateHome,
  onOpenProjects,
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
              {copy.footer.about}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
              <button
                type="button"
                onClick={onOpenProjects}
                className="text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
              >
                {PORTFOLIO_UI[locale].projectsCrumb}
              </button>
              <span aria-hidden="true" className="text-slate-700">
                ·
              </span>
              <a
                href={COMPUMOB_MAPS_PROFILE.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:text-amber-300 transition-colors tabular-nums"
              >
                {COMPUMOB_MAPS_PROFILE.rating.toFixed(1)} ★{' '}
                {GOOGLE_REVIEWS_UI[locale].verifiedOnMapsLabel}
              </a>
            </div>
          </div>

          {/* All 8 Services Links */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="text-sm font-bold text-white">
              {copy.footer.servicesHeading(services.length)}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.slug)}
                    className="inline-flex items-baseline gap-1.5 text-start text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <span
                      dir="ltr"
                      className="tabular-nums text-blue-400 shrink-0"
                    >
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
            <h2 className="text-sm font-bold text-white">
              {copy.footer.contactHeading}
            </h2>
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
                    <Phone
                      className="w-4 h-4 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{contact.display}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      contact.international,
                      copy.contactSection.quickWhatsAppPrefill,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${copy.footer.whatsappShort} ${contact.display}`}
                    className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.footer.whatsappShort}</span>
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
                    <Sun
                      className="w-4 h-4 text-amber-400"
                      aria-hidden="true"
                    />
                    <span>{copy.footer.switchToLight}</span>
                  </>
                ) : (
                  <>
                    <Moon
                      className="w-4 h-4 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{copy.footer.switchToDark}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="space-y-1 text-center sm:text-start">
            <p>{copy.footer.copyright(new Date().getFullYear())}</p>
            <p className="text-[11px] text-slate-500">
              {copy.footer.mapsTermsNote}{' '}
              <a
                href="https://cloud.google.com/maps-platform/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-300"
              >
                Google Maps Platform Terms
              </a>
            </p>
          </div>
          <p className="tabular-nums">
            IT &amp; Smart Security System Solution · Trusted Since 2006
          </p>
        </div>
      </div>
    </footer>
  );
}
