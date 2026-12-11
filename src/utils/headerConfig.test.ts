import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_HEADER_CONFIG,
  isSafeHeaderUrl,
  MAX_HEADER_NAV_ITEMS,
  moveHeaderNavItem,
  normalizeHeaderExternalUrl,
  sanitizeHeaderConfig,
  toggleHeaderNavItem,
  type HeaderNavItem,
} from './headerConfig';

test('sanitizeHeaderConfig returns clean defaults on null/undefined input', () => {
  const cfg = sanitizeHeaderConfig(null);
  assert.equal(cfg.configVersion, 1);
  assert.equal(cfg.visible, true);
  assert.equal(cfg.sticky, true);
  assert.equal(cfg.surfaceStyle, 'solid');
  assert.equal(cfg.heightPreset, 'standard');
  assert.equal(cfg.navItems.length, DEFAULT_HEADER_CONFIG.navItems.length);
  assert.deepEqual(
    cfg.navItems.filter((i) => i.enabled).map((i) => i.id),
    ['top', 'services', 'estimator', 'projects', 'location'],
  );
});

test('sanitizeHeaderConfig rejects invalid enums, unsafe URLs, and caps navItems', () => {
  const manyItems: HeaderNavItem[] = Array.from({ length: 15 }, (_, idx) => ({
    id: `custom-${idx}`,
    targetType: idx === 0 ? 'external' : 'section',
    targetValue: idx === 0 ? 'javascript:alert(1)' : 'services',
    labelAr: `رابط ${idx}`,
    labelEn: `Link ${idx}`,
    enabled: true,
    openInNewTab: true,
  }));

  const cfg = sanitizeHeaderConfig({
    surfaceStyle: 'neon-invalid' as never,
    heightPreset: 'giant' as never,
    navAlignment: 'weird' as never,
    ctaStyle: 'blink' as never,
    ctaLabelAr: 'x'.repeat(200),
    navItems: manyItems,
  });

  assert.equal(cfg.surfaceStyle, 'solid');
  assert.equal(cfg.heightPreset, 'standard');
  assert.equal(cfg.navAlignment, 'center');
  assert.equal(cfg.ctaStyle, 'solid');
  assert.equal(cfg.ctaLabelAr.length, 50);
  assert.equal(cfg.navItems.length, MAX_HEADER_NAV_ITEMS);
  assert.equal(cfg.navItems[0].targetValue, ''); // javascript: stripped
});

test('isSafeHeaderUrl and normalizeHeaderExternalUrl allow safe schemes and reject dangerous ones', () => {
  assert.equal(isSafeHeaderUrl('https://compumob.com'), true);
  assert.equal(isSafeHeaderUrl('compumob.com/shop'), true);
  assert.equal(isSafeHeaderUrl('tel:01000512227'), true);
  assert.equal(isSafeHeaderUrl('mailto:info@compumob.com'), true);
  assert.equal(isSafeHeaderUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHeaderUrl('data:text/html,<h1>x</h1>'), false);
  assert.equal(
    normalizeHeaderExternalUrl('compumob.com/offers'),
    'https://compumob.com/offers',
  );
  assert.equal(normalizeHeaderExternalUrl('javascript:void(0)'), '');
});

test('moveHeaderNavItem and toggleHeaderNavItem preserve immutability and ordering invariants', () => {
  const initial = DEFAULT_HEADER_CONFIG.navItems;
  const movedUp = moveHeaderNavItem(initial, 'estimator', 'up');
  assert.equal(movedUp[1].id, 'estimator');
  assert.equal(movedUp[2].id, 'services');
  // Original array unchanged
  assert.equal(initial[1].id, 'services');

  // Boundary clamp (cannot move first item up)
  const clamped = moveHeaderNavItem(initial, 'top', 'up');
  assert.equal(clamped[0].id, 'top');

  // Toggle visibility
  const toggled = toggleHeaderNavItem(initial, 'connect');
  const connectItem = toggled.find((i) => i.id === 'connect');
  assert.equal(connectItem?.enabled, true);
});
