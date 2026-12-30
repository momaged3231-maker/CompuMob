import assert from 'node:assert/strict';
import test from 'node:test';
import {
  extractPrimaryLanguageTag,
  matchDeviceLocale,
  parseQueryLocale,
  resolveInitialLocale,
} from './localeDetection';

test('extractPrimaryLanguageTag normalizes regional BCP-47 tags cleanly', () => {
  assert.equal(extractPrimaryLanguageTag('ar-EG'), 'ar');
  assert.equal(extractPrimaryLanguageTag('de_AT'), 'de');
  assert.equal(extractPrimaryLanguageTag('FR-ca'), 'fr');
  assert.equal(extractPrimaryLanguageTag('ru-RU'), 'ru');
  assert.equal(extractPrimaryLanguageTag('en-GB'), 'en');
  assert.equal(extractPrimaryLanguageTag('zh-CN'), 'zh');
  assert.equal(extractPrimaryLanguageTag('ko-KR'), 'ko');
  assert.equal(extractPrimaryLanguageTag('ja-JP'), 'ja');
  assert.equal(extractPrimaryLanguageTag(''), '');
  assert.equal(extractPrimaryLanguageTag('12345'), '');
});

test('matchDeviceLocale selects the exact supported language for ar, en, de, fr, ru, zh, ko, ja devices', () => {
  assert.equal(matchDeviceLocale(['ar-EG', 'en-US']), 'ar');
  assert.equal(matchDeviceLocale(['ar-SA']), 'ar');
  assert.equal(matchDeviceLocale(['en-GB', 'ar-EG']), 'en');
  assert.equal(matchDeviceLocale(['de-DE', 'en-US']), 'de');
  assert.equal(matchDeviceLocale(['de-CH']), 'de');
  assert.equal(matchDeviceLocale(['fr-FR', 'en-GB']), 'fr');
  assert.equal(matchDeviceLocale(['ru-RU', 'en-US']), 'ru');
  assert.equal(matchDeviceLocale(['zh-CN', 'en-US']), 'zh');
  assert.equal(matchDeviceLocale(['ko-KR', 'en-US']), 'ko');
  assert.equal(matchDeviceLocale(['ja-JP', 'en-US']), 'ja');
});

test('matchDeviceLocale scans secondary languages and falls back to English for other foreign devices', () => {
  // Tourist phone set to Italian with German secondary -> German
  assert.equal(matchDeviceLocale(['it-IT', 'de-DE', 'en-US']), 'de');
  // Tourist phone set to Spanish with French secondary -> French
  assert.equal(matchDeviceLocale(['es-ES', 'fr-FR']), 'fr');
  // Tourist phone set only to Italian -> international English fallback
  assert.equal(matchDeviceLocale(['it-IT']), 'en');
  // Empty / missing navigator languages -> Arabic default
  assert.equal(matchDeviceLocale([]), 'ar');
  assert.equal(matchDeviceLocale(null), 'ar');
});

test('parseQueryLocale reads ?lang= from both search and hash query strings', () => {
  assert.equal(parseQueryLocale('?lang=de', ''), 'de');
  assert.equal(parseQueryLocale('?foo=1&lang=ru-RU', ''), 'ru');
  assert.equal(parseQueryLocale('?lang=zh-Hans', ''), 'zh');
  assert.equal(parseQueryLocale('?lang=ko', ''), 'ko');
  assert.equal(parseQueryLocale('', '#/connect?lang=ja-JP'), 'ja');
  assert.equal(parseQueryLocale('', '#/connect?lang=fr'), 'fr');
  assert.equal(parseQueryLocale('?lang=it', ''), null);
  assert.equal(parseQueryLocale('', '#/connect'), null);
});

test('resolveInitialLocale enforces priority: URL query > manual user choice > device language > default', () => {
  // 1. URL query wins over everything
  assert.deepEqual(
    resolveInitialLocale({
      search: '?lang=fr',
      savedUserPref: 'ar',
      deviceLanguages: ['de-DE'],
    }),
    { locale: 'fr', source: 'query' },
  );

  // 2. Manual user preference wins over device language
  assert.deepEqual(
    resolveInitialLocale({
      savedUserPref: 'ru',
      deviceLanguages: ['en-US'],
    }),
    { locale: 'ru', source: 'user' },
  );

  // 3. Device language is used automatically when visitor has not overridden manually
  assert.deepEqual(
    resolveInitialLocale({
      savedUserPref: null,
      deviceLanguages: ['de-AT', 'en-US'],
    }),
    { locale: 'de', source: 'device' },
  );

  // 4. Falls back to Arabic default when no signals exist
  assert.deepEqual(
    resolveInitialLocale({
      savedUserPref: null,
      deviceLanguages: [],
    }),
    { locale: 'ar', source: 'default' },
  );
});
