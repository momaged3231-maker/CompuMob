import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useMotionValue,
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
  amount: 'some' as const,
  margin: '0px 0px -40px 0px',
};

function prefersFinePointer(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Ambient cursor-following optical spotlight field.
 * Uses motion values + springs (zero React re-renders on mousemove) and
 * automatically disables on touch screens and reduced-motion preferences.
 */
export function CursorGlowField() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const x = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!prefersFinePointer()) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      data-testid="cursor-glow-field"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      className="pointer-events-none fixed top-0 left-0 z-30 w-[520px] h-[520px] rounded-full cursor-ambient-orb will-change-transform"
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
  maxTilt = 7,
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
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const handleMouseMove = useCallback(
    (e: ReactMouseEvent<HTMLDivElement>) => {
      if (!prefersFinePointer() || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      rawRotateX.set((0.5 - py) * maxTilt * 2);
      rawRotateY.set((px - 0.5) * maxTilt * 2);
      containerRef.current.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      containerRef.current.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    },
    [maxTilt, rawRotateX, rawRotateY],
  );

  const handleMouseLeave = useCallback(() => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }, [rawRotateX, rawRotateY]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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
          transformStyle: 'preserve-3d',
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
 * Cursor-reactive spotlight + micro-3D tilt card for Services, Portfolio & Reviews.
 * Updates spotlight coordinates via CSS custom properties directly on the DOM node
 * (zero React state re-renders during mouse movement).
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'li';
  testId?: string;
  enableTilt?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  as = 'article',
  testId,
  enableTilt = true,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback(
    (e: ReactMouseEvent<HTMLElement>) => {
      const el = cardRef.current;
      if (!el || !prefersFinePointer()) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mx', `${x.toFixed(1)}px`);
      el.style.setProperty('--my', `${y.toFixed(1)}px`);
      if (enableTilt) {
        const rx = ((0.5 - y / rect.height) * 6).toFixed(2);
        const ry = ((x / rect.width - 0.5) * 6).toFixed(2);
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      }
    },
    [enableTilt],
  );

  const handleMouseLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    if (enableTilt) {
      el.style.transform = '';
    }
  }, [enableTilt]);

  const Component =
    as === 'li' ? motion.li : as === 'div' ? motion.div : motion.article;

  return (
    <Component
      ref={cardRef as never}
      data-testid={testId}
      variants={staggerItemVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card relative will-change-transform ${className}`.trim()}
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
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.35 });

  const handleMove = useCallback(
    (e: ReactMouseEvent<HTMLDivElement>) => {
      if (!prefersFinePointer() || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      rawX.set(dx * strength);
      rawY.set(dy * strength);
    },
    [rawX, rawY, strength],
  );

  const handleLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      whileTap={{ scale: 0.97 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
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
        isRtl ? 'left-5' : 'right-5'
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
          strokeWidth="2.25"
        />
        <motion.circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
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
