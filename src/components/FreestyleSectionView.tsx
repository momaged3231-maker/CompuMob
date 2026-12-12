/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { CONTACT_PHONES } from '../data/services';
import type { Locale, UiCopy } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import {
  FREESTYLE_GRADIENT_CSS,
  type BuiltInSectionOverride,
  type FreestyleBorderRadius,
  type FreestyleElement,
  type FreestyleFontSize,
  type FreestyleFontWeight,
  type FreestyleSection,
  type FreestyleShadow,
} from '../utils/pageSections';
import { OptimizedImage } from './OptimizedImage';

interface FreestyleSectionViewProps {
  section: FreestyleSection;
  locale: Locale;
  copy: UiCopy;
  onNavigateHome: (sectionId?: string) => void;
  onOpenProjects: () => void;
  onOpenSocialHub: () => void;
  onRequestConsultation: () => void;
}

const RADIUS_CLASS: Record<FreestyleBorderRadius, string> = {
  none: 'rounded-none',
  md: 'rounded-lg',
  xl: 'rounded-2xl',
  full: 'rounded-full',
};

const SHADOW_CLASS: Record<FreestyleShadow, string> = {
  none: 'shadow-none',
  md: 'shadow-md shadow-slate-950/15',
  xl: 'shadow-2xl shadow-slate-950/30',
};

const FONT_SIZE_CLASS: Record<FreestyleFontSize, string> = {
  sm: 'text-xs sm:text-sm',
  md: 'text-sm sm:text-base',
  lg: 'text-lg sm:text-xl',
  xl: 'text-xl sm:text-3xl',
  '2xl': 'text-2xl sm:text-4xl lg:text-[2.75rem]',
};

const FONT_WEIGHT_CLASS: Record<FreestyleFontWeight, string> = {
  normal: 'font-normal',
  semibold: 'font-semibold',
  extrabold: 'font-extrabold',
};

const TEXT_ALIGN_CLASS = {
  start: 'text-start justify-start',
  center: 'text-center justify-center',
  end: 'text-end justify-end',
} as const;

export function resolveElementText(
  el: FreestyleElement,
  locale: Locale,
): string {
  if (locale === 'ar') {
    return el.textAr.trim() || el.textEn.trim();
  }
  return el.textEn.trim() || el.textAr.trim();
}

export function getElementBoxStyle(
  el: FreestyleElement,
  isDarkBg: boolean,
): { className: string; style: Record<string, string | number | undefined> } {
  const radius = RADIUS_CLASS[el.borderRadius];
  const shadow = SHADOW_CLASS[el.shadow];
  const isGlassBg = el.bgColor === 'glass';
  const isTransparent = el.bgColor === 'transparent';
  const textColor =
    el.textColor === 'auto'
      ? isDarkBg
        ? '#ffffff'
        : '#0f172a'
      : el.textColor;

  return {
    className: `${radius} ${shadow} ${
      isGlassBg
        ? 'bg-white/12 backdrop-blur-md border border-white/20'
        : !isTransparent
        ? 'backdrop-blur-md'
        : ''
    }`,
    style: {
      color: textColor,
      backgroundColor: !isGlassBg && !isTransparent ? el.bgColor : undefined,
    },
  };
}

export function isSectionBackgroundDark(section: FreestyleSection): boolean {
  if (section.bgMode === 'image') return true;
  if (section.bgMode === 'gradient') {
    return section.bgGradient !== 'sandstone';
  }
  if (section.bgMode === 'solid') {
    const hex = section.bgColor.replace('#', '');
    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return lum < 0.55;
    }
  }
  return false;
}

export function FreestyleSectionView({
  section,
  locale,
  copy,
  onNavigateHome,
  onOpenProjects,
  onOpenSocialHub,
  onRequestConsultation,
}: FreestyleSectionViewProps) {
  if (!section.enabled) return null;

  const isDarkBg = isSectionBackgroundDark(section);
  const bgStyle: Record<string, string | undefined> = {};
  if (section.bgMode === 'solid') {
    bgStyle.backgroundColor = section.bgColor;
  } else if (section.bgMode === 'gradient') {
    bgStyle.backgroundImage = FREESTYLE_GRADIENT_CSS[section.bgGradient];
  } else if (section.bgMode === 'image' && section.bgImageUrl) {
    bgStyle.backgroundImage = `url(${section.bgImageUrl})`;
    bgStyle.backgroundSize = 'cover';
    bgStyle.backgroundPosition = 'center';
  }

  const paddingClass =
    section.padding === 'compact'
      ? 'py-8 sm:py-12'
      : section.padding === 'spacious'
      ? 'py-20 sm:py-28'
      : 'py-12 sm:py-18';

  const getExternalHref = (el: FreestyleElement): string | null => {
    if (el.buttonTarget === 'whatsapp') {
      return buildWhatsAppUrl(
        CONTACT_PHONES[0].international,
        copy.contactSection.quickWhatsAppPrefill,
      );
    }
    if (el.buttonTarget === 'external' && el.buttonHref) {
      return el.buttonHref;
    }
    return null;
  };

  const handleAction = (el: FreestyleElement) => {
    switch (el.buttonTarget) {
      case 'estimator':
        onNavigateHome('estimator');
        return;
      case 'projects':
        onOpenProjects();
        return;
      case 'connect':
        onOpenSocialHub();
        return;
      case 'contact':
      default:
        onRequestConsultation();
    }
  };

  const renderElementContent = (el: FreestyleElement, isStacked = false) => {
    const text = resolveElementText(el, locale);
    const box = getElementBoxStyle(el, isDarkBg);
    const alignClass = TEXT_ALIGN_CLASS[el.textAlign];
    const sizeClass = FONT_SIZE_CLASS[el.fontSize];
    const weightClass = FONT_WEIGHT_CLASS[el.fontWeight];

    if (el.type === 'shape') {
      return (
        <div
          className={`w-full h-full ${box.className}`}
          style={box.style}
          aria-hidden="true"
        />
      );
    }

    if (el.type === 'image') {
      return (
        <div
          className={`w-full h-full overflow-hidden ${box.className} ${
            isStacked ? 'aspect-[16/10]' : ''
          }`}
          style={box.style}
        >
          {el.imageUrl ? (
            <OptimizedImage
              src={el.imageUrl}
              alt={text || section.title}
              className={`w-full h-full ${
                el.imageFit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
            />
          ) : (
            <div className="w-full h-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xs text-slate-500">
              {section.title}
            </div>
          )}
        </div>
      );
    }

    if (el.type === 'button') {
      const btnClass = `w-full h-full inline-flex items-center justify-center gap-2 px-4 py-2.5 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${sizeClass} ${weightClass} ${box.className}`;
      const externalHref = getExternalHref(el);
      if (externalHref) {
        return (
          <a
            href={externalHref}
            target="_blank"
            rel="noopener noreferrer"
            className={btnClass}
            style={box.style}
          >
            <span className="truncate">{text || copy.hero.primaryCta}</span>
            {el.buttonTarget === 'external' && (
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
            )}
          </a>
        );
      }
      return (
        <button
          type="button"
          onClick={() => handleAction(el)}
          className={btnClass}
          style={box.style}
        >
          <span className="truncate">{text || copy.hero.primaryCta}</span>
        </button>
      );
    }

    if (el.type === 'badge') {
      return (
        <div
          className={`w-full h-full inline-flex items-center px-3.5 py-1.5 ${alignClass} ${sizeClass} ${weightClass} ${box.className}`}
          style={box.style}
        >
          <span className="truncate">{text}</span>
        </div>
      );
    }

    if (el.type === 'heading') {
      return (
        <h2
          className={`w-full h-full flex items-center leading-tight tracking-tight ${alignClass} ${sizeClass} ${weightClass} ${box.className} ${
            el.bgColor !== 'transparent' ? 'px-4 py-2' : ''
          } ${
            el.textColor === 'auto' && !isDarkBg
              ? 'text-slate-950 dark:text-white'
              : ''
          }`}
          style={box.style}
        >
          <span>{text}</span>
        </h2>
      );
    }

    return (
      <p
        className={`w-full h-full flex items-start leading-relaxed whitespace-pre-line ${alignClass} ${sizeClass} ${weightClass} ${box.className} ${
          el.bgColor !== 'transparent' ? 'p-3.5' : ''
        } ${
          el.textColor === 'auto' && !isDarkBg
            ? 'text-slate-600 dark:text-slate-300'
            : ''
        }`}
        style={box.style}
      >
        <span>{text}</span>
      </p>
    );
  };

  return (
    <section
      id={section.id}
      data-testid={`freestyle-section-${section.id}`}
      className={`relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800 ${paddingClass}`}
      style={bgStyle}
    >
      {section.bgImageUrl && section.bgOverlayOpacity > 0 && (
        <div
          className="absolute inset-0 bg-slate-950 pointer-events-none"
          style={{ opacity: section.bgOverlayOpacity / 100 }}
          aria-hidden="true"
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Desktop Absolute Canvas */}
        <div
          className="hidden md:block relative w-full"
          style={{ minHeight: `${section.minHeightDesktop}px` }}
        >
          {section.elements.map((el) => (
            <div
              key={el.id}
              className="absolute transition-all"
              style={{
                left: `${el.x}%`,
                top: `${el.y}%`,
                width: `${el.w}%`,
                height: `${el.h}%`,
                zIndex: el.zIndex,
                transform: `rotate(${el.rotation}deg)`,
                opacity: el.opacity / 100,
              }}
            >
              {renderElementContent(el, false)}
            </div>
          ))}
        </div>

        {/* Mobile Stacked View */}
        <div
          className={`md:hidden space-y-4 ${
            section.mobileMode === 'proportional' ? 'relative' : ''
          }`}
          style={
            section.mobileMode === 'proportional'
              ? { minHeight: `${Math.round(section.minHeightDesktop * 0.75)}px` }
              : undefined
          }
        >
          {section.elements.map((el) => (
            <div
              key={`mob-${el.id}`}
              className={
                section.mobileMode === 'proportional' ? 'absolute w-full' : ''
              }
              style={
                section.mobileMode === 'proportional'
                  ? {
                      left: `${el.x}%`,
                      top: `${el.y}%`,
                      width: `${el.w}%`,
                      zIndex: el.zIndex,
                    }
                  : undefined
              }
            >
              {renderElementContent(el, true)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface BuiltInSectionEnhancerProps {
  override?: BuiltInSectionOverride;
  locale: Locale;
  children: ReactNode;
}

export function BuiltInSectionEnhancer({
  override,
  locale,
  children,
}: BuiltInSectionEnhancerProps) {
  if (!override) return <>{children}</>;

  const toneClass =
    override.surfaceTone === 'tinted'
      ? 'bg-blue-50/60 dark:bg-blue-950/25'
      : override.surfaceTone === 'dark'
      ? 'bg-slate-950 text-white'
      : override.surfaceTone === 'surface'
      ? 'tech-bg-surface'
      : override.surfaceTone === 'band'
      ? 'tech-bg-band'
      : '';

  const noteText =
    locale === 'ar'
      ? override.extraNoteAr.trim() || override.extraNoteEn.trim()
      : override.extraNoteEn.trim() || override.extraNoteAr.trim();

  const hasDecor =
    Boolean(toneClass) ||
    Boolean(override.bannerImageUrl) ||
    Boolean(noteText);

  if (!hasDecor) return <>{children}</>;

  return (
    <div className={toneClass}>
      {override.bannerImageUrl && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 max-h-64 shadow-sm">
            <OptimizedImage
              src={override.bannerImageUrl}
              alt=""
              className="w-full h-44 sm:h-60 object-cover"
            />
          </div>
        </div>
      )}
      {noteText && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="rounded-xl bg-blue-50/90 dark:bg-blue-950/50 border border-blue-200/80 dark:border-blue-800/70 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0052cc] dark:text-blue-200">
            {noteText}
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
