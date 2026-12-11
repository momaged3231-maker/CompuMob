export type BgPatternCategoryId =
  | 'tech'
  | 'interactive'
  | 'dahab'
  | 'minimal'
  | 'hightech';

export type BgPatternMode =
  | 'dots'
  | 'blueprint'
  | 'circuit'
  | 'hexagon'
  | 'radar'
  | 'spotlight'
  | 'constellation'
  | 'aurora'
  | 'parallax'
  | 'beams'
  | 'dahab-horizon'
  | 'topographic'
  | 'sea-caustics'
  | 'sunset-glow'
  | 'sandstone'
  | 'mesh-gradient'
  | 'frosted-glass'
  | 'film-grain'
  | 'minimal-arcs'
  | 'monochrome-depth'
  | 'lens-flare'
  | 'signal-waves'
  | 'perspective-grid'
  | 'tech-matrix'
  | 'brushed-titanium'
  | 'minimal';

export type BgOverlayMode = 'none' | Exclude<BgPatternMode, 'minimal'>;

export type BgIntensityLevel = 'subtle' | 'balanced' | 'vivid';

export interface BgPatternDefinition {
  number: number;
  id: Exclude<BgPatternMode, 'minimal'>;
  category: BgPatternCategoryId;
  titleAr: string;
  englishName: string;
  descAr: string;
  isDynamic?: boolean;
  recommendedOverlay?: BgOverlayMode;
}

export interface BgPresetCombo {
  id: string;
  titleAr: string;
  descAr: string;
  bgPattern: Exclude<BgPatternMode, 'minimal'>;
  bgOverlay: BgOverlayMode;
  bgIntensity: BgIntensityLevel;
}

export const BG_CATEGORIES: {
  id: 'all' | BgPatternCategoryId;
  labelAr: string;
}[] = [
  { id: 'all', labelAr: 'الكل (25)' },
  { id: 'tech', labelAr: 'هندسية وتقنية' },
  { id: 'interactive', labelAr: 'تفاعلية مع الماوس والاسكرول' },
  { id: 'dahab', labelAr: 'مستوحاة من دهب وسيناء' },
  { id: 'minimal', labelAr: 'بسيطة وفخمة' },
  { id: 'hightech', labelAr: 'مستقبلية ومبهرة' },
];

export const BG_INTENSITY_OPTIONS: {
  id: BgIntensityLevel;
  labelAr: string;
  descAr: string;
}[] = [
  { id: 'subtle', labelAr: 'هادئ وخفيف', descAr: 'لمسة ناعمة جداً لا تشتت المحتوى' },
  { id: 'balanced', labelAr: 'متوازن (موصى به)', descAr: 'وضوح أنيق ومتناسق في النهاري والليلي' },
  { id: 'vivid', labelAr: 'واضح ومبهر', descAr: 'حضور بصري أقوى للخطوط والإضاءة' },
];

export const BACKGROUND_PATTERNS: BgPatternDefinition[] = [
  // 1-5: هندسية وتقنية
  {
    number: 1,
    id: 'dots',
    category: 'tech',
    titleAr: 'شبكة نقطية دقيقة',
    englishName: 'Dot Grid',
    descAr: 'نقاط تقنية دقيقة تتناغم بنعومة مع التوهج المرافق للماوس.',
    recommendedOverlay: 'spotlight',
  },
  {
    number: 2,
    id: 'blueprint',
    category: 'tech',
    titleAr: 'مخطط هندسي',
    englishName: 'Blueprint Grid',
    descAr: 'خطوط مخطط معماري وهندسي تعكس دقة تركيب الكاميرات والشبكات.',
    recommendedOverlay: 'radar',
  },
  {
    number: 3,
    id: 'circuit',
    category: 'tech',
    titleAr: 'خطوط دوائر إلكترونية',
    englishName: 'Subtle Circuit',
    descAr: 'مسارات إلكترونية فائقة النعومة مع نقاط توصيل مضيئة بهدوء.',
    recommendedOverlay: 'spotlight',
  },
  {
    number: 4,
    id: 'hexagon',
    category: 'tech',
    titleAr: 'شبكة سداسية',
    englishName: 'Hexagon Mesh',
    descAr: 'خلايا سداسية شفافة توحي بالحماية المتقدمة والأمان الذكي.',
    recommendedOverlay: 'constellation',
  },
  {
    number: 5,
    id: 'radar',
    category: 'tech',
    titleAr: 'خطوط مسح رادارية',
    englishName: 'Radar Rings',
    descAr: 'حلقات رادار متحدة المركز مع مسح ضوئي بطيء يوحي بالمراقبة الذكية.',
    isDynamic: true,
    recommendedOverlay: 'blueprint',
  },

  // 6-10: تفاعلية مع الماوس والاسكرول
  {
    number: 6,
    id: 'spotlight',
    category: 'interactive',
    titleAr: 'توهج متتبع للماوس',
    englishName: 'Cursor Spotlight',
    descAr: 'بقعة ضوء ناعمة تلاحق حركة الماوس بسلاسة وتكشف تفاصيل الخلفية.',
    isDynamic: true,
    recommendedOverlay: 'dots',
  },
  {
    number: 7,
    id: 'constellation',
    category: 'interactive',
    titleAr: 'شبكة تفاعلية متحركة',
    englishName: 'Constellation Nodes',
    descAr: 'نقاط وخطوط شبكية حية بالـ Canvas تنجذب برفق لمؤشر الماوس.',
    isDynamic: true,
    recommendedOverlay: 'mesh-gradient',
  },
  {
    number: 8,
    id: 'aurora',
    category: 'interactive',
    titleAr: 'تموجات ضوئية عند الاسكرول',
    englishName: 'Scroll Aurora',
    descAr: 'أمواج ضوئية أزرق بحري ولمسة ذهبية تنساب وتتحرك مع تمرير الصفحة.',
    isDynamic: true,
    recommendedOverlay: 'topographic',
  },
  {
    number: 9,
    id: 'parallax',
    category: 'interactive',
    titleAr: 'تأثير العمق المتدرج',
    englishName: 'Layered Parallax',
    descAr: 'طبقات هندسية شفافة تتحرك بسرعات متفاوتة أثناء التمرير لعمق بصري مبهر.',
    isDynamic: true,
    recommendedOverlay: 'dots',
  },
  {
    number: 10,
    id: 'beams',
    category: 'interactive',
    titleAr: 'شعاع ضوئي مائل',
    englishName: 'Diagonal Light Beams',
    descAr: 'أشعة ضوئية مائلة تتحرك وتتغير إضاءتها بانسيابية مع التمرير.',
    isDynamic: true,
    recommendedOverlay: 'blueprint',
  },

  // 11-15: مستوحاة من دهب وجنوب سيناء
  {
    number: 11,
    id: 'dahab-horizon',
    category: 'dahab',
    titleAr: 'تدرج بحر دهب والرمال',
    englishName: 'Dahab Horizon',
    descAr: 'تدرج هادئ يمزج زرقة بحر دهب العميقة بدفء رمال سيناء الذهبية.',
    recommendedOverlay: 'sea-caustics',
  },
  {
    number: 12,
    id: 'topographic',
    category: 'dahab',
    titleAr: 'خطوط كنتورية طبوغرافية',
    englishName: 'Sinai Topographic',
    descAr: 'خطوط تضاريس جبلية ناعمة مستوحاة من جبال جنوب سيناء.',
    recommendedOverlay: 'aurora',
  },
  {
    number: 13,
    id: 'sea-caustics',
    category: 'dahab',
    titleAr: 'تموجات مائية خافتة',
    englishName: 'Soft Sea Caustics',
    descAr: 'انعكاسات ضوء ماء البحر الهادئة بحركة بطيئة مريحة للعين.',
    isDynamic: true,
    recommendedOverlay: 'dahab-horizon',
  },
  {
    number: 14,
    id: 'sunset-glow',
    category: 'dahab',
    titleAr: 'أفق الغروب الدافئ',
    englishName: 'Warm Sunset Glow',
    descAr: 'توهج غروب سيناء الدافئ في أعلى الصفحة يتلاشى بسلاسة نحو الخلفية.',
    recommendedOverlay: 'film-grain',
  },
  {
    number: 15,
    id: 'sandstone',
    category: 'dahab',
    titleAr: 'ملمس الحجر الرملي الناعم',
    englishName: 'Warm Sandstone Texture',
    descAr: 'خامة رملية طبيعية فائقة النعومة تمنح دفئاً وفخامة راقية.',
    recommendedOverlay: 'minimal-arcs',
  },

  // 16-20: بسيطة وفخمة
  {
    number: 16,
    id: 'mesh-gradient',
    category: 'minimal',
    titleAr: 'تدرج شبكي ناعم',
    englishName: 'Soft Mesh Gradient',
    descAr: 'بقع لونية ضبابية هادئة تتنفس ببطء في الخلفية بلمسة عصرية.',
    isDynamic: true,
    recommendedOverlay: 'film-grain',
  },
  {
    number: 17,
    id: 'frosted-glass',
    category: 'minimal',
    titleAr: 'ملمس زجاجي ضبابي',
    englishName: 'Frosted Glass Layers',
    descAr: 'شرائط زجاجية شفافة ناعمة تبرز البطاقات والأزرار بأناقة.',
    recommendedOverlay: 'beams',
  },
  {
    number: 18,
    id: 'film-grain',
    category: 'minimal',
    titleAr: 'حبيبات سينمائية دقيقة',
    englishName: 'Micro Film Grain',
    descAr: 'نسيج سينمائي دقيق يكسر جمود المساحات السادة ويضيف فخامة.',
    recommendedOverlay: 'mesh-gradient',
  },
  {
    number: 19,
    id: 'minimal-arcs',
    category: 'minimal',
    titleAr: 'أقواس هندسية عصرية',
    englishName: 'Minimalist Arcs',
    descAr: 'أقواس هندسية واسعة وخفيفة تعطي اتساعاً وبساطة معمارية.',
    recommendedOverlay: 'spotlight',
  },
  {
    number: 20,
    id: 'monochrome-depth',
    category: 'minimal',
    titleAr: 'تباين أحادي أنيق',
    englishName: 'Monochrome Depth',
    descAr: 'تدرجات نظيفة وهادئة مع إضاءة مركزية ناعمة خلف العناوين.',
    recommendedOverlay: 'none',
  },

  // 21-25: مستقبلية وعصرية
  {
    number: 21,
    id: 'lens-flare',
    category: 'hightech',
    titleAr: 'عدسة كاميرا ضوئية',
    englishName: 'Optical Lens Flare',
    descAr: 'هالات ضوئية وحلقات بصرية مستوحاة من عدسات كاميرات المراقبة.',
    isDynamic: true,
    recommendedOverlay: 'dots',
  },
  {
    number: 22,
    id: 'signal-waves',
    category: 'hightech',
    titleAr: 'موجات إشارة واي فاي',
    englishName: 'Signal Waves',
    descAr: 'خطوط موجية انسيابية تعبر عن شبكات WiFi والربط اللاسلكي السريع.',
    recommendedOverlay: 'aurora',
  },
  {
    number: 23,
    id: 'perspective-grid',
    category: 'hightech',
    titleAr: 'أفق شبكي ثلاثي الأبعاد',
    englishName: '3D Perspective Grid',
    descAr: 'شبكة أفق مائلة ثلاثية الأبعاد تمنح الموقع طابعاً تقنياً متطوراً.',
    recommendedOverlay: 'beams',
  },
  {
    number: 24,
    id: 'tech-matrix',
    category: 'hightech',
    titleAr: 'مصفوفة بيانات ناعمة',
    englishName: 'Soft Tech Matrix',
    descAr: 'نقاط بيانات دقيقة تتلألأ ببطء وهدوء كأنها شبكة مراقبة حية.',
    isDynamic: true,
    recommendedOverlay: 'circuit',
  },
  {
    number: 25,
    id: 'brushed-titanium',
    category: 'hightech',
    titleAr: 'بريق معدني داكن',
    englishName: 'Brushed Titanium',
    descAr: 'ملمس معدني فاخر بلمعان خفيف يتفاعل مع زاوية حركة الماوس.',
    isDynamic: true,
    recommendedOverlay: 'spotlight',
  },
];

export const ALL_BG_PATTERN_IDS: BgPatternMode[] = [
  ...BACKGROUND_PATTERNS.map((p) => p.id),
  'minimal',
];

export const ALL_BG_OVERLAY_IDS: BgOverlayMode[] = [
  'none',
  ...BACKGROUND_PATTERNS.map((p) => p.id),
];

export const BG_PRESET_COMBOS: BgPresetCombo[] = [
  {
    id: 'dots-spotlight',
    titleAr: 'نقاط تقنية + توهج الماوس (1 + 6)',
    descAr: 'خفيفة جداً وأنيقة مع تفاعل ناعم لحركة المؤشر',
    bgPattern: 'dots',
    bgOverlay: 'spotlight',
    bgIntensity: 'balanced',
  },
  {
    id: 'sinai-aurora',
    titleAr: 'جبال سيناء + أورورا الاسكرول (12 + 8)',
    descAr: 'هوية دهب الفريدة مع تموجات ضوئية تتبع التمرير',
    bgPattern: 'topographic',
    bgOverlay: 'aurora',
    bgIntensity: 'balanced',
  },
  {
    id: 'hex-constellation',
    titleAr: 'شبكة سداسية + شبكة تفاعلية (4 + 7)',
    descAr: 'طابع أمان سيبراني ومراقبة ذكية بحركة مبهرة',
    bgPattern: 'hexagon',
    bgOverlay: 'constellation',
    bgIntensity: 'balanced',
  },
  {
    id: 'blueprint-radar',
    titleAr: 'مخطط هندسي + مسح راداري (2 + 5)',
    descAr: 'هوية كمبيوموب الهندسية مع حلقات مسح حيّة',
    bgPattern: 'blueprint',
    bgOverlay: 'radar',
    bgIntensity: 'balanced',
  },
  {
    id: 'dahab-caustics',
    titleAr: 'أفق بحر دهب + تموجات مائية (11 + 13)',
    descAr: 'أجواء البحر والرمال الهادئة مع انعكاسات ضوئية خافتة',
    bgPattern: 'dahab-horizon',
    bgOverlay: 'sea-caustics',
    bgIntensity: 'balanced',
  },
  {
    id: 'titanium-lens',
    titleAr: 'بريق تيتانيوم + عدسة ضوئية (25 + 21)',
    descAr: 'فخامة عالية مثالية لعرض كاميرات Tiandy والوضع الليلي',
    bgPattern: 'brushed-titanium',
    bgOverlay: 'lens-flare',
    bgIntensity: 'vivid',
  },
];

export function getBackgroundPatternById(
  id: BgPatternMode | BgOverlayMode,
): BgPatternDefinition | undefined {
  if (id === 'none') return undefined;
  if (id === 'minimal') {
    return BACKGROUND_PATTERNS.find((p) => p.id === 'monochrome-depth');
  }
  return BACKGROUND_PATTERNS.find((p) => p.id === id);
}

export function normalizeBgOverlay(
  base: BgPatternMode,
  overlay: BgOverlayMode,
): BgOverlayMode {
  if (overlay === 'none') return 'none';
  if (overlay === base) return 'none';
  return overlay;
}

export function pickRandomBackgroundMix(
  currentPattern?: BgPatternMode,
): { bgPattern: Exclude<BgPatternMode, 'minimal'>; bgOverlay: BgOverlayMode } {
  const pool = BACKGROUND_PATTERNS.filter((p) => p.id !== currentPattern);
  const chosen = pool[Math.floor(Math.random() * pool.length)] ?? BACKGROUND_PATTERNS[0];
  const overlayCandidates = BACKGROUND_PATTERNS.filter(
    (p) => p.id !== chosen.id && (p.isDynamic || p.category === 'interactive' || p.category === 'minimal'),
  );
  const overlay =
    overlayCandidates[Math.floor(Math.random() * overlayCandidates.length)]?.id ??
    'none';
  return {
    bgPattern: chosen.id,
    bgOverlay: overlay,
  };
}
