import type { Locale } from '../i18n/types';

export type EstimatorSystemMode = 'cctv' | 'networking' | 'bundle';
export type PropertyTypeId = 'villa' | 'hotel' | 'cafe' | 'shop';
export type DahabAreaId =
  | 'mashraba'
  | 'assalah'
  | 'lighthouse'
  | 'lagoon'
  | 'other_sinai';
export type CameraTierId = 'tiandy_2mp' | 'tiandy_4mp_color' | 'tiandy_8mp_ai';
export type RecordingDays = 15 | 30 | 60;
export type NetworkTierId = 'home_mesh' | 'business_pro' | 'resort_dual_wan';
export type EstimatorRoundingStep = 50 | 100 | 250 | 500;

export interface EstimatorInput {
  mode: EstimatorSystemMode;
  propertyType: PropertyTypeId;
  dahabArea: DahabAreaId;
  indoorCameras: number;
  outdoorCameras: number;
  cameraTier: CameraTierId;
  recordingDays: RecordingDays;
  roomsCount: number;
  floorsCount: number;
  outdoorZones: number;
  networkTier: NetworkTierId;
  includeUps: boolean;
}

export interface EstimatorLineItem {
  id: string;
  category: 'cctv' | 'networking' | 'cabling' | 'power' | 'logistics' | 'discount';
  label: string;
  spec: string;
  amountEgp: number;
}

export interface RecommendedHardwareSpecs {
  totalCameras: number;
  nvrChannels: number;
  storageTb: number;
  indoorAps: number;
  outdoorAps: number;
  poeSwitchPorts: number;
  upsLabel: string;
  estimatedDaysRange: string;
  freeInspectionInsideDahab: boolean;
}

export interface EstimatorResult {
  subtotalEgp: number;
  bundleDiscountEgp: number;
  estimatedTotalEgp: number;
  minTotalEgp: number;
  maxTotalEgp: number;
  lineItems: EstimatorLineItem[];
  specs: RecommendedHardwareSpecs;
}

export interface EstimatorPreset {
  id: string;
  labelAr: string;
  labelEn: string;
  propertyType: PropertyTypeId;
  input: EstimatorInput;
}

export interface CameraTierConfig {
  nameAr: string;
  descAr: string;
  indoorPrice: number;
  outdoorPrice: number;
  gbPerCamPerDay: number;
  nvrMultiplier: number;
}

export interface NetworkTierConfig {
  nameAr: string;
  descAr: string;
  indoorApPrice: number;
  outdoorApPrice: number;
  routerPrice: number;
  roomsPerAp: number;
}

export interface CostEstimatorConfig {
  configVersion: 1;
  enabledFeatures: {
    allowBundle: boolean;
    allowCctv: boolean;
    allowNetworking: boolean;
    allowUps: boolean;
    showPresets: boolean;
    showBreakdown: boolean;
    showWhatsAppCta: boolean;
    showBookingCta: boolean;
    showCopyBtn: boolean;
  };
  defaults: EstimatorInput;
  pricingRules: {
    bundleDiscountPercent: number;
    estimateVariancePercent: number;
    roundingStep: EstimatorRoundingStep;
    outsideDahabFeeEgp: number;
    currencyLabelAr: string;
    currencyLabelEn: string;
    whatsappNumber: string;
    propertyComplexity: Record<PropertyTypeId, number>;
  };
  limits: {
    maxIndoorCameras: number;
    maxOutdoorCameras: number;
    maxRooms: number;
    maxFloors: number;
    maxOutdoorZones: number;
  };
  cameraTiers: Record<CameraTierId, CameraTierConfig>;
  nvrPrices: {
    ch4: number;
    ch8: number;
    ch16: number;
    ch32: number;
  };
  storagePrices: {
    tb1: number;
    tb2: number;
    tb4: number;
    tb6: number;
    tb8: number;
    tb12: number;
    tb16: number;
  };
  networkTiers: Record<NetworkTierId, NetworkTierConfig>;
  poeSwitchPrices: {
    p4: number;
    p8: number;
    p16: number;
    p24: number;
    p48: number;
  };
  cablingLabor: {
    perCameraEgp: number;
    perApEgp: number;
    extraRoomThreshold: number;
    perExtraRoomEgp: number;
  };
  upsConfig: {
    smallEgp: number;
    smallLabel: string;
    mediumEgp: number;
    mediumLabel: string;
    heavyEgp: number;
    heavyLabel: string;
  };
  copyOverrides: {
    eyebrowAr: string;
    headingAr: string;
    subtitleAr: string;
    disclaimerAr: string;
    freeInspectionNoteAr: string;
    outsideDahabNoteAr: string;
  };
  presets: EstimatorPreset[];
}

export const DEFAULT_ESTIMATOR_INPUT: EstimatorInput = {
  mode: 'bundle',
  propertyType: 'villa',
  dahabArea: 'assalah',
  indoorCameras: 2,
  outdoorCameras: 4,
  cameraTier: 'tiandy_4mp_color',
  recordingDays: 30,
  roomsCount: 5,
  floorsCount: 2,
  outdoorZones: 1,
  networkTier: 'home_mesh',
  includeUps: true,
};

export const DAHAB_ESTIMATOR_PRESETS: EstimatorPreset[] = [
  {
    id: 'villa_assalah',
    labelAr: 'فيلا في العسلة (6 كاميرات + 5 غرف)',
    labelEn: 'Assalah Villa (6 cams + 5 rooms)',
    propertyType: 'villa',
    input: {
      mode: 'bundle',
      propertyType: 'villa',
      dahabArea: 'assalah',
      indoorCameras: 2,
      outdoorCameras: 4,
      cameraTier: 'tiandy_4mp_color',
      recordingDays: 30,
      roomsCount: 5,
      floorsCount: 2,
      outdoorZones: 1,
      networkTier: 'home_mesh',
      includeUps: true,
    },
  },
  {
    id: 'hotel_mashraba',
    labelAr: 'فندق في المشربة (16 كاميرا + 24 غرفة)',
    labelEn: 'Mashraba Hotel (16 cams + 24 rooms)',
    propertyType: 'hotel',
    input: {
      mode: 'bundle',
      propertyType: 'hotel',
      dahabArea: 'mashraba',
      indoorCameras: 6,
      outdoorCameras: 10,
      cameraTier: 'tiandy_4mp_color',
      recordingDays: 30,
      roomsCount: 24,
      floorsCount: 3,
      outdoorZones: 2,
      networkTier: 'resort_dual_wan',
      includeUps: true,
    },
  },
  {
    id: 'cafe_lighthouse',
    labelAr: 'كافيه على الممشى (8 كاميرات + تراس)',
    labelEn: 'Lighthouse Cafe (8 cams + terrace)',
    propertyType: 'cafe',
    input: {
      mode: 'bundle',
      propertyType: 'cafe',
      dahabArea: 'lighthouse',
      indoorCameras: 4,
      outdoorCameras: 4,
      cameraTier: 'tiandy_4mp_color',
      recordingDays: 30,
      roomsCount: 4,
      floorsCount: 1,
      outdoorZones: 1,
      networkTier: 'business_pro',
      includeUps: true,
    },
  },
  {
    id: 'shop_office',
    labelAr: 'محل أو مكتب (4 كاميرات)',
    labelEn: 'Shop / Office (4 cams)',
    propertyType: 'shop',
    input: {
      mode: 'cctv',
      propertyType: 'shop',
      dahabArea: 'lighthouse',
      indoorCameras: 3,
      outdoorCameras: 1,
      cameraTier: 'tiandy_2mp',
      recordingDays: 15,
      roomsCount: 2,
      floorsCount: 1,
      outdoorZones: 0,
      networkTier: 'home_mesh',
      includeUps: false,
    },
  },
];

export const DEFAULT_ESTIMATOR_CONFIG: CostEstimatorConfig = {
  configVersion: 1,
  enabledFeatures: {
    allowBundle: true,
    allowCctv: true,
    allowNetworking: true,
    allowUps: true,
    showPresets: true,
    showBreakdown: true,
    showWhatsAppCta: true,
    showBookingCta: true,
    showCopyBtn: true,
  },
  defaults: { ...DEFAULT_ESTIMATOR_INPUT },
  pricingRules: {
    bundleDiscountPercent: 7,
    estimateVariancePercent: 7,
    roundingStep: 250,
    outsideDahabFeeEgp: 1500,
    currencyLabelAr: 'ج.م',
    currencyLabelEn: 'EGP',
    whatsappNumber: '',
    propertyComplexity: {
      shop: 0.95,
      villa: 1.0,
      cafe: 1.05,
      hotel: 1.12,
    },
  },
  limits: {
    maxIndoorCameras: 24,
    maxOutdoorCameras: 32,
    maxRooms: 60,
    maxFloors: 5,
    maxOutdoorZones: 6,
  },
  cameraTiers: {
    tiandy_2mp: {
      nameAr: 'Tiandy 2MP Full HD',
      descAr: 'اقتصادية للغرف والمحلات',
      indoorPrice: 1450,
      outdoorPrice: 1750,
      gbPerCamPerDay: 14,
      nvrMultiplier: 1.0,
    },
    tiandy_4mp_color: {
      nameAr: 'Tiandy 4MP ColorMaker',
      descAr: 'رؤية ليلية ملونة · الأكثر طلباً في دهب',
      indoorPrice: 2250,
      outdoorPrice: 2750,
      gbPerCamPerDay: 22,
      nvrMultiplier: 1.15,
    },
    tiandy_8mp_ai: {
      nameAr: 'Tiandy 4K / 8MP AI Pro',
      descAr: 'تفاصيل دقيقة للفنادق والمداخل',
      indoorPrice: 3850,
      outdoorPrice: 4550,
      gbPerCamPerDay: 38,
      nvrMultiplier: 1.45,
    },
  },
  nvrPrices: {
    ch4: 3600,
    ch8: 5200,
    ch16: 8900,
    ch32: 15500,
  },
  storagePrices: {
    tb1: 2900,
    tb2: 4200,
    tb4: 6900,
    tb6: 9800,
    tb8: 12900,
    tb12: 18500,
    tb16: 24500,
  },
  networkTiers: {
    home_mesh: {
      nameAr: 'WiFi 6 Mesh',
      descAr: 'للفيلات والشقق والمكاتب',
      indoorApPrice: 2850,
      outdoorApPrice: 4200,
      routerPrice: 2100,
      roomsPerAp: 3.5,
    },
    business_pro: {
      nameAr: 'Omada / UniFi Pro',
      descAr: 'تحكم مركزي للكافيهات والفنادق',
      indoorApPrice: 4400,
      outdoorApPrice: 5600,
      routerPrice: 3800,
      roomsPerAp: 3.0,
    },
    resort_dual_wan: {
      nameAr: 'Resort Dual-WAN',
      descAr: 'دمج خطي إنترنت + فصل شبكة النزلاء',
      indoorApPrice: 5100,
      outdoorApPrice: 5600,
      routerPrice: 6800,
      roomsPerAp: 2.5,
    },
  },
  poeSwitchPrices: {
    p4: 1900,
    p8: 3200,
    p16: 6800,
    p24: 10900,
    p48: 18500,
  },
  cablingLabor: {
    perCameraEgp: 620,
    perApEgp: 950,
    extraRoomThreshold: 6,
    perExtraRoomEgp: 180,
  },
  upsConfig: {
    smallEgp: 2650,
    smallLabel: 'Mini DC / 650VA UPS',
    mediumEgp: 5400,
    mediumLabel: 'AVR UPS 1200-1500VA',
    heavyEgp: 11500,
    heavyLabel: 'Online UPS 2000-3000VA',
  },
  copyOverrides: {
    eyebrowAr: '',
    headingAr: '',
    subtitleAr: '',
    disclaimerAr: '',
    freeInspectionNoteAr: '',
    outsideDahabNoteAr: '',
  },
  presets: DAHAB_ESTIMATOR_PRESETS.map((p) => ({
    ...p,
    input: { ...p.input },
  })),
};

const VALID_MODES = new Set<EstimatorSystemMode>(['bundle', 'cctv', 'networking']);
const VALID_PROPS = new Set<PropertyTypeId>(['villa', 'hotel', 'cafe', 'shop']);
const VALID_AREAS = new Set<DahabAreaId>([
  'mashraba',
  'assalah',
  'lighthouse',
  'lagoon',
  'other_sinai',
]);
const VALID_CAM_TIERS = new Set<CameraTierId>([
  'tiandy_2mp',
  'tiandy_4mp_color',
  'tiandy_8mp_ai',
]);
const VALID_NET_TIERS = new Set<NetworkTierId>([
  'home_mesh',
  'business_pro',
  'resort_dual_wan',
]);
const VALID_RECORDING_DAYS = new Set<RecordingDays>([15, 30, 60]);
const VALID_ROUNDING_STEPS = new Set<EstimatorRoundingStep>([50, 100, 250, 500]);

export function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function clampFloat(
  value: unknown,
  min: number,
  max: number,
  fallback: number,
  decimals = 2,
): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  const clamped = Math.max(min, Math.min(max, num));
  const factor = 10 ** decimals;
  return Math.round(clamped * factor) / factor;
}

function clampMoney(value: unknown, fallback: number, max = 500000): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return clampInt(num, 0, max);
}

function cleanStr(value: unknown, maxLen: number, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  return value.trim().slice(0, maxLen);
}

function roundToNearest(value: number, step = 250): number {
  const safeStep = step > 0 ? step : 100;
  return Math.round(value / safeStep) * safeStep;
}

export function getEnabledEstimatorModes(
  config: CostEstimatorConfig = DEFAULT_ESTIMATOR_CONFIG,
): EstimatorSystemMode[] {
  const modes: EstimatorSystemMode[] = [];
  if (config.enabledFeatures.allowBundle) modes.push('bundle');
  if (config.enabledFeatures.allowCctv) modes.push('cctv');
  if (config.enabledFeatures.allowNetworking) modes.push('networking');
  return modes.length > 0 ? modes : ['bundle'];
}

function sanitizeEstimatorInput(
  raw: Partial<EstimatorInput> | undefined,
  limits: CostEstimatorConfig['limits'],
  allowedModes: EstimatorSystemMode[],
  allowUps: boolean,
): EstimatorInput {
  const rawMode = raw?.mode && VALID_MODES.has(raw.mode) ? raw.mode : DEFAULT_ESTIMATOR_INPUT.mode;
  const mode = allowedModes.includes(rawMode) ? rawMode : allowedModes[0];
  const propertyType =
    raw?.propertyType && VALID_PROPS.has(raw.propertyType)
      ? raw.propertyType
      : DEFAULT_ESTIMATOR_INPUT.propertyType;
  const dahabArea =
    raw?.dahabArea && VALID_AREAS.has(raw.dahabArea)
      ? raw.dahabArea
      : DEFAULT_ESTIMATOR_INPUT.dahabArea;
  const cameraTier =
    raw?.cameraTier && VALID_CAM_TIERS.has(raw.cameraTier)
      ? raw.cameraTier
      : DEFAULT_ESTIMATOR_INPUT.cameraTier;
  const networkTier =
    raw?.networkTier && VALID_NET_TIERS.has(raw.networkTier)
      ? raw.networkTier
      : DEFAULT_ESTIMATOR_INPUT.networkTier;
  const recordingDays =
    raw?.recordingDays && VALID_RECORDING_DAYS.has(raw.recordingDays)
      ? raw.recordingDays
      : DEFAULT_ESTIMATOR_INPUT.recordingDays;

  const indoorCameras = clampInt(
    raw?.indoorCameras ?? DEFAULT_ESTIMATOR_INPUT.indoorCameras,
    0,
    limits.maxIndoorCameras,
  );
  let outdoorCameras = clampInt(
    raw?.outdoorCameras ?? DEFAULT_ESTIMATOR_INPUT.outdoorCameras,
    0,
    limits.maxOutdoorCameras,
  );
  if ((mode === 'cctv' || mode === 'bundle') && indoorCameras + outdoorCameras === 0) {
    outdoorCameras = 1;
  }

  return {
    mode,
    propertyType,
    dahabArea,
    indoorCameras,
    outdoorCameras,
    cameraTier,
    recordingDays,
    roomsCount: clampInt(
      raw?.roomsCount ?? DEFAULT_ESTIMATOR_INPUT.roomsCount,
      1,
      limits.maxRooms,
    ),
    floorsCount: clampInt(
      raw?.floorsCount ?? DEFAULT_ESTIMATOR_INPUT.floorsCount,
      1,
      limits.maxFloors,
    ),
    outdoorZones: clampInt(
      raw?.outdoorZones ?? DEFAULT_ESTIMATOR_INPUT.outdoorZones,
      0,
      limits.maxOutdoorZones,
    ),
    networkTier,
    includeUps: allowUps ? Boolean(raw?.includeUps ?? DEFAULT_ESTIMATOR_INPUT.includeUps) : false,
  };
}

export function sanitizeEstimatorConfig(
  raw: Partial<CostEstimatorConfig> | null | undefined,
): CostEstimatorConfig {
  const def = DEFAULT_ESTIMATOR_CONFIG;
  if (!raw || typeof raw !== 'object') {
    return {
      ...def,
      enabledFeatures: { ...def.enabledFeatures },
      defaults: { ...def.defaults },
      pricingRules: {
        ...def.pricingRules,
        propertyComplexity: { ...def.pricingRules.propertyComplexity },
      },
      limits: { ...def.limits },
      cameraTiers: {
        tiandy_2mp: { ...def.cameraTiers.tiandy_2mp },
        tiandy_4mp_color: { ...def.cameraTiers.tiandy_4mp_color },
        tiandy_8mp_ai: { ...def.cameraTiers.tiandy_8mp_ai },
      },
      nvrPrices: { ...def.nvrPrices },
      storagePrices: { ...def.storagePrices },
      networkTiers: {
        home_mesh: { ...def.networkTiers.home_mesh },
        business_pro: { ...def.networkTiers.business_pro },
        resort_dual_wan: { ...def.networkTiers.resort_dual_wan },
      },
      poeSwitchPrices: { ...def.poeSwitchPrices },
      cablingLabor: { ...def.cablingLabor },
      upsConfig: { ...def.upsConfig },
      copyOverrides: { ...def.copyOverrides },
      presets: def.presets.map((p) => ({ ...p, input: { ...p.input } })),
    };
  }

  const rawFeat = raw.enabledFeatures;
  let allowBundle = rawFeat?.allowBundle ?? def.enabledFeatures.allowBundle;
  const allowCctv = rawFeat?.allowCctv ?? def.enabledFeatures.allowCctv;
  const allowNetworking = rawFeat?.allowNetworking ?? def.enabledFeatures.allowNetworking;
  if (!allowBundle && !allowCctv && !allowNetworking) {
    allowBundle = true;
  }
  const enabledFeatures = {
    allowBundle: Boolean(allowBundle),
    allowCctv: Boolean(allowCctv),
    allowNetworking: Boolean(allowNetworking),
    allowUps: Boolean(rawFeat?.allowUps ?? def.enabledFeatures.allowUps),
    showPresets: Boolean(rawFeat?.showPresets ?? def.enabledFeatures.showPresets),
    showBreakdown: Boolean(rawFeat?.showBreakdown ?? def.enabledFeatures.showBreakdown),
    showWhatsAppCta: Boolean(rawFeat?.showWhatsAppCta ?? def.enabledFeatures.showWhatsAppCta),
    showBookingCta: Boolean(rawFeat?.showBookingCta ?? def.enabledFeatures.showBookingCta),
    showCopyBtn: Boolean(rawFeat?.showCopyBtn ?? def.enabledFeatures.showCopyBtn),
  };

  const rawLimits = raw.limits;
  const limits = {
    maxIndoorCameras: clampInt(
      rawLimits?.maxIndoorCameras ?? def.limits.maxIndoorCameras,
      1,
      64,
    ),
    maxOutdoorCameras: clampInt(
      rawLimits?.maxOutdoorCameras ?? def.limits.maxOutdoorCameras,
      1,
      64,
    ),
    maxRooms: clampInt(rawLimits?.maxRooms ?? def.limits.maxRooms, 1, 150),
    maxFloors: clampInt(rawLimits?.maxFloors ?? def.limits.maxFloors, 1, 12),
    maxOutdoorZones: clampInt(
      rawLimits?.maxOutdoorZones ?? def.limits.maxOutdoorZones,
      0,
      20,
    ),
  };

  const allowedModes: EstimatorSystemMode[] = [];
  if (enabledFeatures.allowBundle) allowedModes.push('bundle');
  if (enabledFeatures.allowCctv) allowedModes.push('cctv');
  if (enabledFeatures.allowNetworking) allowedModes.push('networking');

  const defaults = sanitizeEstimatorInput(
    raw.defaults,
    limits,
    allowedModes,
    enabledFeatures.allowUps,
  );

  const rawRules = raw.pricingRules;
  const rawStep = rawRules?.roundingStep as EstimatorRoundingStep | undefined;
  const rawPhone = cleanStr(rawRules?.whatsappNumber, 24, '').replace(/[^0-9]/g, '');

  const pricingRules: CostEstimatorConfig['pricingRules'] = {
    bundleDiscountPercent: clampInt(
      rawRules?.bundleDiscountPercent ?? def.pricingRules.bundleDiscountPercent,
      0,
      50,
    ),
    estimateVariancePercent: clampInt(
      rawRules?.estimateVariancePercent ?? def.pricingRules.estimateVariancePercent,
      0,
      30,
    ),
    roundingStep:
      rawStep && VALID_ROUNDING_STEPS.has(rawStep)
        ? rawStep
        : def.pricingRules.roundingStep,
    outsideDahabFeeEgp: clampMoney(
      rawRules?.outsideDahabFeeEgp,
      def.pricingRules.outsideDahabFeeEgp,
      50000,
    ),
    currencyLabelAr:
      cleanStr(rawRules?.currencyLabelAr, 16, def.pricingRules.currencyLabelAr) ||
      def.pricingRules.currencyLabelAr,
    currencyLabelEn:
      cleanStr(rawRules?.currencyLabelEn, 16, def.pricingRules.currencyLabelEn) ||
      def.pricingRules.currencyLabelEn,
    whatsappNumber: rawPhone.length >= 8 ? rawPhone : '',
    propertyComplexity: {
      shop: clampFloat(
        rawRules?.propertyComplexity?.shop,
        0.5,
        2.5,
        def.pricingRules.propertyComplexity.shop,
      ),
      villa: clampFloat(
        rawRules?.propertyComplexity?.villa,
        0.5,
        2.5,
        def.pricingRules.propertyComplexity.villa,
      ),
      cafe: clampFloat(
        rawRules?.propertyComplexity?.cafe,
        0.5,
        2.5,
        def.pricingRules.propertyComplexity.cafe,
      ),
      hotel: clampFloat(
        rawRules?.propertyComplexity?.hotel,
        0.5,
        2.5,
        def.pricingRules.propertyComplexity.hotel,
      ),
    },
  };

  const sanitizeCamTier = (id: CameraTierId): CameraTierConfig => {
    const src = raw.cameraTiers?.[id];
    const base = def.cameraTiers[id];
    return {
      nameAr: cleanStr(src?.nameAr, 60, base.nameAr) || base.nameAr,
      descAr: cleanStr(src?.descAr, 120, base.descAr) || base.descAr,
      indoorPrice: clampMoney(src?.indoorPrice, base.indoorPrice),
      outdoorPrice: clampMoney(src?.outdoorPrice, base.outdoorPrice),
      gbPerCamPerDay: clampInt(src?.gbPerCamPerDay ?? base.gbPerCamPerDay, 1, 200),
      nvrMultiplier: clampFloat(src?.nvrMultiplier, 0.5, 3.0, base.nvrMultiplier),
    };
  };

  const cameraTiers: Record<CameraTierId, CameraTierConfig> = {
    tiandy_2mp: sanitizeCamTier('tiandy_2mp'),
    tiandy_4mp_color: sanitizeCamTier('tiandy_4mp_color'),
    tiandy_8mp_ai: sanitizeCamTier('tiandy_8mp_ai'),
  };

  const nvrPrices = {
    ch4: clampMoney(raw.nvrPrices?.ch4, def.nvrPrices.ch4),
    ch8: clampMoney(raw.nvrPrices?.ch8, def.nvrPrices.ch8),
    ch16: clampMoney(raw.nvrPrices?.ch16, def.nvrPrices.ch16),
    ch32: clampMoney(raw.nvrPrices?.ch32, def.nvrPrices.ch32),
  };

  const storagePrices = {
    tb1: clampMoney(raw.storagePrices?.tb1, def.storagePrices.tb1),
    tb2: clampMoney(raw.storagePrices?.tb2, def.storagePrices.tb2),
    tb4: clampMoney(raw.storagePrices?.tb4, def.storagePrices.tb4),
    tb6: clampMoney(raw.storagePrices?.tb6, def.storagePrices.tb6),
    tb8: clampMoney(raw.storagePrices?.tb8, def.storagePrices.tb8),
    tb12: clampMoney(raw.storagePrices?.tb12, def.storagePrices.tb12),
    tb16: clampMoney(raw.storagePrices?.tb16, def.storagePrices.tb16),
  };

  const sanitizeNetTier = (id: NetworkTierId): NetworkTierConfig => {
    const src = raw.networkTiers?.[id];
    const base = def.networkTiers[id];
    return {
      nameAr: cleanStr(src?.nameAr, 60, base.nameAr) || base.nameAr,
      descAr: cleanStr(src?.descAr, 120, base.descAr) || base.descAr,
      indoorApPrice: clampMoney(src?.indoorApPrice, base.indoorApPrice),
      outdoorApPrice: clampMoney(src?.outdoorApPrice, base.outdoorApPrice),
      routerPrice: clampMoney(src?.routerPrice, base.routerPrice),
      roomsPerAp: clampFloat(src?.roomsPerAp, 0.5, 20, base.roomsPerAp, 1),
    };
  };

  const networkTiers: Record<NetworkTierId, NetworkTierConfig> = {
    home_mesh: sanitizeNetTier('home_mesh'),
    business_pro: sanitizeNetTier('business_pro'),
    resort_dual_wan: sanitizeNetTier('resort_dual_wan'),
  };

  const poeSwitchPrices = {
    p4: clampMoney(raw.poeSwitchPrices?.p4, def.poeSwitchPrices.p4),
    p8: clampMoney(raw.poeSwitchPrices?.p8, def.poeSwitchPrices.p8),
    p16: clampMoney(raw.poeSwitchPrices?.p16, def.poeSwitchPrices.p16),
    p24: clampMoney(raw.poeSwitchPrices?.p24, def.poeSwitchPrices.p24),
    p48: clampMoney(raw.poeSwitchPrices?.p48, def.poeSwitchPrices.p48),
  };

  const cablingLabor = {
    perCameraEgp: clampMoney(raw.cablingLabor?.perCameraEgp, def.cablingLabor.perCameraEgp, 50000),
    perApEgp: clampMoney(raw.cablingLabor?.perApEgp, def.cablingLabor.perApEgp, 50000),
    extraRoomThreshold: clampInt(
      raw.cablingLabor?.extraRoomThreshold ?? def.cablingLabor.extraRoomThreshold,
      0,
      100,
    ),
    perExtraRoomEgp: clampMoney(
      raw.cablingLabor?.perExtraRoomEgp,
      def.cablingLabor.perExtraRoomEgp,
      50000,
    ),
  };

  const upsConfig = {
    smallEgp: clampMoney(raw.upsConfig?.smallEgp, def.upsConfig.smallEgp),
    smallLabel: cleanStr(raw.upsConfig?.smallLabel, 60, def.upsConfig.smallLabel) || def.upsConfig.smallLabel,
    mediumEgp: clampMoney(raw.upsConfig?.mediumEgp, def.upsConfig.mediumEgp),
    mediumLabel: cleanStr(raw.upsConfig?.mediumLabel, 60, def.upsConfig.mediumLabel) || def.upsConfig.mediumLabel,
    heavyEgp: clampMoney(raw.upsConfig?.heavyEgp, def.upsConfig.heavyEgp),
    heavyLabel: cleanStr(raw.upsConfig?.heavyLabel, 60, def.upsConfig.heavyLabel) || def.upsConfig.heavyLabel,
  };

  const copyOverrides = {
    eyebrowAr: cleanStr(raw.copyOverrides?.eyebrowAr, 120, ''),
    headingAr: cleanStr(raw.copyOverrides?.headingAr, 180, ''),
    subtitleAr: cleanStr(raw.copyOverrides?.subtitleAr, 360, ''),
    disclaimerAr: cleanStr(raw.copyOverrides?.disclaimerAr, 360, ''),
    freeInspectionNoteAr: cleanStr(raw.copyOverrides?.freeInspectionNoteAr, 160, ''),
    outsideDahabNoteAr: cleanStr(raw.copyOverrides?.outsideDahabNoteAr, 160, ''),
  };

  const rawPresets = Array.isArray(raw.presets) ? raw.presets : def.presets;
  const seenPresetIds = new Set<string>();
  const presets: EstimatorPreset[] = [];
  for (let i = 0; i < rawPresets.length && presets.length < 6; i += 1) {
    const item = rawPresets[i];
    if (!item || typeof item !== 'object') continue;
    const rawId = cleanStr(item.id, 40, `preset_${i + 1}`).replace(/[^a-zA-Z0-9_-]/g, '_');
    const id = seenPresetIds.has(rawId) || !rawId ? `preset_${i + 1}` : rawId;
    seenPresetIds.add(id);
    const labelAr = cleanStr(item.labelAr, 90, `نموذج ${i + 1}`) || `نموذج ${i + 1}`;
    const labelEn = cleanStr(item.labelEn, 90, labelAr) || labelAr;
    const input = sanitizeEstimatorInput(item.input, limits, allowedModes, enabledFeatures.allowUps);
    presets.push({
      id,
      labelAr,
      labelEn,
      propertyType: input.propertyType,
      input,
    });
  }

  return {
    configVersion: 1,
    enabledFeatures,
    defaults,
    pricingRules,
    limits,
    cameraTiers,
    nvrPrices,
    storagePrices,
    networkTiers,
    poeSwitchPrices,
    cablingLabor,
    upsConfig,
    copyOverrides,
    presets,
  };
}

export function applyGlobalPriceAdjustment(
  config: CostEstimatorConfig,
  percentDelta: number,
): CostEstimatorConfig {
  const safeDelta = Math.max(-50, Math.min(200, percentDelta));
  const factor = 1 + safeDelta / 100;
  const scale = (price: number) => Math.max(0, Math.round((price * factor) / 50) * 50);

  return sanitizeEstimatorConfig({
    ...config,
    pricingRules: {
      ...config.pricingRules,
      outsideDahabFeeEgp: scale(config.pricingRules.outsideDahabFeeEgp),
    },
    cameraTiers: {
      tiandy_2mp: {
        ...config.cameraTiers.tiandy_2mp,
        indoorPrice: scale(config.cameraTiers.tiandy_2mp.indoorPrice),
        outdoorPrice: scale(config.cameraTiers.tiandy_2mp.outdoorPrice),
      },
      tiandy_4mp_color: {
        ...config.cameraTiers.tiandy_4mp_color,
        indoorPrice: scale(config.cameraTiers.tiandy_4mp_color.indoorPrice),
        outdoorPrice: scale(config.cameraTiers.tiandy_4mp_color.outdoorPrice),
      },
      tiandy_8mp_ai: {
        ...config.cameraTiers.tiandy_8mp_ai,
        indoorPrice: scale(config.cameraTiers.tiandy_8mp_ai.indoorPrice),
        outdoorPrice: scale(config.cameraTiers.tiandy_8mp_ai.outdoorPrice),
      },
    },
    nvrPrices: {
      ch4: scale(config.nvrPrices.ch4),
      ch8: scale(config.nvrPrices.ch8),
      ch16: scale(config.nvrPrices.ch16),
      ch32: scale(config.nvrPrices.ch32),
    },
    storagePrices: {
      tb1: scale(config.storagePrices.tb1),
      tb2: scale(config.storagePrices.tb2),
      tb4: scale(config.storagePrices.tb4),
      tb6: scale(config.storagePrices.tb6),
      tb8: scale(config.storagePrices.tb8),
      tb12: scale(config.storagePrices.tb12),
      tb16: scale(config.storagePrices.tb16),
    },
    networkTiers: {
      home_mesh: {
        ...config.networkTiers.home_mesh,
        indoorApPrice: scale(config.networkTiers.home_mesh.indoorApPrice),
        outdoorApPrice: scale(config.networkTiers.home_mesh.outdoorApPrice),
        routerPrice: scale(config.networkTiers.home_mesh.routerPrice),
      },
      business_pro: {
        ...config.networkTiers.business_pro,
        indoorApPrice: scale(config.networkTiers.business_pro.indoorApPrice),
        outdoorApPrice: scale(config.networkTiers.business_pro.outdoorApPrice),
        routerPrice: scale(config.networkTiers.business_pro.routerPrice),
      },
      resort_dual_wan: {
        ...config.networkTiers.resort_dual_wan,
        indoorApPrice: scale(config.networkTiers.resort_dual_wan.indoorApPrice),
        outdoorApPrice: scale(config.networkTiers.resort_dual_wan.outdoorApPrice),
        routerPrice: scale(config.networkTiers.resort_dual_wan.routerPrice),
      },
    },
    poeSwitchPrices: {
      p4: scale(config.poeSwitchPrices.p4),
      p8: scale(config.poeSwitchPrices.p8),
      p16: scale(config.poeSwitchPrices.p16),
      p24: scale(config.poeSwitchPrices.p24),
      p48: scale(config.poeSwitchPrices.p48),
    },
    cablingLabor: {
      ...config.cablingLabor,
      perCameraEgp: scale(config.cablingLabor.perCameraEgp),
      perApEgp: scale(config.cablingLabor.perApEgp),
      perExtraRoomEgp: scale(config.cablingLabor.perExtraRoomEgp),
    },
    upsConfig: {
      ...config.upsConfig,
      smallEgp: scale(config.upsConfig.smallEgp),
      mediumEgp: scale(config.upsConfig.mediumEgp),
      heavyEgp: scale(config.upsConfig.heavyEgp),
    },
  });
}

export function pickNvrChannels(totalCameras: number): number {
  if (totalCameras <= 0) return 0;
  if (totalCameras <= 4) return 4;
  if (totalCameras <= 8) return 8;
  if (totalCameras <= 16) return 16;
  return 32;
}

export function pickStorageTier(
  totalCameras: number,
  cameraTier: CameraTierId,
  recordingDays: RecordingDays,
  config: CostEstimatorConfig = DEFAULT_ESTIMATOR_CONFIG,
): { tb: number; priceEgp: number } {
  if (totalCameras <= 0) return { tb: 0, priceEgp: 0 };
  const tiers: { tb: number; priceEgp: number }[] = [
    { tb: 1, priceEgp: config.storagePrices.tb1 },
    { tb: 2, priceEgp: config.storagePrices.tb2 },
    { tb: 4, priceEgp: config.storagePrices.tb4 },
    { tb: 6, priceEgp: config.storagePrices.tb6 },
    { tb: 8, priceEgp: config.storagePrices.tb8 },
    { tb: 12, priceEgp: config.storagePrices.tb12 },
    { tb: 16, priceEgp: config.storagePrices.tb16 },
  ];
  const requiredGb =
    totalCameras * config.cameraTiers[cameraTier].gbPerCamPerDay * recordingDays;
  const requiredTb = requiredGb / 920; // usable TB accounting for filesystem overhead
  const found = tiers.find((tier) => tier.tb >= requiredTb);
  return found ?? tiers[tiers.length - 1];
}

export function pickPoeSwitchPorts(totalEndpoints: number): number {
  if (totalEndpoints <= 0) return 0;
  if (totalEndpoints <= 4) return 4;
  if (totalEndpoints <= 8) return 8;
  if (totalEndpoints <= 16) return 16;
  if (totalEndpoints <= 24) return 24;
  return 48;
}

interface EstimatorCalcCopy {
  camerasLabel: (tier: string) => string;
  camerasSpec: (indoor: number, outdoor: number) => string;
  nvrLabel: string;
  nvrSpec: (channels: number, tb: number, days: number) => string;
  apsLabel: (tier: string) => string;
  apsSpec: (indoor: number, rooms: number, floors: number, outdoor: number) => string;
  routerDualWanLabel: string;
  routerCoreLabel: string;
  routerDualWanSpec: string;
  routerCoreSpec: string;
  cablingLabel: string;
  cablingSpec: (ports: number) => string;
  upsNotIncluded: string;
  upsLabel: string;
  upsSpec: (ups: string) => string;
  logisticsLabel: string;
  logisticsSpec: string;
  bundleDiscountLabel: (pct: number) => string;
  bundleDiscountSpec: string;
  daysRanges: [string, string, string, string];
  areaLabels: Record<DahabAreaId, string>;
  propLabels: Record<PropertyTypeId, string>;
  waGreeting: string;
  waIntro: string;
  waPropertyLine: (prop: string, area: string) => string;
  waCctvLine: (
    total: number,
    indoor: number,
    outdoor: number,
    ch: number,
    tb: number,
    days: number,
  ) => string;
  waNetLine: (
    rooms: number,
    floors: number,
    indoorAps: number,
    outdoorAps: number,
  ) => string;
  waUpsLine: (ups: string) => string;
  waExactTotal: (formatted: string) => string;
  waRangeTotal: (minFormatted: string, maxFormatted: string) => string;
}

const ESTIMATOR_CALC_COPY: Record<Locale, EstimatorCalcCopy> = {
  ar: {
    camerasLabel: (tier) => `كاميرات ${tier}`,
    camerasSpec: (indoor, outdoor) => `${indoor} داخلية · ${outdoor} خارجية IP67`,
    nvrLabel: 'جهاز التسجيل NVR + هارد مراقبة',
    nvrSpec: (ch, tb, days) => `NVR ${ch} قناة · هارد ${tb}TB (${days} يوم)`,
    apsLabel: (tier) => `نقاط توزيع ${tier}`,
    apsSpec: (indoor, rooms, floors, outdoor) =>
      `${indoor} داخلية (${rooms} غرفة / ${floors} طابق)${outdoor > 0 ? ` · ${outdoor} خارجية IP67` : ''}`,
    routerDualWanLabel: 'راوتر Dual-WAN دمج خطوط + وحدة تحكم',
    routerCoreLabel: 'راوتر رئيسي وإدارة الشبكة',
    routerDualWanSpec: 'دمج خطي إنترنت + فصل شبكة النزلاء VLAN',
    routerCoreSpec: 'تنظيم سرعة المستخدمين واستقرار البث',
    cablingLabel: 'سويتش PoE وكابلات Cat6 والتركيب المحمي',
    cablingSpec: (ports) =>
      `سويتش ${ports} منفذ · مواسير مقاومة للشمس والملوحة + برمجة`,
    upsNotIncluded: 'غير مضاف',
    upsLabel: 'حماية الطاقة الاحتياطية (UPS)',
    upsSpec: (ups) => `${ups} لتشغيل النظام دون انقطاع عند تذبذب الكهرباء`,
    logisticsLabel: 'انتقالات فريق التركيب خارج دهب (جنوب سيناء)',
    logisticsSpec: 'شرم الشيخ / نويبع / سانت كاترين',
    bundleDiscountLabel: (pct) =>
      `خصم الباقة المتكاملة (كاميرات + شبكات ${pct}%)`,
    bundleDiscountSpec: 'توفير في التمديدات المشتركة وزيارة التركيب',
    daysRanges: ['يوم واحد', '1 – 2 يوم', '2 – 3 أيام', '3 – 5 أيام'],
    areaLabels: {
      mashraba: 'المشربة - دهب',
      assalah: 'العسلة - دهب',
      lighthouse: 'الممشى / اللايت هاوس - دهب',
      lagoon: 'اللاجونا / المسبط - دهب',
      other_sinai: 'جنوب سيناء (خارج دهب)',
    },
    propLabels: {
      villa: 'فيلا / منزل',
      hotel: 'فندق / كامب سياحي',
      cafe: 'مطعم / كافيه / مركز غوص',
      shop: 'محل تجاري / مكتب',
    },
    waGreeting: 'مرحباً فريق Compu Mob في دهب،',
    waIntro:
      'أرغب في معاينة مجانية وتأكيد التسعيرة التقديرية التالية من حاسبة الموقع:',
    waPropertyLine: (prop, area) => `• نوع المكان: ${prop} (${area})`,
    waCctvLine: (total, indoor, outdoor, ch, tb, days) =>
      `• كاميرات المراقبة: ${total} كاميرا (${indoor} داخلية + ${outdoor} خارجية) · NVR ${ch} قناة · هارد ${tb}TB (${days} يوم)`,
    waNetLine: (rooms, floors, indoorAps, outdoorAps) =>
      `• الشبكات و WiFi: ${rooms} غرفة / ${floors} طابق · ${indoorAps} نقطة داخلية${outdoorAps > 0 ? ` + ${outdoorAps} خارجية` : ''}`,
    waUpsLine: (ups) => `• حماية الكهرباء: ${ups}`,
    waExactTotal: (formatted) => `• التكلفة التقديرية: ${formatted}`,
    waRangeTotal: (minF, maxF) => `• النطاق التقديري: من ${minF} إلى ${maxF}`,
  },
  en: {
    camerasLabel: (tier) => `${tier} Cameras`,
    camerasSpec: (indoor, outdoor) => `${indoor} indoor · ${outdoor} outdoor IP67`,
    nvrLabel: 'NVR Recorder + Surveillance HDD',
    nvrSpec: (ch, tb, days) => `${ch}-CH NVR · ${tb}TB HDD (${days} days)`,
    apsLabel: (tier) => `${tier} Access Points`,
    apsSpec: (indoor, rooms, floors, outdoor) =>
      `${indoor} indoor (${rooms} rooms / ${floors} fl.)${outdoor > 0 ? ` · ${outdoor} outdoor IP67` : ''}`,
    routerDualWanLabel: 'Dual-WAN Load-Balance Router & Controller',
    routerCoreLabel: 'Core Router & Network Controller',
    routerDualWanSpec: 'Dual-WAN failover + Guest VLAN isolation',
    routerCoreSpec: 'Bandwidth management & seamless roaming',
    cablingLabel: 'PoE Switch, Cat6 Cabling & Installation',
    cablingSpec: (ports) =>
      `${ports}-port PoE · UV/coastal conduit & full commissioning`,
    upsNotIncluded: 'Not included',
    upsLabel: 'UPS Power Backup Protection',
    upsSpec: (ups) => `${ups} keeping cameras & WiFi online during outages`,
    logisticsLabel: 'South Sinai Mobilization (Outside Dahab)',
    logisticsSpec: 'Sharm El-Sheikh / Nuweiba / St. Catherine',
    bundleDiscountLabel: (pct) =>
      `Integrated Bundle Saving (CCTV + WiFi ${pct}%)`,
    bundleDiscountSpec: 'Shared conduit, PoE rack & engineering visit',
    daysRanges: ['1 day', '1–2 days', '2–3 days', '3–5 days'],
    areaLabels: {
      mashraba: 'Mashraba, Dahab',
      assalah: 'Assalah, Dahab',
      lighthouse: 'Lighthouse / Promenade, Dahab',
      lagoon: 'Lagoon / Masbat, Dahab',
      other_sinai: 'South Sinai (Outside Dahab)',
    },
    propLabels: {
      villa: 'Villa / Home',
      hotel: 'Hotel / Camp',
      cafe: 'Cafe / Restaurant / Dive Center',
      shop: 'Shop / Office',
    },
    waGreeting: 'Hello Compu Mob Dahab team,',
    waIntro:
      'I would like to schedule a free site inspection to confirm this online estimate:',
    waPropertyLine: (prop, area) => `• Property: ${prop} (${area})`,
    waCctvLine: (total, indoor, outdoor, ch, tb, days) =>
      `• CCTV System: ${total} cameras (${indoor} indoor + ${outdoor} outdoor) · ${ch}-CH NVR · ${tb}TB HDD (${days} days)`,
    waNetLine: (rooms, floors, indoorAps, outdoorAps) =>
      `• Networking & WiFi: ${rooms} rooms / ${floors} floors · ${indoorAps} indoor APs${outdoorAps > 0 ? ` + ${outdoorAps} outdoor APs` : ''}`,
    waUpsLine: (ups) => `• Power Backup: ${ups}`,
    waExactTotal: (formatted) => `• Estimated Total: ${formatted}`,
    waRangeTotal: (minF, maxF) => `• Estimated Range: ${minF} – ${maxF}`,
  },
  de: {
    camerasLabel: (tier) => `${tier} Kameras`,
    camerasSpec: (indoor, outdoor) => `${indoor} Innen · ${outdoor} Außen IP67`,
    nvrLabel: 'NVR-Rekorder + Überwachungs-Festplatte',
    nvrSpec: (ch, tb, days) => `${ch}-Kanal NVR · ${tb}TB HDD (${days} Tage)`,
    apsLabel: (tier) => `${tier} Access Points`,
    apsSpec: (indoor, rooms, floors, outdoor) =>
      `${indoor} Innen (${rooms} Räume / ${floors} Etg.)${outdoor > 0 ? ` · ${outdoor} Außen IP67` : ''}`,
    routerDualWanLabel: 'Dual-WAN Load-Balance Router & Controller',
    routerCoreLabel: 'Haupt-Router & Netzwerk-Controller',
    routerDualWanSpec: 'Dual-WAN-Ausfallsicherheit + Gäste-VLAN-Trennung',
    routerCoreSpec: 'Bandbreitensteuerung & nahtloses Roaming',
    cablingLabel: 'PoE-Switch, Cat6-Verkabelung & Montage',
    cablingSpec: (ports) =>
      `${ports}-Port PoE · UV-/Küsten-Schutzrohre & Inbetriebnahme`,
    upsNotIncluded: 'Nicht enthalten',
    upsLabel: 'USV-Notstromschutz (UPS)',
    upsSpec: (ups) => `${ups} hält Kameras & WLAN bei Stromausfall aktiv`,
    logisticsLabel: 'Anfahrt Süd-Sinai (außerhalb Dahab)',
    logisticsSpec: 'Scharm El-Scheich / Nuweiba / St. Katharina',
    bundleDiscountLabel: (pct) => `Kombi-Rabatt (CCTV + WLAN ${pct}%)`,
    bundleDiscountSpec: 'Gemeinsame Kabelführung & Techniker-Einsatz',
    daysRanges: ['1 Tag', '1–2 Tage', '2–3 Tage', '3–5 Tage'],
    areaLabels: {
      mashraba: 'Mashraba, Dahab',
      assalah: 'Assalah, Dahab',
      lighthouse: 'Lighthouse / Promenade, Dahab',
      lagoon: 'Lagoon / Masbat, Dahab',
      other_sinai: 'Süd-Sinai (außerhalb Dahab)',
    },
    propLabels: {
      villa: 'Villa / Haus',
      hotel: 'Hotel / Camp',
      cafe: 'Café / Restaurant / Tauchbasis',
      shop: 'Geschäft / Büro',
    },
    waGreeting: 'Hallo Compu Mob Dahab Team,',
    waIntro:
      'ich möchte eine kostenlose Besichtigung vereinbaren, um diese Online-Schätzung zu bestätigen:',
    waPropertyLine: (prop, area) => `• Objekt: ${prop} (${area})`,
    waCctvLine: (total, indoor, outdoor, ch, tb, days) =>
      `• Kamerasystem: ${total} Kameras (${indoor} Innen + ${outdoor} Außen) · ${ch}-Kanal NVR · ${tb}TB HDD (${days} Tage)`,
    waNetLine: (rooms, floors, indoorAps, outdoorAps) =>
      `• Netzwerk & WLAN: ${rooms} Räume / ${floors} Etagen · ${indoorAps} Innen-APs${outdoorAps > 0 ? ` + ${outdoorAps} Außen-APs` : ''}`,
    waUpsLine: (ups) => `• Notstromschutz: ${ups}`,
    waExactTotal: (formatted) => `• Geschätzte Gesamtkosten: ${formatted}`,
    waRangeTotal: (minF, maxF) => `• Geschätzter Bereich: ${minF} – ${maxF}`,
  },
  fr: {
    camerasLabel: (tier) => `Caméras ${tier}`,
    camerasSpec: (indoor, outdoor) =>
      `${indoor} int. · ${outdoor} ext. IP67`,
    nvrLabel: 'Enregistreur NVR + Disque de surveillance',
    nvrSpec: (ch, tb, days) => `NVR ${ch} canaux · HDD ${tb}To (${days} jours)`,
    apsLabel: (tier) => `Points d'accès ${tier}`,
    apsSpec: (indoor, rooms, floors, outdoor) =>
      `${indoor} int. (${rooms} pièces / ${floors} ét.)${outdoor > 0 ? ` · ${outdoor} ext. IP67` : ''}`,
    routerDualWanLabel: 'Routeur Dual-WAN & Contrôleur réseau',
    routerCoreLabel: 'Routeur principal & gestion réseau',
    routerDualWanSpec: 'Basculement Dual-WAN + isolation VLAN invités',
    routerCoreSpec: 'Gestion de bande passante & itinérance fluide',
    cablingLabel: 'Switch PoE, câblage Cat6 & installation',
    cablingSpec: (ports) =>
      `Switch PoE ${ports} ports · gaines anti-UV/sel & mise en service`,
    upsNotIncluded: 'Non inclus',
    upsLabel: 'Onduleur de secours (UPS)',
    upsSpec: (ups) => `${ups} maintenant caméras & WiFi actifs en cas de coupure`,
    logisticsLabel: 'Déplacement Sinaï du Sud (hors Dahab)',
    logisticsSpec: 'Charm el-Cheikh / Nuweiba / Sainte-Catherine',
    bundleDiscountLabel: (pct) =>
      `Remise pack intégré (Caméras + WiFi ${pct}%)`,
    bundleDiscountSpec: 'Câblage mutualisé & intervention technique unique',
    daysRanges: ['1 jour', '1–2 jours', '2–3 jours', '3–5 jours'],
    areaLabels: {
      mashraba: 'Mashraba, Dahab',
      assalah: 'Assalah, Dahab',
      lighthouse: 'Lighthouse / Promenade, Dahab',
      lagoon: 'Lagoon / Masbat, Dahab',
      other_sinai: 'Sinaï du Sud (hors Dahab)',
    },
    propLabels: {
      villa: 'Villa / Maison',
      hotel: 'Hôtel / Camp',
      cafe: 'Café / Restaurant / Centre de plongée',
      shop: 'Boutique / Bureau',
    },
    waGreeting: 'Bonjour équipe Compu Mob Dahab,',
    waIntro:
      'je souhaite planifier une visite gratuite pour confirmer cette estimation en ligne :',
    waPropertyLine: (prop, area) => `• Lieu : ${prop} (${area})`,
    waCctvLine: (total, indoor, outdoor, ch, tb, days) =>
      `• Vidéosurveillance : ${total} caméras (${indoor} int. + ${outdoor} ext.) · NVR ${ch} ch · ${tb}To (${days} j)`,
    waNetLine: (rooms, floors, indoorAps, outdoorAps) =>
      `• Réseau & WiFi : ${rooms} pièces / ${floors} étages · ${indoorAps} AP int.${outdoorAps > 0 ? ` + ${outdoorAps} AP ext.` : ''}`,
    waUpsLine: (ups) => `• Onduleur UPS : ${ups}`,
    waExactTotal: (formatted) => `• Total estimé : ${formatted}`,
    waRangeTotal: (minF, maxF) => `• Fourchette estimée : ${minF} – ${maxF}`,
  },
  ru: {
    camerasLabel: (tier) => `Камеры ${tier}`,
    camerasSpec: (indoor, outdoor) =>
      `${indoor} внутр. · ${outdoor} уличн. IP67`,
    nvrLabel: 'Видеорегистратор NVR + диск наблюдения',
    nvrSpec: (ch, tb, days) => `NVR ${ch} кан. · HDD ${tb}ТБ (${days} дн.)`,
    apsLabel: (tier) => `Точки доступа ${tier}`,
    apsSpec: (indoor, rooms, floors, outdoor) =>
      `${indoor} внутр. (${rooms} комн. / ${floors} эт.)${outdoor > 0 ? ` · ${outdoor} уличн. IP67` : ''}`,
    routerDualWanLabel: 'Dual-WAN роутер с резервированием + контроллер',
    routerCoreLabel: 'Главный роутер и контроллер сети',
    routerDualWanSpec: 'Резерв двух каналов + гостевой VLAN',
    routerCoreSpec: 'Контроль скорости и бесшовный роуминг',
    cablingLabel: 'PoE-коммутатор, кабель Cat6 и монтаж',
    cablingSpec: (ports) =>
      `PoE ${ports} портов · УФ/морская гофра и настройка`,
    upsNotIncluded: 'Не добавлено',
    upsLabel: 'Резервное питание (UPS / ИБП)',
    upsSpec: (ups) => `${ups} для работы камер и WiFi при перебоях света`,
    logisticsLabel: 'Выезд по Южному Синаю (вне Дахаба)',
    logisticsSpec: 'Шарм-эль-Шейх / Нувейба / Св. Екатерина',
    bundleDiscountLabel: (pct) => `Скидка за комплект (CCTV + WiFi ${pct}%)`,
    bundleDiscountSpec: 'Общая прокладка кабеля и единый выезд инженеров',
    daysRanges: ['1 день', '1–2 дня', '2–3 дня', '3–5 дней'],
    areaLabels: {
      mashraba: 'Машраба, Дахаб',
      assalah: 'Ассала, Дахаб',
      lighthouse: 'Лайтхаус / Набережная, Дахаб',
      lagoon: 'Лагуна / Масбат, Дахаб',
      other_sinai: 'Южный Синай (вне Дахаба)',
    },
    propLabels: {
      villa: 'Вилла / Дом',
      hotel: 'Отель / Кемп',
      cafe: 'Кафе / Ресторан / Дайв-центр',
      shop: 'Магазин / Офис',
    },
    waGreeting: 'Здравствуйте, команда Compu Mob Дахаб!',
    waIntro:
      'Хочу заказать бесплатный осмотр объекта и уточнить этот онлайн-расчёт:',
    waPropertyLine: (prop, area) => `• Объект: ${prop} (${area})`,
    waCctvLine: (total, indoor, outdoor, ch, tb, days) =>
      `• Видеонаблюдение: ${total} камер (${indoor} внутр. + ${outdoor} уличн.) · NVR ${ch} кан. · ${tb}ТБ (${days} дн.)`,
    waNetLine: (rooms, floors, indoorAps, outdoorAps) =>
      `• Сеть и WiFi: ${rooms} комн. / ${floors} эт. · ${indoorAps} внутр. AP${outdoorAps > 0 ? ` + ${outdoorAps} уличн. AP` : ''}`,
    waUpsLine: (ups) => `• Резервное питание: ${ups}`,
    waExactTotal: (formatted) => `• Ориентировочная сумма: ${formatted}`,
    waRangeTotal: (minF, maxF) => `• Ориентировочный диапазон: ${minF} – ${maxF}`,
  },
  zh: {
    camerasLabel: (tier) => `${tier} 摄像头`,
    camerasSpec: (indoor, outdoor) => `室内 ${indoor} 台 · 室外 IP67 ${outdoor} 台`,
    nvrLabel: 'NVR 录像机 + 监控专用硬盘',
    nvrSpec: (ch, tb, days) => `${ch} 路 NVR · ${tb}TB 硬盘（保存 ${days} 天）`,
    apsLabel: (tier) => `${tier} 无线 AP`,
    apsSpec: (indoor, rooms, floors, outdoor) =>
      `室内 ${indoor} 台（${rooms} 房 / ${floors} 层）${outdoor > 0 ? ` · 室外 IP67 ${outdoor} 台` : ''}`,
    routerDualWanLabel: 'Dual-WAN 双线容灾路由与控制器',
    routerCoreLabel: '核心路由器与网络控制器',
    routerDualWanSpec: '双宽带备份 + 访客 VLAN 隔离',
    routerCoreSpec: '带宽管理与无缝漫游',
    cablingLabel: 'PoE 交换机、Cat6 网线与施工',
    cablingSpec: (ports) => `${ports} 口 PoE · 防紫外线/耐海风穿管与调试`,
    upsNotIncluded: '未包含',
    upsLabel: 'UPS 不间断电源保护',
    upsSpec: (ups) => `${ups}，停电时保障监控与 WiFi 稳定运行`,
    logisticsLabel: '南西奈跨区差旅（达哈卜以外）',
    logisticsSpec: '沙姆沙伊赫 / 努韦巴 / 圣凯瑟琳',
    bundleDiscountLabel: (pct) => `组合套餐优惠（监控 + WiFi ${pct}%）`,
    bundleDiscountSpec: '共享穿管布线与一次工程师勘测',
    daysRanges: ['1 天', '1–2 天', '2–3 天', '3–5 天'],
    areaLabels: {
      mashraba: '马什拉巴，达哈卜',
      assalah: '阿萨拉，达哈卜',
      lighthouse: '灯塔 / 海滨步道，达哈卜',
      lagoon: '泻湖 / 马斯巴特，达哈卜',
      other_sinai: '南西奈（达哈卜以外）',
    },
    propLabels: {
      villa: '别墅 / 住宅',
      hotel: '酒店 / 营地',
      cafe: '咖啡馆 / 餐厅 / 潜店',
      shop: '商铺 / 办公室',
    },
    waGreeting: '您好 Compu Mob 达哈卜团队！',
    waIntro: '我想预约免费现场勘测，并确认以下在线估算方案：',
    waPropertyLine: (prop, area) => `• 物业类型：${prop}（${area}）`,
    waCctvLine: (total, indoor, outdoor, ch, tb, days) =>
      `• 监控系统：${total} 台（室内 ${indoor} + 室外 ${outdoor}）· ${ch} 路 NVR · ${tb}TB（${days} 天）`,
    waNetLine: (rooms, floors, indoorAps, outdoorAps) =>
      `• WiFi 网络：${rooms} 房 / ${floors} 层 · 室内 AP ${indoorAps} 台${outdoorAps > 0 ? ` + 室外 AP ${outdoorAps} 台` : ''}`,
    waUpsLine: (ups) => `• 备电保护：${ups}`,
    waExactTotal: (formatted) => `• 预估总价：${formatted}`,
    waRangeTotal: (minF, maxF) => `• 预估范围：${minF} – ${maxF}`,
  },
  ko: {
    camerasLabel: (tier) => `${tier} 카메라`,
    camerasSpec: (indoor, outdoor) => `실내 ${indoor}대 · 실외 IP67 ${outdoor}대`,
    nvrLabel: 'NVR 녹화기 + 보안용 HDD',
    nvrSpec: (ch, tb, days) => `${ch}채널 NVR · ${tb}TB HDD (${days}일 보존)`,
    apsLabel: (tier) => `${tier} 무선 AP`,
    apsSpec: (indoor, rooms, floors, outdoor) =>
      `실내 ${indoor}대 (${rooms}실 / ${floors}층)${outdoor > 0 ? ` · 실외 IP67 ${outdoor}대` : ''}`,
    routerDualWanLabel: 'Dual-WAN 이중화 라우터 및 컨트롤러',
    routerCoreLabel: '코어 라우터 및 네트워크 컨트롤러',
    routerDualWanSpec: '이중 회선 백업 + 게스트 VLAN 분리',
    routerCoreSpec: '대역폭 제어 및 끊김 없는 로밍',
    cablingLabel: 'PoE 스위치, Cat6 배선 및 시공',
    cablingSpec: (ports) => `PoE ${ports}포트 · 해안용 방수 배관 및 세팅`,
    upsNotIncluded: '미포함',
    upsLabel: 'UPS 비상 전원 보호',
    upsSpec: (ups) => `${ups} — 정전 시에도 카메라 및 WiFi 유지`,
    logisticsLabel: '남시나이 출장비 (다합 외 지역)',
    logisticsSpec: '샤름 엘 셰이크 / 누웨이바 / 세인트 캐서린',
    bundleDiscountLabel: (pct) => `통합 패키지 할인 (CCTV + WiFi ${pct}%)`,
    bundleDiscountSpec: '공용 배관 시공 및 통합 엔지니어 방문',
    daysRanges: ['1일', '1–2일', '2–3일', '3–5일'],
    areaLabels: {
      mashraba: '마슈라바, 다합',
      assalah: '아살라, 다합',
      lighthouse: '라이트하우스 / 산책로, 다합',
      lagoon: '라군 / 마스바트, 다합',
      other_sinai: '남시나이 (다합 외)',
    },
    propLabels: {
      villa: '빌라 / 주택',
      hotel: '호텔 / 캠프',
      cafe: '카페 / 레스토랑 / 다이빙 센터',
      shop: '매장 / 사무실',
    },
    waGreeting: '안녕하세요 Compu Mob 다합 팀!',
    waIntro: '아래 온라인 견적을 확인하기 위해 무료 현장 방문 점검을 요청드립니다:',
    waPropertyLine: (prop, area) => `• 시설: ${prop} (${area})`,
    waCctvLine: (total, indoor, outdoor, ch, tb, days) =>
      `• CCTV: ${total}대 (실내 ${indoor} + 실외 ${outdoor}) · ${ch}채널 NVR · ${tb}TB (${days}일)`,
    waNetLine: (rooms, floors, indoorAps, outdoorAps) =>
      `• WiFi 네트워크: ${rooms}실 / ${floors}층 · 실내 AP ${indoorAps}대${outdoorAps > 0 ? ` + 실외 AP ${outdoorAps}대` : ''}`,
    waUpsLine: (ups) => `• 비상 전원: ${ups}`,
    waExactTotal: (formatted) => `• 예상 총액: ${formatted}`,
    waRangeTotal: (minF, maxF) => `• 예상 범위: ${minF} – ${maxF}`,
  },
  ja: {
    camerasLabel: (tier) => `${tier} カメラ`,
    camerasSpec: (indoor, outdoor) => `屋内 ${indoor}台 · 屋外 IP67 ${outdoor}台`,
    nvrLabel: 'NVR録画機 + 監視用HDD',
    nvrSpec: (ch, tb, days) => `${ch}ch NVR · ${tb}TB HDD（${days}日保存）`,
    apsLabel: (tier) => `${tier} アクセスポイント`,
    apsSpec: (indoor, rooms, floors, outdoor) =>
      `屋内 ${indoor}台（${rooms}部屋 / ${floors}階）${outdoor > 0 ? ` · 屋外 IP67 ${outdoor}台` : ''}`,
    routerDualWanLabel: 'Dual-WAN 冗長ルーター & コントローラー',
    routerCoreLabel: 'コアルーター & ネットワークコントローラー',
    routerDualWanSpec: '2回線冗長 + ゲストVLAN分離',
    routerCoreSpec: '帯域制御とシームレスローミング',
    cablingLabel: 'PoEスイッチ・Cat6配線・施工一式',
    cablingSpec: (ports) => `PoE ${ports}ポート · 耐塩/UV配管・設定`,
    upsNotIncluded: '含まれません',
    upsLabel: 'UPS 無停電電源保護',
    upsSpec: (ups) => `${ups}（停電時もカメラ・WiFiを維持）`,
    logisticsLabel: '南シナイ出張費（ダハブ市外）',
    logisticsSpec: 'シャルム・エル・シェイク / ヌウェイバ / セント・キャサリン',
    bundleDiscountLabel: (pct) => `セット割引（カメラ + WiFi ${pct}%）`,
    bundleDiscountSpec: '共通配管・一括エンジニア施工',
    daysRanges: ['1日', '1–2日', '2–3日', '3–5日'],
    areaLabels: {
      mashraba: 'マシュラバ（ダハブ）',
      assalah: 'アサラ（ダハブ）',
      lighthouse: 'ライトハウス / 遊歩道（ダハブ）',
      lagoon: 'ラグーン / マスバト（ダハブ）',
      other_sinai: '南シナイ（ダハブ市外）',
    },
    propLabels: {
      villa: 'ヴィラ / 住宅',
      hotel: 'ホテル / キャンプ',
      cafe: 'カフェ / レストラン / ダイブセンター',
      shop: '店舗 / オフィス',
    },
    waGreeting: 'こんにちは Compu Mob ダハブの皆様',
    waIntro: '以下のオンライン概算見積もりについて無料現地調査をお願いします：',
    waPropertyLine: (prop, area) => `• 施設: ${prop}（${area}）`,
    waCctvLine: (total, indoor, outdoor, ch, tb, days) =>
      `• 防犯カメラ: ${total}台（屋内 ${indoor} + 屋外 ${outdoor}）· ${ch}ch NVR · ${tb}TB（${days}日）`,
    waNetLine: (rooms, floors, indoorAps, outdoorAps) =>
      `• WiFiネットワーク: ${rooms}部屋 / ${floors}階 · 屋内AP ${indoorAps}台${outdoorAps > 0 ? ` + 屋外AP ${outdoorAps}台` : ''}`,
    waUpsLine: (ups) => `• 電源保護: ${ups}`,
    waExactTotal: (formatted) => `• 概算合計: ${formatted}`,
    waRangeTotal: (minF, maxF) => `• 概算レンジ: ${minF} – ${maxF}`,
  },
};

export function calculateSystemEstimate(
  rawInput: EstimatorInput,
  locale: Locale = 'ar',
  config: CostEstimatorConfig = DEFAULT_ESTIMATOR_CONFIG,
): EstimatorResult {
  const isAr = locale === 'ar';
  const t = ESTIMATOR_CALC_COPY[locale];
  const includeCctv = rawInput.mode === 'cctv' || rawInput.mode === 'bundle';
  const includeNet = rawInput.mode === 'networking' || rawInput.mode === 'bundle';

  const indoorCameras = includeCctv
    ? clampInt(rawInput.indoorCameras, 0, config.limits.maxIndoorCameras)
    : 0;
  let outdoorCameras = includeCctv
    ? clampInt(rawInput.outdoorCameras, 0, config.limits.maxOutdoorCameras)
    : 0;
  if (includeCctv && indoorCameras + outdoorCameras === 0) {
    outdoorCameras = 1;
  }
  const totalCameras = indoorCameras + outdoorCameras;

  const roomsCount = includeNet
    ? clampInt(rawInput.roomsCount, 1, config.limits.maxRooms)
    : 0;
  const floorsCount = includeNet
    ? clampInt(rawInput.floorsCount, 1, config.limits.maxFloors)
    : 0;
  const outdoorZones = includeNet
    ? clampInt(rawInput.outdoorZones, 0, config.limits.maxOutdoorZones)
    : 0;

  const complexity =
    config.pricingRules.propertyComplexity[rawInput.propertyType] ?? 1.0;
  const lineItems: EstimatorLineItem[] = [];

  let nvrChannels = 0;
  let storageTb = 0;

  // 1. CCTV Hardware & Storage
  if (includeCctv) {
    const tierPricing = config.cameraTiers[rawInput.cameraTier];
    const camerasCost =
      indoorCameras * tierPricing.indoorPrice +
      outdoorCameras * tierPricing.outdoorPrice;

    const tierShortName = isAr
      ? tierPricing.nameAr
      : rawInput.cameraTier === 'tiandy_2mp'
        ? 'Tiandy 2MP HD'
        : rawInput.cameraTier === 'tiandy_4mp_color'
          ? 'Tiandy 4MP ColorMaker'
          : 'Tiandy 8MP / 4K AI';

    lineItems.push({
      id: 'cctv-cameras',
      category: 'cctv',
      label: t.camerasLabel(tierShortName),
      spec: t.camerasSpec(indoorCameras, outdoorCameras),
      amountEgp: camerasCost,
    });

    nvrChannels = pickNvrChannels(totalCameras);
    const baseNvrCost =
      nvrChannels === 4
        ? config.nvrPrices.ch4
        : nvrChannels === 8
          ? config.nvrPrices.ch8
          : nvrChannels === 16
            ? config.nvrPrices.ch16
            : config.nvrPrices.ch32;
    const nvrCost = roundToNearest(baseNvrCost * tierPricing.nvrMultiplier, 100);
    const storage = pickStorageTier(
      totalCameras,
      rawInput.cameraTier,
      rawInput.recordingDays,
      config,
    );
    storageTb = storage.tb;

    lineItems.push({
      id: 'cctv-nvr-storage',
      category: 'cctv',
      label: t.nvrLabel,
      spec: t.nvrSpec(nvrChannels, storageTb, rawInput.recordingDays),
      amountEgp: nvrCost + storage.priceEgp,
    });
  }

  // 2. Networking & WiFi 6 Hardware
  let indoorAps = 0;
  let outdoorAps = 0;
  if (includeNet) {
    const netTierCfg = config.networkTiers[rawInput.networkTier];
    const roomsPerAp = Math.max(0.5, netTierCfg.roomsPerAp);

    indoorAps = Math.max(floorsCount, Math.ceil(roomsCount / roomsPerAp));
    outdoorAps = outdoorZones;

    const apsCost =
      indoorAps * netTierCfg.indoorApPrice +
      outdoorAps * netTierCfg.outdoorApPrice;

    const netTierLabel = isAr
      ? netTierCfg.nameAr
      : rawInput.networkTier === 'resort_dual_wan'
        ? 'WiFi 6 Resort Pro'
        : rawInput.networkTier === 'business_pro'
          ? 'Omada / UniFi WiFi 6'
          : 'WiFi 6 Mesh';

    lineItems.push({
      id: 'net-aps',
      category: 'networking',
      label: t.apsLabel(netTierLabel),
      spec: t.apsSpec(indoorAps, roomsCount, floorsCount, outdoorAps),
      amountEgp: apsCost,
    });

    const coreRouterCost = netTierCfg.routerPrice;

    lineItems.push({
      id: 'net-router',
      category: 'networking',
      label:
        rawInput.networkTier === 'resort_dual_wan'
          ? t.routerDualWanLabel
          : t.routerCoreLabel,
      spec:
        rawInput.networkTier === 'resort_dual_wan'
          ? t.routerDualWanSpec
          : t.routerCoreSpec,
      amountEgp: coreRouterCost,
    });
  }

  // 3. PoE Switch, Cat6 Cabling, Weatherproof Conduit & Installation
  const totalEndpoints = totalCameras + indoorAps + outdoorAps;
  const poeSwitchPorts = pickPoeSwitchPorts(totalEndpoints);
  const poeSwitchCost =
    poeSwitchPorts === 4
      ? config.poeSwitchPrices.p4
      : poeSwitchPorts === 8
        ? config.poeSwitchPrices.p8
        : poeSwitchPorts === 16
          ? config.poeSwitchPrices.p16
          : poeSwitchPorts === 24
            ? config.poeSwitchPrices.p24
            : poeSwitchPorts === 48
              ? config.poeSwitchPrices.p48
              : 0;

  const extraRooms =
    includeNet && roomsCount > config.cablingLabor.extraRoomThreshold
      ? roomsCount - config.cablingLabor.extraRoomThreshold
      : 0;
  const cablingLaborBase =
    totalCameras * config.cablingLabor.perCameraEgp +
    (indoorAps + outdoorAps) * config.cablingLabor.perApEgp +
    extraRooms * config.cablingLabor.perExtraRoomEgp;
  const cablingAndInstallCost = roundToNearest(
    cablingLaborBase * complexity + poeSwitchCost,
    100,
  );

  lineItems.push({
    id: 'cabling-install',
    category: 'cabling',
    label: t.cablingLabel,
    spec: t.cablingSpec(poeSwitchPorts),
    amountEgp: cablingAndInstallCost,
  });

  // 4. Optional UPS Power Protection
  let upsLabel = t.upsNotIncluded;
  if (config.enabledFeatures.allowUps && rawInput.includeUps) {
    const isHeavy = totalCameras > 12 || indoorAps + outdoorAps > 8;
    const isMedium = totalCameras > 4 || indoorAps + outdoorAps > 3;
    const upsCost = isHeavy
      ? config.upsConfig.heavyEgp
      : isMedium
        ? config.upsConfig.mediumEgp
        : config.upsConfig.smallEgp;
    upsLabel = isHeavy
      ? config.upsConfig.heavyLabel
      : isMedium
        ? config.upsConfig.mediumLabel
        : config.upsConfig.smallLabel;

    lineItems.push({
      id: 'ups-backup',
      category: 'power',
      label: t.upsLabel,
      spec: t.upsSpec(upsLabel),
      amountEgp: upsCost,
    });
  }

  // 5. Dahab Free Inspection vs Outside Dahab South Sinai Mobilization
  const freeInspectionInsideDahab = rawInput.dahabArea !== 'other_sinai';
  if (!freeInspectionInsideDahab && config.pricingRules.outsideDahabFeeEgp > 0) {
    lineItems.push({
      id: 'sinai-logistics',
      category: 'logistics',
      label: t.logisticsLabel,
      spec: t.logisticsSpec,
      amountEgp: config.pricingRules.outsideDahabFeeEgp,
    });
  }

  const subtotalEgp = lineItems.reduce((sum, item) => sum + item.amountEgp, 0);
  const discountRate = config.pricingRules.bundleDiscountPercent / 100;
  const bundleDiscountEgp =
    rawInput.mode === 'bundle' && discountRate > 0
      ? roundToNearest(subtotalEgp * discountRate, 100)
      : 0;

  if (bundleDiscountEgp > 0) {
    lineItems.push({
      id: 'bundle-discount',
      category: 'discount',
      label: t.bundleDiscountLabel(config.pricingRules.bundleDiscountPercent),
      spec: t.bundleDiscountSpec,
      amountEgp: -bundleDiscountEgp,
    });
  }

  const estimatedTotalEgp = Math.max(0, subtotalEgp - bundleDiscountEgp);
  const varianceRatio = config.pricingRules.estimateVariancePercent / 100;
  const step = config.pricingRules.roundingStep;
  const minTotalEgp =
    varianceRatio === 0
      ? estimatedTotalEgp
      : roundToNearest(estimatedTotalEgp * (1 - varianceRatio), step);
  const maxTotalEgp =
    varianceRatio === 0
      ? estimatedTotalEgp
      : roundToNearest(estimatedTotalEgp * (1 + varianceRatio), step);

  const estimatedDaysRange =
    totalEndpoints <= 6
      ? t.daysRanges[0]
      : totalEndpoints <= 16
        ? t.daysRanges[1]
        : totalEndpoints <= 28
          ? t.daysRanges[2]
          : t.daysRanges[3];

  return {
    subtotalEgp,
    bundleDiscountEgp,
    estimatedTotalEgp,
    minTotalEgp,
    maxTotalEgp,
    lineItems,
    specs: {
      totalCameras,
      nvrChannels,
      storageTb,
      indoorAps,
      outdoorAps,
      poeSwitchPorts,
      upsLabel,
      estimatedDaysRange,
      freeInspectionInsideDahab,
    },
  };
}

export function formatEgp(
  amount: number,
  locale: Locale = 'ar',
  config: CostEstimatorConfig = DEFAULT_ESTIMATOR_CONFIG,
): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(amount));
  const unit =
    locale === 'ar'
      ? config.pricingRules.currencyLabelAr
      : config.pricingRules.currencyLabelEn;
  return `${formatted} ${unit}`;
}

export function formatEstimatorWhatsAppMessage(
  input: EstimatorInput,
  result: EstimatorResult,
  locale: Locale = 'ar',
  config: CostEstimatorConfig = DEFAULT_ESTIMATOR_CONFIG,
): string {
  const t = ESTIMATOR_CALC_COPY[locale];
  const isExact = result.minTotalEgp === result.maxTotalEgp;

  const lines = [
    t.waGreeting,
    t.waIntro,
    t.waPropertyLine(t.propLabels[input.propertyType], t.areaLabels[input.dahabArea]),
  ];
  if (result.specs.totalCameras > 0) {
    lines.push(
      t.waCctvLine(
        result.specs.totalCameras,
        input.indoorCameras,
        input.outdoorCameras,
        result.specs.nvrChannels,
        result.specs.storageTb,
        input.recordingDays,
      ),
    );
  }
  if (result.specs.indoorAps > 0 || result.specs.outdoorAps > 0) {
    lines.push(
      t.waNetLine(
        input.roomsCount,
        input.floorsCount,
        result.specs.indoorAps,
        result.specs.outdoorAps,
      ),
    );
  }
  if (config.enabledFeatures.allowUps && input.includeUps) {
    lines.push(t.waUpsLine(result.specs.upsLabel));
  }
  lines.push(
    isExact
      ? t.waExactTotal(formatEgp(result.estimatedTotalEgp, locale, config))
      : t.waRangeTotal(
          formatEgp(result.minTotalEgp, locale, config),
          formatEgp(result.maxTotalEgp, locale, config),
        ),
  );
  return lines.join('\n');
}
