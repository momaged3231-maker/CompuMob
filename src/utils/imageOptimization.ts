export interface ResponsiveImageConfig {
  src: string;
  srcSet?: string;
  sizes?: string;
  smallSrc?: string;
  jpgFallback?: string;
}

const LOCAL_WEBP_RE = /^(\/src\/assets\/images\/.+?)(?:-sm)?\.webp$/;

/**
 * Generates responsive `srcSet` and fallback URLs for local optimized WebP assets
 * (camera, service, hero, and portfolio images) while leaving external/uploaded URLs untouched.
 */
export function getResponsiveImageProps(
  src: string,
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 420px',
): ResponsiveImageConfig {
  const trimmed = src.trim();
  const match = trimmed.match(LOCAL_WEBP_RE);
  if (!match) {
    return { src: trimmed };
  }

  const base = match[1];
  const smallSrc = `${base}-sm.webp`;
  const fullSrc = `${base}.webp`;
  const jpgFallback = `${base}.jpg`;

  return {
    src: fullSrc,
    smallSrc,
    srcSet: `${smallSrc} 520w, ${fullSrc} 1024w`,
    sizes,
    jpgFallback,
  };
}

const prefetchedUrls = new Set<string>();

/**
 * Silently warms a high-resolution image in the browser & Service Worker cache
 * (for example when hovering a service card before opening its detail page).
 */
export function prefetchImage(src: string | undefined): void {
  if (typeof window === 'undefined' || !src) return;
  const trimmed = src.trim();
  if (!trimmed || prefetchedUrls.has(trimmed)) return;
  prefetchedUrls.add(trimmed);

  const run = () => {
    const img = new Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.src = trimmed;
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(run, { timeout: 1200 });
  } else {
    globalThis.setTimeout(run, 60);
  }
}
