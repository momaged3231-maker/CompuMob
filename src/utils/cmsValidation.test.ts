import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ALL_HOME_SECTIONS,
  DEFAULT_SITE_LAYOUT,
  isValidImageUrl,
  mergePortfolioProjects,
  moveSectionInOrder,
  sanitizeSiteLayoutConfig,
  toggleSectionVisibility,
  validateAndSanitizeArticleInput,
  validateAndSanitizeProjectInput,
  type CmsProjectRecord,
} from './cmsValidation';
import type { PortfolioProject } from '../data/projects';

test('isValidImageUrl accepts uploads and https URLs and rejects data blobs/javascript', () => {
  assert.equal(isValidImageUrl('/uploads/1700000-abc.jpg'), true);
  assert.equal(isValidImageUrl('https://example.com/photo.jpg'), true);
  assert.equal(isValidImageUrl('data:image/jpeg;base64,AAAA'), false);
  assert.equal(isValidImageUrl('javascript:alert(1)'), false);
  assert.equal(isValidImageUrl(''), false);
});

test('validateAndSanitizeProjectInput requires valid title, summary, and at least one photo', () => {
  const missingPhotos = validateAndSanitizeProjectInput({
    title: 'مشروع كاميرات دهب',
    category: 'cctv',
    serviceSlug: 'cctv',
    location: 'الممشى',
    clientType: 'فندق',
    year: '2026',
    duration: 'يومان',
    specsLine: 'Tiandy 4K',
    summary: 'تركيب كاميرات مراقبة عالية الدقة في دهب',
    challenge: '',
    solution: '',
    deliverables: ['16 كاميرا', ''],
    photos: [],
    sortOrder: 1,
    published: true,
  });
  assert.equal(missingPhotos.ok, false);

  const valid = validateAndSanitizeProjectInput({
    title: '  مشروع كاميرات الممشى  ',
    category: 'cctv',
    serviceSlug: 'cctv',
    location: 'الممشى',
    clientType: 'فندق',
    year: '2026',
    duration: 'يومان',
    specsLine: 'Tiandy 4K',
    summary: 'تركيب كاميرات مراقبة عالية الدقة في دهب',
    challenge: 'رطوبة البحر',
    solution: 'كاميرات IP67',
    deliverables: ['16 كاميرا', '  ', 'تمديد Cat6'],
    photos: [
      { src: '/uploads/a.jpg', alt: '', caption: 'واجهة الفندق' },
      { src: 'data:image/png;base64,bad', alt: 'bad', caption: 'bad' },
    ],
    sortOrder: -5,
    published: true,
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.title, 'مشروع كاميرات الممشى');
    assert.equal(valid.data.photos.length, 1);
    assert.equal(valid.data.deliverables.length, 2);
    assert.equal(valid.data.sortOrder, 0);
  }

  const accProject = validateAndSanitizeProjectInput({
    title: 'تجهيز ركن إكسسوارات وشواحن سريعة',
    category: 'audio-pos',
    serviceSlug: 'mobile-accessories',
    location: 'المشربة، دهب',
    clientType: 'متجر',
    year: '2026',
    duration: 'يوم واحد',
    specsLine: 'PD 65W · MagSafe',
    summary: 'توفير شواحن أصلية وإكسسوارات موبايل عالية الجودة.',
    challenge: '',
    solution: '',
    deliverables: ['شواحن PD', 'حاملات تصوير'],
    photos: [{ src: '/assets/accessories/cases-counter.jpg', alt: 'counter', caption: 'counter' }],
    sortOrder: 0,
    published: true,
  });
  assert.equal(accProject.ok, true);
  if (accProject.ok) {
    assert.equal(accProject.data.serviceSlug, 'mobile-accessories');
  }
});

test('validateAndSanitizeArticleInput validates minimum lengths and strips invalid cover URLs', () => {
  const shortBody = validateAndSanitizeArticleInput({
    title: 'نصيحة كاميرات',
    category: 'تقنية',
    summary: 'ملخص قصير مناسب للمقال التقني',
    body: 'قصير جداً',
    coverImage: '',
    readTime: '3 دقائق',
    sortOrder: 0,
    published: true,
  });
  assert.equal(shortBody.ok, false);

  const valid = validateAndSanitizeArticleInput({
    title: 'دليل اختيار كاميرات Tiandy في دهب',
    category: 'كاميرات المراقبة',
    summary: 'كيف تختار كاميرات مقاومة للشمس والرطوبة لمنشأتك في دهب.',
    body: 'تحتاج المنشآت الساحلية في دهب إلى كاميرات بمعيار حماية IP67 وجودة تصوير ليلية ملونة.',
    coverImage: 'data:image/jpeg;base64,notallowed',
    readTime: '3 دقائق',
    sortOrder: 2,
    published: true,
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.coverImage, '');
    assert.equal(valid.data.sortOrder, 2);
  }
});

test('moveSectionInOrder and toggleSectionVisibility preserve invariants', () => {
  const moved = moveSectionInOrder(ALL_HOME_SECTIONS, 'portfolio', 'up');
  assert.equal(moved.indexOf('portfolio'), ALL_HOME_SECTIONS.indexOf('portfolio') - 1);

  const heroHiddenAttempt = toggleSectionVisibility([], 'hero');
  assert.deepEqual(heroHiddenAttempt, []);

  const hideFaq = toggleSectionVisibility([], 'faq');
  assert.deepEqual(hideFaq, ['faq']);
  assert.deepEqual(toggleSectionVisibility(hideFaq, 'faq'), []);
});

test('sanitizeSiteLayoutConfig fills missing sections and rejects invalid enums', () => {
  const clean = sanitizeSiteLayoutConfig({
    sectionOrder: ['portfolio', 'hero'],
    hiddenSections: ['hero', 'faq'],
    bgPattern: 'topographic',
    bgOverlay: 'aurora',
    bgIntensity: 'vivid',
    accentColor: '#0f766e',
  });
  assert.equal(clean.sectionOrder.length, ALL_HOME_SECTIONS.length);
  assert.equal(clean.sectionOrder[0], 'portfolio');
  assert.deepEqual(clean.hiddenSections, ['faq']);
  assert.equal(clean.bgPattern, 'topographic');
  assert.equal(clean.bgOverlay, 'aurora');
  assert.equal(clean.bgIntensity, 'vivid');
  assert.equal(clean.accentColor, '#0f766e');
  assert.equal(clean.portfolioDisplayMode, DEFAULT_SITE_LAYOUT.portfolioDisplayMode);
  assert.deepEqual(DEFAULT_SITE_LAYOUT.hiddenSections, [
    'mobileAccessories',
    'whyProcess',
    'sectors',
    'faq',
  ]);

  // Deduplicates identical overlay and falls back cleanly on unknown values
  const deduped = sanitizeSiteLayoutConfig({
    bgPattern: 'radar',
    bgOverlay: 'radar',
    bgIntensity: 'invalid-level' as never,
  });
  assert.equal(deduped.bgPattern, 'radar');
  assert.equal(deduped.bgOverlay, 'none');
  assert.equal(deduped.bgIntensity, 'balanced');
});

test('mergePortfolioProjects handles combined and customOnly modes cleanly', () => {
  const custom: CmsProjectRecord[] = [
    {
      id: 'c1',
      index: '01',
      title: 'Custom 1',
      category: 'cctv',
      serviceSlug: 'cctv',
      location: 'دهب',
      clientType: 'فندق',
      year: '2026',
      duration: 'يوم',
      specsLine: 'Tiandy',
      summary: 'ملخص',
      challenge: '',
      solution: '',
      deliverables: [],
      photos: [{ src: '/uploads/1.jpg', alt: 'a', caption: 'c' }],
      sortOrder: 1,
      published: true,
      authorUid: 'u1',
      isCustom: true,
    },
  ];
  const builtIn: PortfolioProject[] = [
    {
      id: 'b1',
      index: '02',
      title: 'Built-in 1',
      category: 'networking',
      serviceSlug: 'networking',
      location: 'دهب',
      clientType: 'منتجع',
      year: '2025',
      duration: 'يومان',
      specsLine: 'WiFi',
      summary: 'ملخص',
      challenge: '',
      solution: '',
      deliverables: [],
      photos: [{ src: '/assets/b.jpg', alt: 'b', caption: 'b' }],
    },
  ];

  const combined = mergePortfolioProjects(custom, builtIn, 'combined');
  assert.deepEqual(
    combined.map((p) => p.id),
    ['c1', 'b1'],
  );

  const customOnly = mergePortfolioProjects(custom, builtIn, 'customOnly');
  assert.deepEqual(
    customOnly.map((p) => p.id),
    ['c1'],
  );

  // Fallback to built-in if customOnly is set but no custom projects exist yet
  const fallback = mergePortfolioProjects([], builtIn, 'customOnly');
  assert.deepEqual(
    fallback.map((p) => p.id),
    ['b1'],
  );
});
