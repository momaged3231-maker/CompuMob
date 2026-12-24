import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { OptimizedImage } from './OptimizedImage';
import { PRECISION_EASE } from './MotionPrimitives';

interface ServiceGalleryProps {
  slug: string;
  images: string[];
  captions: string[];
  eyebrow: string;
  heading: string;
  hint: string;
  prevLabel: string;
  nextLabel: string;
  isRtl: boolean;
  testId?: string;
}

export function ServiceGallery({
  slug,
  images,
  captions,
  eyebrow,
  heading,
  hint,
  prevLabel,
  nextLabel,
  isRtl,
  testId,
}: ServiceGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSources, setFailedSources] = useState<string[]>([]);
  const dragStartX = useRef<number | null>(null);

  const visibleImages = images.filter((src) => !failedSources.includes(src));
  const total = visibleImages.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [slug, images.join('|')]);

  useEffect(() => {
    if (activeIndex >= total && total > 0) setActiveIndex(0);
  }, [activeIndex, total]);

  if (total === 0) {
    return (
      <div
        data-testid={testId}
        className="aspect-[16/10] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center gap-2 text-slate-400"
      >
        <ImageOff className="w-7 h-7" aria-hidden="true" />
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, total - 1);
  const activeSrc = visibleImages[safeIndex] ?? '';
  const activeCaption = captions[safeIndex] ?? captions[0] ?? '';
  const ForwardArrow = isRtl ? ChevronLeft : ChevronRight;
  const BackArrow = isRtl ? ChevronRight : ChevronLeft;

  const goTo = (next: number) => {
    setActiveIndex((next + total) % total);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = event.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) < 45) return;
    // Physical drag direction is independent of text direction.
    goTo(delta < 0 ? safeIndex + 1 : safeIndex - 1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(safeIndex + (isRtl ? -1 : 1));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(safeIndex + (isRtl ? 1 : -1));
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={heading}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="space-y-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052cc] rounded-xl"
    >
      <div className="space-y-2">
        <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
          {eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
          {heading}
        </h2>
      </div>

      <div
        className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSrc}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: PRECISION_EASE }}
            className="absolute inset-0"
          >
            <OptimizedImage
              key={activeSrc}
              src={activeSrc}
              alt={`${heading} ${safeIndex + 1}`}
              width={960}
              height={600}
              sizes="(max-width: 1024px) 94vw, 900px"
              wrapperClassName="absolute inset-0"
              className="w-full h-full object-cover"
              onFatalError={() =>
                setFailedSources((prev) =>
                  prev.includes(activeSrc) ? prev : [...prev, activeSrc],
                )
              }
            />
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              aria-label={prevLabel}
              className="absolute start-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <BackArrow className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              aria-label={nextLabel}
              className="absolute end-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ForwardArrow className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {activeCaption && (
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
          {activeCaption}
        </p>
      )}

      <div className="flex items-center justify-between gap-4">
        {total > 1 ? (
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {visibleImages.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${nextLabel} ${idx + 1}`}
                aria-current={idx === safeIndex ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === safeIndex
                    ? 'w-7 bg-[#0052cc] dark:bg-blue-400'
                    : 'w-2.5 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        ) : (
          <span />
        )}
        <span
          dir="ltr"
          className="text-xs font-bold tabular-nums text-slate-500 dark:text-slate-400 shrink-0"
        >
          {safeIndex + 1} / {total}
        </span>
      </div>

      {total > 1 && (
        <p className="text-[11px] text-slate-400 dark:text-slate-500 text-center">
          {hint}
        </p>
      )}
    </div>
  );
}
