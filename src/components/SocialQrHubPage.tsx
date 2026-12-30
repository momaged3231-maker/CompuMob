import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Clock,
  Copy,
  ExternalLink,
  FolderKanban,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Share2,
  Star,
  Sun,
  UserPlus,
} from 'lucide-react';
import { COMPUMOB_MAPS_PROFILE } from '../data/googleReviews';
import { BRAND_ASSETS } from '../data/services';
import { SUPPORTED_LOCALES, type Locale } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import {
  triggerBlobDownload,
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
import { SpotlightCard } from './MotionPrimitives';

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
    copiedShort: 'Kopiert',
    copyShort: 'Kopieren',
    branchAddressLabel: 'Branch Address',
    workingHoursLabel: 'Working Hours',
    openMapsBtn: 'Open Directions on Google Maps',
    defaultTagline: DEFAULT_SOCIAL_HUB_CONFIG.taglineEn,
    defaultBio: DEFAULT_SOCIAL_HUB_CONFIG.bioEn,
    defaultAddress: DEFAULT_SOCIAL_HUB_CONFIG.addressEn,
    defaultHours: DEFAULT_SOCIAL_HUB_CONFIG.hoursEn,
    defaultWhatsappPrefill: DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillEn,
    defaultPhoneLabels: {
      'phone-1': 'Leitung 1',
      'phone-2': 'Leitung 2',
    },
    defaultSocialTitles: {
      'social-facebook': 'Facebook',
      'social-instagram': 'Instagram',
      'social-tiktok': 'TikTok',
      'social-maps': 'Google Maps',
    },
  },
  fr: {
    mainSite: 'Site Principal',
    contactHubBadge: 'Hub Contact',
    languageLabel: 'Choisir la langue',
    lightMode: 'Mode clair',
    darkMode: 'Mode sombre',
    shareHubAria: 'Partager le lien',
    locationBadge: 'Dahab, Sud-Sinaï',
    sinceBadge: 'Depuis 2006',
    vcardSaved: 'Contact Téléchargé (.vcf)',
    saveContactBtn: 'Enregistrer le contact',
    linkCopied: 'Lien Copié',
    copyLinkBtn: 'Copier le lien',
    directPhonesHeading: 'Appel direct & WhatsApp',
    linesUnit: 'lignes',
    callBtn: 'Appeler',
    whatsappBtn: 'WhatsApp',
    copyNumberAria: 'Copier le numéro',
    socialsHeading: 'Réseaux Sociaux & Liens',
    channelsUnit: 'canaux',
    emptySocials: 'Ajoutez des liens depuis le tableau de bord.',
    emailLabel: 'E-mail',
    quickLinksAria: 'Liens rapides',
    fullWebsiteBtn: 'Site Principal',
    costEstimatorBtn: 'Estimateur',
    ourPortfolioBtn: 'Nos Réalisations',
    copiedShort: 'Copié',
    copyShort: 'Copier',
    branchAddressLabel: 'Adresse',
    workingHoursLabel: 'Heures d’ouverture',
    openMapsBtn: 'Ouvrir sur Google Maps',
    defaultTagline: DEFAULT_SOCIAL_HUB_CONFIG.taglineEn,
    defaultBio: DEFAULT_SOCIAL_HUB_CONFIG.bioEn,
    defaultAddress: DEFAULT_SOCIAL_HUB_CONFIG.addressEn,
    defaultHours: DEFAULT_SOCIAL_HUB_CONFIG.hoursEn,
    defaultWhatsappPrefill: DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillEn,
    defaultPhoneLabels: { 'phone-1': 'Ligne 1', 'phone-2': 'Ligne 2' },
    defaultSocialTitles: {
      'social-facebook': 'Facebook',
      'social-instagram': 'Instagram',
      'social-tiktok': 'TikTok',
      'social-maps': 'Google Maps',
    },
  },
  ru: {
    mainSite: 'Главный сайт',
    contactHubBadge: 'Контакты',
    languageLabel: 'Выбрать язык',
    lightMode: 'Светлая тема',
    darkMode: 'Темная тема',
    shareHubAria: 'Поделиться ссылкой',
    locationBadge: 'Дахаб, Южный Синай',
    sinceBadge: 'С 2006 года',
    vcardSaved: 'Контакт скачан (.vcf)',
    saveContactBtn: 'Сохранить контакт',
    linkCopied: 'Ссылка скопирована',
    copyLinkBtn: 'Копировать ссылку',
    directPhonesHeading: 'Прямая связь и WhatsApp',
    linesUnit: 'линии',
    callBtn: 'Звонок',
    whatsappBtn: 'WhatsApp',
    copyNumberAria: 'Копировать номер',
    socialsHeading: 'Соцсети и каналы',
    channelsUnit: 'каналов',
    emptySocials: 'Добавьте ссылки из панели администратора.',
    emailLabel: 'Эл. почта',
    quickLinksAria: 'Быстрые ссылки',
    fullWebsiteBtn: 'Главный сайт',
    costEstimatorBtn: 'Калькулятор',
    ourPortfolioBtn: 'Портфолио',
    copiedShort: 'Скопировано',
    copyShort: 'Копия',
    branchAddressLabel: 'Адрес офиса',
    workingHoursLabel: 'Часы работы',
    openMapsBtn: 'Открыть в Google Maps',
    defaultTagline: DEFAULT_SOCIAL_HUB_CONFIG.taglineEn,
    defaultBio: DEFAULT_SOCIAL_HUB_CONFIG.bioEn,
    defaultAddress: DEFAULT_SOCIAL_HUB_CONFIG.addressEn,
    defaultHours: DEFAULT_SOCIAL_HUB_CONFIG.hoursEn,
    defaultWhatsappPrefill: DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillEn,
    defaultPhoneLabels: { 'phone-1': 'Линия 1', 'phone-2': 'Линия 2' },
    defaultSocialTitles: {
      'social-facebook': 'Facebook',
      'social-instagram': 'Instagram',
      'social-tiktok': 'TikTok',
      'social-maps': 'Google Maps',
    },
  },
  zh: {
    mainSite: '返回主页',
    contactHubBadge: '数字名片',
    languageLabel: '选择语言',
    lightMode: '浅色模式',
    darkMode: '深色模式',
    shareHubAria: '分享名片链接',
    locationBadge: '达哈卜，南西奈',
    sinceBadge: '始于 2006',
    vcardSaved: '联系人文件已下载 (.vcf)',
    saveContactBtn: '保存联系人',
    linkCopied: '链接已复制',
    copyLinkBtn: '复制链接',
    directPhonesHeading: '直接致电与 WhatsApp',
    linesUnit: '条专线',
    callBtn: '拨打',
    whatsappBtn: 'WhatsApp',
    copyNumberAria: '复制号码',
    socialsHeading: '社交媒体与渠道',
    channelsUnit: '个渠道',
    emptySocials: '请在管理后台添加或更新社交链接。',
    emailLabel: '电子邮箱',
    quickLinksAria: '快捷入口',
    fullWebsiteBtn: '访问官网',
    costEstimatorBtn: '费用估算',
    ourPortfolioBtn: '案例展示',
    copiedShort: '已复制',
    copyShort: '复制',
    branchAddressLabel: '门店地址',
    workingHoursLabel: '营业时间',
    openMapsBtn: '在 Google 地图打开',
    defaultTagline: DEFAULT_SOCIAL_HUB_CONFIG.taglineEn,
    defaultBio: DEFAULT_SOCIAL_HUB_CONFIG.bioEn,
    defaultAddress: DEFAULT_SOCIAL_HUB_CONFIG.addressEn,
    defaultHours: DEFAULT_SOCIAL_HUB_CONFIG.hoursEn,
    defaultWhatsappPrefill: DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillEn,
    defaultPhoneLabels: { 'phone-1': '专线 1', 'phone-2': '专线 2' },
    defaultSocialTitles: {
      'social-facebook': 'Facebook',
      'social-instagram': 'Instagram',
      'social-tiktok': 'TikTok',
      'social-maps': 'Google 地图',
    },
  },
  ko: {
    mainSite: '메인 사이트',
    contactHubBadge: '디지털 명함',
    languageLabel: '언어 선택',
    lightMode: '라이트 모드',
    darkMode: '다크 모드',
    shareHubAria: '링크 공유',
    locationBadge: '다합, 남시나이',
    sinceBadge: '2006년 설립',
    vcardSaved: '연락처 저장 완료 (.vcf)',
    saveContactBtn: '연락처 저장',
    linkCopied: '링크 복사됨',
    copyLinkBtn: '링크 복사',
    directPhonesHeading: '전화 및 WhatsApp',
    linesUnit: '개 회선',
    callBtn: '전화',
    whatsappBtn: 'WhatsApp',
    copyNumberAria: '번호 복사',
    socialsHeading: 'SNS 및 공식 채널',
    channelsUnit: '개 채널',
    emptySocials: '관리자 패널에서 소셜 링크를 추가하세요.',
    emailLabel: '이메일',
    quickLinksAria: '바로가기',
    fullWebsiteBtn: '공식 웹사이트',
    costEstimatorBtn: '비용 계산기',
    ourPortfolioBtn: '시공 사례',
    copiedShort: '복사됨',
    copyShort: '복사',
    branchAddressLabel: '지점 주소',
    workingHoursLabel: '영업시간',
    openMapsBtn: 'Google 지도에서 열기',
    defaultTagline: DEFAULT_SOCIAL_HUB_CONFIG.taglineEn,
    defaultBio: DEFAULT_SOCIAL_HUB_CONFIG.bioEn,
    defaultAddress: DEFAULT_SOCIAL_HUB_CONFIG.addressEn,
    defaultHours: DEFAULT_SOCIAL_HUB_CONFIG.hoursEn,
    defaultWhatsappPrefill: DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillEn,
    defaultPhoneLabels: { 'phone-1': '회선 1', 'phone-2': '회선 2' },
    defaultSocialTitles: {
      'social-facebook': 'Facebook',
      'social-instagram': 'Instagram',
      'social-tiktok': 'TikTok',
      'social-maps': 'Google 지도',
    },
  },
  ja: {
    mainSite: '公式サイトへ',
    contactHubBadge: 'デジタル名刺',
    languageLabel: '言語を選択',
    lightMode: 'ライトモード',
    darkMode: 'ダークモード',
    shareHubAria: 'リンクを共有',
    locationBadge: 'ダハブ（南シナイ）',
    sinceBadge: '2006年創業',
    vcardSaved: '連絡先をダウンロード (.vcf)',
    saveContactBtn: '連絡先を保存',
    linkCopied: 'リンクをコピーしました',
    copyLinkBtn: 'リンクをコピー',
    directPhonesHeading: '電話・WhatsApp',
    linesUnit: '回線',
    callBtn: '電話',
    whatsappBtn: 'WhatsApp',
    copyNumberAria: '番号をコピー',
    socialsHeading: 'SNS・公式チャンネル',
    channelsUnit: '件',
    emptySocials: '管理画面からSNSリンクを追加してください。',
    emailLabel: 'メール',
    quickLinksAria: 'クイックリンク',
    fullWebsiteBtn: '公式サイト',
    costEstimatorBtn: '費用見積もり',
    ourPortfolioBtn: '施工事例',
    copiedShort: 'コピー済み',
    copyShort: 'コピー',
    branchAddressLabel: '店舗住所',
    workingHoursLabel: '営業時間',
    openMapsBtn: 'Googleマップで開く',
    defaultTagline: DEFAULT_SOCIAL_HUB_CONFIG.taglineEn,
    defaultBio: DEFAULT_SOCIAL_HUB_CONFIG.bioEn,
    defaultAddress: DEFAULT_SOCIAL_HUB_CONFIG.addressEn,
    defaultHours: DEFAULT_SOCIAL_HUB_CONFIG.hoursEn,
    defaultWhatsappPrefill: DEFAULT_SOCIAL_HUB_CONFIG.whatsappPrefillEn,
    defaultPhoneLabels: { 'phone-1': '回線 1', 'phone-2': '回線 2' },
    defaultSocialTitles: {
      'social-facebook': 'Facebook',
      'social-instagram': 'Instagram',
      'social-tiktok': 'TikTok',
      'social-maps': 'Googleマップ',
    },
  },
};

function resolveLocalizedField(
  locale: Locale,
  arVal: string,
  enVal: string,
  fallbackEn: string,
  defaultUiVal: string,
): string {
  if (locale === 'ar') {
    return arVal.trim() ? arVal : defaultUiVal;
  }
  if (enVal.trim() && enVal.trim() !== fallbackEn) {
    return enVal;
  }
  return defaultUiVal;
}

function resolvePhoneLabel(
  phone: SocialHubPhone,
  locale: Locale,
  ui: SocialHubUiStrings,
): string {
  if (locale === 'ar' && phone.labelAr.trim()) {
    return phone.labelAr;
  }
  if (locale !== 'ar' && phone.labelEn.trim()) {
    return phone.labelEn;
  }
  const defaultLabel = ui.defaultPhoneLabels[phone.id];
  if (defaultLabel) return defaultLabel;
  return locale === 'ar' ? 'رقم تواصل' : 'Contact Phone';
}

function resolveSocialTitle(
  link: SocialHubLink,
  locale: Locale,
  ui: SocialHubUiStrings,
): string {
  if (locale === 'ar' && link.titleAr.trim()) {
    return link.titleAr;
  }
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
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      data-testid="social-qr-hub-page"
      className="min-h-screen flex flex-col tech-bg-band text-slate-900 dark:text-slate-100"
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

      {/* Main Responsive Canvas: Clean Single Column Contact Hub */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        {/* 1. Brand Identity Card */}
        <SpotlightCard
          as="div"
          maxTilt={5}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc]/45 dark:hover:border-blue-500/45 p-5 sm:p-7 space-y-4 sm:space-y-5"
        >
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
                <span className="inline-flex items-center gap-1 tabular-nums font-semibold text-amber-600 dark:text-amber-400">
                  <span>{COMPUMOB_MAPS_PROFILE.rating.toFixed(1)}</span>
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500 shrink-0" aria-hidden="true" />
                  <span>Google</span>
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
                className="cta-sheen flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-[#0052cc] hover:bg-[#003d99] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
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

            <button
              type="button"
              onClick={() => void handleCopyText(shareUrl, 'copy-link')}
              data-testid="qr-hub-copy-link"
              className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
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
          </div>
        </SpotlightCard>

        {/* 2. Direct Phone Numbers & WhatsApp Hub */}
        <SpotlightCard
          as="div"
          maxTilt={4.5}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc]/45 dark:hover:border-blue-500/45 overflow-hidden"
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
        </SpotlightCard>

        {/* 3. Social Media & Channels Directory */}
        <SpotlightCard
          as="div"
          maxTilt={4.5}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc]/45 dark:hover:border-blue-500/45 overflow-hidden"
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
        </SpotlightCard>

        {/* 4. Branch Location & Working Hours */}
        <SpotlightCard
          as="div"
          maxTilt={5}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc]/45 dark:hover:border-blue-500/45 p-5 sm:p-6 space-y-4"
        >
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
        </SpotlightCard>

        {/* 5. Quick Site Actions */}
        {config.showQuickSiteActions && (
          <section
            aria-label={ui.quickLinksAria}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <SpotlightCard
              as="div"
              className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc] dark:hover:border-blue-500"
            >
              <button
                type="button"
                onClick={() => onNavigateHome('top')}
                className="w-full min-h-[52px] px-4 py-3 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 cursor-pointer whitespace-nowrap rounded-xl"
              >
                <Globe
                  className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{ui.fullWebsiteBtn}</span>
              </button>
            </SpotlightCard>
            <SpotlightCard
              as="div"
              className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc] dark:hover:border-blue-500"
            >
              <button
                type="button"
                onClick={() => onNavigateHome('estimator')}
                className="w-full min-h-[52px] px-4 py-3 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 cursor-pointer whitespace-nowrap rounded-xl"
              >
                <Calculator
                  className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{ui.costEstimatorBtn}</span>
              </button>
            </SpotlightCard>
            <SpotlightCard
              as="div"
              className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0052cc] dark:hover:border-blue-500"
            >
              <button
                type="button"
                onClick={onOpenProjects}
                className="w-full min-h-[52px] px-4 py-3 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 cursor-pointer whitespace-nowrap rounded-xl"
              >
                <FolderKanban
                  className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{ui.ourPortfolioBtn}</span>
              </button>
            </SpotlightCard>
          </section>
        )}
      </main>

      {/* Quiet Minimal Footer */}
      <footer className="py-5 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/80 dark:border-slate-800/80">
        <span>
          {config.brandName} · IT &amp; Smart Security System Solutions · Trusted
          Since 2006
        </span>
      </footer>
    </div>
  );
}
