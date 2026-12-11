import assert from 'node:assert/strict';
import test from 'node:test';
import { getResponsiveImageProps } from './imageOptimization';

test('getResponsiveImageProps generates 520w/1024w srcSet and jpg fallback for local WebP images', () => {
  const result = getResponsiveImageProps(
    '/src/assets/images/hero_tiandy_dahab_1797013528406.webp',
    '(max-width: 1024px) 94vw, 560px',
  );

  assert.equal(
    result.src,
    '/src/assets/images/hero_tiandy_dahab_1797013528406.webp',
  );
  assert.equal(
    result.smallSrc,
    '/src/assets/images/hero_tiandy_dahab_1797013528406-sm.webp',
  );
  assert.equal(
    result.srcSet,
    '/src/assets/images/hero_tiandy_dahab_1797013528406-sm.webp 520w, /src/assets/images/hero_tiandy_dahab_1797013528406.webp 1024w',
  );
  assert.equal(result.sizes, '(max-width: 1024px) 94vw, 560px');
  assert.equal(
    result.jpgFallback,
    '/src/assets/images/hero_tiandy_dahab_1797013528406.jpg',
  );
});

test('getResponsiveImageProps normalizes -sm.webp input and leaves external/uploads URLs untouched', () => {
  const fromSmall = getResponsiveImageProps(
    '/src/assets/images/compumob_ups_power_1797015900318-sm.webp',
  );
  assert.equal(
    fromSmall.src,
    '/src/assets/images/compumob_ups_power_1797015900318.webp',
  );
  assert.ok(fromSmall.srcSet?.includes('520w'));

  const uploaded = getResponsiveImageProps('/uploads/1796849586327-abc.jpg');
  assert.equal(uploaded.src, '/uploads/1796849586327-abc.jpg');
  assert.equal(uploaded.srcSet, undefined);

  const remote = getResponsiveImageProps('https://cdn.example.com/cam.webp');
  assert.equal(remote.src, 'https://cdn.example.com/cam.webp');
  assert.equal(remote.srcSet, undefined);
});
