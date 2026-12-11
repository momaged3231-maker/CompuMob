import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clearCachedPublicCms,
  PUBLIC_CMS_MAX_AGE_MS,
  readCachedPublicCms,
  writeCachedPublicCms,
  type StorageLike,
} from './cmsCache';
import { DEFAULT_SITE_LAYOUT } from './cmsValidation';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

test('writeCachedPublicCms and readCachedPublicCms round-trip fresh layout and expire stale data', () => {
  const store = createMemoryStorage();
  const baseTime = 1_700_000_000_000;

  writeCachedPublicCms(
    {
      layout: {
        ...DEFAULT_SITE_LAYOUT,
        bgPattern: 'topographic',
        bgOverlay: 'aurora',
      },
      projects: [],
      articles: [],
    },
    store,
    baseTime,
  );

  const fresh = readCachedPublicCms(store, baseTime + 5000);
  assert.ok(fresh);
  assert.equal(fresh?.layout.bgPattern, 'topographic');
  assert.equal(fresh?.layout.bgOverlay, 'aurora');

  const expired = readCachedPublicCms(
    store,
    baseTime + PUBLIC_CMS_MAX_AGE_MS + 1000,
  );
  assert.equal(expired, null);

  clearCachedPublicCms(store);
  assert.equal(readCachedPublicCms(store, baseTime + 1000), null);
});
