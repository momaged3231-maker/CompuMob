import {
  CONTACT_PHONES,
  SERVICES,
  type SectorId,
  type ServiceItem,
} from '../data/services';

export interface ConsultationFormInput {
  name: string;
  phone: string;
  service: string;
  message: string;
}

export interface ConsultationFormErrors {
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export interface SavedConsultationRequest extends ConsultationFormInput {
  id: string;
  createdAt: string;
  normalizedPhone: string;
}

const STORAGE_KEY = 'compumob_dahab_requests_v1';

const ARABIC_DIGITS: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

/**
 * Converts Arabic-Indic digits to Latin digits and strips whitespace/formatting characters.
 */
export function normalizePhoneNumber(raw: string): string {
  const converted = raw
    .trim()
    .split('')
    .map((ch) => ARABIC_DIGITS[ch] ?? ch)
    .join('');

  return converted.replace(/[\s\-()]/g, '');
}

/**
 * Validates Egyptian local mobile/landline numbers (e.g., 01000512227, +201000512227)
 * as well as international tourist numbers (+ followed by 8–15 digits).
 */
export function isValidPhoneNumber(raw: string): boolean {
  const normalized = normalizePhoneNumber(raw);
  if (!normalized) return false;

  // Egyptian mobile: 010, 011, 012, 015 (11 digits) or with +20 / 20 prefix
  if (/^(?:\+?20)?0?1[0125]\d{8}$/.test(normalized)) {
    return true;
  }

  // Egyptian landline (e.g. South Sinai 069xxxxxxx)
  if (/^(?:\+?20)?0?\d{8,10}$/.test(normalized) && normalized.length >= 9) {
    return true;
  }

  // International phone for tourists/residents (+countrycode...)
  if (/^\+\d{8,15}$/.test(normalized)) {
    return true;
  }

  return false;
}

export interface ValidationMessages {
  name: string;
  phoneRequired: string;
  phoneInvalid: string;
  service: string;
  message: string;
}

const DEFAULT_AR_VALIDATION: ValidationMessages = {
  name: 'يرجى إدخال الاسم بشكل صحيح (حرفان على الأقل).',
  phoneRequired: 'يرجى إدخال رقم الهاتف للتواصل.',
  phoneInvalid: 'يرجى إدخال رقم هاتف صحيح (مثال: 01000512227 أو رقم دولي يبدأ بـ +).',
  service: 'يرجى اختيار نوع الخدمة المطلوبة.',
  message: 'يرجى كتابة تفاصيل مختصرة عن طلبك (8 أحرف على الأقل).',
};

export function validateConsultationForm(
  input: ConsultationFormInput,
  messages: ValidationMessages = DEFAULT_AR_VALIDATION,
): ConsultationFormErrors {
  const errors: ConsultationFormErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = messages.name;
  }

  if (!input.phone.trim()) {
    errors.phone = messages.phoneRequired;
  } else if (!isValidPhoneNumber(input.phone)) {
    errors.phone = messages.phoneInvalid;
  }

  if (!input.service.trim()) {
    errors.service = messages.service;
  }

  if (input.message.trim().length < 8) {
    errors.message = messages.message;
  }

  return errors;
}

export function buildWhatsAppUrl(
  internationalNumber: string,
  text: string,
): string {
  const cleanNumber = internationalNumber.replace(/[^\d]/g, '');
  const encodedText = encodeURIComponent(text.trim());
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

const WHATSAPP_LABELS: Record<
  string,
  { intro: string; name: string; phone: string; service: string; details: string }
> = {
  ar: {
    intro: 'مرحباً فريق Compu Mob — طلب استشارة ومعاينة من الموقع:',
    name: 'الاسم',
    phone: 'الهاتف',
    service: 'الخدمة المطلوبة',
    details: 'التفاصيل',
  },
  en: {
    intro: 'Hello Compu Mob Dahab — Consultation & site visit request:',
    name: 'Name',
    phone: 'Phone',
    service: 'Service',
    details: 'Details',
  },
  de: {
    intro: 'Hallo Compu Mob Dahab — Beratungs- & Besichtigungsanfrage:',
    name: 'Name',
    phone: 'Telefon',
    service: 'Leistung',
    details: 'Details',
  },
  fr: {
    intro: 'Bonjour Compu Mob Dahab — Demande de consultation et visite :',
    name: 'Nom',
    phone: 'Téléphone',
    service: 'Service',
    details: 'Détails',
  },
  ru: {
    intro: 'Здравствуйте, Compu Mob Дахаб — Запрос на консультацию и осмотр:',
    name: 'Имя',
    phone: 'Телефон',
    service: 'Услуга',
    details: 'Детали',
  },
  zh: {
    intro: '您好 Compu Mob 达哈卜 — 免费咨询与现场勘测预约：',
    name: '姓名',
    phone: '电话',
    service: '服务项目',
    details: '详情',
  },
  ko: {
    intro: '안녕하세요 Compu Mob 다합 — 무료 상담 및 현장 방문 요청:',
    name: '이름',
    phone: '전화번호',
    service: '서비스',
    details: '세부 내용',
  },
  ja: {
    intro: 'こんにちは Compu Mob ダハブ — 無料相談・現地調査のご依頼:',
    name: 'お名前',
    phone: '電話番号',
    service: 'サービス',
    details: '詳細',
  },
};

export function formatConsultationWhatsAppMessage(
  input: ConsultationFormInput,
  locale = 'ar',
): string {
  const labels = WHATSAPP_LABELS[locale] ?? WHATSAPP_LABELS.ar;
  return [
    labels.intro,
    `${labels.name}: ${input.name.trim()}`,
    `${labels.phone}: ${normalizePhoneNumber(input.phone)}`,
    `${labels.service}: ${input.service.trim()}`,
    `${labels.details}: ${input.message.trim()}`,
  ].join('\n');
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesForSector(sectorId: SectorId): ServiceItem[] {
  return SERVICES.filter((s) => s.sectors.includes(sectorId));
}

export function getRelatedServices(
  currentSlug: string,
  limit = 3,
): ServiceItem[] {
  const current = getServiceBySlug(currentSlug);
  const others = SERVICES.filter((s) => s.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  return [...others]
    .sort((a, b) => {
      const aOverlap = a.sectors.filter((sec) =>
        current.sectors.includes(sec),
      ).length;
      const bOverlap = b.sectors.filter((sec) =>
        current.sectors.includes(sec),
      ).length;
      return bOverlap - aOverlap;
    })
    .slice(0, limit);
}

export function getPrimaryWhatsAppNumbers() {
  return CONTACT_PHONES;
}

export function loadSavedRequests(): SavedConsultationRequest[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, 5);
  } catch {
    return [];
  }
}

export function persistConsultationRequest(
  input: ConsultationFormInput,
): SavedConsultationRequest {
  const record: SavedConsultationRequest = {
    id: `req-${Date.now()}`,
    name: input.name.trim(),
    phone: input.phone.trim(),
    normalizedPhone: normalizePhoneNumber(input.phone),
    service: input.service.trim(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      const existing = loadSavedRequests();
      const updated = [record, ...existing].slice(0, 5);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  return record;
}
