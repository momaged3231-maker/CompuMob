import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BatteryCharging,
  Building2,
  Camera,
  Check,
  Coffee,
  Copy,
  Home,
  Layers,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Send,
  Store,
  Wifi,
} from 'lucide-react';
import { CONTACT_PHONES } from '../data/services';
import type { Locale } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import {
  calculateSystemEstimate,
  DEFAULT_ESTIMATOR_CONFIG,
  formatEgp,
  formatEstimatorWhatsAppMessage,
  getEnabledEstimatorModes,
  type CameraTierId,
  type CostEstimatorConfig,
  type DahabAreaId,
  type EstimatorInput,
  type EstimatorSystemMode,
  type NetworkTierId,
  type PropertyTypeId,
  type RecordingDays,
} from '../utils/costEstimator';
import {
  AnimatedHairline,
  MagneticWrap,
  ScrollReveal,
  SpotlightCard,
  StaggerContainer,
} from './MotionPrimitives';

interface CostEstimatorSectionProps {
  locale: Locale;
  config?: CostEstimatorConfig;
  onBookWithEstimate: (serviceSlug: 'cctv' | 'networking', summaryText: string) => void;
}

interface EstimatorUiCopy {
  eyebrow: string;
  heading: string;
  subtitle: string;
  modes: Record<EstimatorSystemMode, { label: string; note: string }>;
  presetsLabel: string;
  presets: Record<string, string>;
  propertyLabel: string;
  properties: Record<PropertyTypeId, string>;
  areaLabel: string;
  areas: Record<DahabAreaId, string>;
  cctvSectionTitle: string;
  indoorCamerasLabel: string;
  outdoorCamerasLabel: string;
  cameraTierLabel: string;
  cameraTiers: Record<CameraTierId, { name: string; desc: string }>;
  recordingDaysLabel: string;
  daysUnit: string;
  netSectionTitle: string;
  roomsLabel: string;
  floorsLabel: string;
  outdoorZonesLabel: string;
  networkTierLabel: string;
  networkTiers: Record<NetworkTierId, { name: string; desc: string }>;
  upsTitle: string;
  upsDesc: string;
  receiptTitle: string;
  estimatedRangeLabel: string;
  fromWord: string;
  toWord: string;
  freeInspectionNote: string;
  outsideDahabNote: string;
  breakdownTitle: string;
  estimatedTimeLabel: string;
  recommendedGearLabel: string;
  sendWhatsAppBtn: string;
  bookInspectionBtn: string;
  copyQuoteBtn: string;
  copiedBtn: string;
  resetBtn: string;
  disclaimer: string;
}

const ESTIMATOR_COPY: Record<Locale, EstimatorUiCopy> = {
  ar: {
    eyebrow: 'حاسبة التكلفة التقديرية · دهب وجنوب سيناء',
    heading: 'احسب التكلفة التقديرية لكاميرات المراقبة أو الشبكة فوراً',
    subtitle:
      'حدّد عدد الكاميرات أو الغرف والطوابق ومستوى التجهيز، وستحسب لك الأداة حجم الهارد وعدد نقاط WiFi 6 والميزانية التقديرية قبل المعاينة المجانية.',
    modes: {
      bundle: { label: 'كاميرات + شبكات WiFi', note: 'خصم تكامل 7%' },
      cctv: { label: 'كاميرات المراقبة فقط', note: 'Tiandy معتمد' },
      networking: { label: 'الشبكات و WiFi فقط', note: 'تغطية شاملة' },
    },
    presetsLabel: 'نماذج جاهزة من واقع دهب:',
    presets: {
      villa_assalah: 'فيلا في العسلة (6 كاميرات + 5 غرف)',
      hotel_mashraba: 'فندق في المشربة (16 كاميرا + 24 غرفة)',
      cafe_lighthouse: 'كافيه على الممشى (8 كاميرات + تراس)',
      shop_office: 'محل أو مكتب (4 كاميرات)',
    },
    propertyLabel: 'طبيعة المكان',
    properties: {
      villa: 'فيلا / منزل',
      hotel: 'فندق / كامب',
      cafe: 'كافيه / مطعم',
      shop: 'محل / مكتب',
    },
    areaLabel: 'المنطقة في دهب',
    areas: {
      mashraba: 'المشربة',
      assalah: 'العسلة',
      lighthouse: 'الممشى / اللايت هاوس',
      lagoon: 'اللاجونا / المسبط',
      other_sinai: 'خارج دهب (جنوب سيناء)',
    },
    cctvSectionTitle: 'إعدادات منظومة كاميرات المراقبة (Tiandy)',
    indoorCamerasLabel: 'كاميرات داخلية (غرف / استقبال / ممرات)',
    outdoorCamerasLabel: 'كاميرات خارجية مقاومة للرطوبة والملوحة (IP67)',
    cameraTierLabel: 'فئة ودقة الكاميرات',
    cameraTiers: {
      tiandy_2mp: { name: 'Tiandy 2MP Full HD', desc: 'اقتصادية للغرف والمحلات' },
      tiandy_4mp_color: {
        name: 'Tiandy 4MP ColorMaker',
        desc: 'رؤية ليلية ملونة · الأكثر طلباً في دهب',
      },
      tiandy_8mp_ai: { name: 'Tiandy 4K / 8MP AI Pro', desc: 'تفاصيل دقيقة للفنادق والمداخل' },
    },
    recordingDaysLabel: 'مدة الاحتفاظ بالتسجيلات',
    daysUnit: 'يوم',
    netSectionTitle: 'إعدادات الشبكة وتغطية WiFi 6',
    roomsLabel: 'عدد الغرف أو المساحات الداخلية',
    floorsLabel: 'عدد الطوابق',
    outdoorZonesLabel: 'مساحات خارجية (حديقة / مسبح / شاطئ)',
    networkTierLabel: 'مستوى الشبكة والإنترنت',
    networkTiers: {
      home_mesh: { name: 'WiFi 6 Mesh', desc: 'للفيلات والشقق والمكاتب' },
      business_pro: { name: 'Omada / UniFi Pro', desc: 'تحكم مركزي للكافيهات والفنادق' },
      resort_dual_wan: {
        name: 'Resort Dual-WAN',
        desc: 'دمج خطي إنترنت + فصل شبكة النزلاء',
      },
    },
    upsTitle: 'إضافة جهاز حماية طاقة احتياطي (UPS)',
    upsDesc: 'يحمي الكاميرات والراوتر من انقطاع وتذبذب الكهرباء في دهب ويحافظ على استمرار التسجيل والإنترنت.',
    receiptTitle: 'ملخص التكلفة والمواصفات المقترحة',
    estimatedRangeLabel: 'الميزانية التقديرية الشاملة للتركيب',
    fromWord: 'من',
    toWord: 'إلى',
    freeInspectionNote: 'تشمل المعاينة الفنية المجانية داخل دهب',
    outsideDahabNote: 'تشمل بدل انتقال فريق التركيب لخارج دهب',
    breakdownTitle: 'تفاصيل البنود التقديرية',
    estimatedTimeLabel: 'مدة التنفيذ المتوقعة',
    recommendedGearLabel: 'المواصفات المحسوبة تلقائياً',
    sendWhatsAppBtn: 'إرسال التسعيرة على واتساب',
    bookInspectionBtn: 'تثبيت الطلب للمعاينة المجانية',
    copyQuoteBtn: 'نسخ الملخص',
    copiedBtn: 'تم النسخ',
    resetBtn: 'إعادة ضبط',
    disclaimer:
      'الأسعار تقديرية استرشادية بالجنيه المصري وتخضع للمعاينة المجانية على أرض الواقع لتحديد أطوال الكابلات الدقيقة وتفاصيل التأسيس.',
  },
  en: {
    eyebrow: 'Interactive Cost Estimator · Dahab & South Sinai',
    heading: 'Estimate Your CCTV & WiFi Network Cost Instantly',
    subtitle:
      'Select your camera count, rooms, floors, and hardware tier — the tool calculates NVR capacity, surveillance storage, WiFi 6 APs, and your estimated EGP range.',
    modes: {
      bundle: { label: 'CCTV + WiFi Bundle', note: 'Save 7%' },
      cctv: { label: 'CCTV Cameras Only', note: 'Authorized Tiandy' },
      networking: { label: 'WiFi & Networks Only', note: 'Full Coverage' },
    },
    presetsLabel: 'Quick Dahab setups:',
    presets: {
      villa_assalah: 'Assalah Villa (6 cams + 5 rooms)',
      hotel_mashraba: 'Mashraba Hotel (16 cams + 24 rooms)',
      cafe_lighthouse: 'Lighthouse Cafe (8 cams + terrace)',
      shop_office: 'Shop / Office (4 cams)',
    },
    propertyLabel: 'Property Type',
    properties: {
      villa: 'Villa / Home',
      hotel: 'Hotel / Camp',
      cafe: 'Cafe / Restaurant',
      shop: 'Shop / Office',
    },
    areaLabel: 'Area in Dahab',
    areas: {
      mashraba: 'Mashraba',
      assalah: 'Assalah',
      lighthouse: 'Lighthouse / Promenade',
      lagoon: 'Lagoon / Masbat',
      other_sinai: 'Outside Dahab (South Sinai)',
    },
    cctvSectionTitle: 'CCTV Surveillance Configuration (Tiandy)',
    indoorCamerasLabel: 'Indoor Cameras (rooms / lobby / corridors)',
    outdoorCamerasLabel: 'Outdoor Weatherproof Cameras (IP67 coastal)',
    cameraTierLabel: 'Camera Resolution & Night Vision Tier',
    cameraTiers: {
      tiandy_2mp: { name: 'Tiandy 2MP Full HD', desc: 'Reliable value for shops & homes' },
      tiandy_4mp_color: {
        name: 'Tiandy 4MP ColorMaker',
        desc: 'Full-color night vision · Dahab favorite',
      },
      tiandy_8mp_ai: { name: 'Tiandy 4K / 8MP AI Pro', desc: 'Ultra-sharp hotel & gate detail' },
    },
    recordingDaysLabel: 'Recording Retention',
    daysUnit: 'days',
    netSectionTitle: 'WiFi 6 & Structured Networking',
    roomsLabel: 'Rooms / Indoor Zones',
    floorsLabel: 'Number of Floors',
    outdoorZonesLabel: 'Outdoor Zones (garden / pool / beachfront)',
    networkTierLabel: 'Network Performance Tier',
    networkTiers: {
      home_mesh: { name: 'WiFi 6 Mesh', desc: 'For villas, apartments & small offices' },
      business_pro: { name: 'Omada / UniFi Pro', desc: 'Centralized hospitality WiFi' },
      resort_dual_wan: {
        name: 'Resort Dual-WAN',
        desc: 'Dual ISP failover + guest VLAN isolation',
      },
    },
    upsTitle: 'Add UPS Power Backup Protection',
    upsDesc: 'Keeps NVR recording and WiFi online smoothly during power flickers or outages.',
    receiptTitle: 'Estimated Quote & Sized Hardware',
    estimatedRangeLabel: 'Estimated Turnkey Range (Supply & Install)',
    fromWord: 'From',
    toWord: 'to',
    freeInspectionNote: 'Includes free on-site technical inspection in Dahab',
    outsideDahabNote: 'Includes South Sinai mobilization allowance outside Dahab',
    breakdownTitle: 'Itemized Estimate Breakdown',
    estimatedTimeLabel: 'Typical Execution Time',
    recommendedGearLabel: 'Auto-Sized System Specs',
    sendWhatsAppBtn: 'Send Quote on WhatsApp',
    bookInspectionBtn: 'Fill Free Inspection Form',
    copyQuoteBtn: 'Copy Summary',
    copiedBtn: 'Copied',
    resetBtn: 'Reset',
    disclaimer:
      'Figures are indicative EGP estimates. Exact final pricing is confirmed right after our free on-site inspection in Dahab.',
  },
  de: {
    eyebrow: 'Kostenrechner · Dahab & Südsinai',
    heading: 'Kosten für CCTV-Kameras & WLAN-Netzwerk sofort berechnen',
    subtitle:
      'Wählen Sie Kameraanzahl, Zimmer, Etagen und Ausstattungsstufe — das Tool berechnet NVR, Festplatte, WiFi-6-Access-Points und den geschätzten EGP-Rahmen.',
    modes: {
      bundle: { label: 'CCTV + WLAN Kombi', note: '7 % Rabatt' },
      cctv: { label: 'Nur CCTV-Kameras', note: 'Tiandy Partner' },
      networking: { label: 'Nur WLAN & Netzwerk', note: 'Vollabdeckung' },
    },
    presetsLabel: 'Typische Objekte in Dahab:',
    presets: {
      villa_assalah: 'Villa in Assalah (6 Kameras + 5 Zimmer)',
      hotel_mashraba: 'Hotel in Mashraba (16 Kameras + 24 Zimmer)',
      cafe_lighthouse: 'Café am Lighthouse (8 Kameras + Terrasse)',
      shop_office: 'Geschäft / Büro (4 Kameras)',
    },
    propertyLabel: 'Objekttyp',
    properties: {
      villa: 'Villa / Haus',
      hotel: 'Hotel / Camp',
      cafe: 'Café / Restaurant',
      shop: 'Geschäft / Büro',
    },
    areaLabel: 'Gebiet in Dahab',
    areas: {
      mashraba: 'Mashraba',
      assalah: 'Assalah',
      lighthouse: 'Lighthouse / Promenade',
      lagoon: 'Lagoon / Masbat',
      other_sinai: 'Außerhalb Dahab (Südsinai)',
    },
    cctvSectionTitle: 'Videoüberwachung (Tiandy)',
    indoorCamerasLabel: 'Innenkameras',
    outdoorCamerasLabel: 'Außenkameras wetterfest (IP67)',
    cameraTierLabel: 'Kamera-Klasse',
    cameraTiers: {
      tiandy_2mp: { name: 'Tiandy 2MP Full HD', desc: 'Solide Basis für Shops & Häuser' },
      tiandy_4mp_color: { name: 'Tiandy 4MP ColorMaker', desc: 'Farb-Nachtsicht · Beliebteste Wahl' },
      tiandy_8mp_ai: { name: 'Tiandy 4K / 8MP AI Pro', desc: 'Höchste Schärfe für Hotels' },
    },
    recordingDaysLabel: 'Speicherdauer',
    daysUnit: 'Tage',
    netSectionTitle: 'WiFi-6-Netzwerk & Verkabelung',
    roomsLabel: 'Anzahl Zimmer / Räume',
    floorsLabel: 'Anzahl Etagen',
    outdoorZonesLabel: 'Außenbereiche (Garten / Pool / Strand)',
    networkTierLabel: 'Netzwerk-Stufe',
    networkTiers: {
      home_mesh: { name: 'WiFi 6 Mesh', desc: 'Für Villen und kleine Büros' },
      business_pro: { name: 'Omada / UniFi Pro', desc: 'Zentral verwaltetes Hotel-WLAN' },
      resort_dual_wan: { name: 'Resort Dual-WAN', desc: 'Zwei Internetleitungen + Gäste-VLAN' },
    },
    upsTitle: 'USV-Notstromschutz hinzufügen (UPS)',
    upsDesc: 'Hält Kameras und Router bei Stromschwankungen unterbrechungsfrei online.',
    receiptTitle: 'Geschätztes Angebot & Hardware',
    estimatedRangeLabel: 'Geschätzter Gesamtpreis inkl. Montage',
    fromWord: 'Ab',
    toWord: 'bis',
    freeInspectionNote: 'Inklusive kostenloser Vor-Ort-Begehung in Dahab',
    outsideDahabNote: 'Inklusive Anfahrtspauschale außerhalb von Dahab',
    breakdownTitle: 'Kostenaufschlüsselung',
    estimatedTimeLabel: 'Geschätzte Dauer',
    recommendedGearLabel: 'Berechnete Systemgröße',
    sendWhatsAppBtn: 'Angebot per WhatsApp senden',
    bookInspectionBtn: 'In Beratungsformular übernehmen',
    copyQuoteBtn: 'Kopieren',
    copiedBtn: 'Kopiert',
    resetBtn: 'Zurücksetzen',
    disclaimer:
      'Richtwerte in EGP. Der verbindliche Endpreis wird nach der kostenlosen Besichtigung vor Ort in Dahab bestätigt.',
  },
  fr: {
    eyebrow: 'Estimateur Interactif · Dahab & Sinaï du Sud',
    heading: 'Estimez instantanément votre système CCTV et réseau WiFi',
    subtitle:
      'Choisissez le nombre de caméras, chambres, étages et niveau d’équipement — l’outil dimensionne le NVR, le disque dur, les bornes WiFi 6 et votre budget estimatif.',
    modes: {
      bundle: { label: 'Pack CCTV + WiFi', note: '-7 % intégré' },
      cctv: { label: 'Caméras CCTV seules', note: 'Tiandy agréé' },
      networking: { label: 'Réseau & WiFi seul', note: 'Couverture totale' },
    },
    presetsLabel: 'Configurations rapides à Dahab :',
    presets: {
      villa_assalah: 'Villa à Assalah (6 caméras + 5 pièces)',
      hotel_mashraba: 'Hôtel à Mashraba (16 caméras + 24 ch.)',
      cafe_lighthouse: 'Café Lighthouse (8 caméras + terrasse)',
      shop_office: 'Boutique / Bureau (4 caméras)',
    },
    propertyLabel: 'Type de lieu',
    properties: {
      villa: 'Villa / Maison',
      hotel: 'Hôtel / Camp',
      cafe: 'Café / Restaurant',
      shop: 'Boutique / Bureau',
    },
    areaLabel: 'Quartier à Dahab',
    areas: {
      mashraba: 'Mashraba',
      assalah: 'Assalah',
      lighthouse: 'Lighthouse / Promenade',
      lagoon: 'Lagoon / Masbat',
      other_sinai: 'Hors Dahab (Sinaï du Sud)',
    },
    cctvSectionTitle: 'Configuration Vidéosurveillance (Tiandy)',
    indoorCamerasLabel: 'Caméras intérieures',
    outdoorCamerasLabel: 'Caméras extérieures étanches (IP67)',
    cameraTierLabel: 'Gamme de caméras',
    cameraTiers: {
      tiandy_2mp: { name: 'Tiandy 2MP Full HD', desc: 'Économique pour boutiques et maisons' },
      tiandy_4mp_color: { name: 'Tiandy 4MP ColorMaker', desc: 'Vision nocturne couleur · Favori Dahab' },
      tiandy_8mp_ai: { name: 'Tiandy 4K / 8MP AI Pro', desc: 'Ultra haute définition pour hôtels' },
    },
    recordingDaysLabel: 'Durée d’enregistrement',
    daysUnit: 'jours',
    netSectionTitle: 'Réseau WiFi 6 & Câblage',
    roomsLabel: 'Nombre de chambres / zones',
    floorsLabel: 'Nombre d’étages',
    outdoorZonesLabel: 'Zones extérieures (jardin / piscine / plage)',
    networkTierLabel: 'Niveau réseau',
    networkTiers: {
      home_mesh: { name: 'WiFi 6 Mesh', desc: 'Villas, appartements et petits bureaux' },
      business_pro: { name: 'Omada / UniFi Pro', desc: 'WiFi centralisé pour hôtels et cafés' },
      resort_dual_wan: { name: 'Resort Dual-WAN', desc: 'Double ligne internet + VLAN invités' },
    },
    upsTitle: 'Ajouter un onduleur de secours (UPS)',
    upsDesc: 'Protège les caméras et le routeur contre les coupures et variations de tension.',
    receiptTitle: 'Estimation & Matériel Dimensionné',
    estimatedRangeLabel: 'Fourchette estimative clé en main',
    fromWord: 'De',
    toWord: 'à',
    freeInspectionNote: 'Visite technique gratuite incluse à Dahab',
    outsideDahabNote: 'Frais de déplacement Sinaï du Sud inclus',
    breakdownTitle: 'Détail estimatif',
    estimatedTimeLabel: 'Durée estimée',
    recommendedGearLabel: 'Dimensionnement automatique',
    sendWhatsAppBtn: 'Envoyer sur WhatsApp',
    bookInspectionBtn: 'Pré-remplir le formulaire',
    copyQuoteBtn: 'Copier',
    copiedBtn: 'Copié',
    resetBtn: 'Réinitialiser',
    disclaimer:
      'Tarifs indicatifs en EGP. Le devis final exact est confirmé après visite technique gratuite à Dahab.',
  },
  ru: {
    eyebrow: 'Калькулятор стоимости · Дахаб и Южный Синай',
    heading: 'Рассчитайте стоимость камер видеонаблюдения и WiFi-сети',
    subtitle:
      'Укажите количество камер, комнат, этажей и класс оборудования — инструмент рассчитает NVR, диск, точки доступа WiFi 6 и ориентировочный бюджет в EGP.',
    modes: {
      bundle: { label: 'Камеры + WiFi', note: 'Скидка 7%' },
      cctv: { label: 'Только камеры', note: 'Tiandy' },
      networking: { label: 'Только WiFi-сеть', note: 'Полное покрытие' },
    },
    presetsLabel: 'Типовые объекты в Дахабе:',
    presets: {
      villa_assalah: 'Вилла в Ассале (6 камер + 5 комнат)',
      hotel_mashraba: 'Отель в Машрабе (16 камер + 24 номера)',
      cafe_lighthouse: 'Кафе на Лайтхаусе (8 камер + терраса)',
      shop_office: 'Магазин / Офис (4 камеры)',
    },
    propertyLabel: 'Тип объекта',
    properties: {
      villa: 'Вилла / Дом',
      hotel: 'Отель / Кемп',
      cafe: 'Кафе / Ресторан',
      shop: 'Магазин / Офис',
    },
    areaLabel: 'Район Дахаба',
    areas: {
      mashraba: 'Машраба',
      assalah: 'Ассала',
      lighthouse: 'Лайтхаус / Променад',
      lagoon: 'Лагуна / Масбат',
      other_sinai: 'За пределами Дахаба (Южный Синай)',
    },
    cctvSectionTitle: 'Настройка видеонаблюдения (Tiandy)',
    indoorCamerasLabel: 'Внутренние камеры',
    outdoorCamerasLabel: 'Уличные камеры с защитой IP67',
    cameraTierLabel: 'Класс и разрешение камер',
    cameraTiers: {
      tiandy_2mp: { name: 'Tiandy 2MP Full HD', desc: 'Оптимально для магазинов и дома' },
      tiandy_4mp_color: { name: 'Tiandy 4MP ColorMaker', desc: 'Цветное ночное видение · Хит Дахаба' },
      tiandy_8mp_ai: { name: 'Tiandy 4K / 8MP AI Pro', desc: 'Максимальная детализация для отелей' },
    },
    recordingDaysLabel: 'Срок хранения архива',
    daysUnit: 'дн.',
    netSectionTitle: 'Сеть WiFi 6 и кабельная инфраструктура',
    roomsLabel: 'Количество комнат / номеров',
    floorsLabel: 'Количество этажей',
    outdoorZonesLabel: 'Уличные зоны (сад / бассейн / пляж)',
    networkTierLabel: 'Уровень сети',
    networkTiers: {
      home_mesh: { name: 'WiFi 6 Mesh', desc: 'Для вилл, квартир и небольших офисов' },
      business_pro: { name: 'Omada / UniFi Pro', desc: 'Централизованный WiFi для отелей' },
      resort_dual_wan: { name: 'Resort Dual-WAN', desc: 'Резервирование 2 провайдеров + VLAN' },
    },
    upsTitle: 'Добавить защиту питания (UPS)',
    upsDesc: 'Сохраняет работу камер и WiFi при перебоях и скачках электричества.',
    receiptTitle: 'Предварительный расчёт и состав',
    estimatedRangeLabel: 'Ориентировочный бюджет «под ключ»',
    fromWord: 'От',
    toWord: 'до',
    freeInspectionNote: 'Включая бесплатный выезд и осмотр в Дахабе',
    outsideDahabNote: 'Включая выезд бригады за пределы Дахаба',
    breakdownTitle: 'Детализация расчёта',
    estimatedTimeLabel: 'Срок монтажа',
    recommendedGearLabel: 'Подобранные параметры',
    sendWhatsAppBtn: 'Отправить расчёт в WhatsApp',
    bookInspectionBtn: 'Перенести в форму заявки',
    copyQuoteBtn: 'Копировать',
    copiedBtn: 'Скопировано',
    resetBtn: 'Сбросить',
    disclaimer:
      'Ориентировочный расчёт в EGP. Точная смета подтверждается после бесплатного осмотра объекта в Дахабе.',
  },
  zh: {
    eyebrow: '交互式费用估算器 · 达哈卜与南西奈',
    heading: '即时估算监控摄像头与 WiFi 网络费用',
    subtitle:
      '选择摄像头数量、房间数、楼层和设备等级 — 系统将自动测算 NVR、监控硬盘、WiFi 6 AP 以及埃镑 (EGP) 预估范围。',
    modes: {
      bundle: { label: '监控 + WiFi 套餐', note: '立省 7%' },
      cctv: { label: '仅监控摄像头', note: 'Tiandy 官方授权' },
      networking: { label: '仅 WiFi 与网络', note: '全区域覆盖' },
    },
    presetsLabel: '达哈卜常见方案：',
    presets: {
      villa_assalah: '阿萨拉别墅（6个摄像头 + 5个房间）',
      hotel_mashraba: '马什拉巴酒店（16个摄像头 + 24间客房）',
      cafe_lighthouse: '灯塔咖啡馆（8个摄像头 + 露台）',
      shop_office: '商铺 / 办公室（4个摄像头）',
    },
    propertyLabel: '物业类型',
    properties: {
      villa: '别墅 / 住宅',
      hotel: '酒店 / 营地',
      cafe: '咖啡馆 / 餐厅',
      shop: '商铺 / 办公室',
    },
    areaLabel: '达哈卜区域',
    areas: {
      mashraba: '马什拉巴 (Mashraba)',
      assalah: '阿萨拉 (Assalah)',
      lighthouse: '灯塔 / 海滨步道 (Lighthouse)',
      lagoon: '泻湖 / 马斯巴特 (Lagoon)',
      other_sinai: '达哈卜以外（南西奈）',
    },
    cctvSectionTitle: '视频监控配置 (Tiandy)',
    indoorCamerasLabel: '室内摄像头（房间 / 大堂 / 走廊）',
    outdoorCamerasLabel: '室外防水摄像头（IP67 耐海风）',
    cameraTierLabel: '分辨率与夜视等级',
    cameraTiers: {
      tiandy_2mp: { name: 'Tiandy 2MP Full HD', desc: '适合商铺与家庭的高性价比之选' },
      tiandy_4mp_color: { name: 'Tiandy 4MP ColorMaker', desc: '全彩夜视 · 达哈卜热门首选' },
      tiandy_8mp_ai: { name: 'Tiandy 4K / 8MP AI Pro', desc: '酒店与出入口超清细节' },
    },
    recordingDaysLabel: '录像保存天数',
    daysUnit: '天',
    netSectionTitle: 'WiFi 6 与综合布线网络',
    roomsLabel: '房间 / 室内区域数量',
    floorsLabel: '楼层数',
    outdoorZonesLabel: '室外区域（花园 / 泳池 / 海滩）',
    networkTierLabel: '网络性能等级',
    networkTiers: {
      home_mesh: { name: 'WiFi 6 Mesh', desc: '适合别墅、公寓及小型办公室' },
      business_pro: { name: 'Omada / UniFi Pro', desc: '酒店级集中管理 WiFi' },
      resort_dual_wan: { name: 'Resort Dual-WAN', desc: '双线冗余容灾 + 访客 VLAN 隔离' },
    },
    upsTitle: '添加 UPS 不间断电源保护',
    upsDesc: '在停电或电压波动时持续保障录像机与 WiFi 在线运行。',
    receiptTitle: '预估报价与配置清单',
    estimatedRangeLabel: '全包参考价（供货 + 安装）',
    fromWord: '起',
    toWord: '至',
    freeInspectionNote: '含达哈卜免费上门技术勘测',
    outsideDahabNote: '含达哈卜以外工程团队上门差旅',
    breakdownTitle: '费用明细',
    estimatedTimeLabel: '预计施工周期',
    recommendedGearLabel: '自动匹配规格',
    sendWhatsAppBtn: '通过 WhatsApp 发送报价',
    bookInspectionBtn: '填入免费勘测表单',
    copyQuoteBtn: '复制摘要',
    copiedBtn: '已复制',
    resetBtn: '重置',
    disclaimer:
      '以上为埃镑 (EGP) 参考估算。精确最终报价将在达哈卜免费上门勘测后确认。',
  },
  ko: {
    eyebrow: '비용 계산기 · 다합 및 남시나이',
    heading: 'CCTV 및 WiFi 네트워크 예상 비용 즉시 확인',
    subtitle:
      '카메라 수, 객실 수, 층수, 장비 등급을 선택하면 NVR, 저장장치, WiFi 6 AP 및 EGP 예상 범위를 자동 계산합니다.',
    modes: {
      bundle: { label: 'CCTV + WiFi 패키지', note: '7% 할인' },
      cctv: { label: 'CCTV 카메라만', note: 'Tiandy 공식' },
      networking: { label: 'WiFi 및 네트워크만', note: '전체 커버리지' },
    },
    presetsLabel: '다합 추천 구성:',
    presets: {
      villa_assalah: '아살라 빌라 (카메라 6대 + 방 5개)',
      hotel_mashraba: '마슈라바 호텔 (카메라 16대 + 객실 24개)',
      cafe_lighthouse: '라이트하우스 카페 (카메라 8대 + 테라스)',
      shop_office: '매장 / 사무실 (카메라 4대)',
    },
    propertyLabel: '시설 유형',
    properties: {
      villa: '빌라 / 주택',
      hotel: '호텔 / 캠프',
      cafe: '카페 / 레스토랑',
      shop: '매장 / 사무실',
    },
    areaLabel: '다합 지역',
    areas: {
      mashraba: '마슈라바 (Mashraba)',
      assalah: '아살라 (Assalah)',
      lighthouse: '라이트하우스 / 해변 산책로',
      lagoon: '라군 / 마스바트 (Lagoon)',
      other_sinai: '다합 외곽 (남시나이)',
    },
    cctvSectionTitle: 'CCTV 영상보안 구성 (Tiandy)',
    indoorCamerasLabel: '실내 카메라 (객실 / 로비 / 복도)',
    outdoorCamerasLabel: '실외 방수 카메라 (IP67 해안용)',
    cameraTierLabel: '해상도 및 야간 감시 등급',
    cameraTiers: {
      tiandy_2mp: { name: 'Tiandy 2MP Full HD', desc: '매장 및 가정용 실속형' },
      tiandy_4mp_color: { name: 'Tiandy 4MP ColorMaker', desc: '풀컬러 야간 · 다합 인기 모델' },
      tiandy_8mp_ai: { name: 'Tiandy 4K / 8MP AI Pro', desc: '호텔 및 출입구 초고화질' },
    },
    recordingDaysLabel: '녹화 보존 기간',
    daysUnit: '일',
    netSectionTitle: 'WiFi 6 및 유선 네트워크',
    roomsLabel: '방 / 실내 구역 수',
    floorsLabel: '층수',
    outdoorZonesLabel: '실외 구역 (정원 / 수영장 / 해변)',
    networkTierLabel: '네트워크 성능 등급',
    networkTiers: {
      home_mesh: { name: 'WiFi 6 Mesh', desc: '빌라, 아파트, 소규모 사무실용' },
      business_pro: { name: 'Omada / UniFi Pro', desc: '호텔용 중앙 집중식 WiFi' },
      resort_dual_wan: { name: 'Resort Dual-WAN', desc: '이중 회선 장애 대비 + 게스트 VLAN' },
    },
    upsTitle: 'UPS 비상 전원 보호 추가',
    upsDesc: '정전이나 전압 변동 시에도 NVR 녹화와 WiFi 연결을 유지합니다.',
    receiptTitle: '예상 견적 및 구성품',
    estimatedRangeLabel: '턴키 예상 금액 (장비 + 설치)',
    fromWord: '최소',
    toWord: '~',
    freeInspectionNote: '다합 지역 무료 현장 방문 점검 포함',
    outsideDahabNote: '다합 외 지역 엔지니어 출장 포함',
    breakdownTitle: '항목별 예상 내역',
    estimatedTimeLabel: '예상 설치 기간',
    recommendedGearLabel: '자동 산정 사양',
    sendWhatsAppBtn: 'WhatsApp으로 견적 보내기',
    bookInspectionBtn: '무료 점검 신청서에 채우기',
    copyQuoteBtn: '요약 복사',
    copiedBtn: '복사됨',
    resetBtn: '초기화',
    disclaimer:
      '표시된 금액은 EGP 기준 참고 예상치입니다. 정확한 최종 견적은 다합 무료 현장 점검 후 확정됩니다.',
  },
  ja: {
    eyebrow: '費用見積もりツール · ダハブ & 南シナイ',
    heading: '防犯カメラ・WiFiネットワークの概算費用をすぐ計算',
    subtitle:
      'カメラ台数、部屋数、階数、グレードを選ぶだけで、NVR容量・録画HDD・WiFi 6 AP数とEGPの目安金額を算出します。',
    modes: {
      bundle: { label: 'カメラ + WiFi セット', note: '7%割引' },
      cctv: { label: '防犯カメラのみ', note: 'Tiandy正規' },
      networking: { label: 'WiFi・ネットワークのみ', note: '全域カバー' },
    },
    presetsLabel: 'ダハブ定番プラン:',
    presets: {
      villa_assalah: 'アサラのヴィラ（カメラ6台 + 5部屋）',
      hotel_mashraba: 'マシュラバのホテル（カメラ16台 + 24室）',
      cafe_lighthouse: 'ライトハウスのカフェ（カメラ8台 + テラス）',
      shop_office: '店舗 / オフィス（カメラ4台）',
    },
    propertyLabel: '施設タイプ',
    properties: {
      villa: 'ヴィラ / 住宅',
      hotel: 'ホテル / キャンプ',
      cafe: 'カフェ / レストラン',
      shop: '店舗 / オフィス',
    },
    areaLabel: 'ダハブのエリア',
    areas: {
      mashraba: 'マシュラバ (Mashraba)',
      assalah: 'アサラ (Assalah)',
      lighthouse: 'ライトハウス / 海沿い遊歩道',
      lagoon: 'ラグーン / マスバト (Lagoon)',
      other_sinai: 'ダハブ郊外（南シナイ）',
    },
    cctvSectionTitle: '防犯カメラ構成 (Tiandy)',
    indoorCamerasLabel: '屋内カメラ（部屋 / ロビー / 廊下）',
    outdoorCamerasLabel: '屋外防水カメラ（IP67 耐塩仕様）',
    cameraTierLabel: '解像度・ナイトビジョングレード',
    cameraTiers: {
      tiandy_2mp: { name: 'Tiandy 2MP Full HD', desc: '店舗・自宅向けの高コスパモデル' },
      tiandy_4mp_color: { name: 'Tiandy 4MP ColorMaker', desc: 'フルカラー暗視 · ダハブ一番人気' },
      tiandy_8mp_ai: { name: 'Tiandy 4K / 8MP AI Pro', desc: 'ホテル・エントランス向け超高精細' },
    },
    recordingDaysLabel: '録画保存期間',
    daysUnit: '日',
    netSectionTitle: 'WiFi 6 & 配線ネットワーク',
    roomsLabel: '部屋 / 屋内ゾーン数',
    floorsLabel: '階数',
    outdoorZonesLabel: '屋外ゾーン（庭 / プール / ビーチ）',
    networkTierLabel: 'ネットワークグレード',
    networkTiers: {
      home_mesh: { name: 'WiFi 6 Mesh', desc: 'ヴィラ・アパート・小規模オフィス向け' },
      business_pro: { name: 'Omada / UniFi Pro', desc: 'ホテル向け集中管理WiFi' },
      resort_dual_wan: { name: 'Resort Dual-WAN', desc: '回線二重化 + ゲストVLAN分離' },
    },
    upsTitle: 'UPS 無停電電源保護を追加',
    upsDesc: '停電や電圧変動時もNVR録画とWiFiを途切れず維持します。',
    receiptTitle: '概算お見積りと推奨構成',
    estimatedRangeLabel: '導入概算レンジ（機器 + 施工）',
    fromWord: '目安',
    toWord: '〜',
    freeInspectionNote: 'ダハブ市内の無料現地調査を含む',
    outsideDahabNote: 'ダハブ市外への出張費を含む',
    breakdownTitle: '概算内訳',
    estimatedTimeLabel: '標準工期',
    recommendedGearLabel: '自動算出スペック',
    sendWhatsAppBtn: 'WhatsAppで見積もりを送る',
    bookInspectionBtn: '無料調査フォームに入力',
    copyQuoteBtn: '概要をコピー',
    copiedBtn: 'コピーしました',
    resetBtn: 'リセット',
    disclaimer:
      '金額はEGPの概算目安です。正確な最終見積もりはダハブでの無料現地調査後にご提示します。',
  },
};

function StepperSlider({
  id,
  label,
  value,
  min,
  max,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className="text-sm font-semibold text-slate-900 dark:text-slate-100"
        >
          {label}
        </label>
        <div className="inline-flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onChange(Math.max(min, value - 1))}
            disabled={value <= min}
            aria-label={`- ${label}`}
            data-testid={`${id}-dec`}
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-[#0052cc] disabled:opacity-40 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <span
            dir="ltr"
            data-testid={`${id}-value`}
            className="min-w-[2.5rem] text-center text-sm font-extrabold tabular-nums text-slate-950 dark:text-white"
          >
            {value}
          </span>
          <button
            type="button"
            onClick={() => onChange(Math.min(max, value + 1))}
            disabled={value >= max}
            aria-label={`+ ${label}`}
            data-testid={`${id}-inc`}
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-[#0052cc] disabled:opacity-40 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-lg bg-slate-200 dark:bg-slate-800 accent-[#0052cc] cursor-pointer"
      />
    </div>
  );
}

const PROPERTY_ICONS: Record<PropertyTypeId, typeof Home> = {
  villa: Home,
  hotel: Building2,
  cafe: Coffee,
  shop: Store,
};

export function CostEstimatorSection({
  locale,
  config = DEFAULT_ESTIMATOR_CONFIG,
  onBookWithEstimate,
}: CostEstimatorSectionProps) {
  const [input, setInput] = useState<EstimatorInput>(() => ({
    ...config.defaults,
  }));
  const [activePresetId, setActivePresetId] = useState<string | null>(
    config.presets[0]?.id ?? null,
  );
  const [copied, setCopied] = useState(false);
  const userTouchedRef = useRef(false);

  const enabledModes = useMemo(() => getEnabledEstimatorModes(config), [config]);

  // Keep user state valid if admin config loads asynchronously or changes limits/modes
  useEffect(() => {
    setInput((prev) => {
      if (!userTouchedRef.current) {
        return { ...config.defaults };
      }
      const nextMode = enabledModes.includes(prev.mode)
        ? prev.mode
        : enabledModes[0];
      return {
        ...prev,
        mode: nextMode,
        indoorCameras: Math.min(prev.indoorCameras, config.limits.maxIndoorCameras),
        outdoorCameras: Math.min(
          prev.outdoorCameras,
          config.limits.maxOutdoorCameras,
        ),
        roomsCount: Math.min(prev.roomsCount, config.limits.maxRooms),
        floorsCount: Math.min(prev.floorsCount, config.limits.maxFloors),
        outdoorZones: Math.min(prev.outdoorZones, config.limits.maxOutdoorZones),
        includeUps: config.enabledFeatures.allowUps ? prev.includeUps : false,
      };
    });
  }, [config, enabledModes]);

  const ui = ESTIMATOR_COPY[locale];
  const isRtl = locale === 'ar';

  const effectiveEyebrow =
    isRtl && config.copyOverrides.eyebrowAr
      ? config.copyOverrides.eyebrowAr
      : ui.eyebrow;
  const effectiveHeading =
    isRtl && config.copyOverrides.headingAr
      ? config.copyOverrides.headingAr
      : ui.heading;
  const effectiveSubtitle =
    isRtl && config.copyOverrides.subtitleAr
      ? config.copyOverrides.subtitleAr
      : ui.subtitle;
  const effectiveFreeNote =
    isRtl && config.copyOverrides.freeInspectionNoteAr
      ? config.copyOverrides.freeInspectionNoteAr
      : ui.freeInspectionNote;
  const effectiveOutsideNote =
    isRtl && config.copyOverrides.outsideDahabNoteAr
      ? config.copyOverrides.outsideDahabNoteAr
      : ui.outsideDahabNote;
  const effectiveDisclaimer =
    isRtl && config.copyOverrides.disclaimerAr
      ? config.copyOverrides.disclaimerAr
      : ui.disclaimer;

  const result = useMemo(
    () => calculateSystemEstimate(input, locale, config),
    [input, locale, config],
  );

  const whatsappMessage = useMemo(
    () => formatEstimatorWhatsAppMessage(input, result, locale, config),
    [input, result, locale, config],
  );

  const whatsappTarget =
    config.pricingRules.whatsappNumber || CONTACT_PHONES[0].international;

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(whatsappTarget, whatsappMessage),
    [whatsappTarget, whatsappMessage],
  );

  const updateInput = <K extends keyof EstimatorInput>(
    key: K,
    value: EstimatorInput[K],
  ) => {
    userTouchedRef.current = true;
    setActivePresetId(null);
    setInput((prev) => {
      const next = { ...prev, [key]: value };
      // Prevent 0 total cameras when CCTV is active
      if (
        (next.mode === 'cctv' || next.mode === 'bundle') &&
        next.indoorCameras + next.outdoorCameras === 0
      ) {
        if (key === 'indoorCameras') next.outdoorCameras = 1;
        else next.indoorCameras = 1;
      }
      return next;
    });
  };

  const applyPreset = (presetId: string) => {
    const found = config.presets.find((p) => p.id === presetId);
    if (!found) return;
    userTouchedRef.current = true;
    setActivePresetId(presetId);
    setInput({ ...found.input });
  };

  const resetToDefault = () => {
    userTouchedRef.current = false;
    setActivePresetId(config.presets[0]?.id ?? null);
    setInput({ ...config.defaults });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard unavailable in restricted iframe
    }
  };

  const handleBookForm = () => {
    const targetService = input.mode === 'networking' ? 'networking' : 'cctv';
    onBookWithEstimate(targetService, whatsappMessage);
  };

  const showCctv = input.mode === 'cctv' || input.mode === 'bundle';
  const showNet = input.mode === 'networking' || input.mode === 'bundle';
  const isExactPrice = result.minTotalEgp === result.maxTotalEgp;

  const bundleModeNote =
    config.pricingRules.bundleDiscountPercent > 0
      ? isRtl
        ? `خصم تكامل ${config.pricingRules.bundleDiscountPercent}%`
        : locale === 'de'
          ? `${config.pricingRules.bundleDiscountPercent} % Rabatt`
          : locale === 'fr'
            ? `-${config.pricingRules.bundleDiscountPercent} % intégré`
            : locale === 'ru'
              ? `Скидка ${config.pricingRules.bundleDiscountPercent}%`
              : locale === 'zh'
                ? `立省 ${config.pricingRules.bundleDiscountPercent}%`
                : locale === 'ko'
                  ? `${config.pricingRules.bundleDiscountPercent}% 할인`
                  : locale === 'ja'
                    ? `${config.pricingRules.bundleDiscountPercent}%割引`
                    : `Save ${config.pricingRules.bundleDiscountPercent}%`
      : ui.modes.bundle.note;

  return (
    <section
      id="estimator"
      data-testid="cost-estimator-section"
      className="scroll-mt-20 py-14 sm:py-18 lg:py-24 tech-bg-surface border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              {effectiveEyebrow}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight text-balance">
              {effectiveHeading}
            </h2>
            <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {effectiveSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={resetToDefault}
            className="self-start lg:self-auto inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{ui.resetBtn}</span>
          </button>
        </ScrollReveal>

        <AnimatedHairline
          isRtl={isRtl}
          className="h-px w-full bg-gradient-to-r from-[#0052cc]/30 via-slate-200 dark:via-slate-800 to-transparent mb-8"
        />

        {/* Quick Dahab Presets Bar */}
        {config.enabledFeatures.showPresets && config.presets.length > 0 && (
          <div className="mb-7 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 me-1">
              {ui.presetsLabel}
            </span>
            {config.presets.map((preset) => {
              const isSelected = activePresetId === preset.id;
              const presetLabel = isRtl
                ? preset.labelAr
                : ui.presets[preset.id] || preset.labelEn || preset.labelAr;
              return (
                <button
                  key={preset.id}
                  type="button"
                  data-testid={`estimator-preset-${preset.id}`}
                  onClick={() => applyPreset(preset.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#0052cc] text-white border-[#0052cc]'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#0052cc]/60'
                  }`}
                >
                  {presetLabel}
                </button>
              );
            })}
          </div>
        )}

        {/* Asymmetric 12-Column Configurator + Sticky Quote Receipt */}
        <StaggerContainer
          staggerDelay={0.07}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start"
        >
          {/* Configurator Column */}
          <SpotlightCard
            as="div"
            enableTilt={false}
            className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-7"
          >
            {/* System Mode Segmented Switcher */}
            {enabledModes.length > 1 && (
              <div
                role="tablist"
                aria-label={effectiveHeading}
                className={`grid grid-cols-1 gap-2 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 ${
                  enabledModes.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                }`}
              >
                {(
                  [
                    { id: 'bundle', icon: Layers },
                    { id: 'cctv', icon: Camera },
                    { id: 'networking', icon: Wifi },
                  ] as const
                )
                  .filter(({ id }) => enabledModes.includes(id))
                  .map(({ id, icon: Icon }) => {
                    const active = input.mode === id;
                    const noteText =
                      id === 'bundle' ? bundleModeNote : ui.modes[id].note;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        data-testid={`estimator-mode-${id}`}
                        onClick={() => updateInput('mode', id)}
                        className={`flex items-center justify-center sm:justify-start gap-2.5 px-3.5 py-2.5 rounded-lg text-start transition-all cursor-pointer ${
                          active
                            ? 'bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs border border-slate-200/80 dark:border-slate-700'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white border border-transparent'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[#0052cc] dark:text-blue-400' : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span className="min-w-0">
                          <span className="block text-xs sm:text-sm font-bold leading-tight truncate">
                            {ui.modes[id].label}
                          </span>
                          <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {noteText}
                          </span>
                        </span>
                      </button>
                    );
                  })}
              </div>
            )}

            {/* Property Type & Dahab Area */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
              <div className="sm:col-span-7 space-y-2.5">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {ui.propertyLabel}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(['villa', 'hotel', 'cafe', 'shop'] as PropertyTypeId[]).map(
                    (propId) => {
                      const Icon = PROPERTY_ICONS[propId];
                      const active = input.propertyType === propId;
                      return (
                        <button
                          key={propId}
                          type="button"
                          data-testid={`estimator-prop-${propId}`}
                          onClick={() => updateInput('propertyType', propId)}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0052cc] bg-blue-50/70 dark:bg-blue-950/40 text-slate-950 dark:text-white'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              active
                                ? 'text-[#0052cc] dark:text-blue-400'
                                : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{ui.properties[propId]}</span>
                        </button>
                      );
                    },
                  )}
                </div>
              </div>

              <div className="sm:col-span-5 space-y-2.5">
                <label
                  htmlFor="estimator-dahab-area"
                  className="block text-xs font-bold text-slate-500 dark:text-slate-400"
                >
                  {ui.areaLabel}
                </label>
                <select
                  id="estimator-dahab-area"
                  data-testid="estimator-area-select"
                  value={input.dahabArea}
                  onChange={(e) =>
                    updateInput('dahabArea', e.target.value as DahabAreaId)
                  }
                  className="w-full h-[44px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
                >
                  {(Object.keys(ui.areas) as DahabAreaId[]).map((areaKey) => (
                    <option key={areaKey} value={areaKey}>
                      {ui.areas[areaKey]}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {result.specs.freeInspectionInsideDahab
                    ? effectiveFreeNote
                    : effectiveOutsideNote}
                </p>
              </div>
            </div>

            {/* CCTV Configuration Block */}
            {showCctv && (
              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-950 dark:text-white flex items-center gap-2">
                    <Camera
                      className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{ui.cctvSectionTitle}</span>
                  </h3>
                  <span
                    dir="ltr"
                    className="text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400"
                  >
                    {result.specs.totalCameras} CAM · NVR {result.specs.nvrChannels}CH
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <StepperSlider
                    id="estimator-indoor-cams"
                    label={ui.indoorCamerasLabel}
                    value={input.indoorCameras}
                    min={0}
                    max={config.limits.maxIndoorCameras}
                    onChange={(v) => updateInput('indoorCameras', v)}
                  />
                  <StepperSlider
                    id="estimator-outdoor-cams"
                    label={ui.outdoorCamerasLabel}
                    value={input.outdoorCameras}
                    min={0}
                    max={config.limits.maxOutdoorCameras}
                    onChange={(v) => updateInput('outdoorCameras', v)}
                  />
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {ui.cameraTierLabel}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        'tiandy_2mp',
                        'tiandy_4mp_color',
                        'tiandy_8mp_ai',
                      ] as CameraTierId[]
                    ).map((tier) => {
                      const active = input.cameraTier === tier;
                      const tierTitle = isRtl
                        ? config.cameraTiers[tier].nameAr
                        : ui.cameraTiers[tier].name;
                      const tierDesc = isRtl
                        ? config.cameraTiers[tier].descAr
                        : ui.cameraTiers[tier].desc;
                      return (
                        <button
                          key={tier}
                          type="button"
                          data-testid={`estimator-cam-tier-${tier}`}
                          onClick={() => updateInput('cameraTier', tier)}
                          className={`text-start p-3 rounded-xl border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0052cc] bg-blue-50/70 dark:bg-blue-950/40'
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <span className="block text-xs sm:text-sm font-bold text-slate-950 dark:text-white">
                            <bdi>{tierTitle}</bdi>
                          </span>
                          <span className="block text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                            {tierDesc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {ui.recordingDaysLabel}
                  </span>
                  <div className="inline-flex items-center gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                    {([15, 30, 60] as RecordingDays[]).map((days) => {
                      const active = input.recordingDays === days;
                      return (
                        <button
                          key={days}
                          type="button"
                          data-testid={`estimator-days-${days}`}
                          onClick={() => updateInput('recordingDays', days)}
                          className={`px-3 py-1.5 rounded-md text-xs font-bold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-white dark:bg-slate-800 text-[#0052cc] dark:text-blue-400 shadow-xs'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                          }`}
                        >
                          {days} {ui.daysUnit}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Networking & WiFi Configuration Block */}
            {showNet && (
              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-950 dark:text-white flex items-center gap-2">
                    <Wifi
                      className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{ui.netSectionTitle}</span>
                  </h3>
                  <span
                    dir="ltr"
                    className="text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400"
                  >
                    {result.specs.indoorAps + result.specs.outdoorAps} APs ·{' '}
                    {input.roomsCount} RM
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <StepperSlider
                      id="estimator-rooms"
                      label={ui.roomsLabel}
                      value={input.roomsCount}
                      min={1}
                      max={config.limits.maxRooms}
                      onChange={(v) => updateInput('roomsCount', v)}
                    />
                  </div>
                  <StepperSlider
                    id="estimator-floors"
                    label={ui.floorsLabel}
                    value={input.floorsCount}
                    min={1}
                    max={config.limits.maxFloors}
                    onChange={(v) => updateInput('floorsCount', v)}
                  />
                  <StepperSlider
                    id="estimator-outdoor-zones"
                    label={ui.outdoorZonesLabel}
                    value={input.outdoorZones}
                    min={0}
                    max={config.limits.maxOutdoorZones}
                    onChange={(v) => updateInput('outdoorZones', v)}
                  />
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {ui.networkTierLabel}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        'home_mesh',
                        'business_pro',
                        'resort_dual_wan',
                      ] as NetworkTierId[]
                    ).map((tier) => {
                      const active = input.networkTier === tier;
                      const tierTitle = isRtl
                        ? config.networkTiers[tier].nameAr
                        : ui.networkTiers[tier].name;
                      const tierDesc = isRtl
                        ? config.networkTiers[tier].descAr
                        : ui.networkTiers[tier].desc;
                      return (
                        <button
                          key={tier}
                          type="button"
                          data-testid={`estimator-net-tier-${tier}`}
                          onClick={() => updateInput('networkTier', tier)}
                          className={`text-start p-3 rounded-xl border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0052cc] bg-blue-50/70 dark:bg-blue-950/40'
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <span className="block text-xs sm:text-sm font-bold text-slate-950 dark:text-white">
                            <bdi>{tierTitle}</bdi>
                          </span>
                          <span className="block text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                            {tierDesc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Optional UPS Backup Toggle */}
            {config.enabledFeatures.allowUps && (
              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800">
                <button
                  type="button"
                  role="switch"
                  aria-checked={input.includeUps}
                  data-testid="estimator-ups-toggle"
                  onClick={() => updateInput('includeUps', !input.includeUps)}
                  className="w-full flex items-center justify-between gap-4 text-start cursor-pointer group"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <BatteryCharging
                      className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${
                        input.includeUps
                          ? 'text-[#0052cc] dark:text-blue-400'
                          : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-950 dark:text-white">
                        {ui.upsTitle}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {ui.upsDesc}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
                      input.includeUps
                        ? 'bg-[#0052cc]'
                        : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform mt-0.5 ${
                        input.includeUps
                          ? isRtl
                            ? '-translate-x-5.5'
                            : 'translate-x-5.5'
                          : isRtl
                            ? '-translate-x-0.5'
                            : 'translate-x-0.5'
                      }`}
                    />
                  </span>
                </button>
              </div>
            )}
          </SpotlightCard>

          {/* Sticky Live Quote & Hardware Summary Column */}
          <SpotlightCard
            as="div"
            enableTilt={false}
            className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-6"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#0052cc] dark:text-blue-400">
                {ui.receiptTitle}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {ui.estimatedRangeLabel}
              </p>
              <div
                data-testid="estimator-price-range"
                className="pt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1"
              >
                {isExactPrice ? (
                  <span className="text-3xl sm:text-4xl font-extrabold tabular-nums text-[#0052cc] dark:text-blue-400 tracking-tight">
                    {formatEgp(result.estimatedTotalEgp, locale, config)}
                  </span>
                ) : (
                  <>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {ui.fromWord}
                    </span>
                    <span className="text-2xl sm:text-3xl font-extrabold tabular-nums text-slate-950 dark:text-white tracking-tight">
                      {formatEgp(result.minTotalEgp, locale, config)}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {ui.toWord}
                    </span>
                    <span className="text-xl sm:text-2xl font-extrabold tabular-nums text-[#0052cc] dark:text-blue-400 tracking-tight">
                      {formatEgp(result.maxTotalEgp, locale, config)}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Auto-Sized Hardware Summary Strip (Clean unboxed typography) */}
            <div className="py-3.5 border-y border-slate-200/80 dark:border-slate-800 space-y-1.5">
              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {ui.recommendedGearLabel}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed tabular-nums flex flex-wrap items-center gap-x-2 gap-y-1">
                {result.specs.totalCameras > 0 && (
                  <>
                    <bdi dir="ltr">
                      {result.specs.totalCameras} CAM · NVR {result.specs.nvrChannels}CH · HDD{' '}
                      {result.specs.storageTb}TB
                    </bdi>
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                  </>
                )}
                {result.specs.indoorAps + result.specs.outdoorAps > 0 && (
                  <>
                    <bdi dir="ltr">
                      {result.specs.indoorAps + result.specs.outdoorAps} WiFi 6 AP
                    </bdi>
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                  </>
                )}
                <bdi dir="ltr">PoE {result.specs.poeSwitchPorts}P</bdi>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span>
                  {ui.estimatedTimeLabel}: {result.specs.estimatedDaysRange}
                </span>
              </p>
            </div>

            {/* Itemized Breakdown */}
            {config.enabledFeatures.showBreakdown && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {ui.breakdownTitle}
                </h3>
                <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {result.lineItems.map((item) => {
                    const isDiscount = item.amountEgp < 0;
                    return (
                      <li
                        key={item.id}
                        className="py-2.5 flex items-start justify-between gap-3 text-xs sm:text-sm"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <p
                            className={`font-semibold leading-snug ${
                              isDiscount
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {item.label}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                            {item.spec}
                          </p>
                        </div>
                        <span
                          className={`font-bold tabular-nums whitespace-nowrap shrink-0 ${
                            isDiscount
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {isDiscount
                            ? `-${formatEgp(Math.abs(item.amountEgp), locale, config)}`
                            : formatEgp(item.amountEgp, locale, config)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Action Buttons */}
            {(config.enabledFeatures.showWhatsAppCta ||
              config.enabledFeatures.showBookingCta ||
              config.enabledFeatures.showCopyBtn) && (
              <div className="space-y-2.5 pt-2">
                {config.enabledFeatures.showWhatsAppCta && (
                  <MagneticWrap className="w-full">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="estimator-whatsapp-cta"
                      className="cta-sheen w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 shadow-md shadow-emerald-700/15 transition-all whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{ui.sendWhatsAppBtn}</span>
                    </a>
                  </MagneticWrap>
                )}

                {(config.enabledFeatures.showBookingCta ||
                  config.enabledFeatures.showCopyBtn) && (
                  <div
                    className={`grid grid-cols-1 gap-2 ${
                      config.enabledFeatures.showBookingCta &&
                      config.enabledFeatures.showCopyBtn
                        ? 'sm:grid-cols-2'
                        : ''
                    }`}
                  >
                    {config.enabledFeatures.showBookingCta && (
                      <button
                        type="button"
                        onClick={handleBookForm}
                        data-testid="estimator-book-form-btn"
                        className="cta-sheen inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{ui.bookInspectionBtn}</span>
                      </button>
                    )}

                    {config.enabledFeatures.showCopyBtn && (
                      <button
                        type="button"
                        onClick={() => void handleCopy()}
                        data-testid="estimator-copy-btn"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check
                              className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{ui.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{ui.copyQuoteBtn}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-1 border-t border-slate-100 dark:border-slate-800/80">
              {effectiveDisclaimer}
            </p>
          </SpotlightCard>
        </StaggerContainer>
      </div>
    </section>
  );
}
