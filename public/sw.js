const MEDIA_CACHE = 'compumob-media-v2';
const FONT_CACHE = 'compumob-fonts-v2';
const MAX_MEDIA_ENTRIES = 90;

const IMAGE_EXT_RE = /\.(?:webp|jpe?g|png|svg|avif|ico)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== MEDIA_CACHE && key !== FONT_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function pruneCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  const excess = keys.length - maxEntries;
  await Promise.all(keys.slice(0, excess).map((req) => cache.delete(req)));
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // 1) Cache-First for Google Fonts stylesheets & font binaries
  if (
    url.origin === 'https://fonts.googleapis.com' ||
    url.origin === 'https://fonts.gstatic.com'
  ) {
    event.respondWith(
      caches.open(FONT_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const fresh = await fetch(req);
        if (fresh && (fresh.ok || fresh.type === 'opaque')) {
          cache.put(req, fresh.clone());
        }
        return fresh;
      }),
    );
    return;
  }

  // 2) Cache-First + Background Revalidate for local camera, service & logo images
  const isSameOrigin = url.origin === self.location.origin;
  const isImageAsset =
    isSameOrigin &&
    (url.pathname.startsWith('/src/assets/images/') ||
      url.pathname.startsWith('/assets/') ||
      url.pathname.startsWith('/uploads/')) &&
    IMAGE_EXT_RE.test(url.pathname);

  if (!isImageAsset) return;

  event.respondWith(
    caches.open(MEDIA_CACHE).then(async (cache) => {
      const cached = await cache.match(req);
      if (cached) {
        return cached;
      }
      const networkResponse = await fetch(req);
      if (networkResponse && networkResponse.ok) {
        cache.put(req, networkResponse.clone());
        void pruneCache(MEDIA_CACHE, MAX_MEDIA_ENTRIES);
      }
      return networkResponse;
    }),
  );
});
