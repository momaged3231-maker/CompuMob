import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { OptimizedImage } from './OptimizedImage';

export interface ServiceMediaMeta {
  src?: string;
  objectPosition?: string;
  imageScaleClass?: string;
  accentLabel: string;
}

export const SERVICE_MEDIA_MAP: Record<string, ServiceMediaMeta> = {
  cctv: {
    src: '/src/assets/images/hero_tiandy_dahab_1797013528406.webp',
    objectPosition: 'object-center',
    imageScaleClass: 'group-hover:scale-[1.04]',
    accentLabel: 'TIANDY · IP67 · COLORMAKER',
  },
  networking: {
    src: '/src/assets/images/compumob_networking_1797015894965.webp',
    objectPosition: 'object-center',
    imageScaleClass: 'group-hover:scale-[1.04]',
    accentLabel: 'WIFI 6 · CAT6 · DUAL-WAN',
  },
  'smart-security': {
    src: '/src/assets/images/service_smart_security_1796776969818.webp',
    objectPosition: 'object-center',
    imageScaleClass: 'group-hover:scale-[1.04]',
    accentLabel: 'BIOMETRIC · PIN · IP INTERCOM',
  },
  'it-support': {
    src: '/src/assets/images/compumob_it_support_1797015895941.webp',
    objectPosition: 'object-center',
    imageScaleClass: 'group-hover:scale-[1.04]',
    accentLabel: 'DIAGNOSTICS · NVME · SLA',
  },
  'audio-pa': {
    src: '/src/assets/images/compumob_audio_pa_1797015897295.webp',
    objectPosition: 'object-center',
    imageScaleClass: 'group-hover:scale-[1.04]',
    accentLabel: 'MULTI-ZONE · WEATHERPROOF PA',
  },
  pos: {
    src: '/src/assets/images/compumob_pos_1797015901645.webp',
    objectPosition: 'object-center',
    imageScaleClass: 'group-hover:scale-[1.04]',
    accentLabel: 'TOUCH POS · KITCHEN PRINT',
  },
  'printing-office': {
    src: '/src/assets/images/compumob_printing_1797015902660.webp',
    objectPosition: 'object-center',
    imageScaleClass: 'group-hover:scale-[1.04]',
    accentLabel: 'HD COLOR · WHATSAPP PRINT',
  },
  'ups-power': {
    src: '/src/assets/images/compumob_ups_power_1797015900318.webp',
    objectPosition: 'object-center',
    imageScaleClass: 'group-hover:scale-[1.04]',
    accentLabel: 'ONLINE UPS · AVR · MINI DC',
  },
  'mobile-accessories': {
    src: '/assets/accessories/cases-counter.jpg',
    objectPosition: 'object-center',
    imageScaleClass: 'group-hover:scale-[1.04]',
    accentLabel: 'CHARGING · CASES · AUDIO · RGB',
  },
};

export function getServiceImageSrc(slug: string): string | undefined {
  return SERVICE_MEDIA_MAP[slug]?.src;
}

function AudioStudioArtwork() {
  return (
    <svg
      viewBox="0 0 800 450"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Multi-zone acoustic engineering visualization"
    >
      <defs>
        <linearGradient id="audioBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#071124" />
          <stop offset="55%" stopColor="#0c1e3d" />
          <stop offset="100%" stopColor="#060c18" />
        </linearGradient>
        <radialGradient id="audioGlow" cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.34" />
          <stop offset="70%" stopColor="#0ea5e9" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#071124" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#audioBg)" />
      <rect width="800" height="450" fill="url(#audioGlow)" />

      {/* Architectural Blueprint Grid */}
      <g stroke="#334155" strokeOpacity="0.28" strokeWidth="1">
        <line x1="0" y1="90" x2="800" y2="90" />
        <line x1="0" y1="180" x2="800" y2="180" />
        <line x1="0" y1="270" x2="800" y2="270" />
        <line x1="0" y1="360" x2="800" y2="360" />
        <line x1="160" y1="0" x2="160" y2="450" />
        <line x1="320" y1="0" x2="320" y2="450" />
        <line x1="480" y1="0" x2="480" y2="450" />
        <line x1="640" y1="0" x2="640" y2="450" />
      </g>

      {/* Multi-Zone Acoustic Dispersal Arcs */}
      <g fill="none" strokeLinecap="round">
        <circle cx="240" cy="215" r="52" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="240" cy="215" r="96" stroke="#38bdf8" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="240" cy="215" r="142" stroke="#60a5fa" strokeOpacity="0.16" strokeWidth="1" />

        <circle cx="560" cy="215" r="52" stroke="#60a5fa" strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="560" cy="215" r="96" stroke="#60a5fa" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="560" cy="215" r="142" stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="1" />
      </g>

      {/* Precision Acoustic Speaker Drivers */}
      <g>
        <rect x="195" y="155" width="90" height="120" rx="14" fill="#0f172a" stroke="#3b82f6" strokeOpacity="0.65" strokeWidth="2" />
        <circle cx="240" cy="192" r="14" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
        <circle cx="240" cy="192" r="5" fill="#38bdf8" />
        <circle cx="240" cy="238" r="24" fill="#1e293b" stroke="#93c5fd" strokeWidth="1.5" />
        <circle cx="240" cy="238" r="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />

        <rect x="515" y="155" width="90" height="120" rx="14" fill="#0f172a" stroke="#3b82f6" strokeOpacity="0.65" strokeWidth="2" />
        <circle cx="560" cy="192" r="14" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
        <circle cx="560" cy="192" r="5" fill="#38bdf8" />
        <circle cx="560" cy="238" r="24" fill="#1e293b" stroke="#93c5fd" strokeWidth="1.5" />
        <circle cx="560" cy="238" r="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
      </g>

      {/* Center Multi-Zone Mixer Console */}
      <g>
        <rect x="330" y="140" width="140" height="150" rx="12" fill="#0b1324" stroke="#475569" strokeWidth="1.5" />
        <text x="400" y="168" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace" fontWeight="700">
          MULTI-ZONE DSP
        </text>
        {/* 4 Channel Sliders */}
        {[355, 385, 415, 445].map((x, idx) => {
          const knobY = [205, 228, 194, 218][idx];
          return (
            <g key={x}>
              <line x1={x} y1="184" x2={x} y2="266" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
              <line x1={x} y1={knobY} x2={x} y2="266" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
              <rect x={x - 7} y={knobY - 5} width="14" height="10" rx="3" fill="#e2e8f0" />
            </g>
          );
        })}
      </g>

      {/* Equalizer Waveform Strip */}
      <g fill="#38bdf8" fillOpacity="0.72">
        {[
          22, 38, 28, 52, 68, 44, 34, 62, 74, 48, 30, 56, 66, 42, 26, 48, 60,
          36, 24, 50, 70, 44, 32, 58, 40, 26,
        ].map((h, i) => (
          <rect
            key={i}
            x={145 + i * 20}
            y={334 - h * 0.52}
            width="9"
            height={h * 0.52}
            rx="3"
          />
        ))}
      </g>

      {/* Zone Telemetry Labels */}
      <g fill="#cbd5e1" fontSize="11" fontFamily="monospace" fontWeight="600">
        <text x="165" y="74">ZONE 01 · LOUNGE</text>
        <text x="352" y="74">ZONE 02 · TERRACE</text>
        <text x="545" y="74">ZONE 03 · POOL &amp; BEACH</text>
      </g>
    </svg>
  );
}

function PrintStudioArtwork() {
  return (
    <svg
      viewBox="0 0 800 450"
      className="w-full h-full object-cover"
      role="img"
      aria-label="High-precision printing and WhatsApp document center"
    >
      <defs>
        <linearGradient id="printBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#09111f" />
          <stop offset="55%" stopColor="#101d35" />
          <stop offset="100%" stopColor="#080d18" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#printBg)" />

      {/* Subtle Registration Grid */}
      <g stroke="#334155" strokeOpacity="0.25" strokeWidth="1">
        <line x1="0" y1="112" x2="800" y2="112" />
        <line x1="0" y1="225" x2="800" y2="225" />
        <line x1="0" y1="338" x2="800" y2="338" />
        <line x1="200" y1="0" x2="200" y2="450" />
        <line x1="400" y1="0" x2="400" y2="450" />
        <line x1="600" y1="0" x2="600" y2="450" />
      </g>

      {/* Back Sheet (Warm Architectural Card) */}
      <g transform="translate(260 68) rotate(-5)">
        <rect x="0" y="0" width="235" height="295" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
        <rect x="24" y="28" width="90" height="12" rx="3" fill="#38bdf8" fillOpacity="0.5" />
        <rect x="24" y="54" width="185" height="8" rx="3" fill="#64748b" fillOpacity="0.45" />
        <rect x="24" y="72" width="160" height="8" rx="3" fill="#64748b" fillOpacity="0.35" />
      </g>

      {/* Main Crisp Print Proof Sheet */}
      <g transform="translate(310 58)">
        <rect x="0" y="0" width="250" height="312" rx="10" fill="#f8fafc" />
        {/* Crop Marks */}
        <g stroke="#94a3b8" strokeWidth="1.2">
          <line x1="14" y1="22" x2="26" y2="22" />
          <line x1="22" y1="14" x2="22" y2="26" />
          <line x1="224" y1="22" x2="236" y2="22" />
          <line x1="228" y1="14" x2="228" y2="26" />
          <line x1="14" y1="290" x2="26" y2="290" />
          <line x1="22" y1="286" x2="22" y2="298" />
          <line x1="224" y1="290" x2="236" y2="290" />
          <line x1="228" y1="286" x2="228" y2="298" />
        </g>

        {/* CMYK Precision Calibration Bar */}
        <rect x="34" y="34" width="38" height="12" rx="2" fill="#06b6d4" />
        <rect x="78" y="34" width="38" height="12" rx="2" fill="#ec4899" />
        <rect x="122" y="34" width="38" height="12" rx="2" fill="#eab308" />
        <rect x="166" y="34" width="50" height="12" rx="2" fill="#0f172a" />

        {/* Document Header & Structured Lines */}
        <rect x="34" y="66" width="128" height="14" rx="3" fill="#0f172a" />
        <rect x="34" y="92" width="182" height="8" rx="2" fill="#cbd5e1" />
        <rect x="34" y="108" width="166" height="8" rx="2" fill="#cbd5e1" />
        <rect x="34" y="124" width="142" height="8" rx="2" fill="#e2e8f0" />

        {/* Color Preview Frame */}
        <rect x="34" y="150" width="182" height="84" rx="6" fill="#0f172a" />
        <rect x="48" y="164" width="68" height="56" rx="4" fill="#2563eb" />
        <rect x="126" y="164" width="76" height="24" rx="3" fill="#38bdf8" fillOpacity="0.85" />
        <rect x="126" y="196" width="58" height="24" rx="3" fill="#e2e8f0" fillOpacity="0.85" />

        {/* Footer Specs */}
        <text x="34" y="264" fill="#334155" fontSize="11" fontFamily="monospace" fontWeight="700">
          A4 / A3 · 1200 DPI · LAMINATION
        </text>
      </g>

      {/* WhatsApp Direct-to-Print Transfer Card */}
      <g transform="translate(115 170)">
        <rect x="0" y="0" width="176" height="132" rx="12" fill="#0b1f1a" stroke="#10b981" strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx="30" cy="30" r="12" fill="#10b981" />
        <path d="M25 30l3.5 3.5 6.5-7" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="52" y="34" fill="#ecfdf5" fontSize="12" fontFamily="monospace" fontWeight="700">
          WHATSAPP PDF
        </text>
        <rect x="18" y="56" width="140" height="28" rx="6" fill="#064e3b" />
        <text x="28" y="74" fill="#a7f3d0" fontSize="11" fontFamily="monospace">
          menu_final_hd.pdf
        </text>
        <text x="18" y="108" fill="#6ee7b7" fontSize="10" fontFamily="monospace" fontWeight="600">
          READY ON ARRIVAL · DAHAB
        </text>
      </g>

      {/* Connection Line */}
      <path d="M291 236 L310 236" stroke="#10b981" strokeWidth="2.5" strokeDasharray="4 3" />
    </svg>
  );
}

function DefaultTechArtwork({ label }: { label: string }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-12 h-12 rounded-xl border border-blue-500/40 bg-blue-500/10 flex items-center justify-center mb-3">
        <ShieldCheck className="w-6 h-6 text-blue-400" aria-hidden="true" />
      </div>
      <p dir="ltr" className="text-xs font-mono tracking-wider text-blue-300 font-semibold">
        {label}
      </p>
    </div>
  );
}

interface ServiceMediaFrameProps {
  slug: string;
  alt: string;
  variant: 'hero' | 'card';
  caption?: string;
  partnerLabel?: string;
  minimal?: boolean;
  overrideSrc?: string;
}

export function ServiceMediaFrame({
  slug,
  alt,
  variant,
  caption,
  partnerLabel,
  minimal = false,
  overrideSrc,
}: ServiceMediaFrameProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const media = SERVICE_MEDIA_MAP[slug] ?? { accentLabel: 'COMPU MOB · DAHAB' };
  const resolvedSrc = overrideSrc?.trim() || media.src;
  const hasPhoto = Boolean(resolvedSrc) && failedSrc !== resolvedSrc;

  const containerHeight =
    variant === 'hero'
      ? 'aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] rounded-xl'
      : 'aspect-[16/10] rounded-t-xl';

  return (
    <div
      className={`relative overflow-hidden bg-slate-950 ${containerHeight} ${
        variant === 'hero'
          ? 'border border-slate-200 dark:border-slate-800 shadow-lg shadow-slate-900/10 dark:shadow-black/40'
          : ''
      }`}
    >
      {hasPhoto && resolvedSrc ? (
        <OptimizedImage
          key={resolvedSrc}
          src={resolvedSrc}
          alt={alt}
          width={800}
          height={598}
          priority={variant === 'hero'}
          sizes={
            variant === 'hero'
              ? '(max-width: 1024px) 94vw, 680px'
              : '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 320px'
          }
          onFatalError={() => setFailedSrc(resolvedSrc)}
          className={`w-full h-full object-cover ${
            media.objectPosition ?? 'object-center'
          } ${media.imageScaleClass ?? 'group-hover:scale-[1.04]'}`}
        />
      ) : slug === 'audio-pa' ? (
        <AudioStudioArtwork />
      ) : slug === 'printing-office' ? (
        <PrintStudioArtwork />
      ) : (
        <DefaultTechArtwork label={media.accentLabel} />
      )}

      {/* Measured contrast scrim for crisp readability */}
      {!(variant === 'card' && minimal) && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            variant === 'hero'
              ? 'bg-gradient-to-t from-slate-950/95 via-slate-950/60 via-35% to-slate-950/10'
              : 'bg-gradient-to-t from-slate-950/90 via-slate-950/30 via-35% to-transparent'
          }`}
        />
      )}

      {/* Clean architectural caption overlay (zero pill capsules) */}
      {variant === 'hero' ? (
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <p
              dir="ltr"
              className="text-[11px] font-mono tracking-wider text-blue-200 font-semibold uppercase"
            >
              {media.accentLabel}
            </p>
            {caption && (
              <p className="text-xs sm:text-sm text-white/95 font-medium leading-snug">
                {caption}
              </p>
            )}
          </div>
          {partnerLabel && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-slate-950/85 border border-blue-500/40 px-3 py-1.5 rounded-md shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
              <span>{partnerLabel}</span>
            </span>
          )}
        </div>
      ) : !minimal ? (
        <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 flex items-center justify-between gap-2">
          <span
            dir="ltr"
            className="text-[10px] font-mono tracking-wider text-slate-200/95 font-semibold uppercase truncate"
          >
            {media.accentLabel}
          </span>
        </div>
      ) : null}
    </div>
  );
}
