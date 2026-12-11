import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FolderKanban,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  QrCode,
  Share2,
  Sun,
  UserPlus,
} from 'lucide-react';
import { COMPUMOB_MAPS_PROFILE } from '../data/googleReviews';
import { BRAND_ASSETS } from '../data/services';
import { SUPPORTED_LOCALES, type Locale } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import {
  generatePrintableQrCardDataUrl,
  generateQrDataUrl,
  generateQrSvgString,
  triggerBlobDownload,
  triggerDataUrlDownload,
} from '../utils/qrExport';
import {
  buildSocialHubShareUrl,
  buildVCardString,
  DEFAULT_SOCIAL_HUB_CONFIG,
  isValidSocialUrl,
  type SocialHubConfig,
  type SocialHubLink,
  type SocialHubPhone,
} from '../utils/socialHub';
import {
  SOCIAL_PLATFORM_META,
  SocialPlatformIcon,
} from './SocialPlatformIcon';

interface SocialQrHubPageProps {
  config: SocialHubConfig;
  locale: Locale;
  isDark: boolean;
  onToggleTheme: () => void;
  onChangeLocale: (locale: Locale) => void;
  onNavigateHome: (sectionId?: string) => void;
  onOpenProjects: () => void;
}

interface SocialHubUiStrings {
  mainSite: string;
  contactHubBadge: string;
  languageLabel: string;
  lightMode: string;
  darkMode: string;
  shareHubAria: string;
  locationBadge: string;
  sinceBadge: string;
  vcardSaved: string;
  saveContactBtn: string;
  linkCopied: string;
  copyLinkBtn: string;
  qrJumpBtn: string;
  directPhonesHeading: string;
  linesUnit: string;
  callBtn: string;
  whatsappBtn: string;
  copyNumberAria: string;
  socialsHeading: string;
  channelsUnit: string;
  emptySocials: string;
  emailLabel: string;
  quickLinksAria: string;
  fullWebsiteBtn: string;
  costEstimatorBtn: string;
  ourPortfolioBtn: string;
  qrHeading: string;
  qrSubheading: string;
  qrImageAlt: (brandName: string) => string;
  qrScanHint: string;
  preparingCard: string;
  downloadPrintCard: string;
  downloadPng: string;
  downloadSvg: string;
  copyUrlAria: string;
  copiedShort: string;
  copyShort: string;
  branchAddressLabel: string;
  workingHoursLabel: string;
  openMapsBtn: string;
  defaultTagline: string;
  defaultBio: string;
  defaultAddress: string;
  defaultHours: string;
  defaultWhatsappPrefill: string;
  defaultPhoneLabels: Record<string, string>;
  defaultSocialTitles: Record<string, string>;
}

const SOCIAL_HUB_UI: Record<Locale, SocialHubUiStrings> = {
  ar: {
    mainSite: 'الموقع الرئيسي',
    contactHubBadge: 'بطاقة التواصل',
    languageLabel: 'اختيار اللغة',
    lightMode: 'الوضع الفاتح',
    darkMode: 'الوضع الداكن',
    shareHubAria: 'مشاركة رابط البطاقة',
    locationBadge: 'دهب، جنوب سيناء',
    sinceBadge: 'منذ 2006',
    vcardSaved: 'تم تنزيل جهة الاتصال (.vcf)',
    saveContactBtn: 'حفظ أرقامنا في هاتفك',
    linkCopied: 'تم نسخ الرابط',
    copyLinkBtn: 'نسخ الرابط',
    qrJumpBtn: 'كود QR',
    directPhonesHeading: 'أرقام التواصل المباشر والواتساب',
    linesUnit: 'أرقام',
    callBtn: 'اتصال',
    whatsappBtn: 'واتساب',
    copyNumberAria: 'نسخ الرقم',
    socialsHeading: 'صفحاتنا على السوشيال ميديا',
    channelsUnit: 'قنوات',
    emptySocials: 'يمكنك إضافة وتعديل روابط السوشيال ميديا من لوحة التحكم.',
    emailLabel: 'البريد الإلكتروني',
    quickLinksAria: 'روابط سريعة للموقع',
    fullWebsiteBtn: 'الموقع الرئيسي',
    costEstimatorBtn: 'حاسبة التكلفة',
    ourPortfolioBtn: 'معرض أعمالنا',
    qrHeading: 'كود QR لهذه الصفحة',
    qrSubheading: 'جاهز للمسح الفوري والطباعة على الكروت واللافتات',
    qrImageAlt: (brandName) => `رمز QR للتواصل مع ${brandName}`,
    qrScanHint: 'وجّه كاميرا الهاتف لفتح جميع الأرقام والسوشيال',
    preparingCard: 'جاري تجهيز البطاقة...',
    downloadPrintCard: 'تحميل بطاقة QR جاهزة للطباعة (PNG)',
    downloadPng: 'كود PNG عالي الدقة',
    downloadSvg: 'ملف SVG للطباعة',
    copyUrlAria: 'نسخ الرابط',
    copiedShort: 'تم النسخ',
    copyShort: 'نسخ',
    branchAddressLabel: 'عنوان المقر',
    workingHoursLabel: 'ساعات العمل',
    openMapsBtn: 'افتح الاتجاهات على Google Maps',
    defaultTagline: DEFAULT_SOCIAL_HUB_CONFIG.taglineAr,
    defaultBio: DEFAULT_SOCIAL_HUB_CONFIG.bioAr,
    defaultAddress: DEFAULT_SOCIAL_HUB_CONFIG.addressAr,
    defaultHours: DEFAULT_SOCIAL_HUB_CONFIG.hoursAr,
    defaultWhatsappPrefill: DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillAr,
    defaultPhoneLabels: {
      'phone-1': 'الخط الأول — استشارات ومعاينات',
      'phone-2': 'الخط الثاني — الدعم الفني والطلبات',
    },
    defaultSocialTitles: {
      'social-facebook': 'صفحة فيسبوك الرسمية',
      'social-instagram': 'إنستجرام',
      'social-tiktok': 'تيك توك',
      'social-maps': 'موقعنا وتقييماتنا على Google Maps',
    },
  },
  en: {
    mainSite: 'Main Site',
    contactHubBadge: 'Contact Hub',
    languageLabel: 'Select language',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    shareHubAria: 'Share contact hub link',
    locationBadge: 'Dahab, South Sinai',
    sinceBadge: 'Since 2006',
    vcardSaved: 'Contact Downloaded (.vcf)',
    saveContactBtn: 'Save Contact to Phone',
    linkCopied: 'Link Copied',
    copyLinkBtn: 'Copy Link',
    qrJumpBtn: 'QR Code',
    directPhonesHeading: 'Direct Call & WhatsApp',
    linesUnit: 'lines',
    callBtn: 'Call',
    whatsappBtn: 'WhatsApp',
    copyNumberAria: 'Copy number',
    socialsHeading: 'Social Media & Official Links',
    channelsUnit: 'channels',
    emptySocials: 'Add or update social links from the Admin Dashboard.',
    emailLabel: 'Email',
    quickLinksAria: 'Quick Website Links',
    fullWebsiteBtn: 'Full Website',
    costEstimatorBtn: 'Cost Estimator',
    ourPortfolioBtn: 'Our Portfolio',
    qrHeading: 'QR Code for This Page',
    qrSubheading: 'Ready to scan or print on business cards & flyers',
    qrImageAlt: (brandName) => `QR Code for ${brandName}`,
    qrScanHint: 'Point any phone camera to open all contacts',
    preparingCard: 'Preparing Card...',
    downloadPrintCard: 'Download Print-Ready QR Card (PNG)',
    downloadPng: 'HD QR PNG',
    downloadSvg: 'Vector SVG',
    copyUrlAria: 'Copy URL',
    copiedShort: 'Copied',
    copyShort: 'Copy',
    branchAddressLabel: 'Branch Address',
    workingHoursLabel: 'Working Hours',
    openMapsBtn: 'Open Directions on Google Maps',
    defaultTagline: DEFAULT_SOCIAL_HUB_CONFIG.taglineEn,
    defaultBio: DEFAULT_SOCIAL_HUB_CONFIG.bioEn,
    defaultAddress: DEFAULT_SOCIAL_HUB_CONFIG.addressEn,
    defaultHours: DEFAULT_SOCIAL_HUB_CONFIG.hoursEn,
    defaultWhatsappPrefill: DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillEn,
    defaultPhoneLabels: {
      'phone-1': 'Line 1 — Consultations & Site Visits',
      'phone-2': 'Line 2 — Technical Support & Orders',
    },
    defaultSocialTitles: {
      'social-facebook': 'Official Facebook Page',
      'social-instagram': 'Instagram',
      'social-tiktok': 'TikTok',
      'social-maps': 'Location & Reviews on Google Maps',
    },
  },
  de: {
    mainSite: 'Hauptseite',
    contactHubBadge: 'Kontaktkarte',
    languageLabel: 'Sprache wählen',
    lightMode: 'Heller Modus',
    darkMode: 'Dunkler Modus',
    shareHubAria: 'Kontakt-Link teilen',
    locationBadge: 'Dahab, Süd-Sinai',
    sinceBadge: 'Seit 2006',
    vcardSaved: 'Kontakt gespeichert (.vcf)',
    saveContactBtn: 'Kontakt im Telefon speichern',
    linkCopied: 'Link kopiert',
    copyLinkBtn: 'Link kopieren',
    qrJumpBtn: 'QR-Code',
    directPhonesHeading: 'Direktanruf & WhatsApp',
    linesUnit: 'Leitungen',
    callBtn: 'Anrufen',
    whatsappBtn: 'WhatsApp',
    copyNumberAria: 'Nummer kopieren',
    socialsHeading: 'Social Media & offizielle Kanäle',
    channelsUnit: 'Kanäle',
    emptySocials: 'Social-Links können im Admin-Bereich hinzugefügt werden.',
    emailLabel: 'E-Mail',
    quickLinksAria: 'Schnellzugriff Website',
    fullWebsiteBtn: 'Hauptseite',
    costEstimatorBtn: 'Kostenrechner',
    ourPortfolioBtn: 'Unsere Projekte',
    qrHeading: 'QR-Code für diese Seite',
    qrSubheading: 'Bereit zum Scannen oder Drucken auf Visitenkarten & Schildern',
    qrImageAlt: (brandName) => `QR-Code für ${brandName}`,
    qrScanHint: 'Handykamera darauf richten, um alle Kontakte zu öffnen',
    preparingCard: 'Karte wird erstellt...',
    downloadPrintCard: 'Druckfertige QR-Karte laden (PNG)',
    downloadPng: 'HD QR PNG',
    downloadSvg: 'Vektor-SVG',
    copyUrlAria: 'URL kopieren',
    copiedShort: 'Kopiert',
    copyShort: 'Kopieren',
    branchAddressLabel: 'Standortadresse',
    workingHoursLabel: 'Öffnungszeiten',
    openMapsBtn: 'Route in Google Maps öffnen',
    defaultTagline: 'IT- & Smart-Security-Lösungen — Dahab',
    defaultBio:
      'Autorisierter Tiandy-Fachhändler in Dahab seit 2006 — Überwachungskameras, WiFi-Netzwerke, Smart Security, POS-Systeme, USV-Stromschutz, IT-Service & Schnelldruck.',
    defaultAddress: 'Peace Rd · Dahab, Süd-Sinai, Ägypten',
    defaultHours: 'Täglich 09:30 – 22:00 Uhr',
    defaultWhatsappPrefill:
      'Hallo Compu Mob Dahab Team, ich kontaktiere Sie über Ihre digitale QR-Kontaktkarte.',
    defaultPhoneLabels: {
      'phone-1': 'Leitung 1 — Beratung & Vor-Ort-Besichtigung',
      'phone-2': 'Leitung 2 — Technischer Support & Bestellungen',
    },
    defaultSocialTitles: {
      'social-facebook': 'Offizielle Facebook-Seite',
      'social-instagram': 'Instagram',
      'social-tiktok': 'TikTok',
      'social-maps': 'Standort & Bewertungen auf Google Maps',
    },
  },
  fr: {
    mainSite: 'Site principal',
    contactHubBadge: 'Carte de contact',
    languageLabel: 'Choisir la langue',
    lightMode: 'Mode clair',
    darkMode: 'Mode sombre',
    shareHubAria: 'Partager le lien de contact',
    locationBadge: 'Dahab, Sinaï du Sud',
    sinceBadge: 'Depuis 2006',
    vcardSaved: 'Contact téléchargé (.vcf)',
    saveContactBtn: 'Enregistrer le contact',
    linkCopied: 'Lien copié',
    copyLinkBtn: 'Copier le lien',
    qrJumpBtn: 'Code QR',
    directPhonesHeading: 'Appel direct & WhatsApp',
    linesUnit: 'lignes',
    callBtn: 'Appeler',
    whatsappBtn: 'WhatsApp',
    copyNumberAria: 'Copier le numéro',
    socialsHeading: 'Réseaux sociaux & liens officiels',
    channelsUnit: 'canaux',
    emptySocials: 'Ajoutez ou modifiez vos liens depuis le tableau de bord.',
    emailLabel: 'E-mail',
    quickLinksAria: 'Liens rapides du site',
    fullWebsiteBtn: 'Site complet',
    costEstimatorBtn: 'Estimateur',
    ourPortfolioBtn: 'Nos projets',
    qrHeading: 'Code QR de cette page',
    qrSubheading: 'Prêt à scanner ou imprimer sur vos cartes et flyers',
    qrImageAlt: (brandName) => `Code QR pour ${brandName}`,
    qrScanHint: 'Pointez la caméra pour ouvrir tous nos contacts',
    preparingCard: 'Préparation de la carte...',
    downloadPrintCard: 'Télécharger la carte QR imprimable (PNG)',
    downloadPng: 'QR HD PNG',
    downloadSvg: 'SVG Vectoriel',
    copyUrlAria: "Copier l'URL",
    copiedShort: 'Copié',
    copyShort: 'Copier',
    branchAddressLabel: 'Adresse du bureau',
    workingHoursLabel: "Horaires d'ouverture",
    openMapsBtn: "Ouvrir l'itinéraire sur Google Maps",
    defaultTagline: 'Solutions IT & Sécurité Intelligente — Dahab',
    defaultBio:
      'Revendeur agréé Tiandy à Dahab depuis 2006 — Caméras de surveillance, réseaux WiFi, sécurité connectée, caisses POS, onduleurs UPS, maintenance IT et impression rapide.',
    defaultAddress: 'Peace Rd · Dahab, Sinaï du Sud, Égypte',
    defaultHours: 'Tous les jours 09h30 – 22h00',
    defaultWhatsappPrefill:
      'Bonjour équipe Compu Mob Dahab, je vous contacte via votre carte de contact QR.',
    defaultPhoneLabels: {
      'phone-1': 'Ligne 1 — Conseils & visites sur site',
      'phone-2': 'Ligne 2 — Support technique & commandes',
    },
    defaultSocialTitles: {
      'social-facebook': 'Page Facebook officielle',
      'social-instagram': 'Instagram',
      'social-tiktok': 'TikTok',
      'social-maps': 'Localisation & avis sur Google Maps',
    },
  },
  ru: {
    mainSite: 'Главный сайт',
    contactHubBadge: 'Визитка',
    languageLabel: 'Выбор языка',
    lightMode: 'Светлая тема',
    darkMode: 'Тёмная тема',
    shareHubAria: 'Поделиться ссылкой на визитку',
    locationBadge: 'Дахаб, Южный Синай',
    sinceBadge: 'С 2006 года',
    vcardSaved: 'Контакт сохранён (.vcf)',
    saveContactBtn: 'Сохранить контакты в телефон',
    linkCopied: 'Ссылка скопирована',
    copyLinkBtn: 'Копировать ссылку',
    qrJumpBtn: 'QR-код',
    directPhonesHeading: 'Прямые звонки и WhatsApp',
    linesUnit: 'линии',
    callBtn: 'Позвонить',
    whatsappBtn: 'WhatsApp',
    copyNumberAria: 'Скопировать номер',
    socialsHeading: 'Соцсети и официальные каналы',
    channelsUnit: 'каналов',
    emptySocials: 'Добавьте ссылки соцсетей в панели администратора.',
    emailLabel: 'Электронная почта',
    quickLinksAria: 'Быстрые ссылки сайта',
    fullWebsiteBtn: 'Основной сайт',
    costEstimatorBtn: 'Калькулятор',
    ourPortfolioBtn: 'Наши проекты',
    qrHeading: 'QR-код этой страницы',
    qrSubheading: 'Готов к сканированию и печати на визитках и вывесках',
    qrImageAlt: (brandName) => `QR-код ${brandName}`,
    qrScanHint: 'Наведите камеру телефона, чтобы открыть все контакты',
    preparingCard: 'Подготовка карточки...',
    downloadPrintCard: 'Скачать QR-карточку для печати (PNG)',
    downloadPng: 'HD QR PNG',
    downloadSvg: 'Вектор SVG',
    copyUrlAria: 'Копировать URL',
    copiedShort: 'Готово',
    copyShort: 'Копировать',
    branchAddressLabel: 'Адрес офиса',
    workingHoursLabel: 'Часы работы',
    openMapsBtn: 'Открыть маршрут в Google Maps',
    defaultTagline: 'IT-решения и умные системы безопасности — Дахаб',
    defaultBio:
      'Авторизованный дилер Tiandy в Дахабе с 2006 года — видеонаблюдение, WiFi-сети, умная безопасность, POS-системы, ИБП (UPS), IT-поддержка и срочная печать.',
    defaultAddress: 'Peace Rd · Дахаб, Южный Синай, Египет',
    defaultHours: 'Ежедневно 09:30 – 22:00',
    defaultWhatsappPrefill:
      'Здравствуйте, команда Compu Mob Дахаб! Пишу вам с вашей цифровой QR-визитки.',
    defaultPhoneLabels: {
      'phone-1': 'Линия 1 — Консультации и выезд на объект',
      'phone-2': 'Линия 2 — Техподдержка и заказы',
    },
    defaultSocialTitles: {
      'social-facebook': 'Официальная страница Facebook',
      'social-instagram': 'Instagram',
      'social-tiktok': 'TikTok',
      'social-maps': 'Локация и отзывы в Google Maps',
    },
  },
};

function resolveLocalizedField(
  locale: Locale,
  arValue: string,
  enValue: string,
  defaultEnValue: string,
  localizedDefault: string,
): string {
  if (locale === 'ar') return arValue;
  if (locale === 'en') return enValue;
  // Preserve admin-customized English copy if edited; otherwise show translated default for de/fr/ru
  if (enValue.trim() === defaultEnValue.trim()) {
    return localizedDefault;
  }
  return enValue;
}

function resolvePhoneLabel(
  phone: SocialHubPhone,
  locale: Locale,
  ui: SocialHubUiStrings,
): string {
  if (locale === 'ar') return phone.labelAr;
  if (locale === 'en') return phone.labelEn;
  const defaultPhone = DEFAULT_SOCIAL_HUB_CONFIG.phones.find(
    (p) => p.id === phone.id,
  );
  if (
    defaultPhone &&
    phone.labelEn.trim() === defaultPhone.labelEn.trim() &&
    ui.defaultPhoneLabels[phone.id]
  ) {
    return ui.defaultPhoneLabels[phone.id];
  }
  return phone.labelEn;
}

function resolveSocialTitle(
  link: SocialHubLink,
  locale: Locale,
  ui: SocialHubUiStrings,
): string {
  if (locale === 'ar') return link.titleAr;
  if (locale === 'en') return link.titleEn;
  const defaultLink = DEFAULT_SOCIAL_HUB_CONFIG.socials.find(
    (s) => s.id === link.id,
  );
  if (
    defaultLink &&
    link.titleEn.trim() === defaultLink.titleEn.trim() &&
    ui.defaultSocialTitles[link.id]
  ) {
    return ui.defaultSocialTitles[link.id];
  }
  return link.titleEn;
}

export function SocialQrHubPage({
  config,
  locale,
  isDark,
  onToggleTheme,
  onChangeLocale,
  onNavigateHome,
  onOpenProjects,
}: SocialQrHubPageProps) {
  const isRtl = locale === 'ar';
  const ui = SOCIAL_HUB_UI[locale];
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloadingCard, setDownloadingCard] = useState(false);

  const shareUrl = useMemo(() => buildSocialHubShareUrl(config), [config]);

  const activePhones = useMemo(
    () => config.phones.filter((p) => p.enabled && p.display.trim().length > 0),
    [config.phones],
  );

  const activeSocials = useMemo(
    () =>
      config.socials.filter(
        (s) => s.enabled && s.url.trim().length > 0 && isValidSocialUrl(s.url),
      ),
    [config.socials],
  );

  const tagline = resolveLocalizedField(
    locale,
    config.taglineAr,
    config.taglineEn,
    DEFAULT_SOCIAL_HUB_CONFIG.taglineEn,
    ui.defaultTagline,
  );
  const bio = resolveLocalizedField(
    locale,
    config.bioAr,
    config.bioEn,
    DEFAULT_SOCIAL_HUB_CONFIG.bioEn,
    ui.defaultBio,
  );
  const address = resolveLocalizedField(
    locale,
    config.addressAr,
    config.addressEn,
    DEFAULT_SOCIAL_HUB_CONFIG.addressEn,
    ui.defaultAddress,
  );
  const hours = resolveLocalizedField(
    locale,
    config.hoursAr,
    config.hoursEn,
    DEFAULT_SOCIAL_HUB_CONFIG.hoursEn,
    ui.defaultHours,
  );
  const whatsappPrefill = resolveLocalizedField(
    locale,
    config.whatsappPrefillAr,
    config.whatsappPrefillEn,
    DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillEn,
    ui.defaultWhatsappPrefill,
  );

  useEffect(() => {
    let active = true;
    void generateQrDataUrl(shareUrl, config.qrColor, 640)
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [shareUrl, config.qrColor]);

  const markCopied = (key: string) => {
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  };

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      markCopied(key);
    } catch {
      markCopied(key);
    }
  };

  const handleNativeShare = async () => {
    const shareTitle = `${config.brandName} — ${tagline}`;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: shareTitle,
          text: bio,
          url: shareUrl,
        });
        return;
      } catch {
        // user cancelled or unavailable -> fallback to clipboard copy
      }
    }
    await handleCopyText(shareUrl, 'share-url');
  };

  const handleDownloadVCard = () => {
    const vcf = buildVCardString(config, shareUrl);
    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    triggerBlobDownload(blob, 'Compu-Mob-Dahab.vcf');
    markCopied('vcard');
  };

  const handleDownloadQrPng = async () => {
    const hiRes = await generateQrDataUrl(shareUrl, config.qrColor, 1200);
    triggerDataUrlDownload(hiRes, 'Compu-Mob-QR.png');
  };

  const handleDownloadQrSvg = async () => {
    const svg = await generateQrSvgString(shareUrl, config.qrColor);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    triggerBlobDownload(blob, 'Compu-Mob-QR.svg');
  };

  const handleDownloadPrintableCard = async () => {
    setDownloadingCard(true);
    try {
      const cardUrl = await generatePrintableQrCardDataUrl(
        shareUrl,
        config,
        BRAND_ASSETS.logoDark,
      );
      triggerDataUrlDownload(cardUrl, 'Compu-Mob-QR-Card-Print.png');
    } finally {
      setDownloadingCard(false);
    }
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      data-testid="social-qr-hub-page"
      className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    >
      {/* Compact Standalone Top Bar (<= 56px for mobile 15% cap) */}
      <header className="sticky top-0 z-30 h-14 border-b border-slate-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto h-full px-3.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigateHome('top')}
            data-testid="qr-hub-back-home"
            className="inline-flex items-center gap-1.5 min-h-[40px] px-2 -ms-1.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isRtl ? (
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{ui.mainSite}</span>
          </button>

          <span className="hidden xs:inline sm:inline text-xs sm:text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap truncate">
            {config.brandName}
            <span className="hidden sm:inline"> · {ui.contactHubBadge}</span>
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* 5-Language Switcher matching main site */}
            <div className="relative inline-flex items-center">
              <Globe
                className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 pointer-events-none absolute start-2.5"
                aria-hidden="true"
              />
              <select
                value={locale}
                onChange={(e) => onChangeLocale(e.target.value as Locale)}
                data-testid="qr-hub-lang-toggle"
                aria-label={ui.languageLabel}
                className="min-h-[40px] ps-7 pe-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {SUPPORTED_LOCALES.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.nativeName}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              data-testid="qr-hub-theme-toggle"
              aria-label={isDark ? ui.lightMode : ui.darkMode}
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#0052cc]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              data-testid="qr-hub-share-btn"
              aria-label={ui.shareHubAria}
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {copiedKey === 'share-url' ? (
                <Check
                  className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
              ) : (
                <Share2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Responsive Canvas: Full 2-column executive layout on Desktop, Thumb-first on Mobile */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div
          className={`grid grid-cols-1 gap-6 lg:gap-8 items-start ${
            config.showQrCardOnPublicPage ? 'lg:grid-cols-12' : 'max-w-3xl mx-auto'
          }`}
        >
          {/* PRIMARY COLUMN: Brand Profile, Direct Phones & Social Channels */}
          <div
            className={
              config.showQrCardOnPublicPage
                ? 'lg:col-span-7 space-y-6'
                : 'space-y-6'
            }
          >
            {/* 1. Brand Identity Card */}
            <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-7 space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3.5 sm:gap-5">
                <div className="w-20 sm:w-28 h-16 sm:h-20 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 flex items-center justify-center p-2 sm:p-2.5 shrink-0">
                  <img
                    src={isDark ? BRAND_ASSETS.logoDark : BRAND_ASSETS.logoLight}
                    alt={config.brandName}
                    width={160}
                    height={90}
                    referrerPolicy="no-referrer"
                    className={`max-h-full w-auto object-contain ${
                      isDark ? 'mix-blend-lighten' : 'mix-blend-multiply'
                    }`}
                  />
                </div>
                <div className="space-y-1 min-w-0">
                  <h1 className="text-xl sm:text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                    {config.brandName}
                  </h1>
                  <p className="text-xs sm:text-base font-semibold text-[#0052cc] dark:text-blue-400 leading-snug">
                    {tagline}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 pt-0.5">
                    <span>{ui.locationBadge}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{ui.sinceBadge}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-semibold text-amber-600 dark:text-amber-400">
                      {COMPUMOB_MAPS_PROFILE.rating.toFixed(1)} ★ Google
                    </span>
                  </div>
                </div>
              </div>

              {bio && (
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {bio}
                </p>
              )}

              {/* Primary Action Row: Save Contact (vCard) + Copy Hub Link */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                {config.showVCardButton && (
                  <button
                    type="button"
                    onClick={handleDownloadVCard}
                    data-testid="qr-hub-save-vcard"
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === 'vcard' ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{ui.vcardSaved}</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{ui.saveContactBtn}</span>
                      </>
                    )}
                  </button>
                )}

                <div className="flex gap-2.5 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => void handleCopyText(shareUrl, 'copy-link')}
                    data-testid="qr-hub-copy-link"
                    className="flex-1 sm:flex-none min-h-[48px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === 'copy-link' ? (
                      <>
                        <Check
                          className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{ui.linkCopied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{ui.copyLinkBtn}</span>
                      </>
                    )}
                  </button>

                  {config.showQrCardOnPublicPage && (
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById('qr-code-section')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                      data-testid="qr-hub-jump-qr"
                      className="lg:hidden min-h-[48px] inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{ui.qrJumpBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* 2. Direct Phone Numbers & WhatsApp Hub */}
            <section
              aria-labelledby="qr-phones-heading"
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden"
            >
              <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <h2
                  id="qr-phones-heading"
                  className="text-base font-bold text-slate-950 dark:text-white"
                >
                  {ui.directPhonesHeading}
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                  {activePhones.length} {ui.linesUnit}
                </span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {activePhones.map((phone) => {
                  const waUrl = buildWhatsAppUrl(
                    phone.international || phone.display,
                    whatsappPrefill,
                  );
                  const copyId = `phone-${phone.id}`;
                  return (
                    <div
                      key={phone.id}
                      data-testid={`qr-phone-row-${phone.id}`}
                      className="p-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {resolvePhoneLabel(phone, locale, ui)}
                        </p>
                        <p
                          dir="ltr"
                          className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white tabular-nums tracking-tight inline-block"
                        >
                          {phone.display}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {phone.enableCall && (
                          <a
                            href={`tel:${phone.display}`}
                            aria-label={`${ui.callBtn} ${phone.display}`}
                            className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors whitespace-nowrap"
                          >
                            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{ui.callBtn}</span>
                          </a>
                        )}

                        {phone.enableWhatsApp && (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${ui.whatsappBtn} ${phone.display}`}
                            className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors whitespace-nowrap"
                          >
                            <MessageCircle
                              className="w-4 h-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{ui.whatsappBtn}</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => void handleCopyText(phone.display, copyId)}
                          data-testid={`copy-${copyId}`}
                          aria-label={`${ui.copyNumberAria} ${phone.display}`}
                          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
                        >
                          {copiedKey === copyId ? (
                            <Check
                              className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                              aria-hidden="true"
                            />
                          ) : (
                            <Copy className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3. Social Media & Channels Directory */}
            <section
              aria-labelledby="qr-socials-heading"
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden"
            >
              <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <h2
                  id="qr-socials-heading"
                  className="text-base font-bold text-slate-950 dark:text-white"
                >
                  {ui.socialsHeading}
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                  {activeSocials.length} {ui.channelsUnit}
                </span>
              </div>

              {activeSocials.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  {ui.emptySocials}
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {activeSocials.map((link) => {
                    const meta = SOCIAL_PLATFORM_META[link.platform];
                    const isMailOrTel =
                      link.url.startsWith('mailto:') || link.url.startsWith('tel:');
                    return (
                      <a
                        key={link.id}
                        href={link.url}
                        target={isMailOrTel ? undefined : '_blank'}
                        rel={isMailOrTel ? undefined : 'noopener noreferrer'}
                        data-testid={`qr-social-link-${link.id}`}
                        className="group min-h-[64px] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${meta.iconBgClass} ${meta.iconColorClass}`}
                          >
                            <SocialPlatformIcon
                              platform={link.platform}
                              className="w-5 h-5"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                              {resolveSocialTitle(link, locale, ui)}
                            </p>
                            {link.handle && (
                              <p
                                dir="ltr"
                                className="text-xs text-slate-500 dark:text-slate-400 truncate inline-block"
                              >
                                {link.handle}
                              </p>
                            )}
                          </div>
                        </div>

                        <ExternalLink
                          className="w-4 h-4 text-slate-400 group-hover:text-[#0052cc] dark:group-hover:text-blue-400 transition-transform duration-150 group-hover:-translate-y-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}

                  {config.email.trim() && (
                    <a
                      href={`mailto:${config.email.trim()}`}
                      className="group min-h-[64px] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          <Mail className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            {ui.emailLabel}
                          </p>
                          <p
                            dir="ltr"
                            className="text-xs text-slate-500 dark:text-slate-400 truncate inline-block"
                          >
                            {config.email.trim()}
                          </p>
                        </div>
                      </div>
                      <ExternalLink
                        className="w-4 h-4 text-slate-400 group-hover:text-[#0052cc] dark:group-hover:text-blue-400 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              )}
            </section>

            {/* 4. Quick Site Actions */}
            {config.showQuickSiteActions && (
              <section
                aria-label={ui.quickLinksAria}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                <button
                  type="button"
                  onClick={() => onNavigateHome('top')}
                  className="min-h-[52px] px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc] dark:hover:border-blue-500 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Globe
                    className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{ui.fullWebsiteBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateHome('estimator')}
                  className="min-h-[52px] px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc] dark:hover:border-blue-500 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calculator
                    className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{ui.costEstimatorBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenProjects}
                  className="min-h-[52px] px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc] dark:hover:border-blue-500 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FolderKanban
                    className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{ui.ourPortfolioBtn}</span>
                </button>
              </section>
            )}
          </div>

          {/* SECONDARY COLUMN: Scannable QR Code Card & Location Info */}
          {config.showQrCardOnPublicPage && (
            <aside
              id="qr-code-section"
              className="lg:col-span-5 lg:sticky lg:top-20 scroll-mt-16 space-y-6"
            >
              {/* Scannable QR Card */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0">
                    <QrCode className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-950 dark:text-white">
                      {ui.qrHeading}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {ui.qrSubheading}
                    </p>
                  </div>
                </div>

                {/* High-contrast white frame ensures instant scanning in dark mode too */}
                <div className="rounded-2xl bg-white p-5 border border-slate-200 flex flex-col items-center justify-center">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={ui.qrImageAlt(config.brandName)}
                      data-testid="qr-code-image"
                      width={260}
                      height={260}
                      className="w-56 h-56 sm:w-64 sm:h-64 object-contain"
                    />
                  ) : (
                    <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-xl bg-slate-100 animate-pulse" />
                  )}
                  <p className="mt-3 text-xs font-semibold text-slate-600 text-center">
                    {ui.qrScanHint}
                  </p>
                </div>

                {/* Download & Print Actions */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    disabled={downloadingCard}
                    onClick={() => void handleDownloadPrintableCard()}
                    data-testid="qr-download-print-card"
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-slate-950 hover:bg-slate-800 dark:bg-[#0052cc] dark:hover:bg-[#003d99] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {downloadingCard ? ui.preparingCard : ui.downloadPrintCard}
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => void handleDownloadQrPng()}
                      data-testid="qr-download-png"
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{ui.downloadPng}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDownloadQrSvg()}
                      data-testid="qr-download-svg"
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{ui.downloadSvg}</span>
                    </button>
                  </div>
                </div>

                {/* Direct Encoded URL Strip */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 px-3 py-2">
                    <code
                      dir="ltr"
                      className="flex-1 text-[11px] font-mono text-slate-600 dark:text-slate-300 truncate"
                    >
                      {shareUrl}
                    </code>
                    <button
                      type="button"
                      onClick={() => void handleCopyText(shareUrl, 'qr-url-box')}
                      aria-label={ui.copyUrlAria}
                      className="text-xs font-bold text-[#0052cc] dark:text-blue-400 hover:underline cursor-pointer shrink-0"
                    >
                      {copiedKey === 'qr-url-box' ? ui.copiedShort : ui.copyShort}
                    </button>
                  </div>
                </div>
              </div>

              {/* Branch Location & Working Hours */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#0052cc] dark:text-blue-400 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {ui.branchAddressLabel}
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#0052cc] dark:text-blue-400 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {ui.workingHoursLabel}
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                      {hours}
                    </p>
                  </div>
                </div>

                <a
                  href={COMPUMOB_MAPS_PROFILE.mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0052cc] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{ui.openMapsBtn}</span>
                </a>
              </div>
            </aside>
          )}
        </div>
      </main>

      {/* Quiet Minimal Footer */}
      <footer className="py-5 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/80 dark:border-slate-800/80">
        <span>
          {config.brandName} · IT &amp; Smart Security System Solution · Trusted
          Since 2006
        </span>
      </footer>
    </div>
  );
}
