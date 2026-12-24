/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MAX_SERVICE_GALLERY_IMAGES } from '../data/serviceGallery';
import { ALL_HOME_SECTIONS, type HomeSectionId } from './cmsValidation';

export type SectionSurfaceTone = 'default' | 'surface' | 'band' | 'tinted' | 'dark';
export type SectionPaddingPreset = 'compact' | 'normal' | 'spacious';
export type FreestyleBackgroundType = 'solid' | 'gradient' | 'image';
export type FreestyleGradientId =
  | 'ocean-blue'
  | 'tech-dark'
  | 'sunset-glow'
  | 'emerald-tech'
  | 'sandstone';
export type FreestyleMobileMode = 'stack' | 'proportional';

export type FreestyleElementType =
  | 'heading'
  | 'text'
  | 'image'
  | 'button'
  | 'badge'
  | 'shape';

export type FreestyleBorderRadius = 'none' | 'md' | 'xl' | 'full';
export type FreestyleShadow = 'none' | 'md' | 'xl';
export type FreestyleFontSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type FreestyleFontWeight = 'normal' | 'semibold' | 'extrabold';
export type FreestyleTextAlign = 'start' | 'center' | 'end';
export type FreestyleActionType = 'none' | 'contact' | 'whatsapp' | 'estimator' | 'projects' | 'connect' | 'external';

export interface FreestyleElement {
  id: string;
  type: FreestyleElementType;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  w: number; // width percentage 5..100
  h: number; // height percentage 5..100
  zIndex: number;
  rotation: number; // degrees -45..45
  opacity: number; // 20..100
  textAr: string;
  textEn: string;
  imageUrl: string;
  imageFit: 'cover' | 'contain';
  buttonHref: string;
  buttonTarget: FreestyleActionType;
  bgColor: string; // hex, 'glass', or 'transparent'
  textColor: string; // hex or 'auto'
  borderRadius: FreestyleBorderRadius;
  fontSize: FreestyleFontSize;
  fontWeight: FreestyleFontWeight;
  textAlign: FreestyleTextAlign;
  shadow: FreestyleShadow;
}

export interface FreestyleSection {
  id: string;
  name: string;
  title: string;
  enabled: boolean;
  bgMode: FreestyleBackgroundType;
  bgColor: string;
  bgGradient: FreestyleGradientId;
  bgImageUrl: string;
  bgOverlayOpacity: number; // 0..90
  minHeightDesktop: number; // 320..900 px
  mobileMode: FreestyleMobileMode;
  padding: SectionPaddingPreset;
  elements: FreestyleElement[];
}

export interface BuiltInSectionOverride {
  eyebrowAr: string;
  eyebrowEn: string;
  headingAr: string;
  headingEn: string;
  subtitleAr: string;
  subtitleEn: string;
  primaryCtaAr: string;
  primaryCtaEn: string;
  secondaryCtaAr: string;
  secondaryCtaEn: string;
  imageUrl: string;
  heroSlides?: string[];
  heroSliderIntervalSec?: number;
  bannerImageUrl: string;
  extraNoteAr: string;
  extraNoteEn: string;
  surfaceTone: SectionSurfaceTone;
  padding: SectionPaddingPreset;
  textAlign: 'start' | 'center';
}

export interface PageSectionsConfig {
  sectionOrder: string[];
  hiddenSections: string[];
  builtInOverrides: Partial<Record<HomeSectionId, BuiltInSectionOverride>>;
  serviceImageOverrides: Record<string, string>;
  serviceGalleryOverrides: Record<string, string[]>;
  customSections: FreestyleSection[];
}

export const FREESTYLE_GRADIENT_CSS: Record<FreestyleGradientId, string> = {
  'ocean-blue': 'linear-gradient(135deg, #0052cc 0%, #0f172a 100%)',
  'tech-dark': 'linear-gradient(135deg, #090d16 0%, #1e293b 100%)',
  'sunset-glow': 'linear-gradient(135deg, #1d4ed8 0%, #b91c1c 100%)',
  'emerald-tech': 'linear-gradient(135deg, #0f766e 0%, #090d16 100%)',
  sandstone: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
};

export const DEFAULT_HERO_SLIDES: string[] = [
  '/assets/aistudio/WhatsApp_Image_2026-12-13_at_9.51.42_PM_76429cd8.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-12-13_at_9.48.41_PM_f0f52b00.jpeg',
  '/assets/aistudio/Gemini_Generated_Image_owt2dqowt2dqowt2__1__7b8a5626.jpeg',
  '/assets/aistudio/34e2c124-59fc-41ae-9b26-e8a4e856b7d8_ed8653e3.webp',
];

export const DEFAULT_HERO_SLIDER_INTERVAL_SEC = 10;
export const MAX_HERO_SLIDES = 12;

export const DEFAULT_BUILTIN_OVERRIDE: BuiltInSectionOverride = {
  eyebrowAr: '',
  eyebrowEn: '',
  headingAr: '',
  headingEn: '',
  subtitleAr: '',
  subtitleEn: '',
  primaryCtaAr: '',
  primaryCtaEn: '',
  secondaryCtaAr: '',
  secondaryCtaEn: '',
  imageUrl: '',
  heroSlides: [],
  heroSliderIntervalSec: DEFAULT_HERO_SLIDER_INTERVAL_SEC,
  bannerImageUrl: '',
  extraNoteAr: '',
  extraNoteEn: '',
  surfaceTone: 'default',
  padding: 'normal',
  textAlign: 'start',
};

export const DEFAULT_PAGE_SECTIONS_CONFIG: PageSectionsConfig = {
  sectionOrder: [],
  hiddenSections: [],
  builtInOverrides: {},
  serviceImageOverrides: {},
  serviceGalleryOverrides: {},
  customSections: [],
};

export const MAX_CUSTOM_SECTIONS = 8;
export const MAX_ELEMENTS_PER_SECTION = 16;
export const MAX_SECTION_ORDER_ITEMS = 30;

const SAFE_URL_RE = /^(https?:\/\/|\/|\s*$)/i;

export function isSafeSectionMediaUrl(url: unknown): boolean {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return true;
  return SAFE_URL_RE.test(trimmed) && !trimmed.toLowerCase().startsWith('javascript:');
}

export function isSafeFreestyleHref(href: unknown): boolean {
  if (typeof href !== 'string') return false;
  const trimmed = href.trim();
  if (!trimmed) return true;
  return (
    SAFE_URL_RE.test(trimmed) ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('https://wa.me/')
  );
}

export function clampHeroSliderInterval(seconds: unknown): number {
  const num = Number(seconds);
  if (!Number.isFinite(num)) return DEFAULT_HERO_SLIDER_INTERVAL_SEC;
  return Math.max(3, Math.min(60, Math.round(num)));
}

export function sanitizeHeroSlides(slides: unknown): string[] {
  if (!Array.isArray(slides)) return [];
  const out: string[] = [];
  for (const item of slides) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed || !isSafeSectionMediaUrl(trimmed)) continue;
    out.push(trimmed);
    if (out.length >= MAX_HERO_SLIDES) break;
  }
  return out;
}

export function resolveHeroSlidesConfig(
  heroOverride?: BuiltInSectionOverride,
): { slides: string[]; intervalSec: number } {
  const customSlides = sanitizeHeroSlides(heroOverride?.heroSlides);
  const singleLegacy =
    heroOverride?.imageUrl && isSafeSectionMediaUrl(heroOverride.imageUrl)
      ? heroOverride.imageUrl.trim()
      : '';

  const slides =
    customSlides.length > 0
      ? customSlides
      : singleLegacy
        ? [singleLegacy]
        : [...DEFAULT_HERO_SLIDES];

  return {
    slides,
    intervalSec: clampHeroSliderInterval(heroOverride?.heroSliderIntervalSec),
  };
}

export function getNextHeroSlideIndex(
  currentIndex: number,
  totalSlides: number,
  step: 1 | -1 = 1,
): number {
  if (totalSlides <= 1) return 0;
  return (currentIndex + step + totalSlides) % totalSlides;
}

export function sanitizeBuiltInOverride(
  input: unknown,
): BuiltInSectionOverride {
  if (!input || typeof input !== 'object') {
    return { ...DEFAULT_BUILTIN_OVERRIDE };
  }
  const raw = input as Record<string, unknown>;
  return {
    eyebrowAr: String(raw.eyebrowAr ?? '').slice(0, 150),
    eyebrowEn: String(raw.eyebrowEn ?? '').slice(0, 150),
    headingAr: String(raw.headingAr ?? '').slice(0, 250),
    headingEn: String(raw.headingEn ?? '').slice(0, 250),
    subtitleAr: String(raw.subtitleAr ?? '').slice(0, 600),
    subtitleEn: String(raw.subtitleEn ?? '').slice(0, 600),
    primaryCtaAr: String(raw.primaryCtaAr ?? '').slice(0, 60),
    primaryCtaEn: String(raw.primaryCtaEn ?? '').slice(0, 60),
    secondaryCtaAr: String(raw.secondaryCtaAr ?? '').slice(0, 60),
    secondaryCtaEn: String(raw.secondaryCtaEn ?? '').slice(0, 60),
    imageUrl: isSafeSectionMediaUrl(raw.imageUrl)
      ? String(raw.imageUrl).trim()
      : '',
    heroSlides: sanitizeHeroSlides(raw.heroSlides),
    heroSliderIntervalSec: clampHeroSliderInterval(raw.heroSliderIntervalSec),
    bannerImageUrl: isSafeSectionMediaUrl(raw.bannerImageUrl)
      ? String(raw.bannerImageUrl).trim()
      : '',
    extraNoteAr: String(raw.extraNoteAr ?? '').slice(0, 300),
    extraNoteEn: String(raw.extraNoteEn ?? '').slice(0, 300),
    surfaceTone: [
      'default',
      'surface',
      'band',
      'tinted',
      'dark',
    ].includes(String(raw.surfaceTone))
      ? (raw.surfaceTone as SectionSurfaceTone)
      : 'default',
    padding: ['compact', 'normal', 'spacious'].includes(String(raw.padding))
      ? (raw.padding as SectionPaddingPreset)
      : 'normal',
    textAlign: raw.textAlign === 'center' ? 'center' : 'start',
  };
}

export function sanitizeFreestyleElement(
  input: unknown,
): FreestyleElement | null {
  if (!input || typeof input !== 'object') return null;
  const raw = input as Record<string, unknown>;
  const type = String(raw.type ?? 'text');
  if (
    !['heading', 'text', 'image', 'button', 'badge', 'shape'].includes(type)
  ) {
    return null;
  }

  const x = Number(raw.x);
  const y = Number(raw.y);
  const w = Number(raw.w);
  const h = Number(raw.h);

  return {
    id: String(raw.id ?? `el-${Math.random().toString(36).slice(2, 8)}`).slice(
      0,
      40,
    ),
    type: type as FreestyleElementType,
    x: Number.isFinite(x) ? Math.max(0, Math.min(95, x)) : 10,
    y: Number.isFinite(y) ? Math.max(0, Math.min(95, y)) : 10,
    w: Number.isFinite(w) ? Math.max(5, Math.min(100, w)) : 40,
    h: Number.isFinite(h) ? Math.max(5, Math.min(100, h)) : 20,
    zIndex: Number.isFinite(Number(raw.zIndex))
      ? Math.max(1, Math.min(20, Number(raw.zIndex)))
      : 2,
    rotation: Number.isFinite(Number(raw.rotation))
      ? Math.max(-45, Math.min(45, Number(raw.rotation)))
      : 0,
    opacity: Number.isFinite(Number(raw.opacity))
      ? Math.max(20, Math.min(100, Number(raw.opacity)))
      : 100,
    textAr: String(raw.textAr ?? '').slice(0, 400),
    textEn: String(raw.textEn ?? '').slice(0, 400),
    imageUrl: isSafeSectionMediaUrl(raw.imageUrl)
      ? String(raw.imageUrl).trim()
      : '',
    imageFit: raw.imageFit === 'contain' ? 'contain' : 'cover',
    buttonHref: isSafeFreestyleHref(raw.buttonHref)
      ? String(raw.buttonHref).trim()
      : '',
    buttonTarget: [
      'none',
      'contact',
      'whatsapp',
      'estimator',
      'projects',
      'connect',
      'external',
    ].includes(String(raw.buttonTarget))
      ? (raw.buttonTarget as FreestyleActionType)
      : 'none',
    bgColor: String(raw.bgColor ?? 'transparent').slice(0, 40),
    textColor: String(raw.textColor ?? 'auto').slice(0, 40),
    borderRadius: ['none', 'md', 'xl', 'full'].includes(
      String(raw.borderRadius),
    )
      ? (raw.borderRadius as FreestyleBorderRadius)
      : 'xl',
    fontSize: ['sm', 'md', 'lg', 'xl', '2xl'].includes(String(raw.fontSize))
      ? (raw.fontSize as FreestyleFontSize)
      : 'md',
    fontWeight: ['normal', 'semibold', 'extrabold'].includes(
      String(raw.fontWeight),
    )
      ? (raw.fontWeight as FreestyleFontWeight)
      : 'normal',
    textAlign: ['start', 'center', 'end'].includes(String(raw.textAlign))
      ? (raw.textAlign as FreestyleTextAlign)
      : 'start',
    shadow: ['none', 'md', 'xl'].includes(String(raw.shadow))
      ? (raw.shadow as FreestyleShadow)
      : 'md',
  };
}

export function sanitizeFreestyleSection(
  input: unknown,
): FreestyleSection | null {
  if (!input || typeof input !== 'object') return null;
  const raw = input as Record<string, unknown>;
  const id = String(raw.id ?? '').trim();
  if (!id.startsWith('custom-')) return null;

  const rawElements = Array.isArray(raw.elements) ? raw.elements : [];
  const elements = rawElements
    .map((el) => sanitizeFreestyleElement(el))
    .filter((el): el is FreestyleElement => el !== null)
    .slice(0, MAX_ELEMENTS_PER_SECTION);

  return {
    id: id.slice(0, 60),
    name: String(raw.name ?? 'قسم مخصص').slice(0, 80),
    title: String(raw.title ?? 'قسم مخصص').slice(0, 80),
    enabled: typeof raw.enabled === 'boolean' ? raw.enabled : true,
    bgMode: ['solid', 'gradient', 'image'].includes(String(raw.bgMode))
      ? (raw.bgMode as FreestyleBackgroundType)
      : 'gradient',
    bgColor: String(raw.bgColor ?? '#0f172a').slice(0, 30),
    bgGradient: [
      'ocean-blue',
      'tech-dark',
      'sunset-glow',
      'emerald-tech',
      'sandstone',
    ].includes(String(raw.bgGradient))
      ? (raw.bgGradient as FreestyleGradientId)
      : 'ocean-blue',
    bgImageUrl: isSafeSectionMediaUrl(raw.bgImageUrl)
      ? String(raw.bgImageUrl).trim()
      : '',
    bgOverlayOpacity: Number.isFinite(Number(raw.bgOverlayOpacity))
      ? Math.max(0, Math.min(90, Number(raw.bgOverlayOpacity)))
      : 40,
    minHeightDesktop: Number.isFinite(Number(raw.minHeightDesktop))
      ? Math.max(280, Math.min(900, Number(raw.minHeightDesktop)))
      : 440,
    mobileMode: raw.mobileMode === 'proportional' ? 'proportional' : 'stack',
    padding: ['compact', 'normal', 'spacious'].includes(String(raw.padding))
      ? (raw.padding as SectionPaddingPreset)
      : 'normal',
    elements,
  };
}

export function sanitizePageSectionsConfig(
  input: unknown,
): PageSectionsConfig {
  if (!input || typeof input !== 'object') {
    return {
      sectionOrder: [],
      hiddenSections: [],
      builtInOverrides: {},
      serviceImageOverrides: {},
      serviceGalleryOverrides: {},
      customSections: [],
    };
  }
  const raw = input as Record<string, unknown>;

  const validSet = new Set<string>([...ALL_HOME_SECTIONS]);
  const customSectionsRaw = Array.isArray(raw.customSections)
    ? raw.customSections
        .map((s) => sanitizeFreestyleSection(s))
        .filter((s): s is FreestyleSection => s !== null)
        .slice(0, MAX_CUSTOM_SECTIONS)
    : [];

  customSectionsRaw.forEach((cs) => validSet.add(cs.id));

  const rawOrder = Array.isArray(raw.sectionOrder)
    ? raw.sectionOrder.map(String)
    : [];

  let sectionOrder: string[] = [];
  if (rawOrder.length > 0 || customSectionsRaw.length > 0) {
    const seen = new Set<string>();
    const deduped: string[] = [];
    for (const id of rawOrder) {
      if (validSet.has(id) && !seen.has(id)) {
        seen.add(id);
        deduped.push(id);
      }
    }
    validSet.forEach((id) => {
      if (!seen.has(id)) {
        seen.add(id);
        deduped.push(id);
      }
    });
    sectionOrder = deduped.slice(0, MAX_SECTION_ORDER_ITEMS);
  }

  const rawHidden = Array.isArray(raw.hiddenSections)
    ? raw.hiddenSections.map(String)
    : [];
  const hiddenSections = Array.from(
    new Set(rawHidden.filter((id) => id !== 'hero' && validSet.has(id))),
  ).slice(0, MAX_SECTION_ORDER_ITEMS);

  const rawOverrides =
    raw.builtInOverrides && typeof raw.builtInOverrides === 'object'
      ? (raw.builtInOverrides as Record<string, unknown>)
      : {};
  const builtInOverrides: Partial<
    Record<HomeSectionId, BuiltInSectionOverride>
  > = {};
  ALL_HOME_SECTIONS.forEach((secId) => {
    if (rawOverrides[secId]) {
      builtInOverrides[secId] = sanitizeBuiltInOverride(rawOverrides[secId]);
    }
  });

  const rawServiceOverrides =
    raw.serviceImageOverrides && typeof raw.serviceImageOverrides === 'object'
      ? (raw.serviceImageOverrides as Record<string, unknown>)
      : {};
  const serviceImageOverrides: Record<string, string> = {};
  Object.entries(rawServiceOverrides).forEach(([slug, url]) => {
    if (isSafeSectionMediaUrl(url)) {
      serviceImageOverrides[slug.slice(0, 40)] = String(url).trim();
    }
  });

  const rawGalleryOverrides =
    raw.serviceGalleryOverrides && typeof raw.serviceGalleryOverrides === 'object'
      ? (raw.serviceGalleryOverrides as Record<string, unknown>)
      : {};
  const serviceGalleryOverrides: Record<string, string[]> = {};
  Object.entries(rawGalleryOverrides).forEach(([slug, urls]) => {
    const key = slug.slice(0, 40);
    const safeUrls = Array.isArray(urls)
      ? urls
          .filter(isSafeSectionMediaUrl)
          .map((url) => String(url).trim())
          .filter(Boolean)
      : [];
    const uniqueUrls = Array.from(new Set(safeUrls)).slice(
      0,
      MAX_SERVICE_GALLERY_IMAGES,
    );
    if (uniqueUrls.length > 0) {
      serviceGalleryOverrides[key] = uniqueUrls;
    }
  });

  return {
    sectionOrder,
    hiddenSections,
    builtInOverrides,
    serviceImageOverrides,
    serviceGalleryOverrides,
    customSections: customSectionsRaw,
  };
}

export type FreestyleTemplateId = 'promo-banner' | 'split-showcase' | 'blank-canvas';

export function createFreestyleSectionFromTemplate(
  templateId: FreestyleTemplateId,
): FreestyleSection {
  const id = `custom-${Date.now().toString(36)}`;
  if (templateId === 'promo-banner') {
    return {
      id,
      name: 'بانر عروض دهب',
      title: 'بانر عروض دهب (Freestyle)',
      enabled: true,
      bgMode: 'gradient',
      bgColor: '#0f172a',
      bgGradient: 'ocean-blue',
      bgImageUrl: '',
      bgOverlayOpacity: 40,
      minHeightDesktop: 460,
      mobileMode: 'stack',
      padding: 'normal',
      elements: [
        {
          id: `${id}-el-1`,
          type: 'badge',
          x: 52,
          y: 12,
          w: 42,
          h: 11,
          zIndex: 3,
          rotation: 0,
          opacity: 100,
          textAr: 'عرض موسم دهب · معاينة مجانية',
          textEn: 'Dahab Season Offer',
          imageUrl: '',
          imageFit: 'cover',
          buttonHref: '',
          buttonTarget: 'none',
          bgColor: 'glass',
          textColor: '#ffffff',
          borderRadius: 'full',
          fontSize: 'sm',
          fontWeight: 'semibold',
          textAlign: 'center',
          shadow: 'none',
        },
        {
          id: `${id}-el-2`,
          type: 'heading',
          x: 50,
          y: 28,
          w: 45,
          h: 24,
          zIndex: 3,
          rotation: 0,
          opacity: 100,
          textAr: 'تجهيز شامل للفنادق والفيلات بأعلى استقرار',
          textEn: 'Complete Hotel & Villa Setup',
          imageUrl: '',
          imageFit: 'cover',
          buttonHref: '',
          buttonTarget: 'none',
          bgColor: 'transparent',
          textColor: '#ffffff',
          borderRadius: 'none',
          fontSize: '2xl',
          fontWeight: 'extrabold',
          textAlign: 'start',
          shadow: 'none',
        },
        {
          id: `${id}-el-3`,
          type: 'text',
          x: 50,
          y: 56,
          w: 45,
          h: 18,
          zIndex: 3,
          rotation: 0,
          opacity: 92,
          textAr: 'كاميرات Tiandy ملونة ليلاً + تغطية WiFi 6 شاملة + ضمان محلي معتمد في دهب.',
          textEn: 'Tiandy CCTV + WiFi 6 coverage with local warranty.',
          imageUrl: '',
          imageFit: 'cover',
          buttonHref: '',
          buttonTarget: 'none',
          bgColor: 'transparent',
          textColor: '#ffffff',
          borderRadius: 'none',
          fontSize: 'md',
          fontWeight: 'normal',
          textAlign: 'start',
          shadow: 'none',
        },
        {
          id: `${id}-el-4`,
          type: 'button',
          x: 65,
          y: 78,
          w: 30,
          h: 13,
          zIndex: 4,
          rotation: 0,
          opacity: 100,
          textAr: 'اطلب عرض سعر الآن',
          textEn: 'Request Quote',
          imageUrl: '',
          imageFit: 'cover',
          buttonHref: '',
          buttonTarget: 'whatsapp',
          bgColor: '#ffffff',
          textColor: '#0f172a',
          borderRadius: 'xl',
          fontSize: 'md',
          fontWeight: 'extrabold',
          textAlign: 'center',
          shadow: 'md',
        },
        {
          id: `${id}-el-5`,
          type: 'image',
          x: 4,
          y: 10,
          w: 42,
          h: 80,
          zIndex: 2,
          rotation: -1,
          opacity: 100,
          textAr: 'تجهيز شبكات وكاميرات دهب',
          textEn: 'Dahab Networking',
          imageUrl: '/src/assets/images/compumob_networking_1797015894965.webp',
          imageFit: 'cover',
          buttonHref: '',
          buttonTarget: 'none',
          bgColor: 'transparent',
          textColor: 'auto',
          borderRadius: 'xl',
          fontSize: 'md',
          fontWeight: 'normal',
          textAlign: 'center',
          shadow: 'xl',
        },
      ],
    };
  }

  if (templateId === 'split-showcase') {
    return {
      id,
      name: 'قسم صور ونص حر',
      title: 'معرض ومعلومات (Freestyle)',
      enabled: true,
      bgMode: 'solid',
      bgColor: '#f8fafc',
      bgGradient: 'ocean-blue',
      bgImageUrl: '',
      bgOverlayOpacity: 30,
      minHeightDesktop: 420,
      mobileMode: 'stack',
      padding: 'normal',
      elements: [
        {
          id: `${id}-el-1`,
          type: 'heading',
          x: 6,
          y: 18,
          w: 44,
          h: 30,
          zIndex: 2,
          rotation: 0,
          opacity: 100,
          textAr: 'حلول ذكية مصممة خصيصاً لبيئة دهب البحرية',
          textEn: 'Smart Solutions Tailored for Dahab',
          imageUrl: '',
          imageFit: 'cover',
          buttonHref: '',
          buttonTarget: 'none',
          bgColor: 'transparent',
          textColor: '#0f172a',
          borderRadius: 'none',
          fontSize: '2xl',
          fontWeight: 'extrabold',
          textAlign: 'start',
          shadow: 'none',
        },
        {
          id: `${id}-el-2`,
          type: 'text',
          x: 6,
          y: 52,
          w: 44,
          h: 24,
          zIndex: 2,
          rotation: 0,
          opacity: 90,
          textAr: 'معدات مقاومة للملوحة والرطوبة مع متابعة دورية وضمان معتمد.',
          textEn: 'Salt-resistant equipment with local warranty.',
          imageUrl: '',
          imageFit: 'cover',
          buttonHref: '',
          buttonTarget: 'none',
          bgColor: 'transparent',
          textColor: '#475569',
          borderRadius: 'none',
          fontSize: 'md',
          fontWeight: 'normal',
          textAlign: 'start',
          shadow: 'none',
        },
        {
          id: `${id}-el-3`,
          type: 'image',
          x: 53,
          y: 10,
          w: 42,
          h: 80,
          zIndex: 2,
          rotation: 0,
          opacity: 100,
          textAr: 'تركيبات احترافية',
          textEn: 'Professional installations',
          imageUrl: '/src/assets/images/hero_tiandy_dahab_1797013528406.webp',
          imageFit: 'cover',
          buttonHref: '',
          buttonTarget: 'none',
          bgColor: 'transparent',
          textColor: 'auto',
          borderRadius: 'xl',
          fontSize: 'md',
          fontWeight: 'normal',
          textAlign: 'center',
          shadow: 'xl',
        },
      ],
    };
  }

  // Blank canvas
  return {
    id,
    name: 'كانفاس فارغ',
    title: 'قسم مخصص جديد (Freestyle)',
    enabled: true,
    bgMode: 'gradient',
    bgColor: '#0f172a',
    bgGradient: 'tech-dark',
    bgImageUrl: '',
    bgOverlayOpacity: 40,
    minHeightDesktop: 400,
    mobileMode: 'stack',
    padding: 'normal',
    elements: [
      {
        id: `${id}-el-1`,
        type: 'heading',
        x: 10,
        y: 20,
        w: 80,
        h: 30,
        zIndex: 2,
        rotation: 0,
        opacity: 100,
        textAr: 'عنوان القسم المخصص الجديد',
        textEn: 'New Custom Section Heading',
        imageUrl: '',
        imageFit: 'cover',
        buttonHref: '',
        buttonTarget: 'none',
        bgColor: 'transparent',
        textColor: '#ffffff',
        borderRadius: 'none',
        fontSize: '2xl',
        fontWeight: 'extrabold',
        textAlign: 'center',
        shadow: 'none',
      },
    ],
  };
}

export function resolveEffectiveSectionOrder(
  config: PageSectionsConfig,
  fallbackOrder: string[],
): string[] {
  const list = config.sectionOrder.length > 0 ? config.sectionOrder : fallbackOrder;
  const validSet = new Set<string>([
    ...ALL_HOME_SECTIONS,
    ...config.customSections.map((s) => s.id),
  ]);
  const seen = new Set<string>();
  const filtered: string[] = [];
  for (const id of list) {
    if (validSet.has(id) && !seen.has(id)) {
      seen.add(id);
      filtered.push(id);
    }
  }
  validSet.forEach((id) => {
    if (!seen.has(id)) {
      seen.add(id);
      filtered.push(id);
    }
  });
  return filtered;
}

export function resolveEffectiveHiddenSections(
  config: PageSectionsConfig,
  fallbackHidden: string[],
): string[] {
  const usesSectionsConfig =
    config.sectionOrder.length > 0 || config.hiddenSections.length > 0;
  const source = usesSectionsConfig ? config.hiddenSections : fallbackHidden;
  const validSet = new Set<string>([
    ...ALL_HOME_SECTIONS,
    ...config.customSections.map((s) => s.id),
  ]);
  return Array.from(
    new Set(source.filter((id) => id !== 'hero' && validSet.has(id))),
  );
}

/**
 * Synchronizes built-in section order & visibility edited in the Layout tab
 * into PageSectionsConfig while preserving custom Freestyle sections and overrides.
 */
export function syncLayoutIntoPageSections(
  sections: PageSectionsConfig,
  layoutOrder: HomeSectionId[],
  layoutHidden: HomeSectionId[],
): PageSectionsConfig {
  const builtInSet = new Set<string>(ALL_HOME_SECTIONS);
  const customIds = new Set<string>(sections.customSections.map((s) => s.id));

  // Normalize built-in order from layout
  const cleanLayoutOrder: string[] = [];
  for (const id of layoutOrder) {
    if (builtInSet.has(id) && !cleanLayoutOrder.includes(id)) {
      cleanLayoutOrder.push(id);
    }
  }
  for (const id of ALL_HOME_SECTIONS) {
    if (!cleanLayoutOrder.includes(id)) {
      cleanLayoutOrder.push(id);
    }
  }

  let nextOrder: string[];
  if (customIds.size === 0) {
    nextOrder = cleanLayoutOrder;
  } else {
    // Keep custom Freestyle sections in their relative slots while updating built-in order
    const currentFull = resolveEffectiveSectionOrder(sections, cleanLayoutOrder);
    let builtInCursor = 0;
    nextOrder = [];
    for (const id of currentFull) {
      if (customIds.has(id)) {
        nextOrder.push(id);
      } else if (builtInCursor < cleanLayoutOrder.length) {
        nextOrder.push(cleanLayoutOrder[builtInCursor++]);
      }
    }
    while (builtInCursor < cleanLayoutOrder.length) {
      nextOrder.push(cleanLayoutOrder[builtInCursor++]);
    }
  }

  const customHidden = sections.hiddenSections.filter((id) => customIds.has(id));
  const cleanLayoutHidden = layoutHidden.filter(
    (id) => id !== 'hero' && builtInSet.has(id),
  );
  const nextHidden = Array.from(new Set([...cleanLayoutHidden, ...customHidden]));

  return sanitizePageSectionsConfig({
    ...sections,
    sectionOrder: nextOrder,
    hiddenSections: nextHidden,
  });
}

/**
 * Extracts built-in section order & hidden sections from PageSectionsConfig
 * so the Layout tab stays in sync with changes saved in Sections Studio.
 */
export function extractBuiltInOrderAndHidden(
  sections: PageSectionsConfig,
  fallbackOrder: HomeSectionId[],
  fallbackHidden: HomeSectionId[],
): { sectionOrder: HomeSectionId[]; hiddenSections: HomeSectionId[] } {
  const builtInSet = new Set<string>(ALL_HOME_SECTIONS);
  const fullOrder = resolveEffectiveSectionOrder(sections, fallbackOrder);
  const sectionOrder: HomeSectionId[] = [];
  for (const id of fullOrder) {
    if (builtInSet.has(id) && !sectionOrder.includes(id as HomeSectionId)) {
      sectionOrder.push(id as HomeSectionId);
    }
  }
  for (const id of ALL_HOME_SECTIONS) {
    if (!sectionOrder.includes(id)) {
      sectionOrder.push(id);
    }
  }

  const fullHidden = resolveEffectiveHiddenSections(sections, fallbackHidden);
  const hiddenSections = fullHidden.filter(
    (id): id is HomeSectionId => id !== 'hero' && builtInSet.has(id),
  );

  return { sectionOrder, hiddenSections };
}

export function reorderSectionList(
  list: string[],
  fromIdx: number,
  toIdx: number,
): string[] {
  if (
    fromIdx < 0 ||
    fromIdx >= list.length ||
    toIdx < 0 ||
    toIdx >= list.length
  ) {
    return [...list];
  }
  const next = [...list];
  const [removed] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, removed);
  return next;
}

export function clampElementBounds(
  el: FreestyleElement,
  dxPct: number,
  dyPct: number,
  dwPct: number,
  dhPct: number,
  isResize = false,
  snapGrid = false,
  snapStep = 5,
): FreestyleElement {
  let nextX = el.x;
  let nextY = el.y;
  let nextW = el.w;
  let nextH = el.h;

  if (isResize) {
    nextW = Math.max(10, Math.min(100 - el.x, el.w + dwPct));
    nextH = Math.max(10, Math.min(100 - el.y, el.h + dhPct));
  } else {
    nextX = Math.max(0, Math.min(100 - el.w, el.x + dxPct));
    nextY = Math.max(0, Math.min(100 - el.h, el.y + dyPct));
  }

  if (snapGrid && snapStep > 0) {
    nextX = Math.round(nextX / snapStep) * snapStep;
    nextY = Math.round(nextY / snapStep) * snapStep;
    nextW = Math.round(nextW / snapStep) * snapStep;
    nextH = Math.round(nextH / snapStep) * snapStep;
  }

  return {
    ...el,
    x: Number(nextX.toFixed(2)),
    y: Number(nextY.toFixed(2)),
    w: Number(nextW.toFixed(2)),
    h: Number(nextH.toFixed(2)),
  };
}
