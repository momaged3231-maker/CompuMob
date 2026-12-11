import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ALL_BG_OVERLAY_IDS,
  ALL_BG_PATTERN_IDS,
  BACKGROUND_PATTERNS,
  BG_CATEGORIES,
  BG_PRESET_COMBOS,
  getBackgroundPatternById,
  normalizeBgOverlay,
  pickRandomBackgroundMix,
} from './backgroundPatterns';

test('BACKGROUND_PATTERNS defines exactly 25 uniquely numbered and uniquely keyed styles', () => {
  assert.equal(BACKGROUND_PATTERNS.length, 25);

  const ids = new Set(BACKGROUND_PATTERNS.map((p) => p.id));
  assert.equal(ids.size, 25);

  const numbers = BACKGROUND_PATTERNS.map((p) => p.number);
  assert.deepEqual(
    numbers,
    Array.from({ length: 25 }, (_, i) => i + 1),
  );
});

test('Each of the 5 thematic categories has exactly 5 patterns', () => {
  const categoryIds = BG_CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id);
  assert.equal(categoryIds.length, 5);

  for (const catId of categoryIds) {
    const count = BACKGROUND_PATTERNS.filter((p) => p.category === catId).length;
    assert.equal(count, 5, `Category ${catId} should contain 5 patterns`);
  }
});

test('Legacy aliases and preset combos stay valid and distinct', () => {
  assert.equal(ALL_BG_PATTERN_IDS.includes('blueprint'), true);
  assert.equal(ALL_BG_PATTERN_IDS.includes('dots'), true);
  assert.equal(ALL_BG_PATTERN_IDS.includes('minimal'), true);
  assert.equal(ALL_BG_OVERLAY_IDS.includes('none'), true);

  const minimalDef = getBackgroundPatternById('minimal');
  assert.equal(minimalDef?.id, 'monochrome-depth');
  assert.equal(getBackgroundPatternById('none'), undefined);

  for (const combo of BG_PRESET_COMBOS) {
    assert.ok(getBackgroundPatternById(combo.bgPattern));
    assert.notEqual(combo.bgPattern, combo.bgOverlay);
  }
});

test('normalizeBgOverlay prevents duplicate layering and pickRandomBackgroundMix returns valid distinct mix', () => {
  assert.equal(normalizeBgOverlay('radar', 'radar'), 'none');
  assert.equal(normalizeBgOverlay('dots', 'spotlight'), 'spotlight');
  assert.equal(normalizeBgOverlay('dots', 'none'), 'none');

  const mix = pickRandomBackgroundMix('blueprint');
  assert.notEqual(mix.bgPattern, 'blueprint');
  assert.notEqual(mix.bgPattern, mix.bgOverlay);
  assert.ok(getBackgroundPatternById(mix.bgPattern));
});
