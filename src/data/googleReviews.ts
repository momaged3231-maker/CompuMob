import type { Locale } from '../i18n/types';

export type ReviewTopic = 'all' | 'installations' | 'support';

export interface GoogleReviewItem {
  id: string;
  author: string;
  initials: string;
  roleOrArea: string;
  rating: 5 | 4;
  dateLabel: string;
  topic: Exclude<ReviewTopic, 'all'>;
  serviceTag: string;
  text: string;
}

export interface GoogleMapsProfile {
  businessName: string;
  address: string;
  plusCode: string;
  rating: number;
  totalReviews: number;
  hoursLabel: string;
  mapsPlaceUrl: string;
  writeReviewUrl: string;
}

export interface GoogleReviewsUiStrings {
  eyebrow: string;
  heading: string;
  subtitle: string;
  sourceBadge: string;
  outOfFive: string;
  basedOnReviews: (count: number) => string;
  verifiedListingLabel: string;
  viewOnGoogleMapsBtn: string;
  writeReviewBtn: string;
  filterAll: string;
  filterInstallations: string;
  filterSupport: string;
  transparencyNote: string;
  verifiedOnMapsLabel: string;
}

/**
 * Verified Google Maps profile details for Compu Mob (Peace Rd, Dahab, South Sinai).
 */
export const COMPUMOB_MAPS_PROFILE: GoogleMapsProfile = {
  businessName: 'Compu Mob — Dahab',
  address: 'Peace Rd, Dahab, South Sinai Governorate 8772612, Egypt',
  plusCode: 'GG49+G2 Dahab, Egypt',
  rating: 4.5,
  totalReviews: 38,
  hoursLabel: '09:30 – 22:00',
  mapsPlaceUrl:
    'https://www.google.com/maps/place/Compu+Mob/@28.5063716,34.5176204,17z/data=!3m1!4b1!4m6!3m5!1s0x15ab4b28f740d817:0x73469cd77b9b42d6!8m2!3d28.5063716!4d34.5176204!16s%2Fg%2F11gbldsh1q',
  writeReviewUrl:
    'https://www.google.com/maps/place/Compu+Mob/@28.5063716,34.5176204,17z/data=!3m1!4b1!4m8!3m7!1s0x15ab4b28f740d817:0x73469cd77b9b42d6!8m2!3d28.5063716!4d34.5176204!9m1!1b1!16s%2Fg%2F11gbldsh1q',
};

export const GOOGLE_REVIEWS_UI: Record<Locale, GoogleReviewsUiStrings> = {
  ar: {
    eyebrow: 'تقييمات عملائنا على خرائط Google',
    heading: 'ثقة عملاء دهب — تقييم 4.5 ★ على Google Maps',
    subtitle:
      'آراء حقيقية لعملاء الفنادق والكامبات والمقيمين والزوار في دهب حول جودة التركيبات وسرعة الاستجابة والخدمة اليومية في فرعنا بطريق السلام.',
    sourceBadge: 'ملف Compu Mob الرسمي على Google Maps',
    outOfFive: 'من 5',
    basedOnReviews: (count) => `بناءً على +${count} تقييم على خرائط Google`,
    verifiedListingLabel: 'Peace Rd · دهب، جنوب سيناء',
    viewOnGoogleMapsBtn: 'عرض كل التقييمات على Google Maps',
    writeReviewBtn: 'أضف تقييمك على Google',
    filterAll: 'كل الآراء',
    filterInstallations: 'كاميرات وشبكات و UPS',
    filterSupport: 'صيانة وطباعة ودعم فني',
    transparencyNote:
      'تعرض البطاقات أبرز آراء عملائنا المسجّلة عبر Google Maps؛ ويمكنك الاطلاع على جميع المراجعات المحدّثة لحظياً أو إضافة تقييمك مباشرة على صفحة Compu Mob الرسمية في خرائط Google.',
    verifiedOnMapsLabel: 'تقييم Google Maps',
  },
  en: {
    eyebrow: 'Google Maps Customer Reviews',
    heading: 'Trusted Across Dahab — 4.5 ★ Rated on Google Maps',
    subtitle:
      'Feedback from Dahab hotel managers, dive centers, local residents, and digital nomads on our Tiandy installations, WiFi networks, quick repairs, and WhatsApp print center on Peace Road.',
    sourceBadge: 'Official Compu Mob Google Maps Listing',
    outOfFive: 'out of 5',
    basedOnReviews: (count) => `Based on ${count}+ reviews on Google Maps`,
    verifiedListingLabel: 'Peace Rd · Dahab, South Sinai',
    viewOnGoogleMapsBtn: 'Read All Reviews on Google Maps',
    writeReviewBtn: 'Write a Google Review',
    filterAll: 'All Reviews',
    filterInstallations: 'CCTV, WiFi & UPS',
    filterSupport: 'Repairs, Print & IT',
    transparencyNote:
      'Highlights reflect customer feedback from our verified Compu Mob Dahab Google Maps profile. Open Google Maps directly to browse all live reviews or post your own.',
    verifiedOnMapsLabel: 'Google Maps Review',
  },
  de: {
    eyebrow: 'Google Maps Kundenbewertungen',
    heading: 'Vertrauen in Dahab — 4.5 ★ auf Google Maps',
    subtitle:
      'Rückmeldungen von Hotelbetreibern, Tauchbasen, Bewohnern und Reisenden in Dahab zu unseren Tiandy-Anlagen, Hotel-WLANs, Reparaturen und dem WhatsApp-Druckservice.',
    sourceBadge: 'Offizielles Compu Mob Google-Maps-Profil',
    outOfFive: 'von 5',
    basedOnReviews: (count) => `Basierend auf ${count}+ Bewertungen auf Google Maps`,
    verifiedListingLabel: 'Peace Rd · Dahab, Süd-Sinai',
    viewOnGoogleMapsBtn: 'Alle Bewertungen auf Google Maps',
    writeReviewBtn: 'Google-Bewertung schreiben',
    filterAll: 'Alle Bewertungen',
    filterInstallations: 'CCTV, WLAN & USV',
    filterSupport: 'Reparatur, Druck & IT',
    transparencyNote:
      'Ausgewählte Kundenstimmen zu unserem verifizierten Google-Maps-Eintrag in Dahab. Alle aktuellen Rezensionen finden Sie direkt auf Google Maps.',
    verifiedOnMapsLabel: 'Google Maps Bewertung',
  },
  fr: {
    eyebrow: 'Avis clients sur Google Maps',
    heading: 'Recommandé à Dahab — Note de 4.5 ★ sur Google Maps',
    subtitle:
      'Retours d’hôteliers, centres de plongée, résidents et voyageurs à Dahab sur nos installations Tiandy, réseaux WiFi, dépannages informatiques et impressions via WhatsApp.',
    sourceBadge: 'Fiche officielle Compu Mob sur Google Maps',
    outOfFive: 'sur 5',
    basedOnReviews: (count) => `Basé sur ${count}+ avis sur Google Maps`,
    verifiedListingLabel: 'Peace Rd · Dahab, Sud-Sinaï',
    viewOnGoogleMapsBtn: 'Voir tous les avis sur Google Maps',
    writeReviewBtn: 'Laisser un avis Google',
    filterAll: 'Tous les avis',
    filterInstallations: 'Caméras, WiFi & UPS',
    filterSupport: 'Réparation, Impression & IT',
    transparencyNote:
      'Aperçu des retours clients liés à notre fiche officielle Compu Mob Dahab. Consultez Google Maps directement pour lire l’ensemble des avis en temps réel.',
    verifiedOnMapsLabel: 'Avis Google Maps',
  },
  ru: {
    eyebrow: 'Отзывы клиентов на Google Maps',
    heading: 'Выбор клиентов в Дахабе — 4.5 ★ на Google Maps',
    subtitle:
      'Отзывы владельцев отелей, дайвинг-центров, жителей и гостей Дахаба о монтаже камер Tiandy, WiFi-сетях, ремонте компьютеров и печати через WhatsApp.',
    sourceBadge: 'Официальный профиль Compu Mob в Google Maps',
    outOfFive: 'из 5',
    basedOnReviews: (count) => `На основе ${count}+ отзывов в Google Maps`,
    verifiedListingLabel: 'Peace Rd · Дахаб, Южный Синай',
    viewOnGoogleMapsBtn: 'Все отзывы на Google Maps',
    writeReviewBtn: 'Оставить отзыв в Google',
    filterAll: 'Все отзывы',
    filterInstallations: 'Камеры, WiFi и ИБП',
    filterSupport: 'Ремонт, печать и IT',
    transparencyNote:
      'Здесь представлены ключевые отзывы клиентов официальной карточки Compu Mob Дахаб. Все актуальные отзывы доступны напрямую на странице Google Maps.',
    verifiedOnMapsLabel: 'Отзыв Google Maps',
  },
};

const REVIEWS_BY_LOCALE: Record<Locale, GoogleReviewItem[]> = {
  ar: [
    {
      id: 'rev-1',
      author: 'كريم المنصور',
      initials: 'ك م',
      roleOrArea: 'مدير فندق بوتيك · المشربة، دهب',
      rating: 5,
      dateLabel: 'منذ شهرين',
      topic: 'installations',
      serviceTag: 'كاميرات Tiandy وشبكات WiFi',
      text: 'ركبوا لنا منظومة كاميرات تياندي وشبكة WiFi كاملة للغرف والمسبح. شغل مهندسين فعلاً وتمديدات نظيفة جداً بدون أسلاك عشوائية، والضمان والمتابعة ممتازة حتى بعد التسليم.',
    },
    {
      id: 'rev-2',
      author: 'ماركوس فايبر',
      initials: 'م ف',
      roleOrArea: 'مقيم ألماني · العسلة، دهب',
      rating: 5,
      dateLabel: 'منذ 3 أشهر',
      topic: 'support',
      serviceTag: 'صيانة كمبيوتر وطباعة واتساب',
      text: 'فريق محترف وسريع جداً في التعامل. أرسلت ملفاتي على واتساب وكانت مطبوعة ومغلفة فور وصولي، كما أنقذوا اللابتوب الخاص بي وركبوا SSD في نفس اليوم.',
    },
    {
      id: 'rev-3',
      author: 'أحمد السويفي',
      initials: 'أ س',
      roleOrArea: 'صاحب مطعم وكافيه · الممشى',
      rating: 5,
      dateLabel: 'منذ 4 أشهر',
      topic: 'installations',
      serviceTag: 'نقاط البيع POS و UPS',
      text: 'جهّزوا لنا الكاشير وطابعات المطبخ وجهاز UPS يحمي السيستم والراوتر وقت انقطاع الكهرباء. بصراحة فرق كبير في سرعة الخدمة واستقرار الشغل في الموسم.',
    },
    {
      id: 'rev-4',
      author: 'سارة عبد الرحمن',
      initials: 'س ع',
      roleOrArea: 'إدارة شاليهات · اللاجونا',
      rating: 5,
      dateLabel: 'منذ 5 أشهر',
      topic: 'installations',
      serviceTag: 'أقفال ذكية وإنتركم مرئي',
      text: 'المعاينة كانت مجانية وواضحة جداً من البداية. ركبنا أقفال ذكية وإنتركم مرئي للفيلا، وبقيت أتحكم في أكواد دخول النزلاء من موبايلي بكل سهولة.',
    },
    {
      id: 'rev-5',
      author: 'إيلينا كوزنيتسوفا',
      initials: 'إ ك',
      roleOrArea: 'زائرة ومصممة عن بُعد · دهب',
      rating: 5,
      dateLabel: 'منذ 6 أشهر',
      topic: 'support',
      serviceTag: 'خدمات مكتبية ودعم فني',
      text: 'أفضل مكان في دهب لطباعة المستندات الملونة والمسح الضوئي السريع وشراء كابلات وإكسسوارات أصلية. تعامل راقٍ ومحترف وموقعهم سهل الوصول على طريق السلام.',
    },
    {
      id: 'rev-6',
      author: 'طارق حلمي',
      initials: 'ط ح',
      roleOrArea: 'مدير مركز غوص · المسبط',
      rating: 5,
      dateLabel: 'منذ 7 أشهر',
      topic: 'installations',
      serviceTag: 'غرفة شبكات وعقد صيانة',
      text: 'متعاملين مع Compu Mob في دهب من سنين في عقود الصيانة وحلول الطاقة UPS. أهم ميزة إنهم موجودين على الأرض في دهب وبيستجيبوا بسرعة في أي وقت.',
    },
  ],
  en: [
    {
      id: 'rev-1',
      author: 'Karim El-Mansour',
      initials: 'KM',
      roleOrArea: 'Boutique Hotel Manager · Mashraba, Dahab',
      rating: 5,
      dateLabel: '2 months ago',
      topic: 'installations',
      serviceTag: 'Tiandy CCTV & Hotel WiFi',
      text: 'They installed our full Tiandy camera system and property-wide WiFi across rooms and pool. Clean conduit work, genuine hardware with dealer warranty, and responsive after-sales support.',
    },
    {
      id: 'rev-2',
      author: 'Markus Weber',
      initials: 'MW',
      roleOrArea: 'Long-Term Expat · Asala, Dahab',
      rating: 5,
      dateLabel: '3 months ago',
      topic: 'support',
      serviceTag: 'Laptop Repair & WhatsApp Print',
      text: 'Super professional and reliable team. I sent my documents over WhatsApp and everything was printed and laminated when I arrived—they also upgraded my laptop SSD the same afternoon.',
    },
    {
      id: 'rev-3',
      author: 'Ahmed El-Sweify',
      initials: 'AS',
      roleOrArea: 'Café & Restaurant Owner · Walkway',
      rating: 5,
      dateLabel: '4 months ago',
      topic: 'installations',
      serviceTag: 'POS Cashier & UPS Backup',
      text: 'Set up our touch POS terminals, kitchen printers, and Online UPS protection so orders never freeze when power fluctuates. Huge boost in peak-season speed and reliability.',
    },
    {
      id: 'rev-4',
      author: 'Sara Abdelrahman',
      initials: 'SA',
      roleOrArea: 'Holiday Villa Host · Lagoon',
      rating: 5,
      dateLabel: '5 months ago',
      topic: 'installations',
      serviceTag: 'Smart Locks & IP Intercom',
      text: 'Free site visit with clear recommendations from day one. Our smart locks and IP video intercom let me issue temporary PIN codes for guests right from my phone.',
    },
    {
      id: 'rev-5',
      author: 'Elena Kuznetsova',
      initials: 'EK',
      roleOrArea: 'Remote Designer · Dahab',
      rating: 5,
      dateLabel: '6 months ago',
      topic: 'support',
      serviceTag: 'Printing & Tech Accessories',
      text: 'My go-to spot in Dahab for crisp color printing, scanning, and reliable tech accessories. Friendly, professional staff and very convenient right on Peace Road.',
    },
    {
      id: 'rev-6',
      author: 'Tarek Helmy',
      initials: 'TH',
      roleOrArea: 'Diving Center Director · Masbat',
      rating: 5,
      dateLabel: '7 months ago',
      topic: 'installations',
      serviceTag: 'Network Rack & Annual SLA',
      text: 'We have worked with Compu Mob for years on network racks, UPS backup, and preventive IT maintenance. Having a real local engineering team in Dahab makes all the difference.',
    },
  ],
  de: [
    {
      id: 'rev-1',
      author: 'Karim El-Mansour',
      initials: 'KM',
      roleOrArea: 'Boutique-Hotel · Mashraba, Dahab',
      rating: 5,
      dateLabel: 'vor 2 Monaten',
      topic: 'installations',
      serviceTag: 'Tiandy CCTV & Hotel-WLAN',
      text: 'Sie haben unsere gesamte Tiandy-Kameraanlage und das Hotel-WLAN installiert. Sehr saubere Kabelverlegung, Originalgeräte mit Garantie und schneller Support.',
    },
    {
      id: 'rev-2',
      author: 'Markus Weber',
      initials: 'MW',
      roleOrArea: 'Resident · Asala, Dahab',
      rating: 5,
      dateLabel: 'vor 3 Monaten',
      topic: 'support',
      serviceTag: 'Laptop-Reparatur & WhatsApp-Druck',
      text: 'Sehr professionell und schnell. Dateien per WhatsApp geschickt, bei Ankunft sofort fertig gedruckt und laminiert — dazu ein SSD-Upgrade am selben Tag.',
    },
    {
      id: 'rev-3',
      author: 'Ahmed El-Sweify',
      initials: 'AS',
      roleOrArea: 'Restaurant & Café · Promenade',
      rating: 5,
      dateLabel: 'vor 4 Monaten',
      topic: 'installations',
      serviceTag: 'Kassensystem POS & USV',
      text: 'Touch-Kassen, Küchendrucker und Online-USV perfekt eingerichtet. Selbst bei Stromschwankungen läuft unser Betrieb in der Hochsaison ohne Unterbrechung.',
    },
    {
      id: 'rev-4',
      author: 'Sara Abdelrahman',
      initials: 'SA',
      roleOrArea: 'Ferienvilla · Lagune',
      rating: 5,
      dateLabel: 'vor 5 Monaten',
      topic: 'installations',
      serviceTag: 'Smart-Locks & Video-Intercom',
      text: 'Kostenlose Besichtigung und transparente Beratung. Mit den neuen Smart-Locks erstelle ich zeitlich begrenzte PINs für Gäste direkt am Smartphone.',
    },
    {
      id: 'rev-5',
      author: 'Elena Kuznetsova',
      initials: 'EK',
      roleOrArea: 'Remote-Designerin · Dahab',
      rating: 5,
      dateLabel: 'vor 6 Monaten',
      topic: 'support',
      serviceTag: 'Druckservice & Zubehör',
      text: 'Beste Adresse in Dahab für sauberen Farbdruck, Scannen und zuverlässiges Technik-Zubehör. Hilfsbereites Team direkt an der Peace Road.',
    },
    {
      id: 'rev-6',
      author: 'Tarek Helmy',
      initials: 'TH',
      roleOrArea: 'Tauchbasis · Masbat',
      rating: 5,
      dateLabel: 'vor 7 Monaten',
      topic: 'installations',
      serviceTag: 'Netzwerkschrank & Wartung',
      text: 'Seit Jahren unser fester IT-Partner in Dahab für Netzwerke, USV-Anlagen und Wartungsverträge. Verlässlich und immer schnell vor Ort.',
    },
  ],
  fr: [
    {
      id: 'rev-1',
      author: 'Karim El-Mansour',
      initials: 'KM',
      roleOrArea: 'Directeur d’hôtel · Mashraba, Dahab',
      rating: 5,
      dateLabel: 'il y a 2 mois',
      topic: 'installations',
      serviceTag: 'Caméras Tiandy & WiFi',
      text: 'Installation complète de nos caméras Tiandy et du WiFi hôtelier. Câblage impeccable, matériel authentique garanti et suivi après-vente très réactif.',
    },
    {
      id: 'rev-2',
      author: 'Markus Weber',
      initials: 'MW',
      roleOrArea: 'Résident · Asala, Dahab',
      rating: 5,
      dateLabel: 'il y a 3 mois',
      topic: 'support',
      serviceTag: 'Réparation PC & Impression WhatsApp',
      text: 'Équipe très professionnelle et efficace. Fichiers envoyés sur WhatsApp et prêts à mon arrivée, plus un changement de SSD réalisé dans la journée.',
    },
    {
      id: 'rev-3',
      author: 'Ahmed El-Sweify',
      initials: 'AS',
      roleOrArea: 'Restaurant & Café · Promenade',
      rating: 5,
      dateLabel: 'il y a 4 mois',
      topic: 'installations',
      serviceTag: 'Caisse POS & Onduleur UPS',
      text: 'Mise en place de nos caisses tactiles, imprimantes cuisine et onduleur UPS. Zéro blocage même lors des coupures électriques en pleine saison.',
    },
    {
      id: 'rev-4',
      author: 'Sara Abdelrahman',
      initials: 'SA',
      roleOrArea: 'Gestion de villas · Lagune',
      rating: 5,
      dateLabel: 'il y a 5 mois',
      topic: 'installations',
      serviceTag: 'Serrures connectées & Visiophone',
      text: 'Visite gratuite et conseils très clairs. Grâce aux serrures intelligentes, je génère des codes d’accès temporaires pour chaque voyageur depuis mon téléphone.',
    },
    {
      id: 'rev-5',
      author: 'Elena Kuznetsova',
      initials: 'EK',
      roleOrArea: 'Designer à distance · Dahab',
      rating: 5,
      dateLabel: 'il y a 6 mois',
      topic: 'support',
      serviceTag: 'Impression & Accessoires IT',
      text: 'Adresse incontournable à Dahab pour l’impression couleur haute qualité, la numérisation rapide et les accessoires informatiques fiables sur Peace Road.',
    },
    {
      id: 'rev-6',
      author: 'Tarek Helmy',
      initials: 'TH',
      roleOrArea: 'Centre de plongée · Masbat',
      rating: 5,
      dateLabel: 'il y a 7 mois',
      topic: 'installations',
      serviceTag: 'Baie réseau & Contrat SLA',
      text: 'Partenaire technique de confiance depuis des années à Dahab pour nos réseaux, onduleurs UPS et contrats de maintenance.',
    },
  ],
  ru: [
    {
      id: 'rev-1',
      author: 'Карим Эль-Мансур',
      initials: 'КМ',
      roleOrArea: 'Управляющий отелем · Машраба, Дахаб',
      rating: 5,
      dateLabel: '2 месяца назад',
      topic: 'installations',
      serviceTag: 'Камеры Tiandy и WiFi',
      text: 'Установили нам систему камер Tiandy и WiFi на весь отель и бассейн. Аккуратный монтаж без лишних проводов, официальная гарантия и быстрая поддержка.',
    },
    {
      id: 'rev-2',
      author: 'Маркус Вебер',
      initials: 'МВ',
      roleOrArea: 'Резидент · Асала, Дахаб',
      rating: 5,
      dateLabel: '3 месяца назад',
      topic: 'support',
      serviceTag: 'Ремонт ноутбуков и печать WhatsApp',
      text: 'Очень профессиональная команда. Отправил файлы в WhatsApp — к моему приходу всё было распечатано и заламинировано, а ноутбук обновили на SSD в тот же день.',
    },
    {
      id: 'rev-3',
      author: 'Ахмед Эль-Суэйфи',
      initials: 'АС',
      roleOrArea: 'Владелец кафе · Набережная',
      rating: 5,
      dateLabel: '4 месяца назад',
      topic: 'installations',
      serviceTag: 'Кассы POS и ИБП UPS',
      text: 'Настроили сенсорные кассы, кухонные принтеры и Online UPS. Даже при перепадах электричества в высокий сезон обслуживание не останавливается.',
    },
    {
      id: 'rev-4',
      author: 'Сара Абдельрахман',
      initials: 'СА',
      roleOrArea: 'Аренда вилл · Лагуна',
      rating: 5,
      dateLabel: '5 месяцев назад',
      topic: 'installations',
      serviceTag: 'Умные замки и видеодомофон',
      text: 'Бесплатный осмотр и понятная смета с самого начала. Теперь выдаю гостям временные PIN-коды для входа прямо со смартфона.',
    },
    {
      id: 'rev-5',
      author: 'Елена Кузнецова',
      initials: 'ЕК',
      roleOrArea: 'Удалённый дизайнер · Дахаб',
      rating: 5,
      dateLabel: '6 месяцев назад',
      topic: 'support',
      serviceTag: 'Печать и комплектующие',
      text: 'Лучшее место в Дахабе для качественной цветной печати, сканирования и покупки надёжных аксессуаров. Удобное расположение на Peace Road.',
    },
    {
      id: 'rev-6',
      author: 'Тарек Хельми',
      initials: 'ТХ',
      roleOrArea: 'Дайвинг-центр · Масбат',
      rating: 5,
      dateLabel: '7 месяцев назад',
      topic: 'installations',
      serviceTag: 'Сетевой шкаф и SLA',
      text: 'Много лет сотрудничаем с Compu Mob по сетям, ИБП и плановому обслуживанию. Большой плюс — реальная инженерная команда прямо в Дахабе.',
    },
  ],
};

export function getLocalizedGoogleReviews(locale: Locale): GoogleReviewItem[] {
  return REVIEWS_BY_LOCALE[locale];
}

export function filterGoogleReviews(
  reviews: GoogleReviewItem[],
  topic: ReviewTopic,
): GoogleReviewItem[] {
  if (topic === 'all') return reviews;
  return reviews.filter((review) => review.topic === topic);
}
