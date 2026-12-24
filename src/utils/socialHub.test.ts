import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSocialHubShareUrl,
  buildVCardString,
  DEFAULT_SOCIAL_HUB_CONFIG,
  isSocialHubHash,
  isValidSocialUrl,
  MAX_SOCIAL_HUB_LINKS,
  MAX_SOCIAL_HUB_PHONES,
  normalizeDigitsForInternational,
  normalizeSocialUrl,
  sanitizeSocialHubConfig,
} from './socialHub';

test('sanitizeSocialHubConfig returns defaults when given null or empty input', () => {
  const cfg = sanitizeSocialHubConfig(null);
  assert.equal(cfg.configVersion, 1);
  assert.equal(cfg.brandName, 'Compu Mob');
  assert.ok(cfg.taglineEn.includes('System Solutions'));
  assert.equal(cfg.phones.length, 2);
  assert.equal(cfg.phones[0].display, '+201000512227');
  assert.equal(cfg.phones[1].display, '+201005090026');
  assert.ok(cfg.socials.length >= 4);
});

test('sanitizeSocialHubConfig enforces bounds, URL safety, and QR color allowlist', () => {
  const cfg = sanitizeSocialHubConfig({
    brandName: '  Compu Mob Dahab  ',
    qrColor: '#ff00ff' as never,
    customShareUrl: 'javascript:alert(1)',
    phones: Array.from({ length: 10 }, (_, i) => ({
      id: `p-${i}`,
      display: `0100051222${i}`,
      international: '',
      labelAr: `خط ${i}`,
      labelEn: `Line ${i}`,
      enableCall: true,
      enableWhatsApp: true,
      enabled: true,
    })),
    socials: Array.from({ length: 20 }, (_, i) => ({
      id: `s-${i}`,
      platform: i === 0 ? ('invalid' as never) : 'instagram',
      titleAr: `قناة ${i}`,
      titleEn: `Channel ${i}`,
      handle: `@handle${i}`,
      url: i === 1 ? 'javascript:void(0)' : `instagram.com/user${i}`,
      enabled: true,
    })),
  });

  assert.equal(cfg.brandName, 'Compu Mob Dahab');
  assert.equal(cfg.qrColor, DEFAULT_SOCIAL_HUB_CONFIG.qrColor);
  assert.equal(cfg.customShareUrl, '');
  assert.equal(cfg.phones.length, MAX_SOCIAL_HUB_PHONES);
  assert.equal(cfg.phones[0].international, '201000512220');
  assert.equal(cfg.socials.length, MAX_SOCIAL_HUB_LINKS);
  assert.equal(cfg.socials[0].platform, 'website');
  assert.equal(cfg.socials[0].url, 'https://instagram.com/user0');
  assert.equal(cfg.socials[1].url, '');
});

test('normalizeDigitsForInternational formats Egyptian 11-digit mobiles cleanly', () => {
  assert.equal(normalizeDigitsForInternational('01000512227'), '201000512227');
  assert.equal(normalizeDigitsForInternational('+20 100 509 0026'), '201005090026');
});

test('isValidSocialUrl blocks unsafe schemes and accepts valid web/mailto URLs', () => {
  assert.equal(isValidSocialUrl('https://facebook.com/compumob'), true);
  assert.equal(isValidSocialUrl('instagram.com/compumob.dahab'), true);
  assert.equal(isValidSocialUrl('mailto:info@compumob.com'), true);
  assert.equal(isValidSocialUrl('javascript:alert(1)'), false);
  assert.equal(isValidSocialUrl('data:text/html,hello'), false);
  assert.equal(isValidSocialUrl(''), false);
  assert.equal(normalizeSocialUrl('info@compumob.com', 'email'), 'mailto:info@compumob.com');
});

test('buildSocialHubShareUrl uses customShareUrl override or builds #/connect from location', () => {
  assert.equal(
    buildSocialHubShareUrl(
      { customShareUrl: '' },
      { origin: 'https://compumob.example.com', pathname: '/' },
    ),
    'https://compumob.example.com/#/connect',
  );
  assert.equal(
    buildSocialHubShareUrl(
      { customShareUrl: 'compumob-dahab.com/#/connect' },
      { origin: 'https://localhost:3000', pathname: '/' },
    ),
    'https://compumob-dahab.com/#/connect',
  );
});

test('buildVCardString produces valid vCard 3.0 payload with active phones and URL', () => {
  const vcf = buildVCardString(
    DEFAULT_SOCIAL_HUB_CONFIG,
    'https://compumob.example.com/#/connect',
  );
  assert.ok(vcf.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n'));
  assert.ok(vcf.includes('FN:Compu Mob'));
  assert.ok(vcf.includes('TEL;TYPE=CELL,VOICE,PREF:+201000512227'));
  assert.ok(vcf.includes('TEL;TYPE=WORK,VOICE:+201005090026'));
  assert.ok(vcf.includes('URL:https://compumob.example.com/#/connect'));
  assert.ok(vcf.endsWith('END:VCARD'));
});

test('isSocialHubHash matches all supported QR hub hash aliases', () => {
  assert.equal(isSocialHubHash('#/connect'), true);
  assert.equal(isSocialHubHash('#/qr'), true);
  assert.equal(isSocialHubHash('#/links'), true);
  assert.equal(isSocialHubHash('#/social'), true);
  assert.equal(isSocialHubHash('#/card'), true);
  assert.equal(isSocialHubHash('#/admin'), false);
  assert.equal(isSocialHubHash('#top'), false);
});
