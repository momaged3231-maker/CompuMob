import type { ReactNode } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react';
import { useRef } from 'react';

/**
 * Precision engineering easing curve (expo-out deceleration):
 * fast, decisive onset that settles crisply with zero rubbery bounce.
 */
export const PRECISION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some' as const,
  margin: '0px 0px -48px 0px',
};

interface ScrollProgressBarProps {
  isRtl: boolean;
}

/**
 * Razor-thin 2px scroll-depth rail anchored to the sticky header.
 * Automatically respects RTL (Arabic) and LTR reading directions.
 */
export function ScrollProgressBar({ isRtl }: ScrollProgressBarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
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
      className="h-[2px] w-full bg-gradient-to-r from-[#0052cc] via-blue-500 to-sky-400 pointer-events-none"
    />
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
 * Disciplined vertical reveal triggered once when entering the viewport.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 22,
  duration = 0.55,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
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
      delayChildren: 0.04,
    },
  }),
};

const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.52,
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
 * Subtle, restrained GPU-only vertical parallax for editorial hero media frames.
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
  const y = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <div ref={ref} className={`relative ${className ?? ''}`.trim()}>
      <motion.div style={{ y }} className="w-full h-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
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
