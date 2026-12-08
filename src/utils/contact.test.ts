import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  formatConsultationWhatsAppMessage,
  getRelatedServices,
  getServiceBySlug,
  getServicesForSector,
  isValidPhoneNumber,
  normalizePhoneNumber,
  validateConsultationForm,
} from './contact';
import { CONTACT_PHONES, SERVICES } from '../data/services';

test('catalog contains all 8 required services with complete 8-section fields', () => {
  assert.equal(SERVICES.length, 8);
  for (const service of SERVICES) {
    assert.ok(service.pageHeadline.length > 5, `${service.slug} missing H1`);
    assert.ok(service.pageIntro.length > 10, `${service.slug} missing intro`);
    assert.ok(service.problemStatement.length > 10, `${service.slug} missing problem`);
    assert.ok(service.includes.length >= 4, `${service.slug} needs >= 4 includes`);
    assert.equal(service.executionSteps.length, 4, `${service.slug} needs 4 execution steps`);
    assert.ok(service.whyUsPoints.length >= 3, `${service.slug} needs >= 3 why-us points`);
    assert.ok(service.faqs.length >= 3, `${service.slug} needs >= 3 faqs`);
    assert.ok(service.ctaButtonLabel.length > 0, `${service.slug} missing CTA label`);
  }
  const ups = getServiceBySlug('ups-power');
  assert.equal(ups?.title, 'حلول الطاقة وتركيب أجهزة UPS');
});

test('both official phone numbers are present', () => {
  const displays = CONTACT_PHONES.map((p) => p.display);
  assert.deepEqual(displays, ['01000512227', '01005090026']);
});

test('phone normalization handles Arabic-Indic digits and separators', () => {
  assert.equal(normalizePhoneNumber('٠١٠٠٠٥١٢٢٢٧'), '01000512227');
  assert.equal(normalizePhoneNumber(' 0100-509-0026 '), '01005090026');
});

test('phone validation accepts Egyptian and international numbers and rejects invalid ones', () => {
  assert.equal(isValidPhoneNumber('01000512227'), true);
  assert.equal(isValidPhoneNumber('٠١٠٠٥٠٩٠٠٢٦'), true);
  assert.equal(isValidPhoneNumber('+201000512227'), true);
  assert.equal(isValidPhoneNumber('+447911123456'), true);
  assert.equal(isValidPhoneNumber('1234'), false);
  assert.equal(isValidPhoneNumber('abc'), false);
  assert.equal(isValidPhoneNumber(''), false);
});

test('form validation flags missing or invalid fields without bypassing', () => {
  const emptyErrors = validateConsultationForm({
    name: '',
    phone: '',
    service: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.message);

  const validErrors = validateConsultationForm({
    name: 'أحمد محمود',
    phone: '01000512227',
    service: 'أنظمة كاميرات المراقبة (CCTV)',
    message: 'أرغب في معاينة فندق صغير في دهب لتركيب 8 كاميرات.',
  });
  assert.deepEqual(validErrors, {});
});

test('WhatsApp URL encodes Arabic message properly for both numbers', () => {
  const message = formatConsultationWhatsAppMessage({
    name: 'كريم علي',
    phone: '٠١٠٠٠٥١٢٢٢٧',
    service: 'الشبكات والإنترنت',
    message: 'نحتاج تغطية واي فاي كاملة لمقهى في الممشى.',
  });
  assert.ok(message.includes('01000512227'));
  assert.ok(message.includes('الشبكات والإنترنت'));

  const url = buildWhatsAppUrl(CONTACT_PHONES[0].international, message);
  assert.ok(url.startsWith('https://wa.me/201000512227?text='));
  assert.ok(decodeURIComponent(url).includes('كريم علي'));
});

test('service lookup and sector filtering work accurately', () => {
  const cctv = getServiceBySlug('cctv');
  assert.equal(cctv?.title, 'أنظمة كاميرات المراقبة (CCTV)');

  const hotelServices = getServicesForSector('hotels');
  assert.ok(hotelServices.some((s) => s.slug === 'cctv'));
  assert.ok(hotelServices.some((s) => s.slug === 'networking'));
  assert.ok(hotelServices.some((s) => s.slug === 'audio-pa'));

  const related = getRelatedServices('cctv', 3);
  assert.equal(related.length, 3);
  assert.equal(related.some((s) => s.slug === 'cctv'), false);
});
