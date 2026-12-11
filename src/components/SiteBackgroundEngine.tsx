import { useEffect, useRef } from 'react';
import {
  normalizeBgOverlay,
  type BgIntensityLevel,
  type BgOverlayMode,
  type BgPatternMode,
} from '../data/backgroundPatterns';

interface SiteBackgroundEngineProps {
  pattern: BgPatternMode;
  overlay?: BgOverlayMode;
  intensity?: BgIntensityLevel;
  isDark: boolean;
}

interface BackgroundLayerProps {
  pattern: Exclude<BgPatternMode, 'minimal'>;
  isDark: boolean;
  isOverlay?: boolean;
  preview?: boolean;
}

const INTENSITY_OPACITY: Record<BgIntensityLevel, number> = {
  subtle: 0.56,
  balanced: 0.92,
  vivid: 1.0,
};

function resolveConcretePattern(
  pattern: BgPatternMode,
): Exclude<BgPatternMode, 'minimal'> {
  return pattern === 'minimal' ? 'monochrome-depth' : pattern;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Ultra-lightweight interactive Canvas constellation mesh (Pattern #7).
 * Caps DPR at 1.5, limits node count, pauses when hidden, and respects reduced motion.
 */
function ConstellationCanvas({
  isDark,
  isOverlay,
}: {
  isDark: boolean;
  isOverlay?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nodeCount = width < 768 ? 20 : 36;
    const nodes = Array.from({ length: nodeCount }, (_, idx) => {
      // Deterministic initial spread so first frame looks balanced immediately
      const col = idx % 6;
      const row = Math.floor(idx / 6);
      const jitterX = Math.sin(idx * 12.9898) * 0.35;
      const jitterY = Math.cos(idx * 78.233) * 0.35;
      return {
        x: ((col + 0.5 + jitterX) / 6) * width,
        y: ((row + 0.5 + jitterY) / Math.ceil(nodeCount / 6)) * height,
        vx: (Math.sin(idx * 3.1) * 0.24) || 0.14,
        vy: (Math.cos(idx * 2.7) * 0.24) || -0.14,
        r: 1.6 + (idx % 3) * 0.65,
      };
    });

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 768 ? 115 : 155;
      const dotColor = isDark ? 'rgba(96, 165, 250, 0.58)' : 'rgba(0, 82, 204, 0.44)';
      const lineRgb = isDark ? '56, 189, 248' : '0, 82, 204';
      const alphaScale = isOverlay ? 0.72 : 1;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!reduced) {
          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 32000 && distSq > 4) {
              const dist = Math.sqrt(distSq);
              n.vx += (dx / dist) * 0.012;
              n.vy += (dy / dist) * 0.012;
            }
          }
          // Gentle speed damping
          n.vx *= 0.992;
          n.vy *= 0.992;
          if (Math.abs(n.vx) < 0.08) n.vx += (i % 2 === 0 ? 1 : -1) * 0.01;
          if (Math.abs(n.vy) < 0.08) n.vy += (i % 3 === 0 ? -1 : 1) * 0.01;

          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.24 * alphaScale;
            ctx.strokeStyle = `rgba(${lineRgb}, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pdx = n.x - pointer.x;
          const pdy = n.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 175) {
            const opacity = (1 - pdist / 175) * 0.34 * alphaScale;
            ctx.strokeStyle = `rgba(${lineRgb}, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!document.hidden) {
        drawFrame();
      }
      if (!reduced) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    drawFrame();
    if (!reduced) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [isDark, isOverlay]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

/**
 * Renders any single pattern out of the 25 styles.
 * Used both full-screen across the site AND inside the Admin Studio preview cards.
 */
export function BackgroundPatternLayer({
  pattern,
  isDark,
  isOverlay = false,
  preview = false,
}: BackgroundLayerProps) {
  const layerOpacityClass = isOverlay ? 'opacity-75' : 'opacity-100';

  switch (pattern) {
    // 01: Dot Grid
    case 'dots':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-dots ${layerOpacityClass}`}
        />
      );

    // 02: Blueprint Grid
    case 'blueprint':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-blueprint ${layerOpacityClass}`}
        />
      );

    // 03: Subtle Circuit
    case 'circuit':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-circuit ${layerOpacityClass}`}
        >
          <div className="absolute inset-0 bg-pat-circuit-pulse" />
        </div>
      );

    // 04: Hexagon Mesh
    case 'hexagon':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-hexagon ${layerOpacityClass}`}
        />
      );

    // 05: Radar Rings
    case 'radar':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none overflow-hidden ${layerOpacityClass}`}
        >
          <div className="bg-pat-radar-rings" />
          <div className="bg-pat-radar-sweep" />
        </div>
      );

    // 06: Cursor Spotlight
    case 'spotlight':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-spotlight ${
            preview ? 'bg-pat-spotlight-preview' : ''
          } ${layerOpacityClass}`}
        />
      );

    // 07: Constellation Nodes (Canvas full-screen, SVG in mini previews)
    case 'constellation':
      if (preview) {
        return (
          <svg
            aria-hidden="true"
            viewBox="0 0 240 140"
            preserveAspectRatio="xMidYMid slice"
            className={`absolute inset-0 w-full h-full pointer-events-none ${layerOpacityClass}`}
          >
            <g
              stroke={isDark ? 'rgba(56,189,248,0.42)' : 'rgba(0,82,204,0.34)'}
              strokeWidth="1"
            >
              <line x1="28" y1="30" x2="94" y2="52" />
              <line x1="94" y1="52" x2="156" y2="28" />
              <line x1="94" y1="52" x2="122" y2="106" />
              <line x1="156" y1="28" x2="212" y2="66" />
              <line x1="122" y1="106" x2="212" y2="66" />
              <line x1="28" y1="30" x2="54" y2="108" />
              <line x1="54" y1="108" x2="122" y2="106" />
            </g>
            <g fill={isDark ? '#60a5fa' : '#0052cc'}>
              <circle cx="28" cy="30" r="2.6" />
              <circle cx="94" cy="52" r="3.1" />
              <circle cx="156" cy="28" r="2.5" />
              <circle cx="212" cy="66" r="2.8" />
              <circle cx="122" cy="106" r="2.9" />
              <circle cx="54" cy="108" r="2.4" />
            </g>
          </svg>
        );
      }
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none ${layerOpacityClass}`}
        >
          <ConstellationCanvas isDark={isDark} isOverlay={isOverlay} />
        </div>
      );

    // 08: Scroll Aurora
    case 'aurora':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none overflow-hidden ${layerOpacityClass}`}
        >
          <div className="bg-pat-aurora-ribbon-a" />
          <div className="bg-pat-aurora-ribbon-b" />
        </div>
      );

    // 09: Layered Parallax
    case 'parallax':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none overflow-hidden ${layerOpacityClass}`}
        >
          <div className="bg-pat-parallax-plane-1" />
          <div className="bg-pat-parallax-plane-2" />
          <div className="bg-pat-parallax-plane-3" />
        </div>
      );

    // 10: Diagonal Light Beams
    case 'beams':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none overflow-hidden ${layerOpacityClass}`}
        >
          <div className="bg-pat-beams-layer" />
        </div>
      );

    // 11: Dahab Horizon
    case 'dahab-horizon':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-dahab-horizon ${layerOpacityClass}`}
        />
      );

    // 12: Sinai Topographic
    case 'topographic':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-topographic ${layerOpacityClass}`}
        />
      );

    // 13: Soft Sea Caustics
    case 'sea-caustics':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none overflow-hidden ${layerOpacityClass}`}
        >
          <div className="bg-pat-caustics-a" />
          <div className="bg-pat-caustics-b" />
        </div>
      );

    // 14: Warm Sunset Glow
    case 'sunset-glow':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-sunset-glow ${layerOpacityClass}`}
        />
      );

    // 15: Warm Sandstone Texture
    case 'sandstone':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-sandstone ${layerOpacityClass}`}
        />
      );

    // 16: Soft Mesh Gradient
    case 'mesh-gradient':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none overflow-hidden ${layerOpacityClass}`}
        >
          <div className="bg-pat-mesh-a" />
          <div className="bg-pat-mesh-b" />
          <div className="bg-pat-mesh-c" />
        </div>
      );

    // 17: Frosted Glass Layers
    case 'frosted-glass':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-frosted-glass ${layerOpacityClass}`}
        />
      );

    // 18: Micro Film Grain
    case 'film-grain':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-film-grain ${layerOpacityClass}`}
        />
      );

    // 19: Minimalist Arcs
    case 'minimal-arcs':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          className={`absolute inset-0 w-full h-full pointer-events-none ${layerOpacityClass}`}
        >
          <g
            fill="none"
            stroke={isDark ? 'rgba(96, 165, 250, 0.22)' : 'rgba(0, 82, 204, 0.16)'}
            strokeWidth={preview ? '3' : '1.4'}
          >
            <circle cx="980" cy="120" r="320" />
            <circle cx="980" cy="120" r="480" strokeOpacity="0.65" />
            <circle cx="160" cy="720" r="360" strokeOpacity="0.7" />
            <circle cx="160" cy="720" r="540" strokeOpacity="0.4" />
          </g>
        </svg>
      );

    // 20: Monochrome Depth
    case 'monochrome-depth':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-monochrome-depth ${layerOpacityClass}`}
        />
      );

    // 21: Optical Lens Flare
    case 'lens-flare':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none overflow-hidden ${layerOpacityClass}`}
        >
          <div className="bg-pat-lens-primary" />
          <div className="bg-pat-lens-ring-a" />
          <div className="bg-pat-lens-ring-b" />
        </div>
      );

    // 22: Signal Waves
    case 'signal-waves':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-pat-signal-waves ${layerOpacityClass}`}
        />
      );

    // 23: 3D Perspective Grid
    case 'perspective-grid':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none overflow-hidden bg-pat-perspective-wrap ${layerOpacityClass}`}
        >
          <div className="bg-pat-perspective-floor" />
        </div>
      );

    // 24: Soft Tech Matrix
    case 'tech-matrix':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none overflow-hidden ${layerOpacityClass}`}
        >
          <div className="bg-pat-matrix-base" />
          <div className="bg-pat-matrix-twinkle-a" />
          <div className="bg-pat-matrix-twinkle-b" />
        </div>
      );

    // 25: Brushed Titanium
    case 'brushed-titanium':
      return (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none overflow-hidden bg-pat-titanium-grain ${layerOpacityClass}`}
        >
          <div
            className={`bg-pat-titanium-sheen ${
              preview ? 'bg-pat-titanium-sheen-preview' : ''
            }`}
          />
        </div>
      );

    default:
      return null;
  }
}

/**
 * Global site-wide background renderer controlled from the Admin Dashboard.
 * Supports any of the 25 patterns, optional second overlay layer mixing,
 * intensity scaling, and zero-re-render pointer/scroll CSS variables.
 */
export function SiteBackgroundEngine({
  pattern,
  overlay = 'none',
  intensity = 'balanced',
  isDark,
}: SiteBackgroundEngineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const resolvedBase = resolveConcretePattern(pattern);
  const resolvedOverlay = normalizeBgOverlay(resolvedBase, overlay);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = prefersReducedMotion();
    let rafScroll = 0;
    let rafPointer = 0;
    let nextPx = 50;
    let nextPy = 35;

    const applyScroll = () => {
      rafScroll = 0;
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
      el.style.setProperty('--bg-scroll', ratio.toFixed(4));
    };

    const onScroll = () => {
      if (reduced || rafScroll) return;
      rafScroll = window.requestAnimationFrame(applyScroll);
    };

    const applyPointer = () => {
      rafPointer = 0;
      el.style.setProperty('--bg-mx', `${nextPx.toFixed(1)}%`);
      el.style.setProperty('--bg-my', `${nextPy.toFixed(1)}%`);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduced) return;
      nextPx = (e.clientX / Math.max(1, window.innerWidth)) * 100;
      nextPy = (e.clientY / Math.max(1, window.innerHeight)) * 100;
      if (!rafPointer) {
        rafPointer = window.requestAnimationFrame(applyPointer);
      }
    };

    applyScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafScroll);
      window.cancelAnimationFrame(rafPointer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const opacityValue = INTENSITY_OPACITY[intensity] ?? 0.92;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="site-background-engine"
      data-bg-base={resolvedBase}
      data-bg-overlay={resolvedOverlay}
      data-bg-intensity={intensity}
      style={{ opacity: opacityValue }}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-opacity duration-500"
    >
      <BackgroundPatternLayer pattern={resolvedBase} isDark={isDark} />
      {resolvedOverlay !== 'none' && (
        <BackgroundPatternLayer
          pattern={resolvedOverlay}
          isDark={isDark}
          isOverlay
        />
      )}
    </div>
  );
}
