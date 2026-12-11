import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyGlobalPriceAdjustment,
  calculateSystemEstimate,
  DAHAB_ESTIMATOR_PRESETS,
  DEFAULT_ESTIMATOR_CONFIG,
  DEFAULT_ESTIMATOR_INPUT,
  formatEgp,
  formatEstimatorWhatsAppMessage,
  getEnabledEstimatorModes,
  pickNvrChannels,
  pickPoeSwitchPorts,
  pickStorageTier,
  sanitizeEstimatorConfig,
} from './costEstimator';

test('pickNvrChannels and pickPoeSwitchPorts size hardware upward to standard tiers', () => {
  assert.equal(pickNvrChannels(0), 0);
  assert.equal(pickNvrChannels(4), 4);
  assert.equal(pickNvrChannels(5), 8);
  assert.equal(pickNvrChannels(12), 16);
  assert.equal(pickNvrChannels(20), 32);

  assert.equal(pickPoeSwitchPorts(3), 4);
  assert.equal(pickPoeSwitchPorts(8), 8);
  assert.equal(pickPoeSwitchPorts(14), 16);
  assert.equal(pickPoeSwitchPorts(22), 24);
  assert.equal(pickPoeSwitchPorts(30), 48);
});

test('pickStorageTier increases HDD capacity with higher resolution and longer retention', () => {
  const short2mp = pickStorageTier(4, 'tiandy_2mp', 15);
  const long4mp = pickStorageTier(12, 'tiandy_4mp_color', 60);
  assert.ok(short2mp.tb >= 1);
  assert.ok(long4mp.tb > short2mp.tb);
  assert.ok(long4mp.priceEgp > short2mp.priceEgp);
});

test('calculateSystemEstimate applies 7% bundle discount and respects mode isolation', () => {
  const cctvOnly = calculateSystemEstimate({
    ...DEFAULT_ESTIMATOR_INPUT,
    mode: 'cctv',
    indoorCameras: 2,
    outdoorCameras: 2,
  });
  assert.equal(cctvOnly.specs.totalCameras, 4);
  assert.equal(cctvOnly.specs.indoorAps, 0);
  assert.equal(cctvOnly.bundleDiscountEgp, 0);
  assert.ok(cctvOnly.minTotalEgp < cctvOnly.estimatedTotalEgp);
  assert.ok(cctvOnly.maxTotalEgp > cctvOnly.estimatedTotalEgp);

  const netOnly = calculateSystemEstimate({
    ...DEFAULT_ESTIMATOR_INPUT,
    mode: 'networking',
    roomsCount: 15,
    floorsCount: 3,
    outdoorZones: 2,
    networkTier: 'resort_dual_wan',
  });
  assert.equal(netOnly.specs.totalCameras, 0);
  assert.equal(netOnly.specs.nvrChannels, 0);
  assert.ok(netOnly.specs.indoorAps >= 6);
  assert.equal(netOnly.specs.outdoorAps, 2);
  assert.equal(netOnly.bundleDiscountEgp, 0);

  const bundle = calculateSystemEstimate({
    ...DEFAULT_ESTIMATOR_INPUT,
    mode: 'bundle',
  });
  assert.ok(bundle.bundleDiscountEgp > 0);
  assert.equal(
    bundle.estimatedTotalEgp,
    bundle.subtotalEgp - bundle.bundleDiscountEgp,
  );
});

test('calculateSystemEstimate enforces minimum 1 camera in CCTV mode and handles Dahab vs South Sinai mobilization', () => {
  const zeroCams = calculateSystemEstimate({
    ...DEFAULT_ESTIMATOR_INPUT,
    mode: 'cctv',
    indoorCameras: 0,
    outdoorCameras: 0,
  });
  assert.equal(zeroCams.specs.totalCameras, 1);

  const insideDahab = calculateSystemEstimate({
    ...DEFAULT_ESTIMATOR_INPUT,
    dahabArea: 'mashraba',
  });
  const outsideDahab = calculateSystemEstimate({
    ...DEFAULT_ESTIMATOR_INPUT,
    dahabArea: 'other_sinai',
  });
  assert.equal(insideDahab.specs.freeInspectionInsideDahab, true);
  assert.equal(outsideDahab.specs.freeInspectionInsideDahab, false);
  assert.ok(outsideDahab.subtotalEgp > insideDahab.subtotalEgp);
});

test('All Dahab presets compute cleanly and produce structured WhatsApp quotes', () => {
  for (const preset of DAHAB_ESTIMATOR_PRESETS) {
    const resAr = calculateSystemEstimate(preset.input, 'ar');
    const resEn = calculateSystemEstimate(preset.input, 'en');
    assert.ok(resAr.estimatedTotalEgp > 5000);
    assert.equal(resAr.estimatedTotalEgp, resEn.estimatedTotalEgp);

    const msgAr = formatEstimatorWhatsAppMessage(preset.input, resAr, 'ar');
    const msgEn = formatEstimatorWhatsAppMessage(preset.input, resEn, 'en');
    assert.ok(msgAr.includes('Compu Mob'));
    assert.ok(msgAr.includes('ج.م'));
    assert.ok(msgEn.includes('Compu Mob'));
    assert.ok(msgEn.includes('EGP'));
  }
});

test('sanitizeEstimatorConfig enforces safe bounds, non-empty modes, and custom pricing rules', () => {
  const sanitized = sanitizeEstimatorConfig({
    enabledFeatures: {
      allowBundle: false,
      allowCctv: false,
      allowNetworking: false,
      allowUps: false,
      showPresets: true,
      showBreakdown: true,
      showWhatsAppCta: true,
      showBookingCta: true,
      showCopyBtn: true,
    },
    pricingRules: {
      ...DEFAULT_ESTIMATOR_CONFIG.pricingRules,
      bundleDiscountPercent: 90,
      estimateVariancePercent: 0,
      outsideDahabFeeEgp: 3500,
      currencyLabelAr: 'جنيه',
      currencyLabelEn: 'LE',
      whatsappNumber: '+20 100-509-0026',
    },
    cameraTiers: {
      ...DEFAULT_ESTIMATOR_CONFIG.cameraTiers,
      tiandy_4mp_color: {
        ...DEFAULT_ESTIMATOR_CONFIG.cameraTiers.tiandy_4mp_color,
        nameAr: 'كاميرا 4MP مخصصة',
        indoorPrice: 3000,
        outdoorPrice: 4000,
      },
    },
  });

  // Always keeps at least one mode enabled
  assert.deepEqual(getEnabledEstimatorModes(sanitized), ['bundle']);
  assert.equal(sanitized.pricingRules.bundleDiscountPercent, 50);
  assert.equal(sanitized.pricingRules.estimateVariancePercent, 0);
  assert.equal(sanitized.pricingRules.whatsappNumber, '201005090026');
  assert.equal(sanitized.defaults.includeUps, false);

  const customRes = calculateSystemEstimate(
    { ...DEFAULT_ESTIMATOR_INPUT, includeUps: true },
    'ar',
    sanitized,
  );
  // Exact price mode when variance is 0%
  assert.equal(customRes.minTotalEgp, customRes.estimatedTotalEgp);
  assert.equal(customRes.maxTotalEgp, customRes.estimatedTotalEgp);
  // UPS ignored when allowUps is false
  assert.equal(customRes.lineItems.some((item) => item.id === 'ups-backup'), false);
  // Custom tier name propagates to line item
  assert.ok(
    customRes.lineItems.some((item) => item.label.includes('كاميرا 4MP مخصصة')),
  );
  // Custom currency label propagates
  assert.ok(formatEgp(10000, 'ar', sanitized).includes('جنيه'));
  assert.ok(formatEgp(10000, 'en', sanitized).includes('LE'));
});

test('applyGlobalPriceAdjustment scales all hardware and labor prices cleanly', () => {
  const raised = applyGlobalPriceAdjustment(DEFAULT_ESTIMATOR_CONFIG, 10);
  assert.ok(
    raised.cameraTiers.tiandy_4mp_color.outdoorPrice >
      DEFAULT_ESTIMATOR_CONFIG.cameraTiers.tiandy_4mp_color.outdoorPrice,
  );
  assert.ok(raised.nvrPrices.ch8 > DEFAULT_ESTIMATOR_CONFIG.nvrPrices.ch8);
  assert.ok(
    raised.networkTiers.resort_dual_wan.routerPrice >
      DEFAULT_ESTIMATOR_CONFIG.networkTiers.resort_dual_wan.routerPrice,
  );
  const baseTotal = calculateSystemEstimate(
    DEFAULT_ESTIMATOR_INPUT,
    'ar',
    DEFAULT_ESTIMATOR_CONFIG,
  ).estimatedTotalEgp;
  const raisedTotal = calculateSystemEstimate(
    DEFAULT_ESTIMATOR_INPUT,
    'ar',
    raised,
  ).estimatedTotalEgp;
  assert.ok(raisedTotal > baseTotal);
});
