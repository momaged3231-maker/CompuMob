import type { FaqItem, ProcessStep, SectorId } from '../data/services';

export type Locale = 'ar' | 'en' | 'de' | 'fr' | 'ru' | 'zh' | 'ko' | 'ja';

export interface LocaleMeta {
  code: Locale;
  shortLabel: string;
  nativeName: string;
  dir: 'rtl' | 'ltr';
  htmlLang: string;
}

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  {
    code: 'ar',
    shortLabel: 'AR',
    nativeName: 'العربية',
    dir: 'rtl',
    htmlLang: 'ar',
  },
  {
    code: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    dir: 'ltr',
    htmlLang: 'en',
  },
  {
    code: 'de',
    shortLabel: 'DE',
    nativeName: 'Deutsch',
    dir: 'ltr',
    htmlLang: 'de',
  },
  {
    code: 'fr',
    shortLabel: 'FR',
    nativeName: 'Français',
    dir: 'ltr',
    htmlLang: 'fr',
  },
  {
    code: 'ru',
    shortLabel: 'RU',
    nativeName: 'Русский',
    dir: 'ltr',
    htmlLang: 'ru',
  },
  {
    code: 'zh',
    shortLabel: 'ZH',
    nativeName: '中文',
    dir: 'ltr',
    htmlLang: 'zh-Hans',
  },
  {
    code: 'ko',
    shortLabel: 'KO',
    nativeName: '한국어',
    dir: 'ltr',
    htmlLang: 'ko',
  },
  {
    code: 'ja',
    shortLabel: 'JA',
    nativeName: '日本語',
    dir: 'ltr',
    htmlLang: 'ja',
  },
];

export interface LocalizedWhyUsItem {
  number: string;
  title: string;
  description: string;
}

export interface LocalizedSectorItem {
  id: SectorId;
  name: string;
  summary: string;
}

export interface UiCopy {
  documentTitle: string;
  nav: {
    home: string;
    services: string;
    location: string;
    faq: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    locationTag: string;
    sinceTag: string;
    freeVisitTag: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    directContactLabel: string;
    showcasePrompt: string;
    viewFullDetails: string;
    proof: {
      sinceValue: string;
      sinceDesc: string;
      servicesValue: string;
      servicesDesc: string;
      freeVisitValue: string;
      freeVisitDesc: string;
      contractsValue: string;
      contractsDesc: string;
    };
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    recommendedFor: string;
    showAll: string;
    detailsBtn: string;
    checkPriceBtn: string;
    scopeCount: (n: number) => string;
  };
  whySection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: LocalizedWhyUsItem[];
  };
  processSection: {
    eyebrow: string;
    heading: string;
    steps: ProcessStep[];
  };
  sectorsSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    matchingCount: (n: number) => string;
    sectors: LocalizedSectorItem[];
  };
  mapSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    loadingMap: string;
    missingApiKey: string;
    placeLoading: string;
    openInGoogleMaps: string;
    useMyLocation: string;
    locatingUser: string;
    originPlaceholder: string;
    calculateRoute: string;
    clearRoute: string;
    travelDriving: string;
    travelWalking: string;
    routeDistance: string;
    routeDuration: string;
    routeError: string;
    geoError: string;
    locationConsentNote: string;
    serviceCoverageTitle: string;
    serviceCoverageDesc: string;
    phoneLabels: [string, string];
  };
  faqSection: {
    eyebrow: string;
    heading: string;
    items: FaqItem[];
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    directPhonesHeading: string;
    callBtn: string;
    whatsappBtn: string;
    coverageHeading: string;
    coverageText: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    generalOption: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    freeNote: string;
    confirmHeading: (name: string) => string;
    confirmBodyPrefix: string;
    confirmBodySuffix: string;
    sendToWhatsApp: string;
    copyDetails: string;
    copied: string;
    recentHeading: (count: number) => string;
    clearHistory: string;
    followUpWhatsApp: string;
    quickWhatsAppPrefill: string;
    validation: {
      name: string;
      phoneRequired: string;
      phoneInvalid: string;
      service: string;
      message: string;
    };
  };
  serviceDetail: {
    homeCrumb: string;
    servicesCrumb: string;
    serviceOf: (index: string, total: string) => string;
    dahabTag: string;
    whatsappDirect: string;
    backHome: string;
    browseAll: (count: number) => string;
    problemEyebrow: string;
    problemHeading: string;
    scopeEyebrow: string;
    scopeHeading: (shortTitle: string) => string;
    stepsEyebrow: string;
    stepsHeading: string;
    whyEyebrow: string;
    whyHeading: string;
    faqEyebrow: string;
    faqHeading: (shortTitle: string) => string;
    ctaEyebrow: string;
    relatedHeading: string;
    allServicesBtn: (count: number) => string;
    detailsBtn: string;
    scenariosEyebrow: string;
    scenariosHeading: string;
    scenariosSubtitle: string;
    includedSetupLabel: string;
    estimatedTimeLabel: string;
    askScenarioWhatsapp: string;
    beforeLabel: string;
    afterLabel: string;
    offerLabel: string;
    galleryEyebrow: string;
    galleryHeading: string;
    galleryHint: string;
    galleryPrev: string;
    galleryNext: string;
    quickSwitchLabel: string;
  };
  footer: {
    about: string;
    servicesHeading: string;
    contactHeading: string;
    whatsappShort: string;
    switchToLight: string;
    switchToDark: string;
    copyright: (year: number) => string;
    mapsTermsNote: string;
  };
}
