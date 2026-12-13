import assert from 'node:assert/strict';
import test from 'node:test';
import {
  filterAccessoryCategories,
  getLocalizedMobileAccessories,
  getPhotoForAccessoryCategory,
  MOBILE_ACCESSORIES_CONTENT,
  SHOP_ACCESSORY_PHOTOS,
} from '../data/mobileAccessories';
import { SUPPORTED_LOCALES } from '../i18n/types';
import {
  ALL_HOME_SECTIONS,
  DEFAULT_SITE_LAYOUT,
  sanitizeSiteLayoutConfig,
} from './cmsValidation';
import { ALLOWED_HEADER_SECTIONS } from './headerConfig';

test('mobileAccessories is registered after services and hidden from home page by default', () => {
  const servicesIdx = ALL_HOME_SECTIONS.indexOf('services');
  const accessoriesIdx = ALL_HOME_SECTIONS.indexOf('mobileAccessories');
  assert.ok(servicesIdx >= 0);
  assert.equal(accessoriesIdx, servicesIdx + 1);
  assert.equal(DEFAULT_SITE_LAYOUT.hiddenSections.includes('mobileAccessories'), true);
  assert.equal(ALLOWED_HEADER_SECTIONS.includes('mobile-accessories'), true);
});

test('sanitizeSiteLayoutConfig inserts mobileAccessories right after services for legacy configs', () => {
  const legacyOrder = [
    'hero',
    'services',
    'estimator',
    'portfolio',
    'reviews',
    'location',
    'contact',
  ] as typeof ALL_HOME_SECTIONS;

  const clean = sanitizeSiteLayoutConfig({ sectionOrder: legacyOrder });
  assert.equal(clean.sectionOrder.includes('mobileAccessories'), true);
  assert.equal(
    clean.sectionOrder.indexOf('mobileAccessories'),
    clean.sectionOrder.indexOf('services') + 1,
  );
});

test('all 5 locales define complete Mobile Accessories copy and all 3 real shop photos', () => {
  const expectedPhotos = Object.values(SHOP_ACCESSORY_PHOTOS);
  assert.equal(expectedPhotos.length, 3);

  for (const loc of SUPPORTED_LOCALES) {
    const content = getLocalizedMobileAccessories(loc.code);
    assert.ok(content.title.length > 10, `Missing title for ${loc.code}`);
    assert.equal(content.categories.length, 4, `Expected 4 categories for ${loc.code}`);
    assert.equal(content.gallery.length, 3, `Expected 3 real shop photos for ${loc.code}`);
    assert.equal(content.trustPoints.length, 3, `Expected 3 trust points for ${loc.code}`);

    const srcs = content.gallery.map((g) => g.src);
    for (const photoPath of expectedPhotos) {
      assert.equal(
        srcs.includes(photoPath),
        true,
        `Expected real shop photo ${photoPath} in locale ${loc.code}`,
      );
    }
  }
  assert.equal(Object.keys(MOBILE_ACCESSORIES_CONTENT).length, 5);
});

test('filterAccessoryCategories filters accurately and returns all for "all"', () => {
  const ar = getLocalizedMobileAccessories('ar');
  assert.equal(filterAccessoryCategories(ar.categories, 'all').length, 4);

  const chargingOnly = filterAccessoryCategories(ar.categories, 'charging');
  assert.equal(chargingOnly.length, 1);
  assert.equal(chargingOnly[0].id, 'charging');

  const creatorOnly = filterAccessoryCategories(ar.categories, 'creator');
  assert.equal(creatorOnly.length, 1);
  assert.equal(creatorOnly[0].id, 'creator');
});

test('getPhotoForAccessoryCategory maps all 4 accessory categories inside the section to real shop photos', () => {
  const ar = getLocalizedMobileAccessories('ar');
  for (const cat of ar.categories) {
    const mapped = getPhotoForAccessoryCategory(cat.id, ar.gallery);
    assert.ok(mapped.photo.src.startsWith('/assets/accessories/'));
    assert.ok(mapped.index >= 0 && mapped.index < ar.gallery.length);
    assert.ok(mapped.objectPosition.startsWith('object-'));
  }
});
