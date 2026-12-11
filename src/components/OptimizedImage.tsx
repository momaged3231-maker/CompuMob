import { useEffect, useMemo, useRef, useState } from 'react';
import { getResponsiveImageProps } from '../utils/imageOptimization';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
  fallbackSrc?: string;
  onFatalError?: () => void;
}

/**
 * Progressive, viewport-aware image component:
 * - Serves responsive 520w/1024w WebP `srcSet` automatically for local assets
 * - Uses IntersectionObserver (`rootMargin: 280px`) + native `loading="lazy"` for off-screen images
 * - Displays a subtle shimmer placeholder until decoded, then fades in smoothly (compositor-only)
 * - Resilient automatic fallback chain (.webp -> .jpg -> optional fallbackSrc)
 */
export function OptimizedImage({
  src,
  alt,
  width = 800,
  height = 500,
  sizes,
  className = '',
  wrapperClassName = '',
  priority = false,
  fallbackSrc,
  onFatalError,
}: OptimizedImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [shouldLoad, setShouldLoad] = useState<boolean>(priority);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [fallbackStep, setFallbackStep] = useState<number>(0);

  const responsive = useMemo(
    () => getResponsiveImageProps(src, sizes),
    [src, sizes],
  );

  // Reset state if src changes
  useEffect(() => {
    setLoaded(false);
    setFallbackStep(0);
    if (priority) {
      setShouldLoad(true);
    }
  }, [src, priority]);

  // IntersectionObserver for genuine deferred loading with generous pre-scroll margin
  useEffect(() => {
    if (priority || shouldLoad) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '280px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [priority, shouldLoad]);

  // Handle cached images that are already complete on mount
  useEffect(() => {
    if (shouldLoad && imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [shouldLoad, src]);

  const activeSrc =
    fallbackStep === 0
      ? responsive.src
      : fallbackStep === 1 && responsive.jpgFallback
        ? responsive.jpgFallback
        : fallbackSrc || responsive.src;

  const activeSrcSet = fallbackStep === 0 ? responsive.srcSet : undefined;

  const handleError = () => {
    if (fallbackStep === 0 && responsive.jpgFallback) {
      setFallbackStep(1);
      return;
    }
    if (fallbackStep < 2 && fallbackSrc && fallbackSrc !== activeSrc) {
      setFallbackStep(2);
      return;
    }
    setLoaded(true);
    onFatalError?.();
  };

  const wrapperPosition = wrapperClassName.includes('absolute')
    ? ''
    : 'relative';

  return (
    <div
      ref={containerRef}
      className={`${wrapperPosition} w-full h-full overflow-hidden ${wrapperClassName}`.trim()}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-200/75 dark:bg-slate-800/80 animate-pulse"
        />
      )}
      {shouldLoad && (
        <img
          ref={imgRef}
          src={activeSrc}
          srcSet={activeSrcSet}
          sizes={activeSrcSet ? responsive.sizes : undefined}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'low'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`${className} transition-[opacity,transform] duration-500 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`.trim()}
        />
      )}
    </div>
  );
}
