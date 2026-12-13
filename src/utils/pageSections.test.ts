/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_HOME_SECTIONS, type HomeSectionId } from './cmsValidation';
import {
  DEFAULT_BUILTIN_OVERRIDE,
  DEFAULT_HERO_SLIDER_INTERVAL_SEC,
  DEFAULT_HERO_SLIDES,
  DEFAULT_PAGE_SECTIONS_CONFIG,
  sanitizeBuiltInOverride,
  sanitizePageSectionsConfig,
  resolveEffectiveSectionOrder,
  resolveEffectiveHiddenSections,
  resolveHeroSlidesConfig,
  syncLayoutIntoPageSections,
  extractBuiltInOrderAndHidden,
  reorderSectionList,
  clampElementBounds,
  clampHeroSliderInterval,
  createFreestyleSectionFromTemplate,
  getNextHeroSlideIndex,
} from './pageSections';

test('sanitizePageSectionsConfig returns empty sectionOrder on null so layoutConfig remains active', () => {
  const sanitized = sanitizePageSectionsConfig(null);
  assert.deepEqual(sanitized.sectionOrder, []);
  assert.deepEqual(sanitized.hiddenSections, []);
  assert.equal(sanitized.customSections.length, 0);
});

test('resolveEffectiveSectionOrder and resolveEffectiveHiddenSections defer to layoutConfig when sections studio is untouched', () => {
  const customLayoutOrder: HomeSectionId[] = [
    'hero',
    'estimator',
    'services',
    ...ALL_HOME_SECTIONS.filter(
      (id) => id !== 'hero' && id !== 'estimator' && id !== 'services',
    ),
  ];
  const customLayoutHidden: HomeSectionId[] = ['faq', 'articles'];

  const order = resolveEffectiveSectionOrder(
    DEFAULT_PAGE_SECTIONS_CONFIG,
    customLayoutOrder,
  );
  const hidden = resolveEffectiveHiddenSections(
    DEFAULT_PAGE_SECTIONS_CONFIG,
    customLayoutHidden,
  );

  assert.equal(order[1], 'estimator');
  assert.equal(order[2], 'services');
  assert.deepEqual(hidden, ['faq', 'articles']);
});

test('syncLayoutIntoPageSections updates built-in order & hidden sections while preserving custom Freestyle sections', () => {
  const promo = createFreestyleSectionFromTemplate('promo-banner');
  const existingSections = sanitizePageSectionsConfig({
    sectionOrder: ['hero', promo.id, 'services', 'estimator'],
    hiddenSections: [promo.id, 'reviews'],
    customSections: [promo],
  });

  const newLayoutOrder: HomeSectionId[] = [
    'hero',
    'estimator',
    'services',
    ...ALL_HOME_SECTIONS.filter(
      (id) => id !== 'hero' && id !== 'estimator' && id !== 'services',
    ),
  ];
  const newLayoutHidden: HomeSectionId[] = ['faq'];

  const synced = syncLayoutIntoPageSections(
    existingSections,
    newLayoutOrder,
    newLayoutHidden,
  );

  // Custom promo stays at index 1 while built-in estimator moves ahead of services
  assert.equal(synced.sectionOrder[0], 'hero');
  assert.equal(synced.sectionOrder[1], promo.id);
  assert.equal(synced.sectionOrder[2], 'estimator');
  assert.equal(synced.sectionOrder[3], 'services');

  // Built-in hidden becomes ['faq'] (reviews unhidden), custom hidden promo is preserved
  assert.equal(synced.hiddenSections.includes('faq'), true);
  assert.equal(synced.hiddenSections.includes(promo.id), true);
  assert.equal(synced.hiddenSections.includes('reviews'), false);
});

test('extractBuiltInOrderAndHidden syncs Sections Studio edits back to SiteLayoutConfig', () => {
  const promo = createFreestyleSectionFromTemplate('promo-banner');
  const sections = sanitizePageSectionsConfig({
    sectionOrder: ['hero', promo.id, 'contact', 'services'],
    hiddenSections: [promo.id, 'faq', 'hero'],
    customSections: [promo],
  });

  const extracted = extractBuiltInOrderAndHidden(
    sections,
    [...ALL_HOME_SECTIONS],
    [],
  );

  assert.equal(extracted.sectionOrder[0], 'hero');
  assert.equal(extracted.sectionOrder[1], 'contact');
  assert.equal(extracted.sectionOrder[2], 'services');
  assert.equal(extracted.sectionOrder.includes(promo.id as HomeSectionId), false);
  assert.deepEqual(extracted.hiddenSections, ['faq']);
});

test('sanitizePageSectionsConfig blocks dangerous URLs and caps arrays', () => {
  const payload = {
    sectionOrder: ['hero', 'services', 'invalid_sec'],
    hiddenSections: ['hero', 'faq', 'invalid_sec'],
    customSections: [
      {
        id: 'custom-test',
        name: 'Test',
        title: 'Test',
        elements: [
          {
            id: 'el-1',
            type: 'button',
            buttonHref: 'javascript:alert(1)',
          },
        ],
      },
    ],
  };
  const sanitized = sanitizePageSectionsConfig(payload);
  assert.equal(sanitized.sectionOrder[0], 'hero');
  assert.equal(sanitized.sectionOrder[1], 'services');
  assert.equal(sanitized.sectionOrder.includes('custom-test'), true);
  assert.deepEqual(sanitized.hiddenSections, ['faq']);
  assert.equal(sanitized.customSections.length, 1);
  assert.equal(sanitized.customSections[0].elements[0].buttonHref, '');
});

test('resolveEffectiveSectionOrder and reorderSectionList place custom freestyle sections cleanly', () => {
  const template = createFreestyleSectionFromTemplate('promo-banner');
  const config = {
    ...DEFAULT_PAGE_SECTIONS_CONFIG,
    customSections: [template],
    sectionOrder: ['hero', template.id, 'services'],
  };
  const order = resolveEffectiveSectionOrder(config, ['hero', 'services']);
  assert.equal(order.includes(template.id), true);

  const reordered = reorderSectionList(order, 1, 2);
  assert.equal(reordered[2], template.id);
});

test('clampElementBounds keeps dragged/resized elements inside 0..100% and respects snapStep', () => {
  const el = {
    id: 'e1',
    type: 'text' as const,
    x: 10,
    y: 10,
    w: 40,
    h: 20,
    zIndex: 1,
    rotation: 0,
    opacity: 100,
    textAr: 'Hi',
    textEn: 'Hi',
    imageUrl: '',
    imageFit: 'cover' as const,
    buttonHref: '',
    buttonTarget: 'none' as const,
    bgColor: 'transparent',
    textColor: 'auto',
    borderRadius: 'xl' as const,
    fontSize: 'md' as const,
    fontWeight: 'normal' as const,
    textAlign: 'start' as const,
    shadow: 'md' as const,
  };

  const clamped = clampElementBounds(el, 5, 5, 10, 10, false, true, 5);
  assert.equal(clamped.x % 5, 0);
  assert.equal(clamped.y % 5, 0);
});

test('resolveHeroSlidesConfig defaults to the 2 Compu Mob photos and 10-second rotation', () => {
  assert.equal(DEFAULT_HERO_SLIDES.length, 2);
  assert.equal(DEFAULT_HERO_SLIDER_INTERVAL_SEC, 10);

  const defaults = resolveHeroSlidesConfig(DEFAULT_BUILTIN_OVERRIDE);
  assert.deepEqual(defaults.slides, DEFAULT_HERO_SLIDES);
  assert.equal(defaults.intervalSec, 10);

  const legacySingle = resolveHeroSlidesConfig({
    ...DEFAULT_BUILTIN_OVERRIDE,
    imageUrl: 'https://example.com/custom-hero.jpg',
    heroSlides: [],
  });
  assert.deepEqual(legacySingle.slides, ['https://example.com/custom-hero.jpg']);

  const multiCustom = resolveHeroSlidesConfig({
    ...DEFAULT_BUILTIN_OVERRIDE,
    heroSlides: ['/assets/a.jpg', 'javascript:alert(1)', 'https://cdn.example.com/b.jpg'],
    heroSliderIntervalSec: 120,
  });
  assert.deepEqual(multiCustom.slides, ['/assets/a.jpg', 'https://cdn.example.com/b.jpg']);
  assert.equal(multiCustom.intervalSec, 60);
});

test('sanitizeBuiltInOverride and getNextHeroSlideIndex enforce safe bounds and wraparound', () => {
  const clean = sanitizeBuiltInOverride({
    heroSlides: ['https://example.com/1.jpg', 'data:text/html,evil', '/assets/2.jpg'],
    heroSliderIntervalSec: 1,
  });
  assert.deepEqual(clean.heroSlides, ['https://example.com/1.jpg', '/assets/2.jpg']);
  assert.equal(clean.heroSliderIntervalSec, 3);
  assert.equal(clampHeroSliderInterval('not-a-number'), 10);

  assert.equal(getNextHeroSlideIndex(0, 2, 1), 1);
  assert.equal(getNextHeroSlideIndex(1, 2, 1), 0);
  assert.equal(getNextHeroSlideIndex(0, 2, -1), 1);
  assert.equal(getNextHeroSlideIndex(0, 1, 1), 0);
});
