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
  zh: {
    eyebrow: '手机配件专柜 — 达哈卜',
    title: '正品手机配件、蓝牙音响与视频拍摄装备',
    subtitle:
      '达哈卜 Compu Mob 门店每日现货：PD/GaN 快充与移动电源、MagSafe 手机壳与镜头膜、蓝牙音箱、耳机、智能手表、RGB 补光灯与三脚架。',
    storeBadge: '达哈卜门店每日现货',
    filterAllLabel: '全部分类',
    categoryTabLabels: {
      all: '全部配件',
      charging: '快充与充电宝',
      protection: '手机壳与保护膜',
      audio: '耳机与音箱',
      creator: '补光灯与手机',
    },
    galleryHeading: '达哈卜 Compu Mob 门店实拍',
    gallerySubheading: '点击任意图片可放大查看门店陈列与产品细节。',
    zoomHint: '点击放大',
    closeLightboxLabel: '关闭图片预览',
    prevPhotoLabel: '上一张',
    nextPhotoLabel: '下一张',
    askPriceCta: '咨询价格与库存',
    visitShowroomCta: '导航前往门店',
    orderWhatsappCta: 'WhatsApp 咨询',
    generalWhatsappMessage: '您好 Compu Mob！想咨询达哈卜门店手机配件的现货和价格。',
    trustPoints: [
      {
        label: '当场试用体验',
        detail: '购买前可在您的手机上现场测试充电器、保护壳或耳机。',
      },
      {
        label: '安全快充保护',
        detail: '优质 PD/GaN 充电头与加固数据线，保护电池健康。',
      },
      {
        label: '免费专业贴膜',
        detail: '店员免费为您无气泡粘贴钢化膜与摄像头保护环。',
      },
    ],
    categories: [
      {
        id: 'charging',
        number: '01',
        title: '快充头、移动电源与数据线',
        subtitle: '居家、旅行与出海潜水的可靠电力保障',
        items: [
          'PD 与 GaN 墙充快充头（20W / 35W / 65W）',
          '大容量快充移动电源',
          '加固编织 Type-C、Lightning 与四合一数据线',
          '车载快充与电源适配器',
        ],
        brandsNote: '兼容 iPhone · Samsung · Xiaomi · USB-C',
        whatsappQuery: '您好 Compu Mob！想了解达哈卜门店快充、充电宝和数据线现货。',
      },
      {
        id: 'protection',
        number: '02',
        title: '手机壳、镜头保护环与钢化膜',
        subtitle: '日常防摔、防刮与防海边细沙保护',
        items: [
          'MagSafe 磁吸壳、硅胶壳与防摔保护壳',
          '金属与玻璃摄像头镜头保护环',
          '防爆高清钢化膜（到店免费贴膜）',
          '正品 Energizer 电池与桌面/车载支架',
        ],
        brandsNote: '覆盖主流 iPhone、Samsung 及安卓机型',
        whatsappQuery: '您好 Compu Mob！请问有我手机型号的保护壳和钢化膜吗？',
      },
      {
        id: 'audio',
        number: '03',
        title: '耳机、智能手表与蓝牙音箱',
        subtitle: '运动、出行与达哈卜海边夜间的清晰音质',
        items: [
          'VOVO 便携蓝牙音箱（RGB 灯效与重低音）',
          'TWS 真无线耳机与头戴式耳机',
          '智能手表与运动手环',
          '麦克风与高清通话有线耳机',
        ],
        brandsNote: '支持到店试听音质与佩戴效果',
        whatsappQuery: '您好 Compu Mob！想咨询蓝牙音箱、耳机或智能手表的价格。',
      },
      {
        id: 'creator',
        number: '04',
        title: 'RGB 补光灯、三脚架与实用手机',
        subtitle: '短视频创作、旅行拍摄与办公必备',
        items: [
          '摄影与视频 LED RGB 补光灯棒',
          '360° 自动追踪三脚架与自拍杆',
          '手机短视频拍摄套装（Video-Making Kits）',
          '双卡耐用功能机与办公室固定电话',
        ],
        brandsNote: '即插即用，适配主流智能手机与相机',
        whatsappQuery: '您好 Compu Mob！想了解 RGB 补光灯、三脚架、拍摄套装或备用手机。',
      },
    ],
    gallery: [
      {
        id: 'charging-wall',
        src: SHOP_ACCESSORY_PHOTOS.chargingWall,
        category: 'charging',
        eyebrow: '快充与电源专区',
        title: '快充头、移动电源与数据线',
        caption: '门店核心展墙：PD/GaN 快充头、大容量充电宝及 Type-C/Lightning 线材。',
        highlights: ['PD / GaN 快充', '移动电源', 'Type-C 与 Lightning'],
        alt: 'Compu Mob 达哈卜门店快充与移动电源展柜',
      },
      {
        id: 'protection-wall',
        src: SHOP_ACCESSORY_PHOTOS.protectionAndCasesWall,
        category: 'protection',
        eyebrow: '手机壳与防护专区',
        title: 'MagSafe 手机壳、镜头环与电池',
        caption: 'Compu Mob 品牌展示区，提供防摔手机壳、镜头保护环与 Energizer 正品电池。',
        highlights: ['MagSafe 壳', '镜头保护', 'Energizer 电池'],
        alt: 'Compu Mob 达哈卜门店手机壳与镜头保护展示',
      },
      {
        id: 'audio-creator-showcase',
        src: SHOP_ACCESSORY_PHOTOS.audioAndCreatorShowcase,
        category: 'audio',
        eyebrow: '影音与创作专区',
        title: 'VOVO 音箱、耳机与 RGB 补光灯',
        caption: '门店玻璃展柜陈列 VOVO 蓝牙音箱、无线耳机、智能手表与 360° 拍摄三脚架。',
        highlights: ['VOVO 音箱', 'RGB 补光与支架', '耳机与手表'],
        alt: 'Compu Mob 达哈卜门店蓝牙音箱、耳机与补光灯展柜',
      },
    ],
  },
  ko: {
    eyebrow: '모바일 액세서리 쇼룸 — 다합',
    title: '정품 모바일 액세서리, 오디오 및 크리에이터 장비',
    subtitle:
      '다합 Compu Mob 매장 상시 판매: PD/GaN 고속 충전기와 보조배터리, MagSafe 케이스 및 카메라 보호링, 블루투스 스피커, 이어폰, 스마트워치, RGB 조명 및 삼각대.',
    storeBadge: '다합 매장 매일 재고 보유',
    filterAllLabel: '전체 카테고리',
    categoryTabLabels: {
      all: '전체 액세서리',
      charging: '충전기 & 보조배터리',
      protection: '케이스 & 보호필름',
      audio: '이어폰 & 스피커',
      creator: '촬영장비 & 휴대폰',
    },
    galleryHeading: '다합 Compu Mob 매장 실제 사진',
    gallerySubheading: '사진을 클릭하면 확대하여 제품 구성을 자세히 볼 수 있습니다.',
    zoomHint: '클릭하여 확대',
    closeLightboxLabel: '사진 닫기',
    prevPhotoLabel: '이전 사진',
    nextPhotoLabel: '다음 사진',
    askPriceCta: '가격 및 재고 문의',
    visitShowroomCta: '매장 길찾기',
    orderWhatsappCta: 'WhatsApp 문의',
    generalWhatsappMessage:
      '안녕하세요 Compu Mob! 다합 매장의 모바일 액세서리 재고와 가격을 알고 싶습니다.',
    trustPoints: [
      {
        label: '현장 테스트 가능',
        detail: '구매 전 본인 휴대폰으로 충전기, 케이스, 이어폰을 직접 확인하세요.',
      },
      {
        label: '안전한 고속 충전',
        detail: '배터리를 보호하는 정품급 PD/GaN 충전기와 강화 케이블을 제공합니다.',
      },
      {
        label: '무료 필름 부착',
        detail: '강화유리 필름과 카메라 보호링을 기포 없이 깔끔하게 무료 부착해 드립니다.',
      },
    ],
    categories: [
      {
        id: 'charging',
        number: '01',
        title: '고속 충전기, 보조배터리 & 케이블',
        subtitle: '가정, 여행, 다이빙 투어에 꼭 필요한 안정적인 전원',
        items: [
          'PD 및 GaN 고속 충전 어댑터 (20W / 35W / 65W)',
          '대용량 고속 충전 보조배터리',
          '강화 Type-C, Lightning 및 4-in-1 케이블',
          '차량용 고속 충전기 및 전원 어댑터',
        ],
        brandsNote: 'iPhone · Samsung · Xiaomi · USB-C 호환',
        whatsappQuery: '안녕하세요 Compu Mob! 다합 매장 고속 충전기, 보조배터리, 케이블 재고를 문의합니다.',
      },
      {
        id: 'protection',
        number: '02',
        title: '케이스, 카메라 보호링 & 강화유리',
        subtitle: '충격, 스크래치, 해변 모래로부터 매일 완벽 보호',
        items: [
          'MagSafe, 실리콘 및 충격 방지 케이스',
          '메탈 및 강화유리 카메라 렌즈 보호링',
          '매장 무료 부착 강화유리 액정 필름',
          '정품 Energizer 건전지 및 거치대',
        ],
        brandsNote: '인기 iPhone, Samsung 및 Android 기종 지원',
        whatsappQuery: '안녕하세요 Compu Mob! 제 휴대폰 기종에 맞는 케이스와 보호필름이 있나요?',
      },
      {
        id: 'audio',
        number: '03',
        title: '이어폰, 스마트워치 & 블루투스 스피커',
        subtitle: '운동, 여행, 다합의 저녁을 위한 선명한 사운드',
        items: [
          'RGB 조명과 풍부한 베이스의 VOVO 블루투스 스피커',
          'TWS 무선 이어버드 및 오버이어 헤드폰',
          '스마트워치 및 피트니스 밴드',
          '통화용 유선 이어폰 및 마이크',
        ],
        brandsNote: '매장에서 직접 청음 및 테스트 가능',
        whatsappQuery: '안녕하세요 Compu Mob! 블루투스 스피커, 이어폰 또는 스마트워치 가격을 알려주세요.',
      },
      {
        id: 'creator',
        number: '04',
        title: 'RGB 조명, 삼각대 & 실용 휴대폰',
        subtitle: '콘텐츠 촬영, 여행 및 사무실을 위한 필수 구성',
        items: [
          '사진 및 영상 촬영용 LED RGB 조명 스틱',
          '360° 자동 추적 삼각대 및 셀카봉',
          '모바일 영상 제작 키트 (Video-Making Kits)',
          '듀얼심 피처폰 및 사무실 유선 전화기',
        ],
        brandsNote: '스마트폰 및 카메라에 즉시 연결 가능',
        whatsappQuery: '안녕하세요 Compu Mob! RGB 조명, 삼각대, 촬영 키트 또는 피처폰 재고를 문의합니다.',
      },
    ],
    gallery: [
      {
        id: 'charging-wall',
        src: SHOP_ACCESSORY_PHOTOS.chargingWall,
        category: 'charging',
        eyebrow: '충전 및 전원 코너',
        title: '고속 충전기, 보조배터리 및 케이블',
        caption: '매장 메인 진열대: PD/GaN 충전기, 보조배터리, Type-C 및 Lightning 케이블.',
        highlights: ['PD / GaN 충전', '보조배터리', 'Type-C & Lightning'],
        alt: 'Compu Mob 다합 매장 충전기 및 보조배터리 진열대',
      },
      {
        id: 'protection-wall',
        src: SHOP_ACCESSORY_PHOTOS.protectionAndCasesWall,
        category: 'protection',
        eyebrow: '케이스 및 보호 코너',
        title: 'MagSafe 케이스, 렌즈 보호링 및 건전지',
        caption: 'Compu Mob 전용 진열대의 충격 방지 케이스, 카메라 보호링 및 Energizer 건전지.',
        highlights: ['MagSafe 케이스', '렌즈 보호', 'Energizer 건전지'],
        alt: 'Compu Mob 다합 매장 케이스 및 카메라 보호 진열대',
      },
      {
        id: 'audio-creator-showcase',
        src: SHOP_ACCESSORY_PHOTOS.audioAndCreatorShowcase,
        category: 'audio',
        eyebrow: '오디오 & 크리에이터 쇼케이스',
        title: 'VOVO 스피커, 헤드폰 및 RGB 조명',
        caption: 'VOVO 블루투스 스피커, 헤드폰, 스마트워치, RGB 조명 및 360° 삼각대 진열대.',
        highlights: ['VOVO 스피커', 'RGB 조명 & 삼각대', '헤드폰 & 워치'],
        alt: 'Compu Mob 다합 매장 스피커, 헤드폰 및 조명 쇼케이스',
      },
    ],
  },
  ja: {
    eyebrow: 'スマホアクセサリー・ショールーム — ダハブ',
    title: '正規スマホアクセサリー・オーディオ・撮影機材',
    subtitle:
      'ダハブのCompu Mob店舗で毎日在庫あり：PD/GaN急速充電器・モバイルバッテリー、MagSafeケース・レンズ保護、Bluetoothスピーカー、イヤホン、スマートウォッチ、RGBライト、三脚。',
    storeBadge: 'ダハブ店舗で毎日販売中',
    filterAllLabel: 'すべてのカテゴリー',
    categoryTabLabels: {
      all: 'すべて表示',
      charging: '充電・バッテリー',
      protection: 'ケース・保護フィルム',
      audio: 'イヤホン・スピーカー',
      creator: '撮影機材・電話機',
    },
    galleryHeading: 'ダハブ Compu Mob 店舗ギャラリー',
    gallerySubheading: '画像をタップすると拡大表示で詳しくご覧いただけます。',
    zoomHint: 'タップで拡大',
    closeLightboxLabel: 'プレビューを閉じる',
    prevPhotoLabel: '前の写真',
    nextPhotoLabel: '次の写真',
    askPriceCta: '価格・在庫を確認',
    visitShowroomCta: '店舗への経路',
    orderWhatsappCta: 'WhatsAppで質問',
    generalWhatsappMessage:
      'こんにちは Compu Mob！ダハブ店舗のスマホアクセサリーの在庫と価格を教えてください。',
    trustPoints: [
      {
        label: '店頭でお試し可能',
        detail: 'ご購入前にお手持ちのスマホで充電器やケース、イヤホンを試せます。',
      },
      {
        label: '安全な急速充電',
        detail: 'バッテリーに優しいPD/GaN充電器と高耐久ケーブルを取り揃え。',
      },
      {
        label: '無料で貼り付け',
        detail: 'ガラスフィルムやカメラ保護リングを気泡なく無料で貼り付けます。',
      },
    ],
    categories: [
      {
        id: 'charging',
        number: '01',
        title: '急速充電器・モバイルバッテリー・ケーブル',
        subtitle: 'ご自宅や旅行、ダイビングツアーに頼れる電源環境',
        items: [
          'PD / GaN 急速充電器（20W / 35W / 65W）',
          '大容量・急速充電モバイルバッテリー',
          '高耐久 Type-C / Lightning / 4-in-1 ケーブル',
          '車載急速充電器・電源アダプター',
        ],
        brandsNote: 'iPhone · Samsung · Xiaomi · USB-C 対応',
        whatsappQuery: 'こんにちは Compu Mob！ダハブ店舗の充電器・モバイルバッテリー・ケーブルの在庫を教えてください。',
      },
      {
        id: 'protection',
        number: '02',
        title: 'ケース・レンズ保護リング・ガラスフィルム',
        subtitle: '衝撃や傷、海辺の砂から毎日しっかりガード',
        items: [
          'MagSafe・シリコン・耐衝撃スマホケース',
          'メタル＆強化ガラス カメラレンズ保護リング',
          '強化ガラスフィルム（店頭無料貼り付け）',
          '正規 Energizer 電池・デスク/車載ホルダー',
        ],
        brandsNote: '主な iPhone / Samsung / Android 機種に対応',
        whatsappQuery: 'こんにちは Compu Mob！私のスマホ機種用のケースと保護フィルムはありますか？',
      },
      {
        id: 'audio',
        number: '03',
        title: 'イヤホン・スマートウォッチ・スピーカー',
        subtitle: 'スポーツや旅、ダハブの夜を彩るクリアなサウンド',
        items: [
          'RGBライト＆重低音 VOVO Bluetoothスピーカー',
          'TWS完全ワイヤレスイヤホン・ヘッドホン',
          'スマートウォッチ・フィットネスバンド',
          '通話用有線イヤホン・マイク',
        ],
        brandsNote: '店頭での試聴・動作確認が可能',
        whatsappQuery: 'こんにちは Compu Mob！Bluetoothスピーカーやイヤホン、スマートウォッチの価格を教えてください。',
      },
      {
        id: 'creator',
        number: '04',
        title: 'RGBライト・三脚・実用電話機',
        subtitle: '動画撮影・旅行・オフィス業務にすぐ使える機材',
        items: [
          '写真・動画用 LED RGB スティックライト',
          '360°自動追尾三脚・自撮り棒',
          'スマホ動画撮影キット（Video-Making Kits）',
          'デュアルSIMガラケー・オフィス用固定電話',
        ],
        brandsNote: 'スマホやカメラにすぐ対応',
        whatsappQuery: 'こんにちは Compu Mob！RGBライト、三脚、撮影キット、電話機の在庫について質問です。',
      },
    ],
    gallery: [
      {
        id: 'charging-wall',
        src: SHOP_ACCESSORY_PHOTOS.chargingWall,
        category: 'charging',
        eyebrow: '充電・電源コーナー',
        title: '急速充電器・モバイルバッテリー・ケーブル',
        caption: '店頭メインディスプレイ：PD/GaN充電器、バッテリー、Type-C / Lightningケーブル。',
        highlights: ['PD / GaN 急速充電', 'モバイルバッテリー', 'Type-C & Lightning'],
        alt: 'Compu Mob ダハブ店舗の充電器・バッテリー陳列',
      },
      {
        id: 'protection-wall',
        src: SHOP_ACCESSORY_PHOTOS.protectionAndCasesWall,
        category: 'protection',
        eyebrow: 'ケース・保護コーナー',
        title: 'MagSafeケース・レンズ保護・電池',
        caption: '耐衝撃ケース、カメラレンズ保護リング、Energizer正規電池を取り揃え。',
        highlights: ['MagSafeケース', 'レンズ保護', 'Energizer電池'],
        alt: 'Compu Mob ダハブ店舗のケース・保護フィルム陳列',
      },
      {
        id: 'audio-creator-showcase',
        src: SHOP_ACCESSORY_PHOTOS.audioAndCreatorShowcase,
        category: 'audio',
        eyebrow: 'オーディオ＆撮影機材コーナー',
        title: 'VOVOスピーカー・ヘッドホン・RGBライト',
        caption: 'VOVO Bluetoothスピーカー、ヘッドホン、スマートウォッチ、360°三脚を展示。',
        highlights: ['VOVOスピーカー', 'RGBライト & 三脚', 'ヘッドホン & ウォッチ'],
        alt: 'Compu Mob ダハブ店舗のオーディオ・撮影機材ショーケース',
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
