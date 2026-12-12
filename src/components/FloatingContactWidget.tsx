/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT_PHONES } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';

interface FloatingContactWidgetProps {
  locale: Locale;
  copy: UiCopy;
}

export function FloatingContactWidget({
  locale,
  copy,
}: FloatingContactWidgetProps) {
  const primaryPhone = CONTACT_PHONES[0];
  const callHref = `tel:${primaryPhone.display}`;
  const whatsappHref = buildWhatsAppUrl(
    primaryPhone.international,
    copy.contactSection.quickWhatsAppPrefill,
  );

  const labels = {
    ar: { call: 'اتصال', whatsapp: 'واتساب' },
    en: { call: 'Call', whatsapp: 'WhatsApp' },
    de: { call: 'Anrufen', whatsapp: 'WhatsApp' },
    fr: { call: 'Appeler', whatsapp: 'WhatsApp' },
    ru: { call: 'Звонок', whatsapp: 'WhatsApp' },
  }[locale] ?? { call: 'Call', whatsapp: 'WhatsApp' };

  return (
    <div
      aria-label="Floating Quick Contact"
      className="fixed bottom-5 end-5 z-50 flex flex-col gap-2.5 items-end pointer-events-auto"
    >
      {/* WhatsApp Floating Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={labels.whatsapp}
        title={labels.whatsapp}
        className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/30 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
      >
        <MessageCircle className="w-6 h-6 text-white shrink-0 fill-current" aria-hidden="true" />
        <span className="absolute end-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
          {labels.whatsapp}
        </span>
      </a>

      {/* Direct Call Floating Button */}
      <a
        href={callHref}
        aria-label={labels.call}
        title={labels.call}
        className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#0052cc] hover:bg-blue-600 text-white shadow-lg shadow-blue-900/30 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
      >
        <Phone className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
        <span className="absolute end-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
          {labels.call}
        </span>
      </a>
    </div>
  );
}
