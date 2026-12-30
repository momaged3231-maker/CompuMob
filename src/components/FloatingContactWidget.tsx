/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_PHONES } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import { PRECISION_EASE } from './MotionPrimitives';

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
    zh: { call: '致电', whatsapp: 'WhatsApp' },
    ko: { call: '전화', whatsapp: 'WhatsApp' },
    ja: { call: '電話', whatsapp: 'WhatsApp' },
  }[locale] ?? { call: 'Call', whatsapp: 'WhatsApp' };

  return (
    <motion.div
      aria-label="Floating Quick Contact"
      data-testid="floating-contact-widget"
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.42, delay: 0.2, ease: PRECISION_EASE }}
      className="fixed bottom-5 end-5 z-50 flex flex-col gap-2.5 items-end pointer-events-auto"
    >
      {/* WhatsApp Floating Button */}
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={labels.whatsapp}
        title={labels.whatsapp}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 480, damping: 24 }}
        className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/30 cursor-pointer will-change-transform"
      >
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.42], opacity: [0.36, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 rounded-full bg-emerald-500 pointer-events-none"
        />
        <MessageCircle className="w-6 h-6 text-white shrink-0 fill-current relative z-10" aria-hidden="true" />
        <span className="absolute end-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
          {labels.whatsapp}
        </span>
      </motion.a>

      {/* Direct Call Floating Button */}
      <motion.a
        href={callHref}
        aria-label={labels.call}
        title={labels.call}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 480, damping: 24 }}
        className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#0052cc] hover:bg-blue-600 text-white shadow-lg shadow-blue-900/30 cursor-pointer will-change-transform"
      >
        <Phone className="w-5 h-5 text-white shrink-0 relative z-10" aria-hidden="true" />
        <span className="absolute end-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
          {labels.call}
        </span>
      </motion.a>
    </motion.div>
  );
}
