import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react';
import { ArrowUp } from 'lucide-react';

/**
 * Precision engineering easing curve (expo-out deceleration):
 * fast, decisive onset that settles crisply with zero rubbery bounce.
 */
export const PRECISION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.04 as const,
  margin: '0px',
};

let lastTouchTimestamp = 0;
if (typeof window !== 'undefined') {
  window.addEventListener(
    'touchstart',
    () => {
      lastTouchTimestamp = Date.now();
    },
    { passive: true, capture: true },
  );
}

function isTouchEventLike(e: { pointerType?: string }): boolean {
  if (e.pointerType === 'touch') {
    lastTouchTimestamp = Date.now();
    return true;
  }
  if (!e.pointerType && Date.now() - lastTouchTimestamp < 750) {
    return true;
  }
  return false;
}

/**
 * Ambient cursor-following optical spotlight field.
 * Uses motion values + high-frequency 120Hz springs and direct DOM opacity updates
 * (zero React re-renders on pointermove) across all pages & devices with a mouse/trackpad.
 */
export function CursorGlowField() {
  const orbRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const x = useSpring(rawX, { stiffness: 460, damping: 32, mass: 0.18 });
  const y = useSpring(rawY, { stiffness: 460, damping: 32, mass: 0.18 });

  useEffect(() => {
    const showAt = (clientX: number, clientY: number) => {
      rawX.set(clientX);
      rawY.set(clientY);
      if (orbRef.current) {
        orbRef.current.style.opacity = '1';
      }
    };

    const hide = () => {
      if (orbRef.current) {
        orbRef.current.style.opacity = '0';
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isTouchEventLike(e)) {
        hide();
        return;
      }
      showAt(e.clientX, e.clientY);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (Date.now() - lastTouchTimestamp < 750) return;
      showAt(e.clientX, e.clientY);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('pointerleave', hide);
    document.addEventListener('mouseleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerleave', hide);
      document.removeEventListener('mouseleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, [rawX, rawY]);

  return (
    <motion.div
      ref={orbRef}
      aria-hidden="true"
      data-testid="cursor-glow-field"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
        opacity: 0,
      }}
      className="pointer-events-none fixed top-0 left-0 z-30 w-[360px] h-[360px] rounded-full cursor-ambient-orb transition-opacity duration-200 will-change-transform"
    />
  );
}

/**
 * Interactive 3D perspective tilt + specular glare stage for hero imagery,
 * paired with continuous scroll-linked vertical parallax.
 */
interface InteractiveTiltStageProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  parallaxOffset?: number;
}

export function InteractiveTiltStage({
  children,
  className = '',
  maxTilt = 7.5,
  parallaxOffset = 26,
}: InteractiveTiltStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const scrollY = useTransform(
    scrollYProgress,
    [0, 1],
    [-parallaxOffset, parallaxOffset],
  );
  const scrollScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.985, 1, 1.02]);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 360, damping: 26, mass: 0.25 });
  const rotateY = useSpring(rawRotateY, { stiffness: 360, damping: 26, mass: 0.25 });

  const applyTilt = useCallback(
    (clientX: number, clientY: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
      rawRotateX.set((0.5 - py) * maxTilt * 2);
      rawRotateY.set((px - 0.5) * maxTilt * 2);
      containerRef.current.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      containerRef.current.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    },
    [maxTilt, rawRotateX, rawRotateY],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isTouchEventLike(e)) return;
      applyTilt(e.clientX, e.clientY);
    },
    [applyTilt],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (Date.now() - lastTouchTimestamp < 750) return;
      applyTilt(e.clientX, e.clientY);
    },
    [applyTilt],
  );

  const handlePointerLeave = useCallback(() => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }, [rawRotateX, rawRotateY]);

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onMouseMove={handleMouseMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      data-testid="interactive-tilt-stage"
      style={{ perspective: 1100 }}
      className={`group/tilt relative ${className}`.trim()}
    >
      <motion.div
        style={{
          y: scrollY,
          scale: scrollScale,
          rotateX,
          rotateY,
        }}
        className="relative will-change-transform"
      >
        {children}
        {/* Dynamic cursor-tracking optical glass glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-300 tilt-glare-layer"
        />
      </motion.div>
    </div>
  );
}

/**
 * Cursor-reactive spotlight + micro-3D spring tilt card.
 * Updates tilt via 120Hz Motion springs and spotlight coordinates via CSS custom properties
 * (zero React state re-renders during pointer movement).
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'li';
  testId?: string;
  enableTilt?: boolean;
  maxTilt?: number;
}

export function SpotlightCard({
  children,
  className = '',
  as = 'article',
  testId,
  enableTilt = true,
  maxTilt = 6.5,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 420, damping: 28, mass: 0.22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 420, damping: 28, mass: 0.22 });

  const updateSpotlight = useCallback(
    (clientX: number, clientY: number) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      el.style.setProperty('--mx', `${x.toFixed(1)}px`);
      el.style.setProperty('--my', `${y.toFixed(1)}px`);
      el.setAttribute('data-spotlight-active', 'true');
      if (enableTilt) {
        const px = Math.min(1, Math.max(0, x / rect.width));
        const py = Math.min(1, Math.max(0, y / rect.height));
        rawRotateX.set((0.5 - py) * maxTilt * 2);
        rawRotateY.set((px - 0.5) * maxTilt * 2);
      }
    },
    [enableTilt, maxTilt, rawRotateX, rawRotateY],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (isTouchEventLike(e)) return;
      updateSpotlight(e.clientX, e.clientY);
    },
    [updateSpotlight],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (Date.now() - lastTouchTimestamp < 750) return;
      updateSpotlight(e.clientX, e.clientY);
    },
    [updateSpotlight],
  );

  const handlePointerLeave = useCallback(() => {
    const el = cardRef.current;
    if (el) {
      el.removeAttribute('data-spotlight-active');
    }
    if (enableTilt) {
      rawRotateX.set(0);
      rawRotateY.set(0);
    }
  }, [enableTilt, rawRotateX, rawRotateY]);

  const Component =
    as === 'li' ? motion.li : as === 'div' ? motion.div : motion.article;

  return (
    <Component
      ref={cardRef as never}
      data-testid={testId}
      variants={staggerItemVariants}
      style={
        enableTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
          : undefined
      }
      onPointerMove={handlePointerMove}
      onMouseMove={handleMouseMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className={`spotlight-card ${
        enableTilt ? 'spotlight-card-tilt' : ''
      } relative will-change-transform ${className}`.trim()}
    >
      {children}
      <span aria-hidden="true" className="spotlight-card-glow" />
    </Component>
  );
}

/**
 * Tactile magnetic button wrapper — pulls subtly toward the pointer on hover
 * and snaps cleanly back on release.
 */
interface MagneticWrapProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrap({
  children,
  className = '',
  strength = 7,
}: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 420, damping: 24, mass: 0.22 });
  const y = useSpring(rawY, { stiffness: 420, damping: 24, mass: 0.22 });

  const applyPull = useCallback(
    (clientX: number, clientY: number) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dx = ((clientX - rect.left) / rect.width - 0.5) * 2;
      const dy = ((clientY - rect.top) / rect.height - 0.5) * 2;
      rawX.set(dx * strength);
      rawY.set(dy * strength);
    },
    [rawX, rawY, strength],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isTouchEventLike(e)) return;
      applyPull(e.clientX, e.clientY);
    },
    [applyPull],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (Date.now() - lastTouchTimestamp < 750) return;
      applyPull(e.clientX, e.clientY);
    },
    [applyPull],
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      whileTap={{ scale: 0.97 }}
      onPointerMove={handlePointerMove}
      onMouseMove={handleMouseMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className={`inline-flex ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

interface ScrollProgressBarProps {
  isRtl: boolean;
}

/**
 * Razor-thin scroll-depth rail anchored to the sticky header with luminous finish.
 * Automatically respects RTL (Arabic) and LTR reading directions.
 */
export function ScrollProgressBar({ isRtl }: ScrollProgressBarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      style={{
        scaleX,
        transformOrigin: isRtl ? '100% 50%' : '0% 50%',
      }}
      className="h-[2.5px] w-full bg-gradient-to-r from-[#0052cc] via-blue-500 to-sky-400 shadow-[0_0_10px_rgba(37,99,235,0.45)] pointer-events-none"
    />
  );
}

/**
 * Floating scroll-progress ring button that appears once the visitor scrolls
 * past the hero, showing exact page depth and jumping smoothly back to top.
 */
interface ScrollToTopRingProps {
  isRtl: boolean;
  label: string;
}

export function ScrollToTopRing({ isRtl, label }: ScrollToTopRingProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = useTransform(
    smoothProgress,
    [0, 1],
    [circumference, 0],
  );

  return (
    <motion.button
      type="button"
      data-testid="scroll-to-top-ring"
      aria-label={label}
      title={label}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      initial={false}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0, pointerEvents: 'auto' as const }
          : { opacity: 0, scale: 0.85, y: 16, pointerEvents: 'none' as const }
      }
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.24, ease: PRECISION_EASE }}
      className={`fixed bottom-5 ${
        isRtl ? 'right-5' : 'left-5'
      } z-40 w-12 h-12 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 shadow-lg shadow-slate-900/10 dark:shadow-black/40 flex items-center justify-center text-[#0052cc] dark:text-blue-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600`}
    >
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        className="absolute inset-0 m-auto -rotate-90 pointer-events-none"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="2"
        />
        <motion.circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset }}
        />
      </svg>
      <ArrowUp className="w-4 h-4 relative z-10" aria-hidden="true" />
    </motion.button>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

/**
 * Disciplined vertical reveal with subtle depth scale triggered once when entering viewport.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 28,
  duration = 0.62,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration,
        delay,
        ease: PRECISION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: (staggerDelay: number = 0.07) => ({
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.05,
    },
  }),
};

const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.58,
      ease: PRECISION_EASE,
    },
  },
};

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  testId?: string;
  as?: 'div' | 'ol' | 'ul';
}

/**
 * Orchestrated staggered scroll container for grids, timelines, and proof lists.
 */
export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.07,
  testId,
  as = 'div',
}: StaggerGridProps) {
  const Component =
    as === 'ol' ? motion.ol : as === 'ul' ? motion.ul : motion.div;

  return (
    <Component
      data-testid={testId}
      variants={staggerContainerVariants}
      custom={staggerDelay}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </Component>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
  testId?: string;
}

export function StaggerItem({
  children,
  className,
  as = 'div',
  testId,
}: StaggerItemProps) {
  const Component =
    as === 'li' ? motion.li : as === 'article' ? motion.article : motion.div;

  return (
    <Component
      data-testid={testId}
      variants={staggerItemVariants}
      className={className}
    >
      {children}
    </Component>
  );
}

interface ScrollParallaxFrameProps {
  children: ReactNode;
  className?: string;
}

/**
 * Subtle, restrained GPU-only vertical parallax for editorial media frames.
 */
export function ScrollParallaxFrame({
  children,
  className,
}: ScrollParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div ref={ref} className={`relative ${className ?? ''}`.trim()}>
      <motion.div style={{ y }} className="w-full h-full will-change-transform">
        <motion.div
          initial={{ opacity: 0, scale: 0.975 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: PRECISION_EASE }}
          className="w-full h-full"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

interface ProgressHairlineProps {
  isRtl?: boolean;
  className?: string;
}

/**
 * Architectural horizontal rule that draws itself smoothly into view on scroll.
 */
export function AnimatedHairline({ isRtl = false, className }: ProgressHairlineProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.7, ease: PRECISION_EASE }}
      style={{ transformOrigin: isRtl ? '100% 50%' : '0% 50%' }}
      className={className}
    />
  );
}

/**
 * Calm motion tokens inspired by affectUI:
 * standard expo-out curve for movement, pop curve strictly for small feedback,
 * short snappy duration tiers (<= 420ms), and 30–60ms list stagger.
 */
export const MOTION_TOKENS = {
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  popEase: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
  duration: {
    instant: 0.12,
    quick: 0.16,
    standard: 0.22,
    calm: 0.32,
    slow: 0.42,
  },
  stagger: 0.04,
} as const;

interface CalmRiseProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Subtle 4px rise + fade entrance (falls back to opacity-only under reduced motion).
 */
export function CalmRise({ children, className, delay = 0 }: CalmRiseProps) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{
        duration: prefersReduced
          ? MOTION_TOKENS.duration.quick
          : MOTION_TOKENS.duration.calm,
        delay,
        ease: MOTION_TOKENS.ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface BlurSwapProps {
  swapKey: string;
  children: ReactNode;
  className?: string;
}

/**
 * Crisp label/status swap with subtle vertical shift and blur.
 * Automatically simplifies to a plain fade when prefers-reduced-motion is active.
 */
export function BlurSwap({ swapKey, children, className }: BlurSwapProps) {
  const prefersReduced = useReducedMotion();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={swapKey}
        initial={
          prefersReduced
            ? { opacity: 0 }
            : { opacity: 0, y: 3, filter: 'blur(3px)' }
        }
        animate={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 1, y: 0, filter: 'blur(0px)' }
        }
        exit={
          prefersReduced
            ? { opacity: 0 }
            : { opacity: 0, y: -3, filter: 'blur(3px)' }
        }
        transition={{
          duration: prefersReduced
            ? MOTION_TOKENS.duration.instant
            : MOTION_TOKENS.duration.standard,
          ease: MOTION_TOKENS.ease,
        }}
        className={className ?? 'inline-flex items-center justify-center'}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}
