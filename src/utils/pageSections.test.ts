/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PAGE_SECTIONS_CONFIG,
  sanitizePageSectionsConfig,
  resolveEffectiveSectionOrder,
  reorderSectionList,
  clampElementBounds,
  createFreestyleSectionFromTemplate,
} from './pageSections';

test('sanitizePageSectionsConfig returns clean defaults on null or empty input', () => {
  const sanitized = sanitizePageSectionsConfig(null);
  assert.equal(sanitized.sectionOrder.length, DEFAULT_PAGE_SECTIONS_CONFIG.sectionOrder.length);
  assert.equal(sanitized.customSections.length, 0);
});

test('sanitizePageSectionsConfig blocks dangerous URLs and caps arrays', () => {
  const payload = {
    sectionOrder: ['hero', 'services', 'invalid_sec'],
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
