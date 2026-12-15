import type { Locale } from '../i18n/types';

export type ProjectCategoryId =
  | 'all'
  | 'cctv'
  | 'networking'
  | 'smart-security'
  | 'audio-pos'
  | 'ups-it';

export interface ProjectPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface PortfolioProject {
  id: string;
  index: string;
  category: Exclude<ProjectCategoryId, 'all'>;
  serviceSlug: string;
  year: string;
  duration: string;
  location: string;
  clientType: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  specsLine: string;
  photos: ProjectPhoto[];
}

export interface PortfolioUiStrings {
  navLabel: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  homeCrumb: string;
  projectsCrumb: string;
  featuredLabel: string;
  allFilterLabel: string;
  categories: Record<Exclude<ProjectCategoryId, 'all'>, string>;
  viewProjectBtn: string;
  photosCount: (n: number) => string;
  challengeHeading: string;
  solutionHeading: string;
  deliverablesHeading: string;
  requestSimilarWhatsapp: string;
  requestSiteVisit: string;
  closeModalLabel: string;
  prevPhotoLabel: string;
  nextPhotoLabel: string;
  backHomeBtn: string;
  proof: {
    projectsValue: string;
    projectsDesc: string;
    areasValue: string;
    areasDesc: string;
    tiandyValue: string;
    tiandyDesc: string;
    ratingValue: string;
    ratingDesc: string;
  };
  homeTeaser: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    viewAllBtn: string;
  };
  whatsappPrefill: (projectTitle: string) => string;
}

// Verified local project & hardware photography assets
export const PROJECT_IMAGES = {
  resortCctv: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_9.48.41_PM_f0f52b00.jpeg',
  cctvHardware: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_9.51.42_PM_76429cd8.jpeg',
  lagoonWifi: '/assets/aistudio/Gemini_Generated_Image_owt2dqowt2dqowt2__1__7b8a5626.jpeg',
  networkRack: '/assets/aistudio/34e2c124-59fc-41ae-9b26-e8a4e856b7d8_ed8653e3.webp',
  villaAccess: '/src/assets/images/project_villa_smart_access_1796803180199.webp',
  smartSecurityDetail: '/src/assets/images/service_smart_security_1796776969818.webp',
  cafeAudioPos: '/src/assets/images/project_beach_cafe_audio_pos_1796803182927.webp',
  posDetail: '/src/assets/images/service_pos_cafe_1796776981202.webp',
  diveUps: '/src/assets/images/project_dive_center_ups_1796803183287.webp',
  upsHardware: '/src/assets/images/service_ups_power_1796776981193.webp',
  officeIt: '/src/assets/images/project_office_workstation_it_1796803184893.webp',
  itRepairLab: '/src/assets/images/service_it_support_1796776971978.webp',
} as const;

export const PORTFOLIO_UI: Record<Locale, PortfolioUiStrings> = {
  ar: {
    navLabel: 'أعمالنا',
    eyebrow: 'معرض أعمال ومشاريع Compu Mob في دهب',
    heading: 'مشاريع حقيقية نفّذناها للمنشآت والفيلات في دهب وجنوب سيناء',
    subtitle:
      'نماذج موثّقة من أعمالنا الميدانية في تركيب كاميرات تياندي المعتمدة، شبكات الفنادق، الأقفال الذكية، أنظمة الصوت والكاشير، وحلول الطاقة UPS — بتمديدات هندسية نظيفة تتحمل مناخ دهب الساحلي.',
    homeCrumb: 'الرئيسية',
    projectsCrumb: 'أعمالنا ومشاريعنا',
    featuredLabel: 'مشروع مميز',
    allFilterLabel: 'الكل',
    categories: {
      cctv: 'كاميرات Tiandy',
      networking: 'الشبكات و WiFi',
      'smart-security': 'الأقفال والإنتركم',
      'audio-pos': 'الصوت والكاشير POS',
      'ups-it': 'الطاقة UPS والدعم الفني',
    },
    viewProjectBtn: 'عرض الصور والتفاصيل',
    photosCount: (n) => `${n} صور`,
    challengeHeading: 'التحدي في الموقع',
    solutionHeading: 'الحل الهندسي المُنفّذ',
    deliverablesHeading: 'ما تم توريده وتسليمه',
    requestSimilarWhatsapp: 'اطلب مشروعاً مشابهاً عبر واتساب',
    requestSiteVisit: 'احجز معاينة مجانية لموقعك',
    closeModalLabel: 'إغلاق معرض الصور',
    prevPhotoLabel: 'الصورة السابقة',
    nextPhotoLabel: 'الصورة التالية',
    backHomeBtn: 'العودة للرئيسية',
    proof: {
      projectsValue: 'منذ 2006',
      projectsDesc: 'سجل ميداني متواصل في دهب وجنوب سيناء',
      areasValue: 'كل مناطق دهب',
      areasDesc: 'الممشى، اللاجونا، المشربة، العسلة، والمسبط',
      tiandyValue: 'وكيل Tiandy',
      tiandyDesc: 'تركيبات أصلية بكفالة الوكيل المعتمد',
      ratingValue: '4.5 ★',
      ratingDesc: 'تقييم العملاء على خرائط Google (38+ مراجعة)',
    },
    homeTeaser: {
      eyebrow: 'من أرض الواقع في دهب',
      heading: 'أحدث المشاريع والتركيبات المُنفّذة بالصور',
      subtitle:
        'استعرض نماذج من أعمالنا الميدانية في الفنادق والكامبات والمقاهي والفيلات — من كاميرات المراقبة والشبكات وحتى غرف السيرفر وحلول الطاقة.',
      viewAllBtn: 'تصفح معرض أعمالنا الكامل',
    },
    whatsappPrefill: (title) =>
      `مرحباً فريق Compu Mob في دهب، أعجبني مشروع "${title}" في معرض أعمالكم وأرغب في معاينة وتنفيذ حل مشابه لموقعي.`,
  },
  en: {
    navLabel: 'Our Work',
    eyebrow: 'Compu Mob Dahab — Project Showcase',
    heading: 'Completed Installations Across Dahab & South Sinai',
    subtitle:
      'Documented field projects covering authorized Tiandy CCTV systems, resort WiFi 6 networks, smart locks, hospitality POS & multi-zone audio, and rackmount UPS backup power built for coastal conditions.',
    homeCrumb: 'Home',
    projectsCrumb: 'Our Work',
    featuredLabel: 'Featured Project',
    allFilterLabel: 'All Projects',
    categories: {
      cctv: 'Tiandy CCTV',
      networking: 'WiFi & Networks',
      'smart-security': 'Smart Access',
      'audio-pos': 'Audio & POS',
      'ups-it': 'UPS Power & IT',
    },
    viewProjectBtn: 'View Photos & Case Study',
    photosCount: (n) => `${n} photos`,
    challengeHeading: 'On-Site Challenge',
    solutionHeading: 'Engineered Solution',
    deliverablesHeading: 'Delivered Scope & Hardware',
    requestSimilarWhatsapp: 'Request Similar Setup on WhatsApp',
    requestSiteVisit: 'Book Free Dahab Site Survey',
    closeModalLabel: 'Close photo gallery',
    prevPhotoLabel: 'Previous photo',
    nextPhotoLabel: 'Next photo',
    backHomeBtn: 'Back to Home',
    proof: {
      projectsValue: 'Since 2006',
      projectsDesc: 'Hands-on field engineering across South Sinai',
      areasValue: 'All Dahab Zones',
      areasDesc: 'Walkway, Lagoon, Mashraba, Asala & Masbat',
      tiandyValue: 'Tiandy Dealer',
      tiandyDesc: 'Genuine IP67 cameras with dealer warranty',
      ratingValue: '4.5 ★',
      ratingDesc: 'Google Maps customer rating (38+ reviews)',
    },
    homeTeaser: {
      eyebrow: 'Field-Proven in Dahab',
      heading: 'Recent Installations & Project Photography',
      subtitle:
        'Inspect real work delivered for Dahab boutique resorts, dive centers, beachfront cafés, and villas — clean conduit work, coastal-rated hardware, and zero shortcuts.',
      viewAllBtn: 'Explore Full Project Gallery',
    },
    whatsappPrefill: (title) =>
      `Hello Compu Mob Dahab, I viewed your "${title}" project in your portfolio and would like to request a similar setup for my site.`,
  },
  de: {
    navLabel: 'Projekte',
    eyebrow: 'Compu Mob Dahab — Referenzen & Projekte',
    heading: 'Abgeschlossene Projekte in Dahab & Süd-Sinai',
    subtitle:
      'Dokumentierte Feldinstallationen für autorisierte Tiandy-Kamerasysteme, Hotel-WLAN 6, smarte Türschlösser, Gastronomie-POS, Multi-Zone-Audio und Online-USV-Anlagen für das Küstenklima.',
    homeCrumb: 'Startseite',
    projectsCrumb: 'Unsere Projekte',
    featuredLabel: 'Referenzprojekt',
    allFilterLabel: 'Alle Projekte',
    categories: {
      cctv: 'Tiandy CCTV',
      networking: 'WLAN & Netzwerk',
      'smart-security': 'Smarter Zugang',
      'audio-pos': 'Audio & POS',
      'ups-it': 'USV & IT-Support',
    },
    viewProjectBtn: 'Fotos & Details ansehen',
    photosCount: (n) => `${n} Fotos`,
    challengeHeading: 'Herausforderung vor Ort',
    solutionHeading: 'Technische Lösung',
    deliverablesHeading: 'Lieferumfang & Technik',
    requestSimilarWhatsapp: 'Ähnliches Projekt per WhatsApp anfragen',
    requestSiteVisit: 'Kostenlose Besichtigung buchen',
    closeModalLabel: 'Galerie schließen',
    prevPhotoLabel: 'Vorheriges Foto',
    nextPhotoLabel: 'Nächstes Foto',
    backHomeBtn: 'Zurück zur Startseite',
    proof: {
      projectsValue: 'Seit 2006',
      projectsDesc: 'Praxiserfahrung in Dahab und Süd-Sinai',
      areasValue: 'Ganz Dahab',
      areasDesc: 'Promenade, Lagune, Mashraba, Asala & Masbat',
      tiandyValue: 'Tiandy-Partner',
      tiandyDesc: 'Original-Kameras mit Händler-Garantie',
      ratingValue: '4.5 ★',
      ratingDesc: 'Google-Maps-Bewertung (38+ Rezensionen)',
    },
    homeTeaser: {
      eyebrow: 'Aus der Praxis in Dahab',
      heading: 'Ausgewählte Projekte & Installationsfotos',
      subtitle:
        'Einblicke in unsere abgeschlossenen Arbeiten für Resorts, Tauchbasen, Strandcafés und Villen in Dahab — saubere Kabelführung und wetterfeste Technik.',
      viewAllBtn: 'Alle Projekte ansehen',
    },
    whatsappPrefill: (title) =>
      `Hallo Compu Mob Dahab, ich habe Ihr Projekt "${title}" gesehen und möchte eine ähnliche Lösung anfragen.`,
  },
  fr: {
    navLabel: 'Réalisations',
    eyebrow: 'Compu Mob Dahab — Nos Réalisations',
    heading: 'Projets réalisés à Dahab et dans le Sud-Sinaï',
    subtitle:
      'Installations documentées sur le terrain : caméras Tiandy agréées, réseaux WiFi 6 hôteliers, serrures intelligentes, caisses POS, sonorisation multi-zones et onduleurs UPS conçus pour le bord de mer.',
    homeCrumb: 'Accueil',
    projectsCrumb: 'Nos Réalisations',
    featuredLabel: 'Projet phare',
    allFilterLabel: 'Tous les projets',
    categories: {
      cctv: 'Caméras Tiandy',
      networking: 'WiFi & Réseaux',
      'smart-security': 'Accès Intelligent',
      'audio-pos': 'Audio & POS',
      'ups-it': 'Onduleurs UPS & IT',
    },
    viewProjectBtn: 'Voir les photos et détails',
    photosCount: (n) => `${n} photos`,
    challengeHeading: 'Défi sur site',
    solutionHeading: 'Solution technique déployée',
    deliverablesHeading: 'Équipements et livrables',
    requestSimilarWhatsapp: 'Demander un projet similaire sur WhatsApp',
    requestSiteVisit: 'Réserver une visite gratuite',
    closeModalLabel: 'Fermer la galerie',
    prevPhotoLabel: 'Photo précédente',
    nextPhotoLabel: 'Photo suivante',
    backHomeBtn: "Retour à l'accueil",
    proof: {
      projectsValue: 'Depuis 2006',
      projectsDesc: 'Expertise terrain à Dahab et au Sud-Sinaï',
      areasValue: 'Tout Dahab',
      areasDesc: 'Promenade, Lagune, Mashraba, Asala et Masbat',
      tiandyValue: 'Revendeur Tiandy',
      tiandyDesc: 'Matériel IP67 certifié avec garantie officielle',
      ratingValue: '4.5 ★',
      ratingDesc: 'Note clients Google Maps (38+ avis)',
    },
    homeTeaser: {
      eyebrow: 'Sur le terrain à Dahab',
      heading: 'Nos dernières installations en images',
      subtitle:
        'Découvrez nos projets réalisés pour les hôtels, centres de plongée, cafés de bord de mer et villas — câblage soigné et équipements résistants au climat marin.',
      viewAllBtn: 'Voir toute la galerie de projets',
    },
    whatsappPrefill: (title) =>
      `Bonjour Compu Mob Dahab, j'ai vu votre projet "${title}" dans vos réalisations et je souhaite une installation similaire.`,
  },
  ru: {
    navLabel: 'Проекты',
    eyebrow: 'Compu Mob Дахаб — Наши работы',
    heading: 'Реализованные проекты в Дахабе и Южном Синае',
    subtitle:
      'Реальные объекты с фотографиями: официальные камеры Tiandy, отельный WiFi 6, умные замки, кассы POS, многозонный звук и системы ИБП (UPS), рассчитанные на морской климат Дахаба.',
    homeCrumb: 'Главная',
    projectsCrumb: 'Наши работы',
    featuredLabel: 'Ключевой проект',
    allFilterLabel: 'Все проекты',
    categories: {
      cctv: 'Камеры Tiandy',
      networking: 'WiFi и сети',
      'smart-security': 'Умный доступ',
      'audio-pos': 'Звук и POS',
      'ups-it': 'ИБП UPS и IT',
    },
    viewProjectBtn: 'Смотреть фото и детали',
    photosCount: (n) => `${n} фото`,
    challengeHeading: 'Задача на объекте',
    solutionHeading: 'Инженерное решение',
    deliverablesHeading: 'Установленное оборудование',
    requestSimilarWhatsapp: 'Заказать похожий проект в WhatsApp',
    requestSiteVisit: 'Записаться на бесплатный осмотр',
    closeModalLabel: 'Закрыть галерею',
    prevPhotoLabel: 'Предыдущее фото',
    nextPhotoLabel: 'Следующее фото',
    backHomeBtn: 'На главную',
    proof: {
      projectsValue: 'С 2006 года',
      projectsDesc: 'Опыт полевых проектов в Дахабе и Южном Синае',
      areasValue: 'Весь Дахаб',
      areasDesc: 'Набережная, Лагуна, Машраба, Асала и Масбат',
      tiandyValue: 'Дилер Tiandy',
      tiandyDesc: 'Оригинальные камеры IP67 с гарантией',
      ratingValue: '4.5 ★',
      ratingDesc: 'Рейтинг клиентов на Google Maps (38+ отзывов)',
    },
    homeTeaser: {
      eyebrow: 'Реализовано в Дахабе',
      heading: 'Последние проекты и фотографии монтажа',
      subtitle:
        'Примеры наших работ для отелей, дайвинг-центров, пляжных кафе и вилл — аккуратная прокладка кабеля и надёжное оборудование.',
      viewAllBtn: 'Открыть всю галерею проектов',
    },
    whatsappPrefill: (title) =>
      `Здравствуйте, Compu Mob Дахаб! Мне понравился ваш проект «${title}» в портфолио — хочу обсудить похожее решение для своего объекта.`,
  },
};

const PROJECTS_AR: PortfolioProject[] = [
  {
    id: 'mashraba-boutique-resort-tiandy-cctv',
    index: '01',
    category: 'cctv',
    serviceSlug: 'cctv',
    year: '2026',
    duration: '3 أيام عمل',
    location: 'المشربة · دهب',
    clientType: 'فندق بوتيك ومنتجع ساحلي',
    title: 'منظومة مراقبة Tiandy ColorMaker لمنتجع ساحلي في المشربة',
    summary:
      'تأمين كامل لمدخل الفندق والممشى البحري والمسبح بـ 24 كاميرا Tiandy IP67 ملونة ليلاً مع تمديدات مواسير محمية ضد الملوحة والرطوبة.',
    challenge:
      'كان المنتجع يعاني من تآكل الكاميرات التقليدية بسبب رذاذ البحر وضعف الرؤية الليلية في الممرات المفتوحة المطلة على الشاطئ.',
    solution:
      'توريد وتركيب كاميرات تياندي أصلية مقاومة للعوامل الجوية بتقنية ColorMaker، مع علب تجميع معزولة IP66 وربطها بجهاز NVR وUPS مخصص للتسجيل المستمر.',
    deliverables: [
      '24 كاميرا Tiandy IP بدقة 4MP و 5MP رؤية ليلية ملونة',
      'جهاز تسجيل NVR 32 قناة مع أقراص تخزين مخصصة للمراقبة (30 يوماً)',
      'تمديدات مواسير PVC مقاومة للشمس وصناديق عزل ضد الملوحة',
      'ربط مباشر بهواتف الإدارة وشاشة متابعة مركزية بالاستقبال',
    ],
    specsLine: 'Tiandy Authorized · 24 IP67 Cameras · ColorMaker Night Vision',
    photos: [
      {
        src: PROJECT_IMAGES.resortCctv,
        alt: 'تركيب كاميرات Tiandy تحت برجولة منتجع ساحلي في دهب',
        caption: 'تثبيت كاميرات Tiandy Turret و Bullet بتمديدات محمية مطلة على البحر الأحمر.',
      },
      {
        src: PROJECT_IMAGES.cctvHardware,
        alt: 'كاميرات مراقبة خارجية عالية الدقة على واجهة حجرية في دهب',
        caption: 'توزيع زوايا التغطية الخارجية بدون نقاط عمياء حول الممرات والمداخل.',
      },
    ],
  },
  {
    id: 'lagoon-hotel-wifi6-mesh',
    index: '02',
    category: 'networking',
    serviceSlug: 'networking',
    year: '2026',
    duration: '4 أيام عمل',
    location: 'اللاجونا · دهب',
    clientType: 'فندق ومركز إقامة للعمل عن بُعد',
    title: 'شبكة WiFi 6 شاملة للغرف والشاطئ مع دمج خطي إنترنت في اللاجونا',
    summary:
      'تغطية إنترنت فائقة الاستقرار لـ 38 غرفة وتراس الشاطئ باستخدام نقاط توزيع خارجية WiFi 6 وراوتر Dual-WAN يضمن عدم انقطاع اجتماعات النزلاء.',
    challenge:
      'شكاوى متكررة من النزلاء والعاملين عن بُعد (Digital Nomads) من انقطاع الواي فاي على التراس وتباطؤ الشبكة وقت الذروة المسائية.',
    solution:
      'إعادة تأسيس الشبكة بكابلات Cat6 نحاس نقي، وتركيب 14 نقطة توزيع WiFi 6 داخلية وخارجية بإدارة مركزية وتقسيم VLAN منفصل للنزلاء والإدارة.',
    deliverables: [
      '14 نقطة توزيع WiFi 6 داخلية وخارجية مقاومة للحرارة والغبار',
      'راوتر موازنة أحمال Dual-WAN لتوزيع الضغط ومنع التوقف المفاجئ',
      'فصل كامل لشبكة الضيوف عن شبكة الكاشير والإدارة عبر VLAN',
      'كابينة شبكة منظمة مع Patch Panel واختبار سرعة في كل غرفة',
    ],
    specsLine: 'WiFi 6 Outdoor · Dual-WAN Failover · Segmented Guest VLAN',
    photos: [
      {
        src: PROJECT_IMAGES.lagoonWifi,
        alt: 'نقطة توزيع WiFi 6 خارجية مثبتة على تراس فندق في اللاجونا بدهب',
        caption: 'تثبيت نقطة توزيع WiFi 6 خارجية محمية بمواسير وكابلات معزولة على التراس.',
      },
      {
        src: PROJECT_IMAGES.networkRack,
        alt: 'كابينة السيرفر والسويتشات وتوزيع الكابلات المنظم',
        caption: 'غرفة التوزيع المركزية وترقيم كابلات الشبكة لسهولة الصيانة الدورية.',
      },
    ],
  },
  {
    id: 'asala-villa-smart-locks-intercom',
    index: '03',
    category: 'smart-security',
    serviceSlug: 'smart-security',
    year: '2025',
    duration: 'يوم واحد',
    location: 'العسلة · دهب',
    clientType: 'فيلا خاصة وتأجير سياحي',
    title: 'منظومة أقفال ذكية وإنتركم مرئي IP لفيلا سكنية في العسلة',
    summary:
      'تجهيز مدخل فيلا حجرية بقفل ذكي بالبصمة والأرقام السرية المؤقتة مع إنتركم مرئي متصل بالموبايل لاستقبال النزلاء عن بُعد دون مفاتيح تقليدية.',
    challenge:
      'صاحب الفيلا يدير حجوزات سياحية عن بُعد ويحتاج لتسليم الدخول برقم سري مؤقت لكل نزيل مع رؤية الزوار والتحدث معهم من الهاتف.',
    solution:
      'تركيب قفل ذكي مقاوم للظروف الجوية مع وحدة إنتركم فيديو IP خارجية بدقة HD وشاشة داخلية بالصالة وربط التطبيق بهاتف المالك.',
    deliverables: [
      'قفل باب ذكي 4 في 1 (بصمة، كود مؤقت، كارت، مفتاح طوارئ)',
      'وحدة إنتركم مرئي IP خارجية برؤية ليلية ومقاومة للغبار والمطر',
      'شاشة داخلية باللمس للرد وفتح البوابة تلقائياً',
      'إعداد تطبيق الجوال لإنشاء أكواد دخول مؤقتة للضيوف بضغطة زر',
    ],
    specsLine: 'Biometric 4-in-1 Lock · IP Video Intercom · Mobile Guest PINs',
    photos: [
      {
        src: PROJECT_IMAGES.villaAccess,
        alt: 'مدخل فيلا حجرية في دهب بقفل ذكي وإنتركم مرئي',
        caption: 'دمج أنيق للقفل الذكي والإنتركم المرئي على واجهة حجرية طبيعية في دهب.',
      },
      {
        src: PROJECT_IMAGES.smartSecurityDetail,
        alt: 'تفاصيل القفل الذكي ولوحة التحكم بالدخول',
        caption: 'اختبار البصمة والرقم السري المؤقت وتجربة الفتح عبر التطبيق.',
      },
    ],
  },
  {
    id: 'walkway-beach-cafe-pos-audio',
    index: '04',
    category: 'audio-pos',
    serviceSlug: 'pos',
    year: '2026',
    duration: 'يومان',
    location: 'الممشى السياحي · دهب',
    clientType: 'مطعم ومقهى شاطئي',
    title: 'تجهيز كاشير POS مزدوج الشاشة ونظام صوتي متعدد المناطق على الممشى',
    summary:
      'مشروع متكامل لمطعم وكافيه بحري شمل نقطتي بيع باللمس مرتبطتين بطابعة المطبخ والبار، مع نظام صوتي يوازن الصوت بين الصالة الداخلية والتراس البحري.',
    challenge:
      'تأخر الطلبات بين الصالة والمطبخ في أوقات الذروة، وارتفاع صوت السماعات القديمة بشكل مزعج للجلسات القريبة وضعيف على الشاطئ.',
    solution:
      'تركيب نظام POS سريع يعمل حتى عند انقطاع الإنترنت مع طابعات حرارية منفصلة للمطبخ والبار، وتوزيع سماعات جدارية مقاومة للرطوبة مع تحكم مستقل لكل منطقة.',
    deliverables: [
      'جهاز كاشير شاشة لمس مزدوجة + درج نقدية أوتوماتيكي + قارئ باركود',
      '3 طابعات حرارية (كاشير + مطبخ + بار مشروبات) بربط شبكي ثابت',
      'نظام صوتي 2-Zone بسماعات مقاومة للرطوبة وتحكم مستقل في مستوى الصوت',
      'إدخال المنيو الكامل وتدريب فريق الكاشير والمطبخ على التقارير اليومية',
    ],
    specsLine: 'Dual-Touch POS · Kitchen/Bar Printing · 2-Zone Acoustic Audio',
    photos: [
      {
        src: PROJECT_IMAGES.cafeAudioPos,
        alt: 'كاونتر كافيه شاطئي في دهب مجهز بنظام POS وسماعات جدارية',
        caption: 'نقطة الكاشير المزدوجة والسماعات الجدارية المثبتة فوق البار المطل على البحر.',
      },
      {
        src: PROJECT_IMAGES.posDetail,
        alt: 'تفاصيل شاشة نقاط البيع والطابعة الحرارية في المقهى',
        caption: 'تهيئة واجهة الطلبات السريعة وطباعة الفواتير وأوامر المطبخ فورياً.',
      },
    ],
  },
  {
    id: 'masbat-dive-center-ups-rack',
    index: '05',
    category: 'ups-it',
    serviceSlug: 'ups-power',
    year: '2026',
    duration: 'يومان',
    location: 'المسبط · دهب',
    clientType: 'مركز غوص وفندق',
    title: 'تأمين غرفة الشبكات والكاميرات بمنظومة Online UPS وراكات منظمة في المسبط',
    summary:
      'إعادة هيكلة كاملة لراكات الشبكة وحماية منظومة الحجز والإنترنت والكاميرات بجهاز Online UPS مع بطاريات احتياطية تضمن استمرارية العمل عند انقطاع الكهرباء.',
    challenge:
      'تذبذب الجهد الكهربائي وانقطاعات الصيف المفاجئة كانت تسبب إعادة تشغيل الراوترات وتوقف تسجيل الكاميرات وتلف الهارد ديسك.',
    solution:
      'حساب الأحمال الفعلية وتجهيز راك حائطي مغلق مع Online UPS نقي الموجة (Pure Sine Wave) وتوزيع كهرباء منظم يحمي السويتشات والـ NVR والسيرفر.',
    deliverables: [
      'جهاز Rackmount Online UPS بقدرة 2000VA ومثبت جهد تلقائي مدمج',
      'راك شبكة حائطي بباب زجاجي ومراوح تبريد مخصصة لغرفة المعدات',
      'إعادة ترقيم وتنظيم جميع كابلات Cat6 وخطوط الطاقة بمسارات منفصلة',
      'اختبار فعلي لفصل التيار والتأكد من التحويل الفوري 0ms دون انقطاع',
    ],
    specsLine: 'Online UPS 2000VA · 0ms Switchover · Wall-Mount 12U Rack',
    photos: [
      {
        src: PROJECT_IMAGES.diveUps,
        alt: 'راك شبكة حائطي منظم مع وحدة Online UPS داخل مركز غوص في دهب',
        caption: 'تنظيم احترافي لكابلات الشبكة مع وحدة Online UPS داخل الراك الحائطي.',
      },
      {
        src: PROJECT_IMAGES.upsHardware,
        alt: 'وحدات حماية الطاقة والـ UPS للأجهزة الحساسة',
        caption: 'فحص جهد الخرج وزمن التشغيل الاحتياطي قبل التسليم النهائي للعميل.',
      },
    ],
  },
  {
    id: 'peace-road-coworking-it-printing',
    index: '06',
    category: 'ups-it',
    serviceSlug: 'it-support',
    year: '2025',
    duration: '3 أيام عمل',
    location: 'طريق السلام · دهب',
    clientType: 'مساحة عمل مشتركة وشركة سياحة',
    title: 'تأسيس محطات عمل مكتبية وشبكة طباعة مركزية وعقد صيانة سنوي',
    summary:
      'توريد وتجهيز 12 محطة عمل بشاشات مزدوجة، وربط طابعة ليزر متعددة المهام بالشبكة الداخلية مع تنظيم كابلات المكاتب وتوفير عقد دعم فني شهري.',
    challenge:
      'تشتت الكابلات وبطء أجهزة الموظفين وتوقف الطباعة الشبكية المستمر، مع حاجة الشركة لشريك محلي سريع الاستجابة في دهب.',
    solution:
      'تحديث جميع الأجهزة بأقراص NVMe SSD، تنظيم مسارات الكهرباء والشبكة أسفل المكاتب، وتثبيت طابعة شبكية مركزية مع خطة صيانة وقائية شهرية.',
    deliverables: [
      'تجهيز وترقية 12 محطة عمل مع تنظيم كامل لكابلات الشاشات والطاقة',
      'تأسيس سويتش شبكي جيجابيت وربط طابعة ليزر A4/A3 مركزية للجميع',
      'إعداد نسخ احتياطي يومي لملفات الحجوزات والحسابات',
      'عقد دعم فني وصيانة دورية بأولوية استجابة داخل دهب',
    ],
    specsLine: '12 Workstations · Gigabit LAN · Managed Print & SLA',
    photos: [
      {
        src: PROJECT_IMAGES.officeIt,
        alt: 'مساحة عمل حديثة في دهب مجهزة بمحطات عمل مزدوجة وطابعة شبكية',
        caption: 'محطات العمل المجهزة وتنظيم الكابلات وربط الطابعة الشبكية في مكتب دهب.',
      },
      {
        src: PROJECT_IMAGES.itRepairLab,
        alt: 'فحص وصيانة أجهزة الكمبيوتر والترقيات في مركز Compu Mob',
        caption: 'اختبار الأجهزة وترقية وحدات التخزين والذاكرة قبل التركيب بالموقع.',
      },
    ],
  },
  {
    id: 'asala-camp-perimeter-tiandy',
    index: '07',
    category: 'cctv',
    serviceSlug: 'cctv',
    year: '2025',
    duration: 'يومان',
    location: 'العسلة · دهب',
    clientType: 'كامب ومجمع شاليهات',
    title: 'تغطية أمنية ذكية لمداخل وموقف سيارات كامب سياحي في العسلة',
    summary:
      'تركيب 12 كاميرا Tiandy IP بإنذار ذكي لتمييز الحركة البشرية والمركبات وتنبيهات فورية على هاتف مدير الكامب مع حماية UPS لـ 6 ساعات.',
    challenge:
      'كثرة الإنذارات الكاذبة من الحيوانات وحركة الأشجار ليلاً مع الحاجة لتسجيل واضح لأرقام السيارات عند البوابة الرئيسية.',
    solution:
      'اختيار عدسات Tiandy المناسبة لمسافات البوابات وتفعيل فلترة الذكاء الاصطناعي لتمييز الأشخاص والمركبات فقط وربط النظام ببطارية احتياطية.',
    deliverables: [
      '12 كاميرا Tiandy IP خارجية بذكاء اصطناعي لتمييز البشر والمركبات',
      'جهاز تسجيل NVR مع تطبيق متابعة مشفّر على هواتف الإدارة',
      'وحدة UPS مخصصة للحفاظ على التسجيل ليلاً عند انقطاع التيار',
      'تدريب كامل للأمن الإداري على استرجاع اللقطات وتصدير المقاطع',
    ],
    specsLine: 'Tiandy AI Perimeter · 12 IP Cameras · 6h UPS Backup',
    photos: [
      {
        src: PROJECT_IMAGES.cctvHardware,
        alt: 'كاميرات تياندي مركبة على بوابة ومبنى ساحلي في دهب',
        caption: 'كاميرات خارجية مقاومة للغبار والملوحة لتأمين المداخل وموقف السيارات.',
      },
      {
        src: PROJECT_IMAGES.resortCctv,
        alt: 'تغطية الممرات المفتوحة بكاميرات تياندي المعتمدة',
        caption: 'تثبيت محكم للعدسات وتأمين جميع الوصلات داخل صناديق محكمة الغلق.',
      },
    ],
  },
  {
    id: 'mashraba-lounge-wifi-ups',
    index: '08',
    category: 'networking',
    serviceSlug: 'networking',
    year: '2025',
    duration: 'يومان',
    location: 'المشربة · دهب',
    clientType: 'كافيه ومطعم عائلي',
    title: 'دمج شبكة ضيوف WiFi سريعة مع نظام POS وحماية Mini-UPS مستمرة',
    summary:
      'حل متكامل لمطعم مزدحم يجمع بين واي فاي منفصل للضيوف بسرعة محددة لكل مستخدم، وشبكة داخلية محمية للكاشير تعمل بلا انقطاع عبر وحدات UPS.',
    challenge:
      'استهلاك أحد الزبائن للإنترنت بالكامل كان يوقف طلبات الكاشير وماكينة الدفع الإلكتروني أثناء أوقات الغداء والعشاء.',
    solution:
      'تركيب راوتر احترافي بتوزيع عادل للسرعة (QoS) وفصل كامل لشبكة الكاشير والمدفوعات مع ربط الراوتر والسويتش بجهاز UPS احتياطي.',
    deliverables: [
      'توزيع سرعة ذكي (QoS) يضمن أولوية كاملة للكاشير وماكينة الفيزا',
      'نقطتا WiFi 6 لتغطية الصالة والتراس الخارجي حتى 100 مستخدم متزامن',
      'جهاز Mini-UPS للراوتر وUPS مكتبي لنقطة البيع والطابعات',
      'توثيق كامل لإعدادات الشبكة وكلمات المرور مع دعم عن بُعد',
    ],
    specsLine: 'QoS Bandwidth Control · Dual-Zone WiFi · Continuous POS Power',
    photos: [
      {
        src: PROJECT_IMAGES.networkRack,
        alt: 'تجهيز راك الشبكة وتقسيم مسارات الإنترنت',
        caption: 'تنظيم السويتشات والراوتر لضمان استقرار الشبكة طوال ساعات الذروة.',
      },
      {
        src: PROJECT_IMAGES.cafeAudioPos,
        alt: 'تشغيل الكاشير والإنترنت المستقر في الكافيه',
        caption: 'استقرار كامل في نقطة البيع وطابعات المطبخ مع فصل تام لشبكة الضيوف.',
      },
    ],
  },
];

const PROJECTS_EN: PortfolioProject[] = [
  {
    id: 'mashraba-boutique-resort-tiandy-cctv',
    index: '01',
    category: 'cctv',
    serviceSlug: 'cctv',
    year: '2026',
    duration: '3 days',
    location: 'Mashraba · Dahab',
    clientType: 'Boutique Seaside Resort',
    title: 'Authorized Tiandy ColorMaker CCTV Deployment for a Seaside Resort',
    summary:
      'Full 24-camera Tiandy IP67 color night-vision surveillance covering hotel entrances, beachfront walkways, and pool areas with salt-resistant conduit routing.',
    challenge:
      'Sea-air corrosion damaged older generic cameras while low-light walkways lacked clear nighttime identification.',
    solution:
      'Supplied genuine Tiandy IP67 ColorMaker cameras via our authorized dealership, sealed IP66 junction boxes, and paired the NVR with a dedicated backup UPS.',
    deliverables: [
      '24 genuine Tiandy 4MP & 5MP ColorMaker IP67 cameras',
      '32-channel NVR with surveillance-grade HDDs (30-day retention)',
      'UV-resistant PVC conduits and weather-sealed coastal junction boxes',
      'Reception live monitor plus encrypted mobile viewing for management',
    ],
    specsLine: 'Tiandy Authorized · 24 IP67 Cameras · ColorMaker Night Vision',
    photos: [
      {
        src: PROJECT_IMAGES.resortCctv,
        alt: 'Tiandy turret and bullet IP cameras installed under a Dahab resort pergola',
        caption: 'Weatherproof Tiandy cameras with clean conduit routing overlooking the Red Sea.',
      },
      {
        src: PROJECT_IMAGES.cctvHardware,
        alt: 'Outdoor security camera coverage along stone facades in Dahab',
        caption: 'Zero-blind-spot exterior coverage engineered for coastal brightness and night clarity.',
      },
    ],
  },
  {
    id: 'lagoon-hotel-wifi6-mesh',
    index: '02',
    category: 'networking',
    serviceSlug: 'networking',
    year: '2026',
    duration: '4 days',
    location: 'Lagoon · Dahab',
    clientType: 'Boutique Hotel & Remote-Work Hub',
    title: 'Full-Property WiFi 6 & Dual-WAN Failover Network at Dahab Lagoon',
    summary:
      'Seamless roaming WiFi 6 coverage across 38 guest rooms and beachfront terraces backed by dual-WAN load balancing for uninterrupted video calls.',
    challenge:
      'Digital-nomad guests faced terrace drop-offs and severe evening congestion on a single unmanaged router.',
    solution:
      'Re-cabled core runs with pure-copper Cat6, deployed 14 centrally managed indoor/outdoor WiFi 6 APs, and isolated guest traffic via dedicated VLANs.',
    deliverables: [
      '14 indoor & outdoor weather-sealed WiFi 6 access points',
      'Dual-WAN load-balancing & automatic failover router',
      'Separate VLAN architecture for guests, POS, and management',
      'Labeled rack patch panel with per-room signal verification',
    ],
    specsLine: 'WiFi 6 Outdoor · Dual-WAN Failover · Segmented Guest VLAN',
    photos: [
      {
        src: PROJECT_IMAGES.lagoonWifi,
        alt: 'Outdoor enterprise WiFi 6 access point mounted on a Dahab Lagoon hotel terrace',
        caption: 'Outdoor WiFi 6 access point cleanly mounted with weatherproof cabling.',
      },
      {
        src: PROJECT_IMAGES.networkRack,
        alt: 'Organized server and network patch rack',
        caption: 'Structured core rack with labeled Cat6 runs for effortless maintenance.',
      },
    ],
  },
  {
    id: 'asala-villa-smart-locks-intercom',
    index: '03',
    category: 'smart-security',
    serviceSlug: 'smart-security',
    year: '2025',
    duration: '1 day',
    location: 'Asala · Dahab',
    clientType: 'Private Villa & Holiday Rental',
    title: 'Biometric Smart Lock & IP Video Intercom for a Sandstone Villa',
    summary:
      'Keyless guest check-in via time-limited PIN codes and live smartphone video intercom for a coastal Dahab rental villa.',
    challenge:
      'Remote property owners needed hassle-free guest check-ins without handing over physical keys or losing access control.',
    solution:
      'Installed a coastal-rated 4-in-1 biometric smart lock paired with an HD IP video intercom linked directly to the indoor display and owner smartphone.',
    deliverables: [
      '4-in-1 smart lock (fingerprint, temporary PIN, RFID card, mechanical key)',
      'Weatherproof HD IP outdoor video intercom with night vision',
      'Indoor touchscreen monitor with one-tap gate release',
      'Smartphone app setup for instant time-bound guest access codes',
    ],
    specsLine: 'Biometric 4-in-1 Lock · IP Video Intercom · Mobile Guest PINs',
    photos: [
      {
        src: PROJECT_IMAGES.villaAccess,
        alt: 'Dahab sandstone villa door with biometric smart lock and IP video intercom',
        caption: 'Clean architectural integration of smart lock and IP video intercom.',
      },
      {
        src: PROJECT_IMAGES.smartSecurityDetail,
        alt: 'Smart lock and electronic access control hardware close-up',
        caption: 'Tested biometric recognition, RFID cards, and remote mobile unlock.',
      },
    ],
  },
  {
    id: 'walkway-beach-cafe-pos-audio',
    index: '04',
    category: 'audio-pos',
    serviceSlug: 'pos',
    year: '2026',
    duration: '2 days',
    location: 'Walkway · Dahab',
    clientType: 'Beachfront Restaurant & Café',
    title: 'Dual-Screen Touch POS & 2-Zone Acoustic Audio for a Seaside Café',
    summary:
      'Turnkey hospitality upgrade pairing offline-capable touch POS terminals and kitchen printers with balanced indoor/beachfront multi-zone audio.',
    challenge:
      'Peak-hour order bottlenecks between tables and the kitchen, plus uneven speaker volume across indoor seating and the open seafront.',
    solution:
      'Deployed fast dual-screen touch POS units wired to dedicated kitchen and bar thermal printers alongside weatherproof wall speakers with independent zone volume.',
    deliverables: [
      'Dual-screen touchscreen POS terminal, cash drawer & barcode scanner',
      '3 networked thermal printers (cashier, kitchen, and beverage bar)',
      '2-zone humidity-resistant speaker setup with independent zone amplifier',
      'Full menu programming and staff training on shift & inventory reports',
    ],
    specsLine: 'Dual-Touch POS · Kitchen/Bar Printing · 2-Zone Acoustic Audio',
    photos: [
      {
        src: PROJECT_IMAGES.cafeAudioPos,
        alt: 'Dahab beachfront cafe counter with dual-screen POS and wall-mounted speakers',
        caption: 'Cashier station and balanced acoustic speakers installed above the seafront bar.',
      },
      {
        src: PROJECT_IMAGES.posDetail,
        alt: 'Touchscreen POS terminal and thermal receipt printer in operation',
        caption: 'Fast order entry and instant kitchen ticket routing configured on-site.',
      },
    ],
  },
  {
    id: 'masbat-dive-center-ups-rack',
    index: '05',
    category: 'ups-it',
    serviceSlug: 'ups-power',
    year: '2026',
    duration: '2 days',
    location: 'Masbat · Dahab',
    clientType: 'Diving Center & Boutique Hotel',
    title: 'Wall-Mount Network Rack & Online UPS Power Protection in Masbat',
    summary:
      'Complete server closet rebuild with structured Cat6 cabling and a 2000VA pure-sine-wave Online UPS keeping reservations, WiFi, and CCTV online during outages.',
    challenge:
      'Summer voltage fluctuations and sudden power cuts repeatedly rebooted switches, halted CCTV recording, and risked NVR drive failure.',
    solution:
      'Calculated peak power loads and installed an enclosed glass-door 12U rack housing structured PoE switches and a zero-transfer-time Online UPS.',
    deliverables: [
      '2000VA rackmount Online UPS with built-in AVR voltage stabilization',
      'Ventilated wall-mount glass-door network rack with cable management',
      'Labeled Cat6 patch cabling separated cleanly from power lines',
      'Live outage stress-test confirming 0ms seamless battery switchover',
    ],
    specsLine: 'Online UPS 2000VA · 0ms Switchover · Wall-Mount 12U Rack',
    photos: [
      {
        src: PROJECT_IMAGES.diveUps,
        alt: 'Wall-mounted glass-door network rack with blue Cat6 cables and rackmount Online UPS',
        caption: 'Clean structured patching paired with a dedicated rackmount Online UPS.',
      },
      {
        src: PROJECT_IMAGES.upsHardware,
        alt: 'UPS battery backup hardware for network and security systems',
        caption: 'Voltage output and runtime verification completed before handover.',
      },
    ],
  },
  {
    id: 'peace-road-coworking-it-printing',
    index: '06',
    category: 'ups-it',
    serviceSlug: 'it-support',
    year: '2025',
    duration: '3 days',
    location: 'Peace Road · Dahab',
    clientType: 'Coworking Space & Travel Agency',
    title: 'Office Workstations, Shared Network Printing & Annual IT SLA',
    summary:
      'Deployed 12 dual-monitor workstations with clean under-desk cable management, shared A4/A3 laser printing, and a priority local IT support contract.',
    challenge:
      'Aging computers, tangled workstation cables, and frequent printer network drops slowed daily travel-desk operations.',
    solution:
      'Upgraded workstations to NVMe SSDs, organized power and Gigabit LAN trays beneath every desk, and set up centralized printing with monthly preventive visits.',
    deliverables: [
      '12 dual-monitor workstations configured with neat cable trays',
      'Gigabit office switch & shared high-speed multifunction laser printer',
      'Automated daily local backup for bookings and accounting data',
      'Annual preventive maintenance & priority on-site SLA in Dahab',
    ],
    specsLine: '12 Workstations · Gigabit LAN · Managed Print & SLA',
    photos: [
      {
        src: PROJECT_IMAGES.officeIt,
        alt: 'Modern Dahab coworking office with dual-monitor workstations and shared printer',
        caption: 'Clean desk cabling, dual-screen workstations, and shared network printer setup.',
      },
      {
        src: PROJECT_IMAGES.itRepairLab,
        alt: 'Computer diagnostics and SSD upgrades at Compu Mob workshop',
        caption: 'Pre-deployment hardware diagnostics and SSD upgrades at our Dahab service lab.',
      },
    ],
  },
  {
    id: 'asala-camp-perimeter-tiandy',
    index: '07',
    category: 'cctv',
    serviceSlug: 'cctv',
    year: '2025',
    duration: '2 days',
    location: 'Asala · Dahab',
    clientType: 'Eco-Camp & Chalet Compound',
    title: 'Smart AI Perimeter Tiandy Surveillance & 6-Hour UPS Backup',
    summary:
      '12 Tiandy AI IP cameras providing human/vehicle smart alerts at compound gates and parking areas with 6-hour backup power.',
    challenge:
      'Constant false motion alerts at night from wind and stray animals, plus blind spots around the parking entrance.',
    solution:
      'Calibrated Tiandy AI human/vehicle detection zones, weatherproofed outdoor mounts, and backed the NVR and PoE switch with dedicated UPS runtime.',
    deliverables: [
      '12 Tiandy AI IP cameras with smart human & vehicle filtering',
      'Central NVR with encrypted mobile push alerts for site managers',
      'Dedicated UPS unit delivering up to 6 hours of uninterrupted recording',
      'On-site staff walkthrough on footage playback and clip export',
    ],
    specsLine: 'Tiandy AI Perimeter · 12 IP Cameras · 6h UPS Backup',
    photos: [
      {
        src: PROJECT_IMAGES.cctvHardware,
        alt: 'Tiandy IP outdoor surveillance cameras mounted on a Dahab building',
        caption: 'Coastal-rated perimeter cameras protecting gates and guest parking.',
      },
      {
        src: PROJECT_IMAGES.resortCctv,
        alt: 'Walkway and courtyard Tiandy camera coverage in Dahab',
        caption: 'Sealed outdoor brackets and cleanly routed conduits throughout the camp.',
      },
    ],
  },
  {
    id: 'mashraba-lounge-wifi-ups',
    index: '08',
    category: 'networking',
    serviceSlug: 'networking',
    year: '2025',
    duration: '2 days',
    location: 'Mashraba · Dahab',
    clientType: 'Waterfront Lounge & Restaurant',
    title: 'QoS Guest WiFi Separation & Uninterrupted POS Network Power',
    summary:
      'Traffic-shaped guest WiFi supporting up to 100 concurrent diners while isolating card-payment terminals and kitchen printers on UPS-backed LAN.',
    challenge:
      'Heavy guest downloads saturated bandwidth during dinner rush, freezing card machines and delaying POS order tickets.',
    solution:
      'Installed a business QoS router capping per-guest bandwidth, separated POS traffic onto a priority VLAN, and protected routers and printers with Mini-UPS units.',
    deliverables: [
      'Smart QoS bandwidth limits preserving 100% priority for POS & card machines',
      'Dual WiFi 6 access points covering indoor dining and open waterfront deck',
      'Mini-UPS for internet routers plus desktop UPS for cashier & thermal printers',
      'Full network documentation with remote monitoring support',
    ],
    specsLine: 'QoS Bandwidth Control · Dual-Zone WiFi · Continuous POS Power',
    photos: [
      {
        src: PROJECT_IMAGES.networkRack,
        alt: 'Cleanly patched lounge router and PoE switch setup',
        caption: 'Dedicated VLAN separation keeping POS payments independent of guest traffic.',
      },
      {
        src: PROJECT_IMAGES.cafeAudioPos,
        alt: 'Reliable cafe POS counter powered continuously during peak hours',
        caption: 'Zero-interruption cashier and kitchen printer operation during peak dinner hours.',
      },
    ],
  },
];

// Localized overlays for DE / FR / RU (clean, complete translations without fallback gaps)
const PROJECTS_BY_LOCALE_OVERRIDES: Record<
  'de' | 'fr' | 'ru',
  Record<
    string,
    Pick<
      PortfolioProject,
      'location' | 'clientType' | 'duration' | 'title' | 'summary' | 'challenge' | 'solution' | 'deliverables'
    >
  >
> = {
  de: {
    'mashraba-boutique-resort-tiandy-cctv': {
      location: 'Mashraba · Dahab',
      clientType: 'Boutique-Küstenresort',
      duration: '3 Tage',
      title: 'Autorisierte Tiandy ColorMaker Videoüberwachung für ein Strandresort',
      summary:
        '24 wetterfeste Tiandy IP67 Farb-Nachtsichtkameras für Eingänge, Strandpromenade und Poolbereich mit salzluftbeständiger Kabelführung.',
      challenge:
        'Seeluft ließ herkömmliche Kameras korrodieren und schlecht beleuchtete Wege boten nachts kaum Details.',
      solution:
        'Installation originaler Tiandy IP67 ColorMaker Kameras als autorisierter Fachhändler inkl. abgedichteter IP66-Dosen und NVR mit USV-Schutz.',
      deliverables: [
        '24 originale Tiandy 4MP & 5MP ColorMaker IP67 Kameras',
        '32-Kanal-NVR mit 30 Tagen Daueraufzeichnung',
        'UV-beständige Leerrohre und korrosionsgeschützte Verteilerdosen',
        'Live-Monitor an der Rezeption und verschlüsselter Handy-Zugriff',
      ],
    },
    'lagoon-hotel-wifi6-mesh': {
      location: 'Lagune · Dahab',
      clientType: 'Boutique-Hotel & Remote-Work-Hub',
      duration: '4 Tage',
      title: 'Flächendeckendes WiFi 6 & Dual-WAN-Netzwerk an der Lagune',
      summary:
        'Nahtloses WiFi 6 für 38 Zimmer und Strandterrasse mit Dual-WAN-Ausfallsicherung für stabile Videokonferenzen.',
      challenge:
        'Gäste und Remote-Worker klagten über Abbrüche auf der Terrasse und Überlastung am Abend.',
      solution:
        'Strukturierte Cat6-Verkabelung, 14 zentral verwaltete Indoor/Outdoor-WiFi-6-APs und saubere VLAN-Trennung für Gäste und Verwaltung.',
      deliverables: [
        '14 Indoor- & wetterfeste Outdoor-WiFi-6-Access-Points',
        'Dual-WAN-Router mit Lastverteilung und automatischem Failover',
        'Getrennte VLANs für Gäste, Kassensystem und Administration',
        'Beschriftetes Patchpanel im Netzwerkschrank inkl. Signalprüfung',
      ],
    },
    'asala-villa-smart-locks-intercom': {
      location: 'Asala · Dahab',
      clientType: 'Privatvilla & Ferienvermietung',
      duration: '1 Tag',
      title: 'Biometrisches Smart-Lock & IP-Video-Gegensprechanlage für eine Villa',
      summary:
        'Schlüsselloser Gäste-Check-in über zeitbegrenzte PIN-Codes und mobile HD-Videogegensprechanlage.',
      challenge:
        'Fernverwaltung von Feriengästen ohne physische Schlüsselübergabe und sichere Besucherkontrolle per Smartphone.',
      solution:
        'Montage eines wetterfesten 4-in-1-Smart-Locks kombiniert mit einer HD-IP-Videotürstation und App-Anbindung.',
      deliverables: [
        '4-in-1 Smart-Lock (Fingerabdruck, Zeit-PIN, RFID-Karte, Notschlüssel)',
        'Wetterfeste HD-IP-Video-Außeneinheit mit Nachtsicht',
        'Innenmonitor mit Direktöffnung der Eingangstür',
        'App-Einrichtung für temporäre Gast-Zugangscodes',
      ],
    },
    'walkway-beach-cafe-pos-audio': {
      location: 'Promenade · Dahab',
      clientType: 'Strandrestaurant & Café',
      duration: '2 Tage',
      title: 'Dual-Screen Touch-POS & 2-Zonen-Soundsystem an der Promenade',
      summary:
        'Komplettlösung aus schnellen Touch-Kassen mit Küchendruckern und ausgewogener Beschallung für Innenraum und Strandterrasse.',
      challenge:
        'Verzögerte Bestellungen zur Stoßzeit und ungleichmäßige Lautstärke zwischen Innenbereich und Meeresterrasse.',
      solution:
        'Installation offline-fähiger Touch-POS-Terminals mit eigenen Küchen-/Bardruckern sowie feuchtigkeitsbeständigen Wandlautsprechern mit Zonenregelung.',
      deliverables: [
        'Dual-Screen-Touch-POS, Kassenschublade & Barcodescanner',
        '3 Netzwerk-Thermodrucker (Kasse, Küche und Bar)',
        '2-Zonen-Audiosystem mit wettergeschützten Lautsprechern',
        'Menüprogrammierung und Teamschulung vor Ort',
      ],
    },
    'masbat-dive-center-ups-rack': {
      location: 'Masbat · Dahab',
      clientType: 'Tauchbasis & Boutique-Hotel',
      duration: '2 Tage',
      title: 'Wand-Netzwerkschrank & Online-USV-Schutz in Masbat',
      summary:
        'Neuaufbau des Technikraums mit sauberem Cat6-Patching und 2000VA Online-USV gegen Stromausfälle und Spannungsspitzen.',
      challenge:
        'Spannungsschwankungen im Sommer verursachten Router-Neustarts, Aufnahmeausfälle und Festplattenschäden.',
      solution:
        'Lastberechnung und Installation eines belüfteten 12U-Wandschranks mit strukturierter Verkabelung und unterbrechungsfreier Online-USV (0ms).',
      deliverables: [
        '2000VA Rackmount Online-USV mit automatischer Spannungsregelung',
        'Belüfteter 12U-Wand-Netzwerkschrank mit Glastür',
        'Vollständig beschriftete Cat6-Kabel getrennt von Stromleitungen',
        'Praxistest bei Stromabschaltung mit 0ms Umschaltzeit',
      ],
    },
    'peace-road-coworking-it-printing': {
      location: 'Peace Road · Dahab',
      clientType: 'Coworking-Space & Reisebüro',
      duration: '3 Tage',
      title: 'Büro-Arbeitsplätze, Netzwerkdruck & jährlicher IT-Wartungsvertrag',
      summary:
        '12 Dual-Monitor-Arbeitsplätze mit sauberem Kabelmanagement, zentralem Laserdrucker und lokalem SLA-Support.',
      challenge:
        'Langsame Rechner, unübersichtliche Kabel und ständige Druckerabbrüche bremsten das Tagesgeschäft.',
      solution:
        'NVMe-SSD-Upgrades, saubere Kabelkanäle unter jedem Tisch, Gigabit-Switch und monatliche vorbeugende Wartung.',
      deliverables: [
        '12 konfigurierte Dual-Monitor-Arbeitsplätze mit Kabelmanagement',
        'Gigabit-Switch & zentraler A4/A3-Multifunktions-Laserdrucker',
        'Automatisches tägliches Backup für Buchungsdaten',
        'Jährlicher Wartungsvertrag mit schneller Vor-Ort-Reaktion in Dahab',
      ],
    },
    'asala-camp-perimeter-tiandy': {
      location: 'Asala · Dahab',
      clientType: 'Eco-Camp & Chalet-Anlage',
      duration: '2 Tage',
      title: 'Smarter Tiandy KI-Perimeterschutz mit 6-Stunden-USV',
      summary:
        '12 Tiandy KI-IP-Kameras mit Personen-/Fahrzeugerkennung für Eingänge und Parkplätze inklusive 6 Stunden Notstrom.',
      challenge:
        'Häufige Fehlalarme durch Wind und Tiere sowie fehlende Kennzeichenerfassung an der Hauptzufahrt.',
      solution:
        'Präzise kalibrierte Tiandy-KI-Erkennungszonen mit wetterfesten Halterungen und eigener USV-Stromversorgung.',
      deliverables: [
        '12 Tiandy KI-IP-Kameras mit Personen- & Fahrzeugfilter',
        'NVR-Rekorder mit verschlüsselten Push-Alarmen ans Management',
        'Dedizierte USV für bis zu 6 Stunden unterbrechungsfreie Aufnahme',
        'Einweisung des Teams in Wiedergabe und Videoclip-Export',
      ],
    },
    'mashraba-lounge-wifi-ups': {
      location: 'Mashraba · Dahab',
      clientType: 'Strandlounge & Restaurant',
      duration: '2 Tage',
      title: 'QoS-Gäste-WLAN-Trennung & unterbrechungsfreie POS-Stromversorgung',
      summary:
        'Stabil geregeltes Gäste-WLAN für bis zu 100 gleichzeitige Gäste bei vollständig isoliertem, USV-geschütztem Kassen-LAN.',
      challenge:
        'Hohe Gäste-Downloads blockierten Kartenzahlungen und Küchenbons während der Hauptessenszeiten.',
      solution:
        'Business-Router mit QoS-Bandbreitenbegrenzung, separatem POS-VLAN und Mini-USV-Schutz für Router und Kasse.',
      deliverables: [
        'Intelligentes QoS-Bandbreitenmanagement mit 100% Priorität für POS',
        'Zwei WiFi-6-Access-Points für Innenbereich und Stranddeck',
        'Mini-USV für Router sowie Desktop-USV für Kasse und Drucker',
        'Komplette Netzwerkdokumentation inkl. Fernwartung',
      ],
    },
  },
  fr: {
    'mashraba-boutique-resort-tiandy-cctv': {
      location: 'Mashraba · Dahab',
      clientType: 'Hôtel-boutique en bord de mer',
      duration: '3 jours',
      title: 'Vidéosurveillance Tiandy ColorMaker pour un hôtel côtier à Mashraba',
      summary:
        '24 caméras Tiandy IP67 vision nocturne couleur couvrant entrées, promenade et piscine avec gaines protégées contre le sel marin.',
      challenge:
        'La corrosion marine endommageait les anciennes caméras et les allées manquaient de visibilité nocturne.',
      solution:
        'Fourniture de caméras Tiandy IP67 authentiques via notre statut de revendeur agréé, boîtiers étanches IP66 et NVR sécurisé par onduleur UPS.',
      deliverables: [
        '24 caméras Tiandy 4MP & 5MP ColorMaker IP67 officielles',
        'Enregistreur NVR 32 canaux avec disques dédiés (30 jours d’archive)',
        'Conduits anti-UV et boîtiers de jonction étanches IP66',
        'Écran de contrôle à la réception et accès mobile chiffré',
      ],
    },
    'lagoon-hotel-wifi6-mesh': {
      location: 'Lagune · Dahab',
      clientType: 'Hôtel & espace télétravail',
      duration: '4 jours',
      title: 'Réseau WiFi 6 intégral et Dual-WAN pour un hôtel de la Lagune',
      summary:
        'Couverture WiFi 6 fluide sur 38 chambres et terrasse plage avec équilibrage Dual-WAN pour des visioconférences sans coupure.',
      challenge:
        'Coupures WiFi fréquentes sur la terrasse et saturation en soirée pour les nomades numériques.',
      solution:
        'Recâblage Cat6 cuivre pur, 14 bornes WiFi 6 intérieures/extérieures gérées centralement et séparation VLAN invités/administration.',
      deliverables: [
        '14 bornes WiFi 6 intérieures et extérieures étanches',
        'Routeur Dual-WAN avec bascule automatique sans interruption',
        'Architecture VLAN distincte pour clients, caisse et gestion',
        'Baie de brassage étiquetée et tests de débit dans chaque chambre',
      ],
    },
    'asala-villa-smart-locks-intercom': {
      location: 'Asala · Dahab',
      clientType: 'Villa privée & location saisonnière',
      duration: '1 jour',
      title: 'Serrure biométrique et visiophone IP pour une villa en pierre',
      summary:
        'Arrivée autonome des locataires par code PIN temporaire et visiophone IP relié au smartphone du propriétaire.',
      challenge:
        'Gestion à distance des arrivées touristiques sans remise de clés physiques ni perte de sécurité.',
      solution:
        'Installation d’une serrure connectée 4-en-1 résistante au climat marin et d’un visiophone IP HD avec écran intérieur.',
      deliverables: [
        'Serrure intelligente 4-en-1 (empreinte, code temporaire, carte, clé)',
        'Platine de rue vidéo IP HD avec vision nocturne',
        'Moniteur tactile intérieur avec ouverture rapide du portail',
        'Configuration mobile pour générer des codes invités temporaires',
      ],
    },
    'walkway-beach-cafe-pos-audio': {
      location: 'Promenade · Dahab',
      clientType: 'Restaurant & café de plage',
      duration: '2 jours',
      title: 'Caisse tactile POS double écran et sonorisation 2 zones sur la promenade',
      summary:
        'Système de caisse rapide relié aux imprimantes cuisine/bar et sonorisation équilibrée entre salle intérieure et terrasse mer.',
      challenge:
        'Retards de commandes aux heures de pointe et volume sonore déséquilibré entre l’intérieur et la plage.',
      solution:
        'Déploiement de terminaux POS fonctionnant hors-ligne avec imprimantes dédiées et enceintes murales résistantes à l’humidité.',
      deliverables: [
        'Terminal POS tactile double écran, tiroir-caisse et lecteur code-barres',
        '3 imprimantes thermiques réseau (caisse, cuisine et bar)',
        'Sonorisation 2 zones avec réglage indépendant du volume',
        'Programmation du menu et formation complète de l’équipe',
      ],
    },
    'masbat-dive-center-ups-rack': {
      location: 'Masbat · Dahab',
      clientType: 'Centre de plongée & hôtel',
      duration: '2 jours',
      title: 'Baie réseau murale et protection Online UPS 2000VA à Masbat',
      summary:
        'Refonte complète du local réseau avec câblage Cat6 structuré et onduleur Online UPS maintenant réservations, WiFi et CCTV actifs.',
      challenge:
        'Les fluctuations électriques estivales redémarraient les routeurs et interrompaient l’enregistrement des caméras.',
      solution:
        'Calcul de charge et pose d’une baie murale ventilée 12U intégrant switchs PoE et onduleur Online UPS à transfert 0ms.',
      deliverables: [
        'Onduleur Online UPS 2000VA monté en rack avec régulateur AVR',
        'Baie murale vitrée ventilée avec gestion propre des câbles',
        'Brassage Cat6 numéroté séparé des alimentations électriques',
        'Test réel de coupure confirmant une continuité immédiate (0ms)',
      ],
    },
    'peace-road-coworking-it-printing': {
      location: 'Peace Road · Dahab',
      clientType: 'Espace coworking & agence',
      duration: '3 jours',
      title: 'Postes bureautiques, impression réseau et contrat IT annuel',
      summary:
        'Déploiement de 12 postes double écran, imprimante laser réseau A4/A3 et contrat de maintenance préventive locale.',
      challenge:
        'Postes lents, câblage encombrant et déconnexions répétées de l’imprimante partagée.',
      solution:
        'Mise à niveau SSD NVMe, goulottes sous bureaux, switch Gigabit et visites de maintenance préventive mensuelles.',
      deliverables: [
        '12 postes double écran configurés avec gestion des câbles',
        'Switch Gigabit et imprimante laser multifonction partagée',
        'Sauvegarde quotidienne automatisée des dossiers comptables',
        'Contrat SLA local avec intervention prioritaire à Dahab',
      ],
    },
    'asala-camp-perimeter-tiandy': {
      location: 'Asala · Dahab',
      clientType: 'Éco-camp & chalets',
      duration: '2 jours',
      title: 'Surveillance périmétrique IA Tiandy et autonomie UPS 6 heures',
      summary:
        '12 caméras Tiandy IA distinguant humains et véhicules aux portails et parkings avec 6 heures d’alimentation de secours.',
      challenge:
        'Fausses alertes nocturnes causées par le vent et manque de visibilité sur l’accès parking.',
      solution:
        'Calibrage des zones IA Tiandy, supports extérieurs protégés et secours électrique dédié pour le NVR.',
      deliverables: [
        '12 caméras Tiandy IP IA avec filtrage humain et véhicule',
        'Enregistreur NVR avec alertes mobiles instantanées',
        'Onduleur UPS dédié offrant jusqu’à 6 heures d’autonomie',
        'Formation de l’équipe à la relecture et l’exportation vidéo',
      ],
    },
    'mashraba-lounge-wifi-ups': {
      location: 'Mashraba · Dahab',
      clientType: 'Lounge & restaurant front de mer',
      duration: '2 jours',
      title: 'WiFi invités avec QoS et alimentation continue du réseau POS',
      summary:
        'WiFi clients fluide jusqu’à 100 utilisateurs simultanés tout en isolant les terminaux de paiement et imprimantes cuisine sur UPS.',
      challenge:
        'Les téléchargements clients saturaient la ligne pendant le dîner, bloquant les TPE bancaires.',
      solution:
        'Routeur QoS limitant la bande passante par client, VLAN prioritaire POS et protection Mini-UPS.',
      deliverables: [
        'Gestion QoS garantissant 100% de priorité aux caisses et TPE',
        'Deux bornes WiFi 6 pour la salle et la terrasse mer',
        'Mini-UPS pour routeurs et UPS bureau pour caisse et imprimantes',
        'Documentation réseau complète et assistance à distance',
      ],
    },
  },
  ru: {
    'mashraba-boutique-resort-tiandy-cctv': {
      location: 'Машраба · Дахаб',
      clientType: 'Бутик-отель у моря',
      duration: '3 дня',
      title: 'Видеонаблюдение Tiandy ColorMaker для прибрежного отеля в Машрабе',
      summary:
        '24 уличные камеры Tiandy IP67 с цветным ночным видением для входов, набережной и бассейна с защитой кабеля от морской соли.',
      challenge:
        'Морской воздух быстро выводил из строя обычные камеры, а на вечерних дорожках не хватало чёткости.',
      solution:
        'Поставили оригинальные камеры Tiandy IP67 ColorMaker от официального дилера, герметичные коробки IP66 и NVR с защитой ИБП.',
      deliverables: [
        '24 оригинальные камеры Tiandy 4MP и 5MP ColorMaker IP67',
        '32-канальный NVR с дисками для 30-дневного архива',
        'УФ-стойкие кабель-каналы и влагозащитные распаечные коробки',
        'Монитор на ресепшене и защищённый мобильный просмотр',
      ],
    },
    'lagoon-hotel-wifi6-mesh': {
      location: 'Лагуна · Дахаб',
      clientType: 'Отель и хаб для удалённой работы',
      duration: '4 дня',
      title: 'Отельный WiFi 6 и резервирование Dual-WAN в районе Лагуны',
      summary:
        'Бесшовное покрытие WiFi 6 в 38 номерах и на пляжной террасе с балансировкой двух провайдеров для стабильных видеозвонков.',
      challenge:
        'Гости и удалёнщики сталкивались с обрывами связи на террасе и перегрузкой сети по вечерам.',
      solution:
        'Проложили медный Cat6, установили 14 управляемых точек WiFi 6 и разделили гостевую и служебную сети через VLAN.',
      deliverables: [
        '14 внутренних и уличных точек доступа WiFi 6',
        'Маршрутизатор Dual-WAN с автоматическим переключением каналов',
        'Разделение VLAN для гостей, кассы POS и администрации',
        'Маркированная патч-панель и замер сигнала в каждом номере',
      ],
    },
    'asala-villa-smart-locks-intercom': {
      location: 'Асала · Дахаб',
      clientType: 'Частная вилла и аренда',
      duration: '1 день',
      title: 'Биометрический умный замок и IP-видеодомофон для виллы в Асале',
      summary:
        'Бесконтактное заселение гостей по временным PIN-кодам и приём видеовызовов с калитки прямо на смартфон.',
      challenge:
        'Владельцу требовалось удалённо заселять туристов без передачи физических ключей и видеть посетителей онлайн.',
      solution:
        'Установили влагозащищённый замок 4-в-1 и HD IP-видеодомофон с внутренним монитором и мобильным приложением.',
      deliverables: [
        'Умный замок 4-в-1 (отпечаток, временный PIN, карта, ключ)',
        'Уличная HD IP-вызывная панель с ночной подсветкой',
        'Внутренний сенсорный экран с кнопкой открытия',
        'Настройка приложения для выдачи гостевых кодов за секунды',
      ],
    },
    'walkway-beach-cafe-pos-audio': {
      location: 'Набережная · Дахаб',
      clientType: 'Пляжный ресторан и кафе',
      duration: '2 дня',
      title: 'Двухэкранная касса POS и 2-зонный звук для кафе на набережной',
      summary:
        'Комплексное оснащение: сенсорные терминалы POS с кухонными принтерами и сбалансированный звук для зала и пляжа.',
      challenge:
        'Задержки заказов на кухню в часы пик и неравномерная громкость старых колонок.',
      solution:
        'Развернули быструю автономную POS-систему с сетевыми принтерами и влагостойкие настенные колонки с раздельной регулировкой зон.',
      deliverables: [
        'Двухэкранный сенсорный POS-терминал, денежный ящик и сканер',
        '3 сетевых термопринтера (касса, кухня и бар)',
        '2-зонная акустика с независимым управлением громкостью',
        'Загрузка меню и обучение персонала работе со сменами',
      ],
    },
    'masbat-dive-center-ups-rack': {
      location: 'Масбат · Дахаб',
      clientType: 'Дайвинг-центр и отель',
      duration: '2 дня',
      title: 'Настенный сетевой шкаф и Online UPS 2000VA в Масбате',
      summary:
        'Полная реорганизация серверного узла с аккуратной коммутацией Cat6 и стоечным Online UPS для бесперебойной работы.',
      challenge:
        'Летние скачки напряжения и отключения света перезагружали сеть и останавливали запись камер.',
      solution:
        'Рассчитали нагрузку и смонтировали вентилируемый шкаф 12U с PoE-коммутаторами и Online UPS с нулевым временем переключения.',
      deliverables: [
        'Стоечный Online UPS 2000VA со встроенной стабилизацией AVR',
        'Настенный шкаф 12U со стеклянной дверью и охлаждением',
        'Промаркированные патч-корды Cat6, разведённые отдельно от питания',
        'Тест отключения сети с подтверждённым переходом 0 мс',
      ],
    },
    'peace-road-coworking-it-printing': {
      location: 'Peace Road · Дахаб',
      clientType: 'Коворкинг и туркомпания',
      duration: '3 дня',
      title: 'Рабочие станции, сетевая печать и годовой договор IT-поддержки',
      summary:
        'Настройка 12 двухмониторных рабочих мест, общего лазерного МФУ A4/A3 и ежемесячное техобслуживание в Дахабе.',
      challenge:
        'Медленные ПК, спутанные провода и постоянные сбои сетевой печати тормозили работу команды.',
      solution:
        'Выполнили апгрейд на NVMe SSD, аккуратно уложили кабели под столами, настроили гигабитную сеть и регулярную профилактику.',
      deliverables: [
        '12 рабочих мест с двумя мониторами и скрытым кабель-менеджментом',
        'Гигабитный коммутатор и общее скоростное лазерное МФУ',
        'Ежедневное резервное копирование рабочих баз и документов',
        'Годовой SLA-договор с приоритетным выездом по Дахабу',
      ],
    },
    'asala-camp-perimeter-tiandy': {
      location: 'Асала · Дахаб',
      clientType: 'Эко-кемп и шале',
      duration: '2 дня',
      title: 'Умный ИИ-периметр Tiandy с резервным питанием ИБП на 6 часов',
      summary:
        '12 ИИ-камер Tiandy для точного распознавания людей и автомобилей на въезде и парковке с автономной работой до 6 часов.',
      challenge:
        'Ложные ночные срабатывания от ветра и животных и слепые зоны у въезда на парковку.',
      solution:
        'Настроили интеллектуальные зоны детекции Tiandy, защитили наружные узлы и подключили NVR к отдельному ИБП.',
      deliverables: [
        '12 IP-камер Tiandy с ИИ-фильтрацией людей и транспорта',
        'Регистратор NVR с мгновенными уведомлениями на телефон',
        'Выделенный ИБП на 6 часов непрерывной записи без электричества',
        'Инструктаж персонала по поиску и экспорту записей',
      ],
    },
    'mashraba-lounge-wifi-ups': {
      location: 'Машраба · Дахаб',
      clientType: 'Лаунж-кафе и ресторан у моря',
      duration: '2 дня',
      title: 'Гостевой WiFi с QoS и бесперебойное питание кассовой сети',
      summary:
        'Управляемый WiFi до 100 гостей одновременно с полной изоляцией платёжных терминалов и кухонных принтеров на ИБП.',
      challenge:
        'Активные загрузки гостей забивали канал в час пик, из-за чего зависали терминалы оплаты картой.',
      solution:
        'Настроили маршрутизатор с ограничением скорости QoS, выделили отдельный VLAN для POS и защитили сеть Mini-UPS.',
      deliverables: [
        'Умное распределение QoS со 100% приоритетом для POS и эквайринга',
        'Две точки WiFi 6 для основного зала и морской террасы',
        'Mini-UPS для роутеров и настольный ИБП для кассы и принтеров',
        'Полная документация сети и удалённая поддержка',
      ],
    },
  },
};

export function getLocalizedProjects(locale: Locale): PortfolioProject[] {
  if (locale === 'ar') return PROJECTS_AR;
  if (locale === 'en') return PROJECTS_EN;

  const overrides = PROJECTS_BY_LOCALE_OVERRIDES[locale];
  return PROJECTS_EN.map((project) => {
    const patch = overrides[project.id];
    if (!patch) return project;
    return {
      ...project,
      ...patch,
    };
  });
}

export function filterProjectsByCategory(
  projects: PortfolioProject[],
  category: ProjectCategoryId,
): PortfolioProject[] {
  if (category === 'all') return projects;
  return projects.filter((project) => project.category === category);
}
