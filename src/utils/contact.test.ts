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
import { SUPPORTED_LOCALES } from '../i18n/types';
import { UI_COPY } from '../i18n/uiCopy';
import {
  getLocalizedServiceBySlug,
  getLocalizedServices,
} from '../i18n/servicesContent';
import { getServiceShowcase } from '../i18n/serviceShowcaseData';
import {
  filterProjectsByCategory,
  getLocalizedProjects,
  PORTFOLIO_UI,
} from '../data/projects';
import {
  COMPUMOB_MAPS_PROFILE,
  filterGoogleReviews,
  getLocalizedGoogleReviews,
  GOOGLE_REVIEWS_UI,
} from '../data/googleReviews';

test('catalog contains all 9 required services with complete fields across all 8 languages', () => {
  assert.equal(SERVICES.length, 9);
  assert.equal(SUPPORTED_LOCALES.length, 8);

  for (const loc of SUPPORTED_LOCALES) {
    const copy = UI_COPY[loc.code];
    assert.ok(copy.hero.headline.length > 5, `${loc.code} missing hero headline`);
    assert.ok(copy.mapSection.heading.length > 5, `${loc.code} missing map heading`);
    assert.ok(copy.servicesSection.checkPriceBtn.length > 2, `${loc.code} missing checkPriceBtn`);
    assert.equal(copy.sectorsSection.sectors.length, 6, `${loc.code} needs 6 sectors`);

    const localized = getLocalizedServices(loc.code);
    assert.equal(localized.length, 9, `${loc.code} must have 9 localized services`);
    for (const service of localized) {
      assert.ok(service.pageHeadline.length > 5, `${loc.code}/${service.slug} missing H1`);
      assert.ok(service.pageIntro.length > 10, `${loc.code}/${service.slug} missing intro`);
      assert.ok(service.problemStatement.length > 10, `${loc.code}/${service.slug} missing problem`);
      assert.ok(service.includes.length >= 4, `${loc.code}/${service.slug} needs >= 4 includes`);
      assert.equal(service.executionSteps.length, 4, `${loc.code}/${service.slug} needs 4 execution steps`);
      assert.ok(service.whyUsPoints.length >= 3, `${loc.code}/${service.slug} needs >= 3 why-us points`);
      assert.ok(service.faqs.length >= 3, `${loc.code}/${service.slug} needs >= 3 faqs`);
      assert.ok(service.ctaButtonLabel.length > 0, `${loc.code}/${service.slug} missing CTA label`);

      const showcase = getServiceShowcase(loc.code, service.slug);
      assert.equal(showcase.specs.length, 3, `${loc.code}/${service.slug} needs 3 specs`);
      assert.equal(showcase.scenarios.length, 3, `${loc.code}/${service.slug} needs 3 interactive scenarios`);
      assert.ok(showcase.beforePoint.length > 10, `${loc.code}/${service.slug} missing beforePoint`);
      assert.ok(showcase.afterPoint.length > 10, `${loc.code}/${service.slug} missing afterPoint`);
      for (const scenario of showcase.scenarios) {
        assert.ok(scenario.setupItems.length >= 3, `${loc.code}/${service.slug}/${scenario.id} needs >= 3 setup items`);
        assert.ok(scenario.whatsappMessage.length > 10, `${loc.code}/${service.slug}/${scenario.id} missing WhatsApp prefill`);
      }
    }
  }

  for (const loc of SUPPORTED_LOCALES) {
    const cctv = getLocalizedServiceBySlug(loc.code, 'cctv');
    assert.ok(
      cctv?.partnerLabel?.includes('Tiandy'),
      `${loc.code}/cctv missing Tiandy authorized dealer label`,
    );
  }

  const upsAr = getLocalizedServiceBySlug('ar', 'ups-power');
  const upsEn = getLocalizedServiceBySlug('en', 'ups-power');
  const upsDe = getLocalizedServiceBySlug('de', 'ups-power');
  const upsFr = getLocalizedServiceBySlug('fr', 'ups-power');
  const upsRu = getLocalizedServiceBySlug('ru', 'ups-power');
  const upsZh = getLocalizedServiceBySlug('zh', 'ups-power');
  const upsKo = getLocalizedServiceBySlug('ko', 'ups-power');
  const upsJa = getLocalizedServiceBySlug('ja', 'ups-power');
  assert.equal(upsAr?.title, 'حلول الطاقة وتركيب أجهزة UPS');
  assert.ok(upsEn?.title.includes('UPS'));
  assert.ok(upsDe?.title.includes('UPS'));
  assert.ok(upsFr?.title.includes('UPS'));
  assert.ok(upsRu?.title.includes('UPS'));
  assert.ok(upsZh?.title.includes('UPS'));
  assert.ok(upsKo?.title.includes('UPS'));
  assert.ok(upsJa?.title.includes('UPS'));

  const accAr = getLocalizedServiceBySlug('ar', 'mobile-accessories');
  const accEn = getLocalizedServiceBySlug('en', 'mobile-accessories');
  const accDe = getLocalizedServiceBySlug('de', 'mobile-accessories');
  const accFr = getLocalizedServiceBySlug('fr', 'mobile-accessories');
  const accRu = getLocalizedServiceBySlug('ru', 'mobile-accessories');
  const accZh = getLocalizedServiceBySlug('zh', 'mobile-accessories');
  const accKo = getLocalizedServiceBySlug('ko', 'mobile-accessories');
  const accJa = getLocalizedServiceBySlug('ja', 'mobile-accessories');
  assert.ok(accAr?.title.includes('إكسسوارات'));
  assert.ok(accEn?.title.includes('Accessories'));
  assert.ok(accDe?.title.includes('Zubehör'));
  assert.ok(accFr?.title.includes('Accessoires'));
  assert.ok(accRu?.title.toLowerCase().includes('аксессуары'));
  assert.ok(accZh?.title.includes('配件'));
  assert.ok(accKo?.title.includes('액세서리'));
  assert.ok(accJa?.title.includes('アクセサリー'));
});

test('both official phone numbers are present', () => {
  const displays = CONTACT_PHONES.map((p) => p.display);
  assert.deepEqual(displays, ['+201000512227', '+201005090026']);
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

test('form validation flags missing or invalid fields without bypassing and supports localized messages', () => {
  const emptyErrors = validateConsultationForm(
    { name: '', phone: '', service: '', message: '' },
    UI_COPY.en.contactSection.validation,
  );
  assert.equal(emptyErrors.name, UI_COPY.en.contactSection.validation.name);
  assert.equal(emptyErrors.phone, UI_COPY.en.contactSection.validation.phoneRequired);
  assert.equal(emptyErrors.service, UI_COPY.en.contactSection.validation.service);
  assert.equal(emptyErrors.message, UI_COPY.en.contactSection.validation.message);

  const validErrors = validateConsultationForm({
    name: 'أحمد محمود',
    phone: '01000512227',
    service: 'أنظمة كاميرات المراقبة (CCTV)',
    message: 'أرغب في معاينة فندق صغير في دهب لتركيب 8 كاميرات.',
  });
  assert.deepEqual(validErrors, {});
});

test('WhatsApp URL encodes localized messages properly for both numbers', () => {
  const messageAr = formatConsultationWhatsAppMessage(
    {
      name: 'كريم علي',
      phone: '٠١٠٠٠٥١٢٢٢٧',
      service: 'الشبكات والإنترنت',
      message: 'نحتاج تغطية واي فاي كاملة لمقهى في الممشى.',
    },
    'ar',
  );
  assert.ok(messageAr.includes('01000512227'));
  assert.ok(messageAr.includes('الشبكات والإنترنت'));

  const messageDe = formatConsultationWhatsAppMessage(
    {
      name: 'Max Weber',
      phone: '+4917612345678',
      service: 'Netzwerke & Internet (WLAN)',
      message: 'Hotel WLAN Abdeckung in Dahab.',
    },
    'de',
  );
  assert.ok(messageDe.includes('Leistung: Netzwerke & Internet (WLAN)'));

  const url = buildWhatsAppUrl(CONTACT_PHONES[0].international, messageAr);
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
  assert.ok(hotelServices.some((s) => s.slug === 'ups-power'));

  const related = getRelatedServices('cctv', 3);
  assert.equal(related.length, 3);
  assert.equal(related.some((s) => s.slug === 'cctv'), false);
});

test('portfolio projects catalog has 8 complete projects with multi-photo galleries across all 8 languages', () => {
  for (const loc of SUPPORTED_LOCALES) {
    assert.ok(PORTFOLIO_UI[loc.code].navLabel.length > 0);
    const projects = getLocalizedProjects(loc.code);
    assert.equal(projects.length, 8, `${loc.code} must have 8 portfolio projects`);

    for (const project of projects) {
      assert.ok(project.title.length > 5);
      assert.ok(project.photos.length >= 2, `${project.id} needs >= 2 gallery photos`);
      assert.ok(
        getServiceBySlug(project.serviceSlug),
        `${project.id} references invalid serviceSlug ${project.serviceSlug}`,
      );
      for (const photo of project.photos) {
        assert.ok(
          photo.src.startsWith('/src/assets/images/') ||
            photo.src.startsWith('/assets/aistudio/'),
        );
      }
    }

    const cctvProjects = filterProjectsByCategory(projects, 'cctv');
    assert.equal(cctvProjects.length, 2);
    assert.equal(filterProjectsByCategory(projects, 'all').length, 8);
  }
});

test('Google Maps profile and customer reviews are valid and filterable across all 8 languages', () => {
  assert.equal(COMPUMOB_MAPS_PROFILE.rating, 4.5);
  assert.ok(COMPUMOB_MAPS_PROFILE.totalReviews >= 38);
  assert.ok(COMPUMOB_MAPS_PROFILE.mapsPlaceUrl.includes('google.com/maps/place/Compu+Mob'));

  for (const loc of SUPPORTED_LOCALES) {
    assert.ok(GOOGLE_REVIEWS_UI[loc.code].heading.includes('4.5'));
    const reviews = getLocalizedGoogleReviews(loc.code);
    assert.equal(reviews.length, 6, `${loc.code} must have 6 customer reviews`);
    const installReviews = filterGoogleReviews(reviews, 'installations');
    const supportReviews = filterGoogleReviews(reviews, 'support');
    assert.equal(installReviews.length + supportReviews.length, reviews.length);
  }
});
