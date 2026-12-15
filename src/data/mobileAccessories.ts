import type { Locale } from '../i18n/types';

export type AccessoryCategoryId =
  | 'all'
  | 'charging'
  | 'protection'
  | 'audio'
  | 'creator';

export interface ShopGalleryPhoto {
  id: string;
  src: string;
  category: Exclude<AccessoryCategoryId, 'all'>;
  eyebrow: string;
  title: string;
  caption: string;
  highlights: string[];
  alt: string;
}

export interface AccessoryCategoryCard {
  id: Exclude<AccessoryCategoryId, 'all'>;
  number: string;
  title: string;
  subtitle: string;
  items: string[];
  brandsNote: string;
  whatsappQuery: string;
}

export interface MobileAccessoriesCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  storeBadge: string;
  filterAllLabel: string;
  categoryTabLabels: Record<AccessoryCategoryId, string>;
  galleryHeading: string;
  gallerySubheading: string;
  zoomHint: string;
  closeLightboxLabel: string;
  prevPhotoLabel: string;
  nextPhotoLabel: string;
  askPriceCta: string;
  visitShowroomCta: string;
  orderWhatsappCta: string;
  generalWhatsappMessage: string;
  trustPoints: {
    label: string;
    detail: string;
  }[];
  categories: AccessoryCategoryCard[];
  gallery: ShopGalleryPhoto[];
}

export const SHOP_ACCESSORY_PHOTOS = {
  chargingWall: '/assets/aistudio/Wall_chargers_and_USB_cables_2e089eca_7c9994f9.jpg',
  audioAndCreatorShowcase: '/assets/aistudio/Studio_ring_light_and_tripod_959e3a45_3de67194.jpg',
  protectionAndCasesWall: '/assets/aistudio/Smartphone_cases_on_walnut_wood_26a7e894_8ad438d3.jpg',
} as const;

export const MOBILE_ACCESSORIES_CONTENT: Record<Locale, MobileAccessoriesCopy> = {
  ar: {
    eyebrow: 'معرض إكسسوارات الموبايل — فرع دهب',
    title: 'إكسسوارات الموبايل الأصلية ومستلزمات الصوت والتصوير',
    subtitle:
      'تشكيلة متكاملة وجاهزة للاستلام الفوري داخل مقر Compu Mob في دهب: شواحن سريعة وباور بانك، جرابات وحماية عدسات، سماعات وسبكرز بلوتوث، ومعدات تصوير وريـنج لايت بضمان الفحص والتجربة قبل الاستلام.',
    storeBadge: 'متوفر يومياً بالمعرض · دهب',
    filterAllLabel: 'كل الأقسام',
    categoryTabLabels: {
      all: 'كل الإكسسوارات',
      charging: 'الشحن والباور بانك',
      protection: 'الجرابات والحماية',
      audio: 'السماعات والسبيكرز',
      creator: 'التصوير والهواتف',
    },
    galleryHeading: 'لقطات حقيقية من داخل معرض Compu Mob دهب',
    gallerySubheading:
      'اضغط على أي صورة لتكبيرها واستعراض التشكيلة المتوفرة على أرفف المعرض حالياً.',
    zoomHint: 'اضغط للتكبير',
    closeLightboxLabel: 'إغلاق عرض الصورة',
    prevPhotoLabel: 'الصورة السابقة',
    nextPhotoLabel: 'الصورة التالية',
    askPriceCta: 'استفسر عن السعر والتوفر',
    visitShowroomCta: 'موقع المعرض على الخريطة',
    orderWhatsappCta: 'اسأل عن إكسسوار عبر واتساب',
    generalWhatsappMessage:
      'مرحباً Compu Mob، أريد الاستفسار عن توفر وأسعار إكسسوارات الموبايل في فرع دهب.',
    trustPoints: [
      {
        label: 'تجربة وفحص فوري',
        detail: 'جرّب الشاحن أو السماعة أو الجراب على جهازك داخل المعرض قبل الدفع.',
      },
      {
        label: 'خامات معتمدة وآمنة',
        detail: 'كابلات وشواحن سريعة PD / GaN آمنة على بطاريات الآيفون والأندرويد.',
      },
      {
        label: 'تركيب مجاني للحماية',
        detail: 'تركيب احترافي للاسكرينات وحمايات عدسات الكاميرا بدون فقاعات.',
      },
    ],
    categories: [
      {
        id: 'charging',
        number: '01',
        title: 'الشحن السريع والباور بانك والكابلات',
        subtitle: 'طاقة موثوقة لهاتفك في المنزل والسفر والرحلات',
        items: [
          'شواحن حائط سريعة PD & GaN (20W / 35W / 65W)',
          'باور بانك بسعات عالية وشحن سريع للرحلات',
          'كابلات Type-C و Lightning مضفّرة و 4-in-1',
          'شواحن سيارة سريعة ومحوّلات كهرباء أصلية',
        ],
        brandsNote: 'متوافق مع iPhone · Samsung · Xiaomi · Type-C',
        whatsappQuery:
          'مرحباً Compu Mob، أريد الاستفسار عن الشواحن السريعة والباور بانك والكابلات المتوفرة في فرع دهب.',
      },
      {
        id: 'protection',
        number: '02',
        title: 'الجرابات وحماية الكاميرا والشاشة',
        subtitle: 'حماية يومية أنيقة ضد الصدمات والخدوش والرمال',
        items: [
          'جرابات MagSafe وسيليكون وجلد وحماية ضد الصدمات',
          'حلقات حماية عدسات الكاميرا المعدنية والزجاجية',
          'اسكرينات زجاجية مقاومة للكسر والبصمات (تركيب فوري)',
          'بطاريات Energizer أصلية وحوامل موبايل للمكتب والسيارة',
        ],
        brandsNote: 'مقاسات لموديلات iPhone و Samsung و Android',
        whatsappQuery:
          'مرحباً Compu Mob، أريد الاستفسار عن الجرابات وحماية عدسات الكاميرا والاسكرينات لموديل هاتفي.',
      },
      {
        id: 'audio',
        number: '03',
        title: 'السماعات اللاسلكية والساعات والسبيكرز',
        subtitle: 'صوت نقي للتمرين والسفر والحفلات الشاطئية في دهب',
        items: [
          'سبيكرز بلوتوث محمولة وحفلات VOVO بإضاءة RGB وبيز قوي',
          'سماعات أذن لاسلكية TWS وهيدفون أوفر-إير بلوتوث',
          'ساعات ذكية Smartwatches وأساور رياضية',
          'ميكروفونات لاسلكية وسماعات سلكية للمكالمات',
        ],
        brandsNote: 'تجربة جودة الصوت داخل المعرض قبل الشراء',
        whatsappQuery:
          'مرحباً Compu Mob، أريد الاستفسار عن السماعات اللاسلكية والساعات الذكية وسبيكرز البلوتوث المتوفرة.',
      },
      {
        id: 'creator',
        number: '04',
        title: 'معدات التصوير والإضاءة والهواتف العملية',
        subtitle: 'كل ما يحتاجه صناع المحتوى والسياح والمكاتب في دهب',
        items: [
          'عصي إضاءة RGB LED الاحترافية للتصوير الفوتوغرافي والفيديو',
          'ترايبود سيلفي وستاندات تتبّع ذكي 360° لصناع المحتوى',
          'أطقم تصوير فيديو كاملة (Video-Making Kits)',
          'هواتف عملية بشريحتين وبطارية طويلة + تليفونات أرضية للمكاتب',
        ],
        brandsNote: 'جاهز للاستخدام الفوري مع الهواتف والكاميرات',
        whatsappQuery:
          'مرحباً Compu Mob، أريد الاستفسار عن إضاءات RGB والترايبود ومعدات التصوير أو الهواتف المتوفرة.',
      },
    ],
    gallery: [
      {
        id: 'charging-gan',
        src: '/assets/aistudio/Wall_chargers_and_USB_cables_2e089eca_7c9994f9.jpg',
        category: 'charging',
        eyebrow: 'شواحن GaN السريعة',
        title: 'شواحن حائط GaN بقدرات 65W و 100W وكابلات مضفّرة',
        caption:
          'شواحن حائط ذكية بتقنية GaN لشحن لابتوبك وهاتفك في وقت قياسي مع كابلات تيار عالي مضفّرة.',
        highlights: ['GaN Fast 65W/100W', 'حماية ضد السخونة', 'كابلات مضفّرة أصلية'],
        alt: 'شواحن حائط GaN السريعة والكابلات المضفّرة في معرض Compu Mob دهب',
      },
      {
        id: 'charging-powerbank',
        src: '/assets/aistudio/Power_banks_on_wooden_pedestal_2b435ba7_7fe67ee5.jpg',
        category: 'charging',
        eyebrow: 'ركن الباور بانك',
        title: 'باور بانك رقمي بشاشات LED وسعات ضخمة',
        caption:
          'بطاريات متنقلة ذكية بشاشات عرض رقمية للنسبة المئوية وسعات تبدأ من 10000 حتى 26800 ملي أمبير.',
        highlights: ['شاشة LED للنسبة', 'شحن سريع PD', 'سعات ضخمة للرحلات'],
        alt: 'باور بانك رقمي ذكي بشاشات LED وسعات ضخمة في معرض Compu Mob دهب',
      },
      {
        id: 'charging-magsafe',
        src: '/assets/aistudio/Magnetic_wireless_power_banks_st__4022d1c8_98a312be.jpg',
        category: 'charging',
        eyebrow: 'شحن لاسلكي مغناطيسي',
        title: 'باور بانك لاسلكي مغناطيسي MagSafe بألوان أنيقة',
        caption:
          'باور بانك لاسلكي يلصق مغناطيسياً بخلفية آيفون لشحن فوري أثناء الحركة بدون كابلات مزعجة.',
        highlights: ['التصاق مغناطيسي قوي', 'شحن لاسلكي سريع', 'تصميم نحيف وأنيق'],
        alt: 'باور بانك لاسلكي مغناطيسي MagSafe في معرض Compu Mob دهب',
      },
      {
        id: 'charging-car',
        src: '/assets/aistudio/Car_chargers_and_phone_mounts_5e2a29b3_c65c1ac6.jpg',
        category: 'charging',
        eyebrow: 'إكسسوارات السيارة',
        title: 'شواحن سيارة ذكية وحوامل مغناطيسية للتابلوه',
        caption:
          'شواحن سيارة مزدوجة المخارج بشاشات إضاءة وحوامل مغناطيسية قوية لتثبيت الهاتف بثبات أثناء القيادة في سيناء.',
        highlights: ['شحن سريع في السيارة', 'حوامل مغناطيسية ثابتة', 'خامات معدنية متينة'],
        alt: 'شواحن سيارة ذكية وحوامل مغناطيسية في معرض Compu Mob دهب',
      },
      {
        id: 'protection-cases',
        src: '/assets/aistudio/Smartphone_cases_on_walnut_wood_26a7e894_8ad438d3.jpg',
        category: 'protection',
        eyebrow: 'جرابات MagSafe الفاخرة',
        title: 'جرابات جلد طبيعي وكربون وماج سيف بألوان جذابة',
        caption:
          'تشكيلة راقية من الجرابات الأصلية المتوافقة مع MagSafe بخامات جلدية وزجاجية وكربونية تحمي هاتفك بأناقة.',
        highlights: ['دعم شحن MagSafe', 'خامات جلد وكربون', 'حماية كاملة للصدمات'],
        alt: 'جرابات MagSafe الفاخرة خامات جلد وكربون في معرض Compu Mob دهب',
      },
      {
        id: 'protection-glass',
        src: '/assets/aistudio/Glass_protectors_and_camera_rings_31b25177_dbe6c19e.jpg',
        category: 'protection',
        eyebrow: 'حماية الشاشة والعدسات',
        title: 'زجاج حماية الشاشة وحلقات عدسات الكاميرا الفاخرة',
        caption:
          'زجاج حماية شفاف فائق الصلابة مع حلقات معدنية وزجاجية لحماية عدسات الكاميرا من الخدوش والكسر.',
        highlights: ['صلابة ضد الكسر', 'حلقات حماية العدسات', 'تركيب فوري بدون فقاعات'],
        alt: 'زجاج حماية الشاشة وحلقات عدسات الكاميرا في معرض Compu Mob دهب',
      },
      {
        id: 'audio-headphones',
        src: '/assets/aistudio/Headphones_and_earbuds_on_stand_f9512306_26b4b02a.jpg',
        category: 'audio',
        eyebrow: 'السماعات الرأسية والأذن',
        title: 'سماعات أوفر-إير لاسلكية وسماعات TWS نقية الصوت',
        caption:
          'سماعات رأس لاسلكية مريحة بوسائد جلدية فاخرة وسماعات أذن لاسلكية بإلغاء ضوضاء وباس عميق.',
        highlights: ['صوت Hi-Fi نقي', 'إلغاء الضوضاء ANC', 'راحة فائقة طوال اليوم'],
        alt: 'سماعات رأس لاسلكية وسماعات أذن في معرض Compu Mob دهب',
      },
      {
        id: 'audio-speakers',
        src: '/assets/aistudio/Bluetooth_speakers_and_soundbar___4637573e_04830cd2.jpg',
        category: 'audio',
        eyebrow: 'السبيكرز والساوند بار',
        title: 'سبيكرز بلوتوث حفلات وساوند بار شاطئي قوي',
        caption:
          'مكبرات صوت بلوتوث محمولة مقاومة للرطوبة وساوند بار منزلي وشاطئي بصوت استريو محيطي.',
        highlights: ['صوت استريو محيطي', 'مقاومة لرطوبة البحر', 'بطارية طويلة الأمد'],
        alt: 'سبيكرز بلوتوث وساوند بار في معرض Compu Mob دهب',
      },
      {
        id: 'creator-lighting',
        src: '/assets/aistudio/Studio_ring_light_and_tripod_959e3a45_3de67194.jpg',
        category: 'creator',
        eyebrow: 'معدات التصوير والإضاءة',
        title: 'إضاءة الاستوديو الدائرية، جيمبال وترايبود احترافي',
        caption:
          'حلقات إضاءة Ring Light، حامل ثبات الهاتف (Gimbal)، وترايبودات كربونية خفيفة لصناع المحتوى والسياح.',
        highlights: ['إضاءة Ring Light', 'جيمبال ثبات فيديو', 'ترايبود احترافي مرن'],
        alt: 'إضاءة الاستوديو الدائرية جيمبال وترايبود في معرض Compu Mob دهب',
      },
      {
        id: 'showroom-counter',
        src: '/assets/aistudio/Mobile_accessories_arranged_on_c__1954cc2c_a011fa40.jpg',
        category: 'charging',
        eyebrow: 'طاولة العرض الرئيسية',
        title: 'تنسيق متكامل لإكسسوارات الموبايل على طاولة المعرض',
        caption:
          'عرض أنيق لمنتجات Compu Mob الأساسية: حامل مغناطيسي، سماعة أذن، باور بانك شحن سريع وكابلات.',
        highlights: ['عرض منتجات أصلية', 'تجربة أمام العميل', 'جودة تصنيع عالية'],
        alt: 'تنسيق إكسسوارات الموبايل على طاولة المعرض في Compu Mob دهب',
      },
    ],
  },
  en: {
    eyebrow: 'Mobile Accessories Showroom — Dahab',
    title: 'Original Mobile Accessories, Audio & Creator Gear',
    subtitle:
      'In-stock and ready for instant pickup at our Compu Mob Dahab showroom: fast PD/GaN chargers & power banks, MagSafe cases & lens protectors, Bluetooth party speakers & wireless headphones, plus RGB lighting and creator tripods.',
    storeBadge: 'In Stock Daily · Dahab Showroom',
    filterAllLabel: 'All Categories',
    categoryTabLabels: {
      all: 'All Accessories',
      charging: 'Charging & Power',
      protection: 'Cases & Protection',
      audio: 'Audio & Speakers',
      creator: 'Creator & Phones',
    },
    galleryHeading: 'Real Photos From Inside Compu Mob Dahab',
    gallerySubheading:
      'Tap any showroom photo to zoom in and inspect our live wall displays.',
    zoomHint: 'Tap to zoom',
    closeLightboxLabel: 'Close photo viewer',
    prevPhotoLabel: 'Previous photo',
    nextPhotoLabel: 'Next photo',
    askPriceCta: 'Check Stock & Price',
    visitShowroomCta: 'Showroom Directions',
    orderWhatsappCta: 'Ask on WhatsApp',
    generalWhatsappMessage:
      'Hello Compu Mob, I would like to check availability and prices for mobile accessories at your Dahab shop.',
    trustPoints: [
      {
        label: 'Test Before You Buy',
        detail: 'Try any charger, cable, case, or headset directly on your device in-store.',
      },
      {
        label: 'Battery-Safe Fast Charging',
        detail: 'Certified PD & GaN adapters and braided cables safe for iPhone and Android.',
      },
      {
        label: 'Free Precision Fitting',
        detail: 'Bubble-free screen glass and camera lens ring installation at the counter.',
      },
    ],
    categories: [
      {
        id: 'charging',
        number: '01',
        title: 'Fast Chargers, Power Banks & Cables',
        subtitle: 'Reliable daily and travel power for every device',
        items: [
          'Fast PD & GaN Wall Chargers (20W / 35W / 65W)',
          'High-capacity travel Power Banks with fast output',
          'Braided Type-C, Lightning & 4-in-1 data/charge cables',
          'Fast car chargers & universal travel adapters',
        ],
        brandsNote: 'Compatible with iPhone · Samsung · Xiaomi · USB-C',
        whatsappQuery:
          'Hello Compu Mob, I want to ask about fast chargers, power banks, and cables in stock at your Dahab shop.',
      },
      {
        id: 'protection',
        number: '02',
        title: 'Cases, Camera Lens & Screen Protection',
        subtitle: 'Everyday drop, scratch, and beach-sand protection',
        items: [
          'MagSafe, silicone, leather & rugged shockproof cases',
          'Individual metallic & tempered glass camera lens rings',
          'Tempered glass screen protectors with free fitting',
          'Original Energizer batteries & desk/car phone mounts',
        ],
        brandsNote: 'Fits popular iPhone, Samsung & Android models',
        whatsappQuery:
          'Hello Compu Mob, I am looking for a phone case, screen protector, or camera lens protector for my phone.',
      },
      {
        id: 'audio',
        number: '03',
        title: 'Headphones, Smartwatches & Party Speakers',
        subtitle: 'Crisp sound for workouts, travel & Dahab evenings',
        items: [
          'VOVO Portable Bluetooth Party Speakers with RGB bass',
          'TWS wireless earbuds & over-ear Bluetooth headphones',
          'Smartwatches & daily fitness bands',
          'Wireless clip-on mics & wired headsets for clear calls',
        ],
        brandsNote: 'Live audio testing available at our Dahab counter',
        whatsappQuery:
          'Hello Compu Mob, I want to check prices for wireless headphones, smartwatches, or Bluetooth speakers.',
      },
      {
        id: 'creator',
        number: '04',
        title: 'RGB Lighting, Tripods & Practical Phones',
        subtitle: 'Ready-to-shoot creator gear for travelers & offices',
        items: [
          'RGB LED Light Sticks for photography and reels',
          '360° AI tracking selfie tripods & extendable stands',
          'Complete smartphone Video-Making Kits',
          'Dual-SIM backup phones & Alcatel/office desk landlines',
        ],
        brandsNote: 'Ready to use out of the box for phones & cameras',
        whatsappQuery:
          'Hello Compu Mob, I want to ask about RGB light sticks, tripods, video-making kits, or backup phones.',
      },
    ],
    gallery: [
      {
        id: 'charging-wall',
        src: SHOP_ACCESSORY_PHOTOS.chargingWall,
        category: 'charging',
        eyebrow: 'Power & Charging Wall',
        title: 'Fast Chargers, Power Banks & Cables',
        caption:
          'Our main showroom wall stocked with PD/GaN wall chargers, travel power banks, and fast USB-C / Lightning cables.',
        highlights: ['PD / GaN Chargers', 'Fast Power Banks', 'Type-C & Lightning'],
        alt: 'Compu Mob Dahab charging wall stocked with power banks, fast adapters, and cables',
      },
      {
        id: 'protection-wall',
        src: SHOP_ACCESSORY_PHOTOS.protectionAndCasesWall,
        category: 'protection',
        eyebrow: 'Cases & Protection Counter',
        title: 'MagSafe Cases, Lens Rings & Batteries',
        caption:
          'The Compu Mob gold reception counter facing our display of protective cases, camera lens protectors, and Energizer batteries.',
        highlights: ['MagSafe Cases', 'Camera Lens Rings', 'Energizer Batteries'],
        alt: 'Compu Mob Dahab reception counter and wall of phone cases and camera lens protectors',
      },
      {
        id: 'audio-creator-showcase',
        src: SHOP_ACCESSORY_PHOTOS.audioAndCreatorShowcase,
        category: 'audio',
        eyebrow: 'Audio & Creator Window',
        title: 'VOVO Speakers, Headphones & RGB Kits',
        caption:
          'Our glass storefront showcasing VOVO Bluetooth party speakers, over-ear headphones, smartwatches, RGB light sticks, and 360° tripods.',
        highlights: ['VOVO Party Speakers', 'RGB Sticks & Tripods', 'Smartwatches & TWS'],
        alt: 'Compu Mob Dahab glass storefront with VOVO Bluetooth speakers, headphones, smartwatches, and RGB lighting',
      },
    ],
  },
  de: {
    eyebrow: 'Handyzubehör-Showroom — Dahab',
    title: 'Original-Handyzubehör, Audio & Creator-Equipment',
    subtitle:
      'Direkt ab Lager bei Compu Mob in Dahab: PD/GaN-Schnellladegeräte & Powerbanks, MagSafe-Hüllen & Kameraschutz, Bluetooth-Lautsprecher, Kopfhörer sowie RGB-Lichtstäbe und Stative.',
    storeBadge: 'Täglich vorrätig · Showroom Dahab',
    filterAllLabel: 'Alle Kategorien',
    categoryTabLabels: {
      all: 'Alles im Shop',
      charging: 'Laden & Power',
      protection: 'Hüllen & Schutz',
      audio: 'Audio & Speaker',
      creator: 'Foto & Telefone',
    },
    galleryHeading: 'Echte Einblicke aus unserem Shop in Dahab',
    gallerySubheading:
      'Tippen Sie auf ein Foto, um die aktuelle Auswahl im Geschäft vergrößert anzusehen.',
    zoomHint: 'Zum Vergrößern tippen',
    closeLightboxLabel: 'Bildansicht schließen',
    prevPhotoLabel: 'Vorheriges Foto',
    nextPhotoLabel: 'Nächstes Foto',
    askPriceCta: 'Preis & Bestand prüfen',
    visitShowroomCta: 'Route zum Shop',
    orderWhatsappCta: 'Per WhatsApp anfragen',
    generalWhatsappMessage:
      'Hallo Compu Mob, ich möchte nach Handyzubehör und Preisen in Ihrem Shop in Dahab fragen.',
    trustPoints: [
      {
        label: 'Direkt im Shop testen',
        detail: 'Prüfen Sie Ladegeräte, Hüllen oder Kopfhörer direkt an Ihrem Smartphone.',
      },
      {
        label: 'Akkuschonendes Schnellladen',
        detail: 'Zuverlässige PD-/GaN-Netzteile und robuste Kabel für iPhone & Android.',
      },
      {
        label: 'Kostenlose Montage',
        detail: 'Blasenfreie Anbringung von Panzerglas und Kameraschutzringen vor Ort.',
      },
    ],
    categories: [
      {
        id: 'charging',
        number: '01',
        title: 'Schnellladegeräte, Powerbanks & Kabel',
        subtitle: 'Zuverlässige Energie für Alltag und Reisen',
        items: [
          'PD- & GaN-Schnellladegeräte (20W / 35W / 65W)',
          'Leistungsstarke Reise-Powerbanks',
          'Geflochtene USB-C-, Lightning- & 4-in-1-Kabel',
          'KFZ-Schnelllader & Reiseadapter',
        ],
        brandsNote: 'Für iPhone · Samsung · Xiaomi · USB-C',
        whatsappQuery:
          'Hallo Compu Mob, welche Schnellladegeräte, Powerbanks und Kabel sind aktuell vorrätig?',
      },
      {
        id: 'protection',
        number: '02',
        title: 'Schutzhüllen, Panzerglas & Kameraschutz',
        subtitle: 'Zuverlässiger Schutz gegen Stöße, Kratzer und Sand',
        items: [
          'MagSafe-, Silikon- & stoßfeste Schutzhüllen',
          'Kameraschutzringe aus Metall & Hartglas',
          'Displayschutzglas inkl. kostenloser Montage',
          'Original Energizer-Batterien & Halterungen',
        ],
        brandsNote: 'Passend für gängige iPhone-, Samsung- & Android-Modelle',
        whatsappQuery:
          'Hallo Compu Mob, haben Sie eine Schutzhülle oder Panzerglas für mein Smartphone auf Lager?',
      },
      {
        id: 'audio',
        number: '03',
        title: 'Kopfhörer, Smartwatches & Party-Speaker',
        subtitle: 'Klarer Klang für Sport, Reisen & Abende in Dahab',
        items: [
          'Tragbare VOVO Bluetooth-Party-Lautsprecher mit RGB-Bass',
          'TWS-In-Ears & Over-Ear-Bluetooth-Kopfhörer',
          'Smartwatches & Fitness-Tracker',
          'Mikrofone & Headsets für klare Gespräche',
        ],
        brandsNote: 'Klangprobe direkt im Showroom möglich',
        whatsappQuery:
          'Hallo Compu Mob, ich interessiere mich für Bluetooth-Speaker, Kopfhörer oder Smartwatches.',
      },
      {
        id: 'creator',
        number: '04',
        title: 'RGB-Licht, Stative & Alltagstelefone',
        subtitle: 'Sofort einsatzbereit für Content-Creator & Büros',
        items: [
          'RGB-LED-Lichtstäbe für Foto & Video',
          '360°-AI-Tracking-Stative & Selfie-Sticks',
          'Komplette Smartphone-Video-Making-Kits',
          'Dual-SIM-Tastenhandys & Büro-Festnetztelefone',
        ],
        brandsNote: 'Sofort startklar für Smartphones & Kameras',
        whatsappQuery:
          'Hallo Compu Mob, ich möchte nach RGB-Lichtstäben, Stativen oder Video-Kits fragen.',
      },
    ],
    gallery: [
      {
        id: 'charging-wall',
        src: SHOP_ACCESSORY_PHOTOS.chargingWall,
        category: 'charging',
        eyebrow: 'Lade- & Power-Wand',
        title: 'Schnelllader, Powerbanks & Kabel',
        caption:
          'Unsere Hauptwand mit PD-/GaN-Netzteilen, Powerbanks und schnellen USB-C- & Lightning-Kabeln.',
        highlights: ['PD / GaN Lader', 'Powerbanks', 'USB-C & Lightning'],
        alt: 'Compu Mob Dahab Verkaufsregal mit Powerbanks, Ladegeräten und Kabeln',
      },
      {
        id: 'protection-wall',
        src: SHOP_ACCESSORY_PHOTOS.protectionAndCasesWall,
        category: 'protection',
        eyebrow: 'Hüllen & Schutz-Theke',
        title: 'MagSafe-Hüllen, Kameraringe & Batterien',
        caption:
          'Unsere Compu-Mob-Theke mit großer Auswahl an Schutzhüllen, Kameraschutz und Energizer-Batterien.',
        highlights: ['MagSafe Hüllen', 'Kameraschutz', 'Energizer Batterien'],
        alt: 'Compu Mob Dahab Theke mit Handyhüllen und Kameraschutz-Zubehör',
      },
      {
        id: 'audio-creator-showcase',
        src: SHOP_ACCESSORY_PHOTOS.audioAndCreatorShowcase,
        category: 'audio',
        eyebrow: 'Audio- & Creator-Schaufenster',
        title: 'VOVO Speaker, Kopfhörer & RGB-Stative',
        caption:
          'Unser Schaufenster in Dahab mit VOVO Bluetooth-Lautsprechern, Kopfhörern, Smartwatches und RGB-Lichtstäben.',
        highlights: ['VOVO Lautsprecher', 'RGB-Licht & Stative', 'Smartwatches & Audio'],
        alt: 'Compu Mob Dahab Schaufenster mit Bluetooth-Lautsprechern, Kopfhörern und RGB-Sticks',
      },
    ],
  },
  fr: {
    eyebrow: 'Showroom Accessoires Mobile — Dahab',
    title: 'Accessoires Mobile Originaux, Audio & Équipement Créateur',
    subtitle:
      'Disponibles immédiatement dans notre boutique Compu Mob à Dahab : chargeurs rapides PD/GaN et power banks, coques MagSafe et protège-objectifs, enceintes Bluetooth, écouteurs sans fil, éclairages RGB et trépieds.',
    storeBadge: 'En stock chaque jour · Dahab',
    filterAllLabel: 'Toutes les catégories',
    categoryTabLabels: {
      all: 'Tous les accessoires',
      charging: 'Charge & Batterie',
      protection: 'Coques & Protection',
      audio: 'Audio & Enceintes',
      creator: 'Vidéo & Téléphones',
    },
    galleryHeading: 'Photos réelles de notre boutique Compu Mob Dahab',
    gallerySubheading:
      'Cliquez sur une photo pour zoomer et découvrir nos rayons en boutique.',
    zoomHint: 'Cliquer pour agrandir',
    closeLightboxLabel: 'Fermer l’aperçu photo',
    prevPhotoLabel: 'Photo précédente',
    nextPhotoLabel: 'Photo suivante',
    askPriceCta: 'Vérifier prix et stock',
    visitShowroomCta: 'Itinéraire boutique',
    orderWhatsappCta: 'Demander sur WhatsApp',
    generalWhatsappMessage:
      'Bonjour Compu Mob, je souhaite connaître les prix et disponibilités des accessoires mobile à Dahab.',
    trustPoints: [
      {
        label: 'Test immédiat en boutique',
        detail: 'Essayez votre chargeur, coque ou casque sur votre téléphone avant achat.',
      },
      {
        label: 'Charge rapide sécurisée',
        detail: 'Adaptateurs PD/GaN et câbles renforcés respectueux de votre batterie.',
      },
      {
        label: 'Pose gratuite sur place',
        detail: 'Installation soignée sans bulles de verre trempé et anneaux caméra.',
      },
    ],
    categories: [
      {
        id: 'charging',
        number: '01',
        title: 'Chargeurs Rapides, Power Banks & Câbles',
        subtitle: 'Énergie fiable au quotidien et en voyage',
        items: [
          'Chargeurs muraux rapides PD & GaN (20W / 35W / 65W)',
          'Batteries externes haute capacité à charge rapide',
          'Câbles tressés USB-C, Lightning et 4-en-1',
          'Chargeurs voiture rapides et adaptateurs',
        ],
        brandsNote: 'Compatible iPhone · Samsung · Xiaomi · USB-C',
        whatsappQuery:
          'Bonjour Compu Mob, quels chargeurs rapides, power banks et câbles sont disponibles en boutique ?',
      },
      {
        id: 'protection',
        number: '02',
        title: 'Coques, Protection Caméra & Écran',
        subtitle: 'Protection élégante contre chocs, rayures et sable',
        items: [
          'Coques MagSafe, silicone, cuir et antichoc',
          'Anneaux de protection d’objectif caméra',
          'Verres trempés avec pose gratuite au comptoir',
          'Piles Energizer originales et supports téléphone',
        ],
        brandsNote: 'Modèles iPhone, Samsung et Android en stock',
        whatsappQuery:
          'Bonjour Compu Mob, je cherche une coque, un verre trempé ou une protection caméra pour mon téléphone.',
      },
      {
        id: 'audio',
        number: '03',
        title: 'Casques, Montres Connectées & Enceintes',
        subtitle: 'Son puissant pour le sport, le voyage et vos soirées',
        items: [
          'Enceintes Bluetooth portables VOVO avec basses RGB',
          'Écouteurs sans fil TWS et casques Bluetooth',
          'Montres connectées Smartwatches et bracelets sport',
          'Micros sans fil et kits mains libres',
        ],
        brandsNote: 'Écoute et test disponibles directement en boutique',
        whatsappQuery:
          'Bonjour Compu Mob, je souhaite connaître les prix des enceintes Bluetooth, écouteurs ou smartwatches.',
      },
      {
        id: 'creator',
        number: '04',
        title: 'Éclairage RGB, Trépieds & Téléphones Pratiques',
        subtitle: 'L’essentiel pour créateurs de contenu, voyageurs et bureaux',
        items: [
          'Tubes lumineux RGB LED pour photo et vidéo',
          'Trépieds selfie suivi AI 360° et supports réglables',
          'Kits complets de tournage vidéo sur smartphone',
          'Téléphones double SIM longue autonomie et postes fixes',
        ],
        brandsNote: 'Prêt à l’emploi pour smartphones et caméras',
        whatsappQuery:
          'Bonjour Compu Mob, je veux me renseigner sur les tubes RGB, trépieds ou kits vidéo disponibles.',
      },
    ],
    gallery: [
      {
        id: 'charging-wall',
        src: SHOP_ACCESSORY_PHOTOS.chargingWall,
        category: 'charging',
        eyebrow: 'Rayon Charge & Énergie',
        title: 'Chargeurs rapides, Power Banks & Câbles',
        caption:
          'Notre mur principal garni de chargeurs PD/GaN, batteries externes et câbles USB-C / Lightning.',
        highlights: ['Chargeurs PD / GaN', 'Power Banks', 'Câbles USB-C & Lightning'],
        alt: 'Mur de chargeurs rapides, power banks et câbles chez Compu Mob Dahab',
      },
      {
        id: 'protection-wall',
        src: SHOP_ACCESSORY_PHOTOS.protectionAndCasesWall,
        category: 'protection',
        eyebrow: 'Comptoir Coques & Protection',
        title: 'Coques MagSafe, Anneaux Caméra & Piles',
        caption:
          'Le comptoir Compu Mob face à notre sélection de coques renforcées, protections caméra et piles Energizer.',
        highlights: ['Coques MagSafe', 'Protection Caméra', 'Piles Energizer'],
        alt: 'Comptoir Compu Mob Dahab et rayon de coques de protection et lentilles caméra',
      },
      {
        id: 'audio-creator-showcase',
        src: SHOP_ACCESSORY_PHOTOS.audioAndCreatorShowcase,
        category: 'audio',
        eyebrow: 'Vitrine Audio & Créateurs',
        title: 'Enceintes VOVO, Casques & Tubes RGB',
        caption:
          'Notre vitrine présentant enceintes Bluetooth VOVO, casques audio, smartwatches, tubes RGB et trépieds 360°.',
        highlights: ['Enceintes VOVO', 'Tubes RGB & Trépieds', 'Smartwatches & Audio'],
        alt: 'Vitrine Compu Mob Dahab avec enceintes Bluetooth VOVO, casques, smartwatches et éclairages RGB',
      },
    ],
  },
  ru: {
    eyebrow: 'Магазин мобильных аксессуаров — Дахаб',
    title: 'Оригинальные мобильные аксессуары, аудио и свет для съёмки',
    subtitle:
      'В наличии каждый день в магазине Compu Mob в Дахабе: быстрые зарядки PD/GaN и пауэрбанки, чехлы MagSafe и защита камер, Bluetooth-колонки, наушники, смарт-часы, RGB-лампы и штативы.',
    storeBadge: 'В наличии каждый день · Дахаб',
    filterAllLabel: 'Все категории',
    categoryTabLabels: {
      all: 'Все аксессуары',
      charging: 'Зарядки и пауэрбанки',
      protection: 'Чехлы и защита',
      audio: 'Наушники и колонки',
      creator: 'Свет и телефоны',
    },
    galleryHeading: 'Реальные фото из нашего магазина Compu Mob в Дахабе',
    gallerySubheading:
      'Нажмите на любое фото, чтобы приблизить и рассмотреть ассортимент на витринах.',
    zoomHint: 'Нажмите для увеличения',
    closeLightboxLabel: 'Закрыть просмотр фото',
    prevPhotoLabel: 'Предыдущее фото',
    nextPhotoLabel: 'Следующее фото',
    askPriceCta: 'Уточнить цену и наличие',
    visitShowroomCta: 'Маршрут в магазин',
    orderWhatsappCta: 'Спросить в WhatsApp',
    generalWhatsappMessage:
      'Здравствуйте, Compu Mob! Подскажите наличие и цены на мобильные аксессуары в вашем магазине в Дахабе.',
    trustPoints: [
      {
        label: 'Проверка на месте',
        detail: 'Проверьте зарядку, чехол или наушники на своём телефоне перед покупкой.',
      },
      {
        label: 'Безопасная быстрая зарядка',
        detail: 'Качественные блоки PD/GaN и усиленные кабели берегут батарею.',
      },
      {
        label: 'Бесплатная установка',
        detail: 'Аккуратно наклеим защитное стекло и кольца на камеры без пузырей.',
      },
    ],
    categories: [
      {
        id: 'charging',
        number: '01',
        title: 'Быстрые зарядки, пауэрбанки и кабели',
        subtitle: 'Надёжное питание для дома, поездок и дайвинг-туров',
        items: [
          'Сетевые зарядки PD и GaN (20W / 35W / 65W)',
          'Ёмкие пауэрбанки с быстрой зарядкой',
          'Усиленные кабели Type-C, Lightning и 4-в-1',
          'Автомобильные зарядки и адаптеры питания',
        ],
        brandsNote: 'Для iPhone · Samsung · Xiaomi · USB-C',
        whatsappQuery:
          'Здравствуйте, Compu Mob! Интересуют быстрые зарядки, пауэрбанки и кабели в наличии в Дахабе.',
      },
      {
        id: 'protection',
        number: '02',
        title: 'Чехлы, защита камер и защитные стёкла',
        subtitle: 'Защита от ударов, царапин и песка на каждый день',
        items: [
          'Чехлы MagSafe, силиконовые и противоударные',
          'Защитные кольца и стёкла на объективы камер',
          'Защитные стёкла с бесплатной поклейкой в магазине',
          'Оригинальные батарейки Energizer и держатели',
        ],
        brandsNote: 'Для популярных моделей iPhone, Samsung и Android',
        whatsappQuery:
          'Здравствуйте, Compu Mob! Подскажите, есть ли чехол и защитное стекло для моей модели телефона?',
      },
      {
        id: 'audio',
        number: '03',
        title: 'Наушники, смарт-часы и колонки',
        subtitle: 'Чистый звук для спорта, поездок и вечеров в Дахабе',
        items: [
          'Портативные Bluetooth-колонки VOVO с RGB-подсветкой и басом',
          'Беспроводные наушники TWS и полноразмерные гарнитуры',
          'Смарт-часы и фитнес-браслеты',
          'Микрофоны и проводные наушники для звонков',
        ],
        brandsNote: 'Можно послушать и проверить звук прямо в магазине',
        whatsappQuery:
          'Здравствуйте, Compu Mob! Подскажите цены на Bluetooth-колонки, наушники или смарт-часы.',
      },
      {
        id: 'creator',
        number: '04',
        title: 'RGB-свет, штативы и практичные телефоны',
        subtitle: 'Всё для съёмки контента, путешествий и офиса',
        items: [
          'Светодиодные RGB-жезлы для фото и видеосъёмки',
          'Штативы и селфи-палки с 360° автослежением',
          'Готовые наборы для мобильной видеосъёмки (Video-Making Kits)',
          'Надёжные кнопочные телефоны на 2 SIM и офисные стационарные аппараты',
        ],
        brandsNote: 'Готово к работе со смартфонами и камерами',
        whatsappQuery:
          'Здравствуйте, Compu Mob! Интересуют RGB-лампы, штативы, наборы для съёмки или кнопочные телефоны.',
      },
    ],
    gallery: [
      {
        id: 'charging-wall',
        src: SHOP_ACCESSORY_PHOTOS.chargingWall,
        category: 'charging',
        eyebrow: 'Стенд зарядок и питания',
        title: 'Быстрые зарядки, пауэрбанки и кабели',
        caption:
          'Основная витрина магазина: сетевые блоки PD/GaN, пауэрбанки и кабели Type-C и Lightning.',
        highlights: ['Зарядки PD / GaN', 'Пауэрбанки', 'Type-C и Lightning'],
        alt: 'Стенд с пауэрбанками, зарядками и кабелями в магазине Compu Mob Дахаб',
      },
      {
        id: 'protection-wall',
        src: SHOP_ACCESSORY_PHOTOS.protectionAndCasesWall,
        category: 'protection',
        eyebrow: 'Стойка чехлов и защиты',
        title: 'Чехлы MagSafe, защита камер и батарейки',
        caption:
          'Фирменная стойка Compu Mob и стенд с противоударными чехлами, защитой линз и батарейками Energizer.',
        highlights: ['Чехлы MagSafe', 'Защита линз', 'Батарейки Energizer'],
        alt: 'Стойка Compu Mob Дахаб и витрина с чехлами и защитой камер',
      },
      {
        id: 'audio-creator-showcase',
        src: SHOP_ACCESSORY_PHOTOS.audioAndCreatorShowcase,
        category: 'audio',
        eyebrow: 'Витрина аудио и съёмки',
        title: 'Колонки VOVO, наушники и RGB-свет',
        caption:
          'Стеклянная витрина магазина с Bluetooth-колонками VOVO, наушниками, смарт-часами, RGB-светом и штативами 360°.',
        highlights: ['Колонки VOVO', 'RGB-свет и штативы', 'Наушники и часы'],
        alt: 'Витрина Compu Mob Дахаб с Bluetooth-колонками VOVO, наушниками, часами и RGB-лампами',
      },
    ],
  },
};

export function getLocalizedMobileAccessories(
  locale: Locale,
): MobileAccessoriesCopy {
  return MOBILE_ACCESSORIES_CONTENT[locale] ?? MOBILE_ACCESSORIES_CONTENT.ar;
}

export function filterAccessoryCategories(
  categories: AccessoryCategoryCard[],
  selected: AccessoryCategoryId,
): AccessoryCategoryCard[] {
  if (selected === 'all') return categories;
  return categories.filter((cat) => cat.id === selected);
}

export function getPhotoForAccessoryCategory(
  categoryId: Exclude<AccessoryCategoryId, 'all'>,
  gallery: ShopGalleryPhoto[],
): { photo: ShopGalleryPhoto; index: number; objectPosition: string } {
  const foundIdx = gallery.findIndex((g) => g.category === categoryId);
  const index = foundIdx >= 0 ? foundIdx : 0;
  const photo = gallery[index] ?? gallery[0];
  const objectPosition =
    categoryId === 'charging' || categoryId === 'creator'
      ? 'object-top'
      : categoryId === 'audio'
        ? 'object-bottom'
        : 'object-center';
  return { photo, index, objectPosition };
}
