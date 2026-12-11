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
  propertyType: PropertyTypeId;
  input: EstimatorInput;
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

const CAMERA_PRICES: Record<
  CameraTierId,
  { indoor: number; outdoor: number; gbPerCamPerDay: number; nvrMultiplier: number }
> = {
  tiandy_2mp: {
    indoor: 1450,
    outdoor: 1750,
    gbPerCamPerDay: 14,
    nvrMultiplier: 1,
  },
  tiandy_4mp_color: {
    indoor: 2250,
    outdoor: 2750,
    gbPerCamPerDay: 22,
    nvrMultiplier: 1.15,
  },
  tiandy_8mp_ai: {
    indoor: 3850,
    outdoor: 4550,
    gbPerCamPerDay: 38,
    nvrMultiplier: 1.45,
  },
};

const PROPERTY_COMPLEXITY: Record<PropertyTypeId, number> = {
  shop: 0.95,
  villa: 1.0,
  cafe: 1.05,
  hotel: 1.12,
};

const STORAGE_TIERS: { tb: number; priceEgp: number }[] = [
  { tb: 1, priceEgp: 2900 },
  { tb: 2, priceEgp: 4200 },
  { tb: 4, priceEgp: 6900 },
  { tb: 6, priceEgp: 9800 },
  { tb: 8, priceEgp: 12900 },
  { tb: 12, priceEgp: 18500 },
  { tb: 16, priceEgp: 24500 },
];

export function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function roundToNearest(value: number, step = 250): number {
  return Math.round(value / step) * step;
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
): { tb: number; priceEgp: number } {
  if (totalCameras <= 0) return { tb: 0, priceEgp: 0 };
  const requiredGb =
    totalCameras * CAMERA_PRICES[cameraTier].gbPerCamPerDay * recordingDays;
  const requiredTb = requiredGb / 920; // usable TB accounting for filesystem overhead
  const found = STORAGE_TIERS.find((tier) => tier.tb >= requiredTb);
  return found ?? STORAGE_TIERS[STORAGE_TIERS.length - 1];
}

export function pickPoeSwitchPorts(totalEndpoints: number): number {
  if (totalEndpoints <= 0) return 0;
  if (totalEndpoints <= 4) return 4;
  if (totalEndpoints <= 8) return 8;
  if (totalEndpoints <= 16) return 16;
  if (totalEndpoints <= 24) return 24;
  return 48;
}

export function calculateSystemEstimate(
  rawInput: EstimatorInput,
  locale: Locale = 'ar',
): EstimatorResult {
  const isAr = locale === 'ar';
  const includeCctv = rawInput.mode === 'cctv' || rawInput.mode === 'bundle';
  const includeNet = rawInput.mode === 'networking' || rawInput.mode === 'bundle';

  const indoorCameras = includeCctv ? clampInt(rawInput.indoorCameras, 0, 24) : 0;
  let outdoorCameras = includeCctv ? clampInt(rawInput.outdoorCameras, 0, 32) : 0;
  if (includeCctv && indoorCameras + outdoorCameras === 0) {
    outdoorCameras = 1;
  }
  const totalCameras = indoorCameras + outdoorCameras;

  const roomsCount = includeNet ? clampInt(rawInput.roomsCount, 1, 60) : 0;
  const floorsCount = includeNet ? clampInt(rawInput.floorsCount, 1, 5) : 0;
  const outdoorZones = includeNet ? clampInt(rawInput.outdoorZones, 0, 6) : 0;

  const complexity = PROPERTY_COMPLEXITY[rawInput.propertyType] ?? 1.0;
  const lineItems: EstimatorLineItem[] = [];

  let nvrChannels = 0;
  let storageTb = 0;

  // 1. CCTV Hardware & Storage
  if (includeCctv) {
    const tierPricing = CAMERA_PRICES[rawInput.cameraTier];
    const camerasCost =
      indoorCameras * tierPricing.indoor + outdoorCameras * tierPricing.outdoor;

    const tierShortName =
      rawInput.cameraTier === 'tiandy_2mp'
        ? 'Tiandy 2MP HD'
        : rawInput.cameraTier === 'tiandy_4mp_color'
          ? 'Tiandy 4MP ColorMaker'
          : 'Tiandy 8MP / 4K AI';

    lineItems.push({
      id: 'cctv-cameras',
      category: 'cctv',
      label: isAr ? `كاميرات ${tierShortName}` : `${tierShortName} Cameras`,
      spec: isAr
        ? `${indoorCameras} داخلية · ${outdoorCameras} خارجية IP67`
        : `${indoorCameras} indoor · ${outdoorCameras} outdoor IP67`,
      amountEgp: camerasCost,
    });

    nvrChannels = pickNvrChannels(totalCameras);
    const baseNvrCost =
      nvrChannels === 4
        ? 3600
        : nvrChannels === 8
          ? 5200
          : nvrChannels === 16
            ? 8900
            : 15500;
    const nvrCost = roundToNearest(baseNvrCost * tierPricing.nvrMultiplier, 100);
    const storage = pickStorageTier(
      totalCameras,
      rawInput.cameraTier,
      rawInput.recordingDays,
    );
    storageTb = storage.tb;

    lineItems.push({
      id: 'cctv-nvr-storage',
      category: 'cctv',
      label: isAr
        ? 'جهاز التسجيل NVR + هارد مراقبة'
        : 'NVR Recorder + Surveillance HDD',
      spec: isAr
        ? `NVR ${nvrChannels} قناة · هارد ${storageTb}TB (${rawInput.recordingDays} يوم)`
        : `${nvrChannels}-CH NVR · ${storageTb}TB HDD (${rawInput.recordingDays} days)`,
      amountEgp: nvrCost + storage.priceEgp,
    });
  }

  // 2. Networking & WiFi 6 Hardware
  let indoorAps = 0;
  let outdoorAps = 0;
  if (includeNet) {
    const roomsPerAp =
      rawInput.networkTier === 'resort_dual_wan'
        ? 2.5
        : rawInput.networkTier === 'business_pro'
          ? 3.0
          : 3.5;

    indoorAps = Math.max(floorsCount, Math.ceil(roomsCount / roomsPerAp));
    outdoorAps = outdoorZones;

    const indoorUnitPrice =
      rawInput.networkTier === 'resort_dual_wan'
        ? 5100
        : rawInput.networkTier === 'business_pro'
          ? 4400
          : 2850;
    const outdoorUnitPrice =
      rawInput.networkTier === 'home_mesh' ? 4200 : 5600;

    const apsCost = indoorAps * indoorUnitPrice + outdoorAps * outdoorUnitPrice;

    const netTierLabel =
      rawInput.networkTier === 'resort_dual_wan'
        ? 'WiFi 6 Resort Pro'
        : rawInput.networkTier === 'business_pro'
          ? 'Omada / UniFi WiFi 6'
          : 'WiFi 6 Mesh';

    lineItems.push({
      id: 'net-aps',
      category: 'networking',
      label: isAr ? `نقاط توزيع ${netTierLabel}` : `${netTierLabel} Access Points`,
      spec: isAr
        ? `${indoorAps} داخلية (${roomsCount} غرفة / ${floorsCount} طابق)${outdoorAps > 0 ? ` · ${outdoorAps} خارجية IP67` : ''}`
        : `${indoorAps} indoor (${roomsCount} rooms / ${floorsCount} fl.)${outdoorAps > 0 ? ` · ${outdoorAps} outdoor IP67` : ''}`,
      amountEgp: apsCost,
    });

    const coreRouterCost =
      rawInput.networkTier === 'resort_dual_wan'
        ? 6800
        : rawInput.networkTier === 'business_pro'
          ? 3800
          : 2100;

    lineItems.push({
      id: 'net-router',
      category: 'networking',
      label: isAr
        ? rawInput.networkTier === 'resort_dual_wan'
          ? 'راوتر Dual-WAN دمج خطوط + وحدة تحكم'
          : 'راوتر رئيسي وإدارة الشبكة'
        : rawInput.networkTier === 'resort_dual_wan'
          ? 'Dual-WAN Load-Balance Router & Controller'
          : 'Core Router & Network Controller',
      spec:
        rawInput.networkTier === 'resort_dual_wan'
          ? isAr
            ? 'دمج خطي إنترنت + فصل شبكة النزلاء VLAN'
            : 'Dual-WAN failover + Guest VLAN isolation'
          : isAr
            ? 'تنظيم سرعة المستخدمين واستقرار البث'
            : 'Bandwidth management & seamless roaming',
      amountEgp: coreRouterCost,
    });
  }

  // 3. PoE Switch, Cat6 Cabling, Weatherproof Conduit & Installation
  const totalEndpoints = totalCameras + indoorAps + outdoorAps;
  const poeSwitchPorts = pickPoeSwitchPorts(totalEndpoints);
  const poeSwitchCost =
    poeSwitchPorts === 4
      ? 1900
      : poeSwitchPorts === 8
        ? 3200
        : poeSwitchPorts === 16
          ? 6800
          : poeSwitchPorts === 24
            ? 10900
            : poeSwitchPorts === 48
              ? 18500
              : 0;

  const cablingLaborBase =
    totalCameras * 620 +
    (indoorAps + outdoorAps) * 950 +
    (includeNet && roomsCount > 6 ? (roomsCount - 6) * 180 : 0);
  const cablingAndInstallCost = roundToNearest(
    cablingLaborBase * complexity + poeSwitchCost,
    100,
  );

  lineItems.push({
    id: 'cabling-install',
    category: 'cabling',
    label: isAr
      ? 'سويتش PoE وكابلات Cat6 والتركيب المحمي'
      : 'PoE Switch, Cat6 Cabling & Installation',
    spec: isAr
      ? `سويتش ${poeSwitchPorts} منفذ · مواسير مقاومة للشمس والملوحة + برمجة`
      : `${poeSwitchPorts}-port PoE · UV/coastal conduit & full commissioning`,
    amountEgp: cablingAndInstallCost,
  });

  // 4. Optional UPS Power Protection
  let upsLabel = isAr ? 'غير مضاف' : 'Not included';
  if (rawInput.includeUps) {
    const isHeavy = totalCameras > 12 || indoorAps + outdoorAps > 8;
    const isMedium = totalCameras > 4 || indoorAps + outdoorAps > 3;
    const upsCost = isHeavy ? 11500 : isMedium ? 5400 : 2650;
    upsLabel = isHeavy
      ? 'Online UPS 2000-3000VA'
      : isMedium
        ? 'AVR UPS 1200-1500VA'
        : 'Mini DC / 650VA UPS';

    lineItems.push({
      id: 'ups-backup',
      category: 'power',
      label: isAr ? 'حماية الطاقة الاحتياطية (UPS)' : 'UPS Power Backup Protection',
      spec: isAr
        ? `${upsLabel} لتشغيل النظام دون انقطاع عند تذبذب الكهرباء`
        : `${upsLabel} keeping cameras & WiFi online during outages`,
      amountEgp: upsCost,
    });
  }

  // 5. Dahab Free Inspection vs Outside Dahab South Sinai Mobilization
  const freeInspectionInsideDahab = rawInput.dahabArea !== 'other_sinai';
  if (!freeInspectionInsideDahab) {
    lineItems.push({
      id: 'sinai-logistics',
      category: 'logistics',
      label: isAr
        ? 'انتقالات فريق التركيب خارج دهب (جنوب سيناء)'
        : 'South Sinai Mobilization (Outside Dahab)',
      spec: isAr
        ? 'شرم الشيخ / نويبع / سانت كاترين'
        : 'Sharm El-Sheikh / Nuweiba / St. Catherine',
      amountEgp: 1500,
    });
  }

  const subtotalEgp = lineItems.reduce((sum, item) => sum + item.amountEgp, 0);
  const bundleDiscountEgp =
    rawInput.mode === 'bundle' ? roundToNearest(subtotalEgp * 0.07, 100) : 0;

  if (bundleDiscountEgp > 0) {
    lineItems.push({
      id: 'bundle-discount',
      category: 'discount',
      label: isAr
        ? 'خصم الباقة المتكاملة (كاميرات + شبكات 7%)'
        : 'Integrated Bundle Saving (CCTV + WiFi 7%)',
      spec: isAr
        ? 'توفير في التمديدات المشتركة وزيارة التركيب'
        : 'Shared conduit, PoE rack & engineering visit',
      amountEgp: -bundleDiscountEgp,
    });
  }

  const estimatedTotalEgp = Math.max(0, subtotalEgp - bundleDiscountEgp);
  const minTotalEgp = roundToNearest(estimatedTotalEgp * 0.93, 250);
  const maxTotalEgp = roundToNearest(estimatedTotalEgp * 1.07, 250);

  const estimatedDaysRange =
    totalEndpoints <= 6
      ? isAr
        ? 'يوم واحد'
        : '1 day'
      : totalEndpoints <= 16
        ? isAr
          ? '1 – 2 يوم'
          : '1–2 days'
        : totalEndpoints <= 28
          ? isAr
            ? '2 – 3 أيام'
            : '2–3 days'
          : isAr
            ? '3 – 5 أيام'
            : '3–5 days';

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

export function formatEgp(amount: number, locale: Locale = 'ar'): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(amount));
  return locale === 'ar' ? `${formatted} ج.م` : `${formatted} EGP`;
}

export function formatEstimatorWhatsAppMessage(
  input: EstimatorInput,
  result: EstimatorResult,
  locale: Locale = 'ar',
): string {
  const areaLabelsAr: Record<DahabAreaId, string> = {
    mashraba: 'المشربة - دهب',
    assalah: 'العسلة - دهب',
    lighthouse: 'الممشى / اللايت هاوس - دهب',
    lagoon: 'اللاجونا / المسبط - دهب',
    other_sinai: 'جنوب سيناء (خارج دهب)',
  };
  const areaLabelsEn: Record<DahabAreaId, string> = {
    mashraba: 'Mashraba, Dahab',
    assalah: 'Assalah, Dahab',
    lighthouse: 'Lighthouse / Promenade, Dahab',
    lagoon: 'Lagoon / Masbat, Dahab',
    other_sinai: 'South Sinai (Outside Dahab)',
  };

  const propLabelsAr: Record<PropertyTypeId, string> = {
    villa: 'فيلا / منزل',
    hotel: 'فندق / كامب سياحي',
    cafe: 'مطعم / كافيه / مركز غوص',
    shop: 'محل تجاري / مكتب',
  };
  const propLabelsEn: Record<PropertyTypeId, string> = {
    villa: 'Villa / Home',
    hotel: 'Hotel / Camp',
    cafe: 'Cafe / Restaurant / Dive Center',
    shop: 'Shop / Office',
  };

  if (locale === 'ar') {
    const lines = [
      'مرحباً فريق Compu Mob في دهب،',
      'أرغب في معاينة مجانية وتأكيد التسعيرة التقديرية التالية من حاسبة الموقع:',
      `• نوع المكان: ${propLabelsAr[input.propertyType]} (${areaLabelsAr[input.dahabArea]})`,
    ];
    if (result.specs.totalCameras > 0) {
      lines.push(
        `• كاميرات المراقبة: ${result.specs.totalCameras} كاميرا (${input.indoorCameras} داخلية + ${input.outdoorCameras} خارجية) · NVR ${result.specs.nvrChannels} قناة · هارد ${result.specs.storageTb}TB (${input.recordingDays} يوم)`,
      );
    }
    if (result.specs.indoorAps > 0 || result.specs.outdoorAps > 0) {
      lines.push(
        `• الشبكات و WiFi: ${input.roomsCount} غرفة / ${input.floorsCount} طابق · ${result.specs.indoorAps} نقطة داخلية${result.specs.outdoorAps > 0 ? ` + ${result.specs.outdoorAps} خارجية` : ''}`,
      );
    }
    if (input.includeUps) {
      lines.push(`• حماية الكهرباء: ${result.specs.upsLabel}`);
    }
    lines.push(
      `• النطاق التقديري: من ${formatEgp(result.minTotalEgp, 'ar')} إلى ${formatEgp(result.maxTotalEgp, 'ar')}`,
    );
    return lines.join('\n');
  }

  const lines = [
    'Hello Compu Mob Dahab team,',
    'I would like to schedule a free site inspection to confirm this online estimate:',
    `• Property: ${propLabelsEn[input.propertyType]} (${areaLabelsEn[input.dahabArea]})`,
  ];
  if (result.specs.totalCameras > 0) {
    lines.push(
      `• CCTV System: ${result.specs.totalCameras} cameras (${input.indoorCameras} indoor + ${input.outdoorCameras} outdoor) · ${result.specs.nvrChannels}-CH NVR · ${result.specs.storageTb}TB HDD (${input.recordingDays} days)`,
    );
  }
  if (result.specs.indoorAps > 0 || result.specs.outdoorAps > 0) {
    lines.push(
      `• Networking & WiFi: ${input.roomsCount} rooms / ${input.floorsCount} floors · ${result.specs.indoorAps} indoor APs${result.specs.outdoorAps > 0 ? ` + ${result.specs.outdoorAps} outdoor APs` : ''}`,
    );
  }
  if (input.includeUps) {
    lines.push(`• Power Backup: ${result.specs.upsLabel}`);
  }
  lines.push(
    `• Estimated Range: ${formatEgp(result.minTotalEgp, 'en')} – ${formatEgp(result.maxTotalEgp, 'en')}`,
  );
  return lines.join('\n');
}
