/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT_PHONES } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';

interface MobileBottomContactBarProps {
  locale: Locale;
  copy: UiCopy;
}

export function MobileBottomContactBar({
  locale,
  copy,
}: MobileBottomContactBarProps) {
  const isRtl = locale === 'ar';
  const primaryPhone = CONTACT_PHONES[0];
  const callHref = `tel:${primaryPhone.display}`;
  const whatsappHref = buildWhatsAppUrl(
    primaryPhone.international,
    copy.contactSection.quickWhatsAppPrefill,
  );

  const labels = {
    ar: { call: 'اتصال مباشر', whatsapp: 'محادثة واتساب' },
    en: { call: 'Call Us', whatsapp: 'WhatsApp' },
    de: { call: 'Anrufen', whatsapp: 'WhatsApp' },
    fr: { call: 'Appeler', whatsapp: 'WhatsApp' },
    ru: { call: 'Позвонить', whatsapp: 'WhatsApp' },
    zh: { call: '致电我们', whatsapp: 'WhatsApp' },
    ko: { call: '전화 문의', whatsapp: 'WhatsApp' },
    ja: { call: '電話する', whatsapp: 'WhatsApp' },
  }[locale] ?? { call: 'Call', whatsapp: 'WhatsApp' };

  return (
    <div
      aria-label="Quick Mobile Contact Bar"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-3 py-2 shadow-2xl"
    >
      <div className="max-w-md mx-auto grid grid-cols-2 gap-2">
        <a
          href={callHref}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-900 text-white dark:bg-slate-900 hover:bg-slate-800 text-xs font-bold transition-colors shadow-sm"
        >
          <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
          <span className="truncate">{labels.call}</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm"
        >
          <MessageCircle className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
          <span className="truncate">{labels.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}
