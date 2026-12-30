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
  zh: {
    navLabel: '案例展示',
    eyebrow: 'Compu Mob 达哈卜 — 工程案例',
    heading: '达哈卜与南西奈实景交付项目',
    subtitle:
      '真实项目与现场实拍：官方授权 Tiandy 监控、酒店 WiFi 6、智能门锁、POS 收银、多分区音响及耐受海边气候的 UPS 备电系统。',
    homeCrumb: '首页',
    projectsCrumb: '工程案例',
    featuredLabel: '精选案例',
    allFilterLabel: '全部项目',
    categories: {
      cctv: 'Tiandy 监控',
      networking: 'WiFi 与网络',
      'smart-security': '智能门禁',
      'audio-pos': '音响与 POS',
      'ups-it': 'UPS 与 IT',
    },
    viewProjectBtn: '查看照片与方案详情',
    photosCount: (n) => `${n} 张照片`,
    challengeHeading: '现场痛点',
    solutionHeading: '工程解决方案',
    deliverablesHeading: '交付设备清单',
    requestSimilarWhatsapp: 'WhatsApp 咨询同类方案',
    requestSiteVisit: '预约免费上门勘测',
    closeModalLabel: '关闭图库',
    prevPhotoLabel: '上一张',
    nextPhotoLabel: '下一张',
    backHomeBtn: '返回首页',
    proof: {
      projectsValue: '始于 2006',
      projectsDesc: '达哈卜与南西奈长期一线工程经验',
      areasValue: '覆盖全达哈卜',
      areasDesc: '海滨步道、泻湖、马什拉巴、阿萨拉与马斯巴特',
      tiandyValue: 'Tiandy 授权',
      tiandyDesc: '正品 IP67 摄像头与官方质保',
      ratingValue: '4.5 ★',
      ratingDesc: 'Google 地图客户评分（38+ 评价）',
    },
    homeTeaser: {
      eyebrow: '达哈卜实景验证',
      heading: '近期交付项目与施工实拍',
      subtitle:
        '涵盖酒店、潜水中心、海滨咖啡馆与度假别墅 — 规范穿管布线与高可靠设备。',
      viewAllBtn: '浏览全部项目图库',
    },
    whatsappPrefill: (title) =>
      `您好 Compu Mob 达哈卜，我在案例展示中看到了「${title}」项目，想为我的场地定制类似方案。`,
  },
  ko: {
    navLabel: '시공 사례',
    eyebrow: 'Compu Mob 다합 — 포트폴리오',
    heading: '다합 및 남시나이 실제 시공 프로젝트',
    subtitle:
      '실제 현장 사진으로 확인하세요: Tiandy 공식 CCTV, 호텔 WiFi 6, 스마트 도어락, POS 포스기, 멀티존 음향, 해안 기후용 UPS 비상 전원 시스템.',
    homeCrumb: '홈',
    projectsCrumb: '시공 사례',
    featuredLabel: '대표 사례',
    allFilterLabel: '전체 프로젝트',
    categories: {
      cctv: 'Tiandy CCTV',
      networking: 'WiFi 및 네트워크',
      'smart-security': '스마트 보안',
      'audio-pos': '음향 및 POS',
      'ups-it': 'UPS 및 IT',
    },
    viewProjectBtn: '사진 및 상세 보기',
    photosCount: (n) => `사진 ${n}장`,
    challengeHeading: '현장 과제',
    solutionHeading: '엔지니어링 솔루션',
    deliverablesHeading: '납품 및 설치 내역',
    requestSimilarWhatsapp: 'WhatsApp으로 유사 프로젝트 문의',
    requestSiteVisit: '무료 현장 점검 예약',
    closeModalLabel: '갤러리 닫기',
    prevPhotoLabel: '이전 사진',
    nextPhotoLabel: '다음 사진',
    backHomeBtn: '홈으로 돌아가기',
    proof: {
      projectsValue: '2006년 설립',
      projectsDesc: '다합 및 남시나이 현장 시공 노하우',
      areasValue: '다합 전역',
      areasDesc: '산책로, 라군, 마슈라바, 아살라, 마스바트',
      tiandyValue: 'Tiandy 공식',
      tiandyDesc: '정품 IP67 카메라 및 공식 보증',
      ratingValue: '4.5 ★',
      ratingDesc: 'Google 지도 고객 평점 (후기 38+개)',
    },
    homeTeaser: {
      eyebrow: '다합 현장 검증',
      heading: '최신 시공 사례 및 현장 사진',
      subtitle:
        '호텔, 다이빙 센터, 해변 카페, 빌라에 적용된 깔끔한 배관과 검증된 장비 구성.',
      viewAllBtn: '전체 프로젝트 갤러리 보기',
    },
    whatsappPrefill: (title) =>
      `안녕하세요 Compu Mob 다합, 포트폴리오의 "${title}" 사례를 보고 비슷한 설치를 상담하고 싶습니다.`,
  },
  ja: {
    navLabel: '施工事例',
    eyebrow: 'Compu Mob ダハブ — 実績紹介',
    heading: 'ダハブ・南シナイの施工プロジェクト',
    subtitle:
      '写真で見る実績：Tiandy正規防犯カメラ、ホテルWiFi 6、スマートロック、POSレジ、マルチゾーン音響、沿岸環境対応UPS電源保護。',
    homeCrumb: 'ホーム',
    projectsCrumb: '施工事例',
    featuredLabel: '注目事例',
    allFilterLabel: 'すべて',
    categories: {
      cctv: 'Tiandyカメラ',
      networking: 'WiFi・ネットワーク',
      'smart-security': 'スマート入退室',
      'audio-pos': '音響・POS',
      'ups-it': 'UPS・IT',
    },
    viewProjectBtn: '写真と詳細を見る',
    photosCount: (n) => `写真 ${n}枚`,
    challengeHeading: '現場の課題',
    solutionHeading: '技術的アプローチ',
    deliverablesHeading: '導入機器・施工内容',
    requestSimilarWhatsapp: 'WhatsAppで類似プランを相談',
    requestSiteVisit: '無料現地調査を予約',
    closeModalLabel: 'ギャラリーを閉じる',
    prevPhotoLabel: '前の写真',
    nextPhotoLabel: '次の写真',
    backHomeBtn: 'ホームに戻る',
    proof: {
      projectsValue: '2006年創業',
      projectsDesc: 'ダハブ・南シナイでの豊富な施工実績',
      areasValue: 'ダハブ全域',
      areasDesc: '遊歩道・ラグーン・マシュラバ・アサラ・マスバト',
      tiandyValue: 'Tiandy正規',
      tiandyDesc: 'IP67正規カメラ・メーカー保証付き',
      ratingValue: '4.5 ★',
      ratingDesc: 'Googleマップ評価（38+件のクチコミ）',
    },
    homeTeaser: {
      eyebrow: 'ダハブでの実績',
      heading: '最近の施工事例と現場写真',
      subtitle:
        'ホテル・ダイブセンター・海沿いカフェ・ヴィラでの綺麗な配線と高耐久システム。',
      viewAllBtn: '全プロジェクト一覧を見る',
    },
    whatsappPrefill: (title) =>
      `こんにちは Compu Mob ダハブ、実績の「${title}」を見て、同様のシステム導入を相談したいです。`,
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
  'de' | 'fr' | 'ru' | 'zh' | 'ko' | 'ja',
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
  zh: {
    'mashraba-boutique-resort-tiandy-cctv': {
      location: '马什拉巴 · 达哈卜',
      clientType: '海滨精品度假村',
      duration: '3 天',
      title: '海滨度假村授权 Tiandy ColorMaker 全彩监控部署',
      summary: '24 台 IP67 全彩夜视 Tiandy 摄像头覆盖酒店入口、海滨步道与泳池区域，配耐盐雾穿管。',
      challenge: '海风腐蚀导致旧摄像头故障频发，夜间步道监控画面模糊。',
      solution: '采用官方授权 Tiandy ColorMaker IP67 摄像头、IP66 防水接线盒及 UPS 保护 NVR。',
      deliverables: [
        '24 台正品 Tiandy 4MP/5MP ColorMaker IP67 摄像头',
        '32 路 NVR 配 30 天录像专用监控硬盘',
        '抗紫外线穿线管与密封防水接线盒',
        '前台监控屏与手机远程加密查看',
      ],
    },
    'lagoon-hotel-wifi6-mesh': {
      location: '泻湖区 · 达哈卜',
      clientType: '度假酒店与远程办公中心',
      duration: '4 天',
      title: '达哈卜泻湖酒店 WiFi 6 与 Dual-WAN 双线容灾网络',
      summary: '38 间客房与海滨露台实现无缝漫游 WiFi 6，双宽带负载均衡保障视频会议不掉线。',
      challenge: '露台信号频繁断开，晚间高峰期远程办公网络拥堵。',
      solution: '重新铺设全铜 Cat6 网线，部署 14 台受管 WiFi 6 AP，并通过 VLAN 隔离访客与业务网。',
      deliverables: [
        '14 台室内及室外防水 WiFi 6 AP',
        'Dual-WAN 双线自动切换容灾路由器',
        '访客、POS 收银与办公 VLAN 独立隔离',
        '标准配线架标识及全房信号实测报告',
      ],
    },
    'asala-villa-smart-locks-intercom': {
      location: '阿萨拉 · 达哈卜',
      clientType: '私人度假别墅',
      duration: '1 天',
      title: '砂岩别墅指纹智能门锁与 IP 可视对讲系统',
      summary: '通过限时密码实现无钥匙自助入住，支持手机远程接听门口视频呼叫。',
      challenge: '房东需要远程接待游客入住，免去实体钥匙交接并实时查看访客。',
      solution: '安装四合一防潮智能门锁及带夜视功能的 HD IP 可视门铃与室内触控屏。',
      deliverables: [
        '四合一智能门锁（指纹、临时密码、刷卡、机械钥匙）',
        '室外夜视 HD IP 门口对讲主机',
        '室内触控可视分机及一键开锁',
        '手机 App 配置，几秒生成访客限时密码',
      ],
    },
    'walkway-beach-cafe-pos-audio': {
      location: '海滨步道 · 达哈卜',
      clientType: '海滩餐厅与咖啡馆',
      duration: '2 天',
      title: '海滨咖啡馆双屏 POS 收银与双分区音响系统',
      summary: '集成触控收银终端、后厨网络小票机与大厅/海滩独立控音防潮音响。',
      challenge: '高峰期后厨出单延迟，旧音箱各区域音量不均。',
      solution: '部署高速本地 POS 与网口热敏打印机，以及双分区防水壁挂音响系统。',
      deliverables: [
        '双屏触控 POS 终端、钱箱与扫码枪',
        '3 台网络热敏打印机（前台、厨房、吧台）',
        '双分区音响主机与独立音量控制',
        '菜单录入与店员班次操作培训',
      ],
    },
    'masbat-dive-center-ups-rack': {
      location: '马斯巴特 · 达哈卜',
      clientType: '潜水中心与住宿',
      duration: '2 天',
      title: '12U 壁挂网络机柜与 2000VA 在线式 UPS 改造',
      summary: '规范整理 Cat6 机房布线，配置机架式在线式 UPS 实现断电零中断切换。',
      challenge: '夏季电压波动导致路由器重启、监控录像中断。',
      solution: '测算总负载后安装通风 12U 机柜、PoE 交换机与 0ms 切换 Online UPS。',
      deliverables: [
        '2000VA 机架式在线式 UPS（内置 AVR 稳压）',
        '带散热风扇玻璃门 12U 壁挂机柜',
        '强弱电分离并编号的 Cat6 跳线',
        '实测断电切换 0ms 稳健运行',
      ],
    },
    'peace-road-coworking-it-printing': {
      location: 'Peace Road · 达哈卜',
      clientType: '联合办公与旅行社',
      duration: '3 天',
      title: '12 套双屏工位、网络打印与年度 IT 维保',
      summary: '部署 12 个双显示器办公位、共享 A4/A3 激光一体机及每月预防性巡检。',
      challenge: '电脑卡顿、桌面布线杂乱、网络打印机频繁离线。',
      solution: '升级 NVMe SSD、隐藏式理线、搭建千兆局域网并签署年度维保 SLA。',
      deliverables: [
        '12 个双屏工位及隐蔽理线方案',
        '千兆交换机与高速共享激光多功能机',
        '日常办公数据与文档自动备份',
        '年度 SLA 维保合同与达哈卜优先响应',
      ],
    },
    'asala-camp-perimeter-tiandy': {
      location: '阿萨拉 · 达哈卜',
      clientType: '生态营地与木屋',
      duration: '2 天',
      title: 'Tiandy AI 周界安防与 6 小时 UPS 续航',
      summary: '12 台 AI 摄像头精准识别人员与车辆，停电后仍可连续录像 6 小时。',
      challenge: '夜间风吹和动物误报频繁，停车场入口存在盲区。',
      solution: '设置 Tiandy 智能越界检测区域，并配备专用 NVR 备电 UPS。',
      deliverables: [
        '12 台支持人形/车辆 AI 过滤的 Tiandy IP 摄像头',
        '支持手机实时推送报警的 NVR',
        '可维持 6 小时连续录像的专用 UPS',
        '员工检索与导出录像操作培训',
      ],
    },
    'mashraba-lounge-wifi-ups': {
      location: '马什拉巴 · 达哈卜',
      clientType: '海滨餐吧与休息室',
      duration: '2 天',
      title: 'QoS 智能限速访客 WiFi 与收银 UPS 保护',
      summary: '支持约 100 名客人同时在线，并确保刷卡机与后厨出单机独立不断电。',
      challenge: '客人大流量下载占满带宽，导致高峰期刷卡机卡顿失败。',
      solution: '配置 QoS 限速规则与独立 POS VLAN，加装路由器 Mini-UPS。',
      deliverables: [
        'QoS 带宽保障，确保 POS 与刷卡 100% 优先',
        '2 台覆盖室内大厅与海景露台的 WiFi 6 AP',
        '路由 Mini-UPS 与收银台桌面 UPS',
        '完整网络拓扑文档与远程协助',
      ],
    },
  },
  ko: {
    'mashraba-boutique-resort-tiandy-cctv': {
      location: '마슈라바 · 다합',
      clientType: '해변 부티크 리조트',
      duration: '3일',
      title: '해변 리조트 Tiandy ColorMaker CCTV 24채널 구축',
      summary: '출입구, 해변 산책로, 수영장에 IP67 풀컬러 야간 카메라 24대와 해안용 배관을 시공했습니다.',
      challenge: '염분으로 일반 카메라 고장이 잦고 야간 산책로 화질이 떨어졌습니다.',
      solution: '공식 정품 Tiandy IP67 ColorMaker와 IP66 방수함, UPS 보호 NVR을 도입했습니다.',
      deliverables: [
        '정품 Tiandy 4MP/5MP ColorMaker IP67 카메라 24대',
        '30일 녹화용 HDD 탑재 32채널 NVR',
        'UV/염분 방지 배관 및 방수 정션 박스',
        '리셉션 모니터 및 모바일 원격 모니터링',
      ],
    },
    'lagoon-hotel-wifi6-mesh': {
      location: '라군 · 다합',
      clientType: '호텔 및 워케이션 허브',
      duration: '4일',
      title: '다합 라군 호텔 WiFi 6 및 Dual-WAN 이중화 네트워크',
      summary: '38개 객실과 해변 테라스에 끊김 없는 WiFi 6와 듀얼 회선 로드밸런싱을 구현했습니다.',
      challenge: '테라스 연결 끊김과 저녁 시간대 원격근무자 트래픽 병목 현상.',
      solution: 'Cat6 배선 전면 시공, 관리형 WiFi 6 AP 14대 설치 및 VLAN 네트워크 분리.',
      deliverables: [
        '실내외 WiFi 6 액세스 포인트 14대',
        '자동 장애 전환 Dual-WAN 라우터',
        '게스트, POS, 관리자 VLAN 분리',
        '라벨링된 패치 패널 및 전 객실 속도 측정',
      ],
    },
    'asala-villa-smart-locks-intercom': {
      location: '아살라 · 다합',
      clientType: '프라이빗 렌탈 빌라',
      duration: '1일',
      title: '샌드스톤 빌라 지문 스마트 도어락 & IP 비디오 인터폰',
      summary: '임시 PIN 번호로 비대면 체크인하고 스마트폰으로 방문객 영상 통화를 지원합니다.',
      challenge: '실물 열쇠 전달 없이 원격으로 게스트 체크인을 운영해야 했습니다.',
      solution: '방습 4-in-1 스마트 도어락과 야간 HD IP 비디오 인터폰 시스템을 설치했습니다.',
      deliverables: [
        '4-in-1 스마트 도어락 (지문, 임시 PIN, 카드, 비상키)',
        '야간 지원 실외 HD IP 호출기',
        '실내 터치스크린 모니터 및 원격 개폐',
        '임시 게스트 코드 발급 앱 설정',
      ],
    },
    'walkway-beach-cafe-pos-audio': {
      location: '해변 산책로 · 다합',
      clientType: '해변 레스토랑 & 카페',
      duration: '2일',
      title: '해변 카페 듀얼스크린 POS 및 2존 음향 시스템',
      summary: '주방 프린터가 연동된 터치 POS와 실내/해변 개별 볼륨 제어 음향 구축.',
      challenge: '피크 타임 주문 전달 지연과 구형 스피커의 불균형한 음량.',
      solution: '고속 로컬 POS, 네트워크 열전사 프린터, 방습 2존 벽면 스피커 시공.',
      deliverables: [
        '듀얼스크린 터치 POS, 금전함 및 바코드 스캐너',
        '네트워크 프린터 3대 (카운터, 주방, 바)',
        '2존 독립 볼륨 제어 음향 시스템',
        '메뉴 입력 및 직원 운영 교육',
      ],
    },
    'masbat-dive-center-ups-rack': {
      location: '마스바트 · 다합',
      clientType: '다이빙 센터 & 숙소',
      duration: '2일',
      title: '12U 벽걸이 네트워크 랙 & 2000VA 온라인 UPS',
      summary: 'Cat6 배선 전면 정리와 무순단 랙형 온라인 UPS로 안정성을 확보했습니다.',
      challenge: '여름철 전압 변동으로 네트워크와 녹화기가 자주 재부팅되었습니다.',
      solution: '부하 산정 후 통풍형 12U 랙, PoE 스위치, 0ms 온라인 UPS를 설치했습니다.',
      deliverables: [
        'AVR 내장 랙형 2000VA 온라인 UPS',
        '유리문 및 쿨링팬 12U 벽걸이 랙',
        '전원/데이터 분리 및 라벨링된 Cat6 패치코드',
        '정전 테스트 0ms 무중단 전환 확인',
      ],
    },
    'peace-road-coworking-it-printing': {
      location: 'Peace Road · 다합',
      clientType: '코워킹 스페이스 & 여행사',
      duration: '3일',
      title: '듀얼 모니터 워크스테이션 12석 & 연간 IT 유지보수',
      summary: '12석 업무 환경, 공용 A4/A3 레이저 복합기 및 월간 정기 점검 계약.',
      challenge: '느린 PC, 복잡한 배선, 잦은 네트워크 프린터 오류.',
      solution: 'NVMe SSD 업그레이드, 숨김 케이블 정리, 기가비트망 및 SLA 계약 체결.',
      deliverables: [
        '듀얼 모니터 12석 및 깔끔한 케이블 정리',
        '기가비트 스위치 & 고속 공용 레이저 복합기',
        '일일 자동 문서 백업 구성',
        '다합 우선 출장 연간 SLA 계약',
      ],
    },
    'asala-camp-perimeter-tiandy': {
      location: '아살라 · 다합',
      clientType: '에코 캠프 & 샬레',
      duration: '2일',
      title: 'Tiandy AI 외곽 보안 및 6시간 UPS 백업',
      summary: '사람/차량 AI 감지 카메라 12대와 정전 시 6시간 연속 녹화 전원 구축.',
      challenge: '야간 바람/동물로 인한 오경보와 주차장 사각지대.',
      solution: 'Tiandy AI 감지 구역 설정 및 전용 NVR 백업 UPS 설치.',
      deliverables: [
        '사람/차량 필터링 Tiandy AI IP 카메라 12대',
        '모바일 실시간 알림 NVR',
        '6시간 연속 녹화 전용 UPS',
        '영상 검색 및 내보내기 직원 교육',
      ],
    },
    'mashraba-lounge-wifi-ups': {
      location: '마슈라바 · 다합',
      clientType: '해변 라운지 카페',
      duration: '2일',
      title: 'QoS 게스트 WiFi 및 무중단 POS 전원 보호',
      summary: '동시 100명 게스트 WiFi를 지원하며 카드 단말기와 주방 프린터를 보호.',
      challenge: '게스트 대용량 다운로드로 피크 시간 결제 단말기가 멈추는 현상.',
      solution: 'QoS 속도 제한과 전용 POS VLAN, 라우터 Mini-UPS를 구성했습니다.',
      deliverables: [
        'POS/결제 100% 우선 보장 QoS 대역폭 제어',
        '실내 및 해변 테라스용 WiFi 6 AP 2대',
        '라우터 Mini-UPS 및 POS 데스크톱 UPS',
        '네트워크 구성도 및 원격 지원',
      ],
    },
  },
  ja: {
    'mashraba-boutique-resort-tiandy-cctv': {
      location: 'マシュラバ · ダハブ',
      clientType: '海沿いブティックリゾート',
      duration: '3日',
      title: '海沿いリゾートのTiandy ColorMaker防犯カメラ24台導入',
      summary: '入口・遊歩道・プールにIP67フルカラー暗視カメラ24台と耐塩配管を施工。',
      challenge: '潮風による故障が頻発し、夜間の遊歩道映像が不鮮明でした。',
      solution: 'Tiandy正規IP67 ColorMaker、IP66防水ボックス、UPS保護NVRを導入。',
      deliverables: [
        '正規Tiandy 4MP/5MP ColorMaker IP67カメラ24台',
        '30日録画対応HDD搭載 32ch NVR',
        'UV・耐塩配管および防水ジャンクションボックス',
        'フロントモニター＆スマホ遠隔監視設定',
      ],
    },
    'lagoon-hotel-wifi6-mesh': {
      location: 'ラグーン · ダハブ',
      clientType: 'ホテル & ワーケーション拠点',
      duration: '4日',
      title: 'ラグーンホテルのWiFi 6全域カバー & Dual-WAN冗長化',
      summary: '全38室とビーチテラスで途切れないWiFi 6と2回線負荷分散を実現。',
      challenge: 'テラスでの切断や夜間のリモートワーク通信混雑が課題でした。',
      solution: 'Cat6配線、管理型WiFi 6 AP 14台、ゲスト/業務VLAN分離を施工。',
      deliverables: [
        '屋内・屋外用WiFi 6アクセスポイント14台',
        '自動フェイルオーバー対応Dual-WANルーター',
        'ゲスト・POS・管理用VLAN分離',
        'ラベル付きパッチパネル＆全室電波測定',
      ],
    },
    'asala-villa-smart-locks-intercom': {
      location: 'アサラ · ダハブ',
      clientType: 'プライベート貸別荘',
      duration: '1日',
      title: 'サンドストーンヴィラのスマートロック & IPビデオインターホン',
      summary: '期間限定PINでキーレスチェックイン、スマホで来客応答を実現。',
      challenge: '鍵の受け渡しなしで遠隔チェックインと来客確認が必要でした。',
      solution: '防湿4-in-1スマートロックと夜間HD IPインターホンを導入。',
      deliverables: [
        '4-in-1スマートロック（指紋・一時PIN・カード・鍵）',
        '夜間対応屋外HD IPカメラ付き玄関子機',
        '室内タッチパネル親機＆解錠ボタン',
        'スマホアプリでのゲストPIN即時発行設定',
      ],
    },
    'walkway-beach-cafe-pos-audio': {
      location: '海沿い遊歩道 · ダハブ',
      clientType: 'ビーチレストラン & カフェ',
      duration: '2日',
      title: 'ビーチカフェのデュアル画面POS & 2ゾーン音響導入',
      summary: 'キッチンプリンター連携POSと店内/ビーチ別音量調整スピーカーを構築。',
      challenge: 'ピーク時のオーダー遅延と古いスピーカーの音量ムラ。',
      solution: '高速ローカルPOS、LANサーマルプリンター、耐湿壁掛けスピーカーを施工。',
      deliverables: [
        'デュアル画面タッチPOS・ドロワー・スキャナー',
        'ネットワークプリンター3台（レジ・キッチン・バー）',
        '2ゾーン独立音量調整オーディオ',
        'メニュー登録とスタッフトレーニング',
      ],
    },
    'masbat-dive-center-ups-rack': {
      location: 'マスバト · ダハブ',
      clientType: 'ダイブセンター & 宿泊施設',
      duration: '2日',
      title: '12U壁掛けネットワークラック & 2000VAオンラインUPS',
      summary: 'Cat6配線の全面整理と無瞬断オンラインUPSで安定稼働を確保。',
      challenge: '夏場の電圧変動でネットと録画機が頻繁に再起動していました。',
      solution: '負荷計算の上で12U換気ラック、PoEスイッチ、0msオンラインUPSを導入。',
      deliverables: [
        'AVR内蔵ラック型2000VAオンラインUPS',
        'ガラス扉・冷却ファン付き12U壁掛けラック',
        '電源分離＆ラベリング済みCat6パッチコード',
        '停電模擬テストで0ms切替を確認',
      ],
    },
    'peace-road-coworking-it-printing': {
      location: 'Peace Road · ダハブ',
      clientType: 'コワーキング & 旅行代理店',
      duration: '3日',
      title: 'デュアルモニター12席・共有印刷・年間IT保守',
      summary: '12席の業務環境、共有A4/A3レーザー複合機、月次予防保守を構築。',
      challenge: '遅いPC、乱雑な配線、頻繁に止まる共有プリンター。',
      solution: 'NVMe SSD換装、配線整理、ギガビットLAN、年間SLA保守を導入。',
      deliverables: [
        'デュアルモニター12席と隠蔽ケーブル整理',
        'ギガビットスイッチ＆高速共有複合機',
        '業務データの毎日自動バックアップ',
        'ダハブ優先駆けつけ年間SLA契約',
      ],
    },
    'asala-camp-perimeter-tiandy': {
      location: 'アサラ · ダハブ',
      clientType: 'エコキャンプ & シャレー',
      duration: '2日',
      title: 'Tiandy AI外周監視 & 6時間UPSバックアップ',
      summary: '人・車両AI検知カメラ12台と停電時6時間録画のバックアップ電源。',
      challenge: '風や動物による夜間誤検知と駐車場入口の死角。',
      solution: 'Tiandy AI検知エリア設定とNVR専用バックアップUPSを設置。',
      deliverables: [
        '人・車両フィルタリングTiandy AIカメラ12台',
        'スマホ即時通知対応NVR',
        '停電時6時間連続録画の専用UPS',
        '検索・書き出し方法のスタッフ説明',
      ],
    },
    'mashraba-lounge-wifi-ups': {
      location: 'マシュラバ · ダハブ',
      clientType: '海辺ラウンジ & カフェ',
      duration: '2日',
      title: 'QoSゲストWiFi & 無停電POS電源保護',
      summary: '最大100名のゲストWiFiとカード決済端末の完全分離・無停電化。',
      challenge: 'ゲストの通信集中によりピーク時の決済端末がフリーズ。',
      solution: 'QoS帯域制御、POS専用VLAN、ルーターMini-UPSを構築。',
      deliverables: [
        'POS/決済100%優先のQoS帯域制御',
        '屋内・テラス向けWiFi 6 AP 2台',
        'ルーターMini-UPS＆POS用デスクトップUPS',
        'ネットワーク構成書とリモートサポート',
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
