import {
  HOME_FAQS,
  HOME_PROCESS_STEPS,
  SECTORS,
  WHY_US_ITEMS,
} from '../data/services';
import type { Locale, UiCopy } from './types';

export const UI_COPY: Record<Locale, UiCopy> = {
  ar: {
    documentTitle: 'Compu Mob — حلول تقنية وأمنية متكاملة في دهب',
    nav: {
      home: 'الرئيسية',
      services: 'خدماتنا',
      location: 'الموقع والخريطة',
      aiHub: 'المساعد والترجمة',
      faq: 'الأسئلة الشائعة',
      cta: 'استشارة مجانية',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      languageLabel: 'اختيار اللغة',
    },
    hero: {
      locationTag: 'دهب، جنوب سيناء',
      sinceTag: 'موثوق منذ 2006',
      freeVisitTag: 'معاينة واستشارة أولى مجانية',
      headline: 'حلول تقنية وأمنية متكاملة في دهب',
      subtitle:
        'Compu Mob — شريكك التقني الموثوق في دهب. من أنظمة المراقبة والشبكات وحلول الطاقة UPS إلى صيانة الأجهزة والدعم الفني، نقدم حلولاً احترافية للمنازل والمنشآت السياحية والشركات.',
      primaryCta: 'اطلب استشارة مجانية',
      secondaryCta: 'استكشف خدماتنا',
      directContactLabel: 'تواصل مباشر هاتف / واتساب:',
      showcasePrompt: 'تخصصات المركز الثمانية في دهب — اختر خدمة لمعاينة نطاقها:',
      viewFullDetails: 'عرض تفاصيل الخدمة الكاملة',
      proof: {
        sinceValue: 'منذ 2006',
        sinceDesc: 'خبرة ميدانية متواصلة في دهب وجنوب سيناء',
        servicesValue: '8 خدمات',
        servicesDesc: 'تخصصات تقنية وأمنية وطاقة تحت سقف واحد',
        freeVisitValue: 'معاينة مجانية',
        freeVisitDesc: 'زيارة وتقييم فني للموقع داخل دهب قبل التنفيذ',
        contractsValue: 'عقود صيانة',
        contractsDesc: 'دعم فني دوري للفنادق والمطاعم والشركات',
      },
    },
    servicesSection: {
      eyebrow: 'خدمات المركز التقني والأمني',
      heading: 'ثماني خدمات مهنية تغطي كل احتياجاتك التقنية في دهب',
      subtitle:
        'من تصميم الأنظمة الأمنية والشبكات وحلول الطاقة UPS وحتى الصيانة الدورية والخدمات المكتبية — لكل خدمة فريق متخصص وخطة تنفيذ واضحة.',
      recommendedFor: 'الخدمات الموصى بها لقطاع',
      showAll: 'عرض الكل',
      detailsBtn: 'تفاصيل الخدمة',
      scopeCount: (n) => `${n} محاور تنفيذ`,
    },
    whySection: {
      eyebrow: 'لماذا Compu Mob؟',
      heading: 'شريك تقني يفهم طبيعة العمل في دهب',
      subtitle:
        'العمل في مدينة ساحلية سياحية يتطلب خامات تتحمل الرطوبة والحرارة، وحلولاً مستقرة في أوقات الذروة، واستجابة ميدانية سريعة عند أي عطل.',
      items: WHY_US_ITEMS,
    },
    processSection: {
      eyebrow: 'آلية العمل',
      heading: 'كيف نعمل — أربع خطوات واضحة من الفكرة للتشغيل',
      steps: HOME_PROCESS_STEPS,
    },
    sectorsSection: {
      eyebrow: 'نخدم كل الجمهور في دهب',
      heading: 'القطاعات التي نخدمها',
      subtitle:
        'اختر قطاعك لتتعرف على الحلول التقنية والأمنية الأنسب لطبيعة نشاطك أو إقامتك في دهب.',
      matchingCount: (n) => `${n} خدمات مناسبة لهذا القطاع في دهب`,
      sectors: SECTORS,
    },
    mapSection: {
      eyebrow: 'الموقع على خرائط Google',
      heading: 'موقعنا في دهب والوصول إلينا بسهولة',
      subtitle:
        'اعرف موقعنا على الخريطة التفاعلية، واحصل على مسار القيادة أو المشي مباشرة من موقعك أو من أي منطقة في دهب.',
      loadingMap: 'جاري تحميل الخريطة التفاعلية...',
      missingApiKey: 'مفتاح خرائط Google غير مهيأ حالياً.',
      placeLoading: 'جاري جلب بيانات الموقع من خرائط Google...',
      openInGoogleMaps: 'فتح في خرائط Google',
      useMyLocation: 'استخدم موقعي الحالي',
      locatingUser: 'جاري تحديد موقعك...',
      originPlaceholder: 'ابحث عن نقطة البداية في دهب (فندق، شارع، حي...)',
      calculateRoute: 'احسب المسار',
      clearRoute: 'مسح المسار',
      travelDriving: 'بالسيارة',
      travelWalking: 'سيراً على الأقدام',
      routeDistance: 'المسافة',
      routeDuration: 'الوقت المتوقع',
      routeError: 'تعذر حساب المسار حالياً. جرب نقطة بداية أخرى داخل دهب.',
      geoError: 'تعذر الوصول إلى موقعك الجغرافي. يمكنك كتابة نقطة البداية يدوياً.',
      locationConsentNote:
        'لا نصل لموقعك إلا عند الضغط على "استخدم موقعي الحالي". استخدام الخريطة يخضع لشروط خرائط Google.',
      serviceCoverageTitle: 'نطاق الزيارات الميدانية',
      serviceCoverageDesc:
        'دهب (الممشى، العسلة، المشربة، اللاجونا، المسبط) وضواحيها — وجنوب سيناء حسب الطلب.',
      phoneLabels: [
        'الخط الأول — استشارات ومعاينات',
        'الخط الثاني — الدعم الفني والطلبات',
      ],
    },
    aiHub: {
      eyebrow: 'خدمة العملاء الذكية بـ 5 لغات',
      heading: 'المستشار التقني الفوري والمترجم الصوتي المباشر',
      subtitle:
        'تحدث مع المستشار الذكي لمركز Compu Mob للحصول على ترشيح فوري للخدمة المناسبة، أو استخدم المترجم الصوتي المباشر للتواصل الفوري بين العربية والإنجليزية والألمانية والفرنسية والروسية.',
      tabChat: 'المساعد التقني الذكي',
      tabTranslate: 'المترجم الصوتي المباشر',
      chat: {
        title: 'المستشار التقني لمركز Compu Mob — دهب',
        subtitle:
          'اسأل عن كاميرات المراقبة، تغطية WiFi للفنادق، أجهزة UPS، الكاشير POS، أو الصيانة بلغتك.',
        modeStandard: 'إجابة مفصّلة',
        modeFast: 'إجابة سريعة',
        placeholder: 'اكتب سؤالك هنا (مثال: كم كاميرا أحتاج لمطعم على الممشى؟)',
        send: 'إرسال',
        thinking: 'جاري التحليل والرد...',
        clear: 'محادثة جديدة',
        welcomeMessage:
          'مرحباً بك في Compu Mob دهب! كيف يمكنني مساعدتك اليوم في أنظمة المراقبة، الشبكات، أجهزة UPS، الأنظمة الذكية، أو الصيانة؟',
        quickPrompts: [
          'ما أفضل حل لتغطية WiFi في فندق صغير بدهب؟',
          'كيف أختار سعة جهاز UPS للراوتر والكاميرات؟',
          'هل توفرون عقود صيانة شهرية للمطاعم والمكاتب؟',
        ],
        errorFallback: 'حدث خطأ أثناء الاتصال بالمساعد. يرجى المحاولة مجدداً.',
      },
      translate: {
        title: 'المترجم الصوتي المباشر (Speech-to-Speech)',
        subtitle:
          'تحدث بالميكروفون بأي لغة ليترجم صوتك فوراً إلى اللغة المستهدفة — مثالي لضيوف وسياح دهب وفريق الدعم الفني.',
        targetLanguageLabel: 'الترجمة الصوتية إلى لغة:',
        voiceLabel: 'الصوت:',
        voiceMirror: 'مطابقة صوت المتحدث',
        startButton: 'ابدأ الترجمة الصوتية المباشرة',
        stopButton: 'إيقاف الجلسة',
        connecting: 'جاري الاتصال بخادم الترجمة المباشرة...',
        listening: 'جاري الاستماع والترجمة الفورية — تحدث الآن',
        idle: 'جاهز للبدء — اختر اللغة واضغط زر البدء',
        inputHeading: 'ما تم سماعه (النص الأصلي)',
        outputHeading: 'الترجمة الفورية المنطوقة',
        emptyTranscript: 'سيظهر النص هنا لحظياً بمجرد التحدث...',
        micError: 'يرجى السماح بالوصول إلى الميكروفون لبدء الترجمة الصوتية.',
        wsError: 'انقطع الاتصال أو تعذر بدء جلسة الترجمة المباشرة.',
      },
    },
    faqSection: {
      eyebrow: 'إجابات واضحة قبل التواصل',
      heading: 'الأسئلة الشائعة',
      items: HOME_FAQS,
    },
    contactSection: {
      eyebrow: 'تواصل معنا في دهب',
      heading: 'هل لديك مشروع أو عطل تقني؟',
      subtitle:
        'تواصل معنا اليوم — نصلك ونقيّم احتياجك مجانًا داخل دهب، أو أرسل تفاصيل طلبك مباشرة عبر النموذج أو واتساب.',
      directPhonesHeading: 'أرقام الهاتف والواتساب المباشرة',
      callBtn: 'اتصال مباشر',
      whatsappBtn: 'واتساب مباشر',
      coverageHeading: 'نطاق التغطية الميدانية',
      coverageText: 'دهب وضواحيها بالكامل — وجنوب سيناء للمشاريع حسب الطلب.',
      formTitle: 'نموذج طلب استشارة أو معاينة مجانية',
      formSubtitle:
        'املأ البيانات التالية وسنجهز لك ملخص طلبك للتأكيد والإرسال الفوري على واتساب.',
      nameLabel: 'الاسم',
      namePlaceholder: 'الاسم الكامل أو اسم المنشأة',
      phoneLabel: 'رقم الهاتف / واتساب',
      phonePlaceholder: '010xxxxxxxx',
      serviceLabel: 'نوع الخدمة',
      generalOption: 'استشارة عامة / مشروع متعدد الخدمات',
      messageLabel: 'رسالتك وتفاصيل الطلب',
      messagePlaceholder:
        'اكتب وصفاً مختصراً لاحتياجك (نوع المكان: فندق، مطعم، فيلا، محل... والمنطقة في دهب)',
      submitBtn: 'إرسال طلب الاستشارة',
      freeNote: 'المعاينة والاستشارة الأولى مجانية داخل دهب.',
      confirmHeading: (name) => `تم تسجيل طلبك بنجاح يا ${name}`,
      confirmBodyPrefix: 'الخدمة المختارة:',
      confirmBodySuffix:
        'لتسريع الاستجابة، يمكنك إرسال ملخص طلبك الجاهز مباشرة عبر واتساب لأحد أرقامنا:',
      sendToWhatsApp: 'إرسال إلى واتساب',
      copyDetails: 'نسخ تفاصيل الطلب',
      copied: 'تم نسخ الملخص',
      recentHeading: (count) => `طلباتك المسجلة مؤخراً على هذا الجهاز (${count})`,
      clearHistory: 'مسح السجل',
      followUpWhatsApp: 'متابعة عبر واتساب',
      quickWhatsAppPrefill:
        'مرحباً فريق Compu Mob في دهب، أرغب في طلب استشارة ومعاينة مجانية.',
      validation: {
        name: 'يرجى إدخال الاسم بشكل صحيح (حرفان على الأقل).',
        phoneRequired: 'يرجى إدخال رقم الهاتف للتواصل.',
        phoneInvalid:
          'يرجى إدخال رقم هاتف صحيح (مثال: 01000512227 أو رقم دولي يبدأ بـ +).',
        service: 'يرجى اختيار نوع الخدمة المطلوبة.',
        message: 'يرجى كتابة تفاصيل مختصرة عن طلبك (8 أحرف على الأقل).',
      },
    },
    serviceDetail: {
      homeCrumb: 'الرئيسية',
      servicesCrumb: 'خدماتنا',
      serviceOf: (idx, total) => `الخدمة ${idx} من ${total}`,
      dahabTag: 'دهب، جنوب سيناء',
      whatsappDirect: 'واتساب مباشر',
      backHome: 'العودة إلى الرئيسية',
      browseAll: (count) => `تصفح جميع خدمات المركز (${count})`,
      problemEyebrow: 'المشكلة التي نحلها',
      problemHeading: 'لماذا تحتاج إلى تنفيذ احترافي لهذه الخدمة؟',
      scopeEyebrow: 'نطاق العمل',
      scopeHeading: (shortTitle) => `ماذا تشمل خدمة ${shortTitle}؟`,
      stepsEyebrow: 'خطوات التنفيذ',
      stepsHeading: 'كيف ننفذ الخدمة خطوة بخطوة',
      whyEyebrow: 'ميزة Compu Mob',
      whyHeading: 'لماذا تختارنا لهذه الخدمة؟',
      faqEyebrow: 'الأسئلة الشائعة',
      faqHeading: (shortTitle) => `أسئلة متكررة حول ${shortTitle}`,
      ctaEyebrow: 'معاينة واستشارة مجانية في دهب',
      relatedHeading: 'خدمات أخرى قد تهمك في Compu Mob',
      allServicesBtn: (count) => `كل الخدمات (${count})`,
      detailsBtn: 'تفاصيل الخدمة',
    },
    footer: {
      about:
        'المركز التقني والأمني المتكامل في دهب منذ 2006 — نخدم الفنادق، المطاعم، المحلات، الفيلات، المكاتب، المقيمين، والسياح في دهب وجنوب سيناء.',
      servicesHeading: (count) => `خدمات المركز (${count})`,
      contactHeading: 'تواصل مباشر',
      whatsappShort: 'واتساب',
      switchToLight: 'التبديل إلى الوضع النهاري',
      switchToDark: 'التبديل إلى الوضع الليلي',
      copyright: (year) =>
        `© ${year} Compu Mob — دهب، جنوب سيناء. جميع الحقوق محفوظة.`,
      mapsTermsNote: 'يستخدم هذا الموقع خدمات خرائط Google وفق شروط الاستخدام الخاصة بها.',
    },
  },

  en: {
    documentTitle: 'Compu Mob — Integrated IT & Smart Security Solutions in Dahab',
    nav: {
      home: 'Home',
      services: 'Services',
      location: 'Location & Map',
      aiHub: 'AI & Translate',
      faq: 'FAQ',
      cta: 'Free Consultation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Select language',
    },
    hero: {
      locationTag: 'Dahab, South Sinai',
      sinceTag: 'Trusted Since 2006',
      freeVisitTag: 'Free initial site inspection',
      headline: 'Integrated IT & Smart Security Solutions in Dahab',
      subtitle:
        'Compu Mob — your trusted technology partner in Dahab. From CCTV surveillance, hotel WiFi networks, and UPS power backup to computer repair and IT support, we deliver professional solutions for homes, resorts, and businesses.',
      primaryCta: 'Request Free Consultation',
      secondaryCta: 'Explore Services',
      directContactLabel: 'Direct Phone / WhatsApp:',
      showcasePrompt: '8 core technical specialties in Dahab — select one to preview:',
      viewFullDetails: 'View full service details',
      proof: {
        sinceValue: 'Since 2006',
        sinceDesc: 'Continuous field experience in Dahab & South Sinai',
        servicesValue: '8 Services',
        servicesDesc: 'IT, security, networking & power backup under one roof',
        freeVisitValue: 'Free Inspection',
        freeVisitDesc: 'On-site technical assessment in Dahab before execution',
        contractsValue: 'Maintenance',
        contractsDesc: 'Ongoing IT support contracts for hotels, cafes & offices',
      },
    },
    servicesSection: {
      eyebrow: 'Technical & Security Center Services',
      heading: 'Eight professional services covering every tech need in Dahab',
      subtitle:
        'From security camera systems, reliable WiFi coverage, and UPS power protection to IT maintenance and fast printing — each service has a dedicated plan.',
      recommendedFor: 'Recommended services for',
      showAll: 'Show all',
      detailsBtn: 'Service details',
      scopeCount: (n) => `${n} key deliverables`,
    },
    whySection: {
      eyebrow: 'Why Compu Mob?',
      heading: 'A technical partner who understands Dahab',
      subtitle:
        'Operating in a Red Sea coastal town requires weather-resistant hardware, stable high-season networking, and rapid on-site response.',
      items: [
        {
          number: '01',
          title: 'Field Experience in Dahab & South Sinai',
          description:
            'Serving Dahab since 2006 with deep knowledge of the coastal climate and hospitality sector requirements.',
        },
        {
          number: '02',
          title: 'Qualified Technical Team',
          description:
            'Engineered, properly planned systems tailored to your property rather than quick ad-hoc installations.',
        },
        {
          number: '03',
          title: 'Rapid Response',
          description:
            'Downtime cannot wait — our local Dahab technicians respond promptly for urgent commercial and home issues.',
        },
        {
          number: '04',
          title: 'Tailored Solutions',
          description:
            'Every hotel, cafe, villa, and office has unique requirements; we size hardware to your exact needs and budget.',
        },
        {
          number: '05',
          title: 'Continuous Support & Maintenance',
          description:
            'We stay with you beyond installation with preventive checks, battery replacements, and ongoing technical support.',
        },
      ],
    },
    processSection: {
      eyebrow: 'How We Work',
      heading: 'Four clear steps from consultation to smooth operation',
      steps: [
        {
          number: '01',
          title: 'Consultation',
          description: 'We listen to your goals or technical issue and clarify requirements.',
        },
        {
          number: '02',
          title: 'Site Inspection',
          description: 'We visit your Dahab property for free and recommend the optimal setup.',
        },
        {
          number: '03',
          title: 'Execution & Handover',
          description: 'Clean installation, careful configuration, and hands-on staff training.',
        },
        {
          number: '04',
          title: 'Ongoing Support',
          description: 'Scheduled maintenance and fast local support to keep systems reliable.',
        },
      ],
    },
    sectorsSection: {
      eyebrow: 'Serving Everyone in Dahab',
      heading: 'Sectors We Serve',
      subtitle:
        'Select your sector to see the most relevant IT, security, and power solutions for your property or stay in Dahab.',
      matchingCount: (n) => `${n} recommended services for this sector`,
      sectors: [
        {
          id: 'hotels',
          name: 'Hotels & Resorts',
          summary:
            'Full-property WiFi for rooms and beachfront, CCTV, smart locks, multi-zone audio, UPS power backup, and IT contracts.',
        },
        {
          id: 'restaurants',
          name: 'Restaurants & Cafes',
          summary:
            'POS cashier systems & kitchen printers, stable guest WiFi, UPS backup for cashiers, CCTV, and balanced sound systems.',
        },
        {
          id: 'shops',
          name: 'Retail Shops',
          summary:
            'Barcode & POS setups, remote CCTV monitoring, UPS power protection, alarm systems, and fast hardware repair.',
        },
        {
          id: 'homes',
          name: 'Homes & Villas',
          summary:
            'Security cameras, video intercoms & smart locks, strong whole-villa WiFi, and router UPS backup.',
        },
        {
          id: 'offices',
          name: 'Offices & Companies',
          summary:
            'Structured cabling & WiFi, UPS power protection, access control, IT support contracts, and office printing.',
        },
        {
          id: 'residents',
          name: 'Residents & Visitors',
          summary:
            'Laptop & PC repair, reliable remote-work WiFi with Mini UPS, and fast WhatsApp document printing.',
        },
      ],
    },
    mapSection: {
      eyebrow: 'Find Us on Google Maps',
      heading: 'Our Dahab Location & Interactive Directions',
      subtitle:
        'Explore our location in Dahab on the interactive map and calculate driving or walking directions from your hotel, home, or current position.',
      loadingMap: 'Loading interactive map...',
      missingApiKey: 'Google Maps API key is not configured.',
      placeLoading: 'Fetching live location details from Google Maps...',
      openInGoogleMaps: 'Open in Google Maps',
      useMyLocation: 'Use My Current Location',
      locatingUser: 'Locating you...',
      originPlaceholder: 'Search starting point in Dahab (hotel, street, area...)',
      calculateRoute: 'Get Directions',
      clearRoute: 'Clear Route',
      travelDriving: 'Driving',
      travelWalking: 'Walking',
      routeDistance: 'Distance',
      routeDuration: 'Est. Time',
      routeError: 'Could not calculate route. Try another starting point in Dahab.',
      geoError: 'Unable to access your location. Please enter a starting point manually.',
      locationConsentNote:
        'Your location is only requested when you click "Use My Current Location". Map features are subject to Google Maps Terms of Service.',
      serviceCoverageTitle: 'On-Site Field Coverage',
      serviceCoverageDesc:
        'All of Dahab (Lighthouse, Assalah, Mashraba, Eel Garden, Lagoon) and South Sinai on request.',
      phoneLabels: [
        'Line 1 — Consultations & Site Visits',
        'Line 2 — Technical Support & Orders',
      ],
    },
    aiHub: {
      eyebrow: 'Multilingual AI Desk (5 Languages)',
      heading: 'AI Technical Assistant & Real-Time Voice Translator',
      subtitle:
        'Chat with our Compu Mob technical assistant for instant recommendations, or speak live through our real-time speech-to-speech translator across Arabic, English, German, French, and Russian.',
      tabChat: 'Technical Assistant',
      tabTranslate: 'Live Speech Translator',
      chat: {
        title: 'Compu Mob Dahab Technical Assistant',
        subtitle:
          'Ask about CCTV cameras, hotel WiFi coverage, UPS sizing, POS systems, or computer repair in your language.',
        modeStandard: 'Detailed',
        modeFast: 'Fast',
        placeholder: 'Ask a technical question (e.g., What UPS size do I need for WiFi & CCTV?)',
        send: 'Send',
        thinking: 'Thinking...',
        clear: 'New chat',
        welcomeMessage:
          'Welcome to Compu Mob Dahab! How can I help you today with CCTV, WiFi networks, UPS power backup, smart security, POS, or IT support?',
        quickPrompts: [
          'How can we fix weak WiFi in our Dahab hotel rooms?',
          'What UPS capacity keeps a router and 4 cameras running?',
          'Do you offer monthly IT support contracts in Dahab?',
        ],
        errorFallback: 'Could not reach the assistant right now. Please try again.',
      },
      translate: {
        title: 'Live Speech-to-Speech Translator',
        subtitle:
          'Speak into your microphone in any language and hear instant translated audio — built for Dahab tourists, expats, and our local technicians.',
        targetLanguageLabel: 'Translate speech into:',
        voiceLabel: 'Voice:',
        voiceMirror: 'Mirror speaker voice',
        startButton: 'Start Live Translation',
        stopButton: 'Stop Session',
        connecting: 'Connecting to live translation bridge...',
        listening: 'Listening & translating live — speak now',
        idle: 'Ready — choose a target language and press Start',
        inputHeading: 'Heard (Original Speech)',
        outputHeading: 'Live Spoken Translation',
        emptyTranscript: 'Live transcripts will appear here as you speak...',
        micError: 'Please allow microphone access to start live voice translation.',
        wsError: 'Connection closed or could not start live translation session.',
      },
    },
    faqSection: {
      eyebrow: 'Clear Answers Before You Book',
      heading: 'Frequently Asked Questions',
      items: [
        {
          question: 'Is the initial site inspection free?',
          answer:
            'Yes, the first consultation and on-site assessment inside Dahab are completely free.',
        },
        {
          question: 'Which areas do you serve?',
          answer:
            'We cover all of Dahab and its surrounding neighborhoods, and serve South Sinai projects on request.',
        },
        {
          question: 'Do you offer maintenance contracts?',
          answer:
            'Yes, we provide flexible periodic maintenance and IT support contracts for hotels, restaurants, offices, and shops.',
        },
        {
          question: 'How long does installation take?',
          answer:
            'Timelines depend on project scope and are confirmed clearly right after our site inspection.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'Contact Us in Dahab',
      heading: 'Have a project or technical issue?',
      subtitle:
        'Reach out today — we visit your site in Dahab and assess your needs for free, or message us directly on WhatsApp.',
      directPhonesHeading: 'Direct Phone & WhatsApp Numbers',
      callBtn: 'Call Now',
      whatsappBtn: 'WhatsApp',
      coverageHeading: 'Field Service Area',
      coverageText: 'All of Dahab & surroundings — plus South Sinai upon request.',
      formTitle: 'Request a Free Consultation or Site Visit',
      formSubtitle:
        'Fill in your details below to log your request and send a pre-formatted summary via WhatsApp.',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name or business name',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: '+2010xxxxxxxx',
      serviceLabel: 'Service Type',
      generalOption: 'General Consultation / Multi-Service Project',
      messageLabel: 'Your Message & Details',
      messagePlaceholder:
        'Briefly describe your request (property type: hotel, cafe, villa, shop... and area in Dahab)',
      submitBtn: 'Submit Consultation Request',
      freeNote: 'First consultation and inspection in Dahab are free.',
      confirmHeading: (name) => `Request logged successfully, ${name}`,
      confirmBodyPrefix: 'Selected service:',
      confirmBodySuffix:
        'For the fastest reply, send your prepared request summary directly on WhatsApp:',
      sendToWhatsApp: 'Send to WhatsApp',
      copyDetails: 'Copy Summary',
      copied: 'Copied',
      recentHeading: (count) => `Your recent requests on this device (${count})`,
      clearHistory: 'Clear history',
      followUpWhatsApp: 'Continue on WhatsApp',
      quickWhatsAppPrefill:
        'Hello Compu Mob Dahab team, I would like to request a free consultation and site inspection.',
      validation: {
        name: 'Please enter a valid name (at least 2 characters).',
        phoneRequired: 'Please enter your phone number.',
        phoneInvalid:
          'Please enter a valid phone number (e.g., 01000512227 or international format starting with +).',
        service: 'Please select a service.',
        message: 'Please enter brief details about your request (at least 8 characters).',
      },
    },
    serviceDetail: {
      homeCrumb: 'Home',
      servicesCrumb: 'Services',
      serviceOf: (idx, total) => `Service ${idx} of ${total}`,
      dahabTag: 'Dahab, South Sinai',
      whatsappDirect: 'Direct WhatsApp',
      backHome: 'Back to Home',
      browseAll: (count) => `All Compu Mob Services (${count})`,
      problemEyebrow: 'The Problem We Solve',
      problemHeading: 'Why professional engineering matters here',
      scopeEyebrow: 'Scope of Work',
      scopeHeading: (shortTitle) => `What ${shortTitle} includes`,
      stepsEyebrow: 'Delivery Process',
      stepsHeading: 'How we execute step by step',
      whyEyebrow: 'The Compu Mob Advantage',
      whyHeading: 'Why choose us for this service?',
      faqEyebrow: 'Service FAQ',
      faqHeading: (shortTitle) => `Common questions about ${shortTitle}`,
      ctaEyebrow: 'Free site inspection in Dahab',
      relatedHeading: 'Other Compu Mob services you may need',
      allServicesBtn: (count) => `All services (${count})`,
      detailsBtn: 'Service details',
    },
    footer: {
      about:
        'Full-service IT & smart security center in Dahab since 2006 — serving hotels, restaurants, shops, villas, offices, residents, and travelers across South Sinai.',
      servicesHeading: (count) => `Our Services (${count})`,
      contactHeading: 'Direct Contact',
      whatsappShort: 'WhatsApp',
      switchToLight: 'Switch to Light Mode',
      switchToDark: 'Switch to Dark Mode',
      copyright: (year) =>
        `© ${year} Compu Mob — Dahab, South Sinai. All rights reserved.`,
      mapsTermsNote: 'This site integrates Google Maps subject to Google Maps End User Terms.',
    },
  },

  de: {
    documentTitle: 'Compu Mob — Ganzheitliche IT- & Sicherheitslösungen in Dahab',
    nav: {
      home: 'Startseite',
      services: 'Leistungen',
      location: 'Standort & Karte',
      aiHub: 'KI & Übersetzer',
      faq: 'FAQ',
      cta: 'Kostenlose Beratung',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
      languageLabel: 'Sprache wählen',
    },
    hero: {
      locationTag: 'Dahab, Südsinai',
      sinceTag: 'Vertrauen seit 2006',
      freeVisitTag: 'Kostenlose Erstbesichtigung vor Ort',
      headline: 'Ganzheitliche IT- & Sicherheitslösungen in Dahab',
      subtitle:
        'Compu Mob — Ihr zuverlässiger Technikpartner in Dahab. Von Videoüberwachung, Hotel-WLAN und USV-Notstromlösungen bis zu Computerreparatur und IT-Support für Privathaushalte, Hotels und Unternehmen.',
      primaryCta: 'Kostenlose Beratung anfragen',
      secondaryCta: 'Leistungen entdecken',
      directContactLabel: 'Direkt Telefon / WhatsApp:',
      showcasePrompt: '8 Fachbereiche in Dahab — Leistung zur Vorschau wählen:',
      viewFullDetails: 'Alle Leistungsdetails ansehen',
      proof: {
        sinceValue: 'Seit 2006',
        sinceDesc: 'Praxiserfahrung vor Ort in Dahab und Südsinai',
        servicesValue: '8 Bereiche',
        servicesDesc: 'IT, Sicherheit, Netzwerk & USV-Stromschutz aus einer Hand',
        freeVisitValue: 'Gratis-Check',
        freeVisitDesc: 'Kostenlose Vor-Ort-Begehung in Dahab vor Umsetzung',
        contractsValue: 'Wartung',
        contractsDesc: 'Laufende IT-Wartungsverträge für Hotels, Cafés & Büros',
      },
    },
    servicesSection: {
      eyebrow: 'Leistungen unseres Technikzentrums',
      heading: 'Acht professionelle Leistungen für Ihren Technikbedarf in Dahab',
      subtitle:
        'Von professioneller Videoüberwachung, stabilem WLAN und USV-Anlagen bis zu PC-Service und Druckservice — strukturiert geplant und sauber umgesetzt.',
      recommendedFor: 'Empfohlene Leistungen für',
      showAll: 'Alle anzeigen',
      detailsBtn: 'Details ansehen',
      scopeCount: (n) => `${n} Leistungspunkte`,
    },
    whySection: {
      eyebrow: 'Warum Compu Mob?',
      heading: 'Ein Technikpartner, der Dahab genau kennt',
      subtitle:
        'Das Küstenklima am Roten Meer verlangt robuste Hardware, stabile Netze in der Hochsaison und schnelle Vor-Ort-Hilfe.',
      items: [
        {
          number: '01',
          title: 'Erfahrung in Dahab & Südsinai',
          description:
            'Seit 2006 vor Ort — wir kennen die Anforderungen von Hotels, Tauchzentren, Villen und dem Küstenklima.',
        },
        {
          number: '02',
          title: 'Qualifiziertes Fachteam',
          description:
            'Durchdachte technische Konzepte statt einfacher Standardmontage.',
        },
        {
          number: '03',
          title: 'Schnelle Reaktionszeit',
          description:
            'Ausfälle warten nicht — unser lokales Team in Dahab hilft zügig und zuverlässig.',
        },
        {
          number: '04',
          title: 'Maßgeschneiderte Lösungen',
          description:
            'Jedes Objekt ist anders; wir planen exakt nach Fläche, Nutzerzahl und Budget.',
        },
        {
          number: '05',
          title: 'Laufende Wartung & Support',
          description:
            'Auch nach der Installation bleiben wir Ihr Ansprechpartner für Wartung und Erweiterungen.',
        },
      ],
    },
    processSection: {
      eyebrow: 'Unser Ablauf',
      heading: 'In vier klaren Schritten zur fertigen Lösung',
      steps: [
        {
          number: '01',
          title: 'Beratung',
          description: 'Wir klären Ihren Bedarf oder das technische Problem im Detail.',
        },
        {
          number: '02',
          title: 'Vor-Ort-Begehung',
          description: 'Kostenlose Prüfung in Dahab und transparente Empfehlung.',
        },
        {
          number: '03',
          title: 'Umsetzung & Übergabe',
          description: 'Saubere Installation, Einrichtung und Einweisung Ihres Teams.',
        },
        {
          number: '04',
          title: 'Betreuung & Wartung',
          description: 'Regelmäßige Wartung und schneller Support vor Ort.',
        },
      ],
    },
    sectorsSection: {
      eyebrow: 'Für alle Zielgruppen in Dahab',
      heading: 'Branchen, die wir betreuen',
      subtitle:
        'Wählen Sie Ihren Bereich, um die passendsten IT-, Sicherheits- und Energielösungen zu sehen.',
      matchingCount: (n) => `${n} passende Leistungen für diesen Bereich`,
      sectors: [
        {
          id: 'hotels',
          name: 'Hotels & Resorts',
          summary:
            'Flächendeckendes WLAN, CCTV-Kameras, smarte Türschlösser, Beschallung, USV-Schutz und Wartungsverträge.',
        },
        {
          id: 'restaurants',
          name: 'Restaurants & Cafés',
          summary:
            'POS-Kassensysteme & Küchendrucker, stabiles Gäste-WLAN, USV für Kassen, Kameras und Raumklang.',
        },
        {
          id: 'shops',
          name: 'Einzelhandel',
          summary:
            'Kassen- & Barcodesysteme, Fernüberwachung per App, USV-Schutz, Alarmanlagen und schnelle Reparatur.',
        },
        {
          id: 'homes',
          name: 'Häuser & Villen',
          summary:
            'Kameras, Video-Gegensprechanlagen, smarte Schlösser, starkes Haus-WLAN und Router-USV.',
        },
        {
          id: 'offices',
          name: 'Büros & Firmen',
          summary:
            'Netzwerkverkabelung & WLAN, USV-Absicherung, Zutrittskontrolle, IT-Support und Büroservice.',
        },
        {
          id: 'residents',
          name: 'Bewohner & Gäste',
          summary:
            'Laptop- & PC-Reparatur, stabiles Remote-Work-Internet mit Mini-USV und WhatsApp-Druckservice.',
        },
      ],
    },
    mapSection: {
      eyebrow: 'Standort auf Google Maps',
      heading: 'Unser Standort in Dahab & Routenplaner',
      subtitle:
        'Finden Sie uns direkt auf der interaktiven Karte und berechnen Sie die Route zu Fuß oder mit dem Auto ab Ihrem Hotel oder Standort.',
      loadingMap: 'Interaktive Karte wird geladen...',
      missingApiKey: 'Google Maps API-Schlüssel ist nicht konfiguriert.',
      placeLoading: 'Standortdaten werden von Google Maps geladen...',
      openInGoogleMaps: 'In Google Maps öffnen',
      useMyLocation: 'Meinen Standort nutzen',
      locatingUser: 'Standort wird ermittelt...',
      originPlaceholder: 'Startpunkt in Dahab suchen (Hotel, Straße, Viertel...)',
      calculateRoute: 'Route berechnen',
      clearRoute: 'Route löschen',
      travelDriving: 'Auto',
      travelWalking: 'Zu Fuß',
      routeDistance: 'Entfernung',
      routeDuration: 'Fahr-/Gehzeit',
      routeError: 'Route konnte nicht berechnet werden. Bitte anderen Startpunkt wählen.',
      geoError: 'Standortzugriff fehlgeschlagen. Bitte Startpunkt manuell eingeben.',
      locationConsentNote:
        'Ihr Standort wird nur nach Klick auf „Meinen Standort nutzen“ abgefragt. Es gelten die Google Maps Nutzungsbedingungen.',
      serviceCoverageTitle: 'Einsatzgebiet vor Ort',
      serviceCoverageDesc:
        'Gesamtes Stadtgebiet Dahab (Lighthouse, Assalah, Mashraba, Lagoon) sowie Südsinai auf Anfrage.',
      phoneLabels: [
        'Leitung 1 — Beratung & Besichtigung',
        'Leitung 2 — Support & Aufträge',
      ],
    },
    aiHub: {
      eyebrow: 'Mehrsprachiger KI-Service (5 Sprachen)',
      heading: 'KI-Technikberater & Live-Sprachübersetzer',
      subtitle:
        'Stellen Sie unserem Compu Mob KI-Berater sofort Fragen auf Deutsch oder nutzen Sie den Echtzeit-Sprachübersetzer für direkte Gespräche zwischen Arabisch, Englisch, Deutsch, Französisch und Russisch.',
      tabChat: 'Technik-Berater',
      tabTranslate: 'Live-Sprachübersetzer',
      chat: {
        title: 'Compu Mob Dahab Technik-Assistent',
        subtitle:
          'Fragen Sie zu CCTV, Hotel-WLAN, USV-Leistung, POS-Kassen oder Computerreparatur.',
        modeStandard: 'Ausführlich',
        modeFast: 'Schnell',
        placeholder: 'Ihre technische Frage (z. B. Welche USV brauche ich für Router & Kameras?)',
        send: 'Senden',
        thinking: 'Wird bearbeitet...',
        clear: 'Neuer Chat',
        welcomeMessage:
          'Willkommen bei Compu Mob Dahab! Wie kann ich Ihnen heute bei Videoüberwachung, WLAN, USV-Stromschutz, Smart Security, POS oder IT-Support helfen?',
        quickPrompts: [
          'Wie verbessern wir das WLAN in unserem Hotel in Dahab?',
          'Welche USV-Größe reicht für Router und 4 Kameras?',
          'Bieten Sie monatliche IT-Wartungsverträge an?',
        ],
        errorFallback: 'Der Assistent ist momentan nicht erreichbar. Bitte erneut versuchen.',
      },
      translate: {
        title: 'Echtzeit-Sprachübersetzer (Speech-to-Speech)',
        subtitle:
          'Sprechen Sie in einer beliebigen Sprache ins Mikrofon und hören Sie die sofortige Übersetzung — ideal für Gäste in Dahab und unser Technikteam.',
        targetLanguageLabel: 'Übersetzen in:',
        voiceLabel: 'Stimme:',
        voiceMirror: 'Sprecherstimme spiegeln',
        startButton: 'Live-Übersetzung starten',
        stopButton: 'Sitzung beenden',
        connecting: 'Verbindung zum Übersetzungsdienst...',
        listening: 'Hört zu & übersetzt live — bitte sprechen',
        idle: 'Bereit — Zielsprache wählen und starten',
        inputHeading: 'Erkannt (Originalsprache)',
        outputHeading: 'Live-Übersetzung',
        emptyTranscript: 'Die Live-Transkription erscheint hier beim Sprechen...',
        micError: 'Bitte erlauben Sie den Mikrofonzugriff für die Live-Übersetzung.',
        wsError: 'Verbindung unterbrochen oder Sitzung konnte nicht gestartet werden.',
      },
    },
    faqSection: {
      eyebrow: 'Klare Antworten vorab',
      heading: 'Häufig gestellte Fragen',
      items: [
        {
          question: 'Ist die Erstbesichtigung kostenlos?',
          answer: 'Ja, die Erstberatung und Besichtigung innerhalb von Dahab sind kostenlos.',
        },
        {
          question: 'Welche Gebiete decken Sie ab?',
          answer: 'Wir betreuen ganz Dahab und Umgebung sowie Projekte im Südsinai auf Anfrage.',
        },
        {
          question: 'Bieten Sie Wartungsverträge an?',
          answer:
            'Ja, wir bieten flexible Wartungs- und IT-Supportverträge für Hotels, Restaurants und Unternehmen.',
        },
        {
          question: 'Wie lange dauert die Umsetzung?',
          answer:
            'Die Dauer hängt vom Projektumfang ab und wird nach der Besichtigung verbindlich festgelegt.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'Kontakt in Dahab',
      heading: 'Haben Sie ein Projekt oder ein technisches Problem?',
      subtitle:
        'Kontaktieren Sie uns heute — wir kommen kostenlos zur Einschätzung vorbei oder antworten direkt per WhatsApp.',
      directPhonesHeading: 'Direkte Telefon- & WhatsApp-Nummern',
      callBtn: 'Anrufen',
      whatsappBtn: 'WhatsApp',
      coverageHeading: 'Servicegebiet',
      coverageText: 'Ganz Dahab & Umgebung — Südsinai nach Absprache.',
      formTitle: 'Kostenlose Beratung oder Besichtigung anfragen',
      formSubtitle:
        'Füllen Sie das Formular aus, um Ihre Anfrage zu speichern und direkt per WhatsApp zu senden.',
      nameLabel: 'Name',
      namePlaceholder: 'Ihr Name oder Firmenname',
      phoneLabel: 'Telefon / WhatsApp',
      phonePlaceholder: '+49... oder 010xxxxxxxx',
      serviceLabel: 'Leistung',
      generalOption: 'Allgemeine Beratung / Kombiprojekt',
      messageLabel: 'Ihre Nachricht & Details',
      messagePlaceholder:
        'Kurze Beschreibung (Hotel, Café, Villa, Geschäft... und Standort in Dahab)',
      submitBtn: 'Beratungsanfrage senden',
      freeNote: 'Erstberatung und Besichtigung in Dahab sind kostenlos.',
      confirmHeading: (name) => `Anfrage erfolgreich erfasst, ${name}`,
      confirmBodyPrefix: 'Gewählte Leistung:',
      confirmBodySuffix:
        'Für eine besonders schnelle Rückmeldung senden Sie Ihre Zusammenfassung direkt über WhatsApp:',
      sendToWhatsApp: 'Per WhatsApp senden',
      copyDetails: 'Details kopieren',
      copied: 'Kopiert',
      recentHeading: (count) => `Ihre letzten Anfragen auf diesem Gerät (${count})`,
      clearHistory: 'Verlauf löschen',
      followUpWhatsApp: 'Auf WhatsApp fortsetzen',
      quickWhatsAppPrefill:
        'Hallo Compu Mob Team in Dahab, ich möchte eine kostenlose Beratung und Besichtigung anfragen.',
      validation: {
        name: 'Bitte geben Sie einen gültigen Namen ein (mind. 2 Zeichen).',
        phoneRequired: 'Bitte geben Sie eine Telefonnummer ein.',
        phoneInvalid:
          'Bitte gültige Nummer eingeben (z. B. 01000512227 oder international mit +).',
        service: 'Bitte wählen Sie eine Leistung aus.',
        message: 'Bitte beschreiben Sie Ihr Anliegen kurz (mind. 8 Zeichen).',
      },
    },
    serviceDetail: {
      homeCrumb: 'Startseite',
      servicesCrumb: 'Leistungen',
      serviceOf: (idx, total) => `Leistung ${idx} von ${total}`,
      dahabTag: 'Dahab, Südsinai',
      whatsappDirect: 'Direkt WhatsApp',
      backHome: 'Zurück zur Startseite',
      browseAll: (count) => `Alle Leistungen (${count})`,
      problemEyebrow: 'Welches Problem wir lösen',
      problemHeading: 'Warum professionelle Umsetzung entscheidend ist',
      scopeEyebrow: 'Leistungsumfang',
      scopeHeading: (shortTitle) => `Was ${shortTitle} umfasst`,
      stepsEyebrow: 'Umsetzung',
      stepsHeading: 'Unser Ablauf Schritt für Schritt',
      whyEyebrow: 'Ihr Vorteil mit Compu Mob',
      whyHeading: 'Warum wir der richtige Partner sind',
      faqEyebrow: 'Fragen zur Leistung',
      faqHeading: (shortTitle) => `Häufige Fragen zu ${shortTitle}`,
      ctaEyebrow: 'Kostenlose Vor-Ort-Besichtigung in Dahab',
      relatedHeading: 'Weitere passende Leistungen von Compu Mob',
      allServicesBtn: (count) => `Alle Leistungen (${count})`,
      detailsBtn: 'Details ansehen',
    },
    footer: {
      about:
        'Ihr professionelles IT- und Sicherheitszentrum in Dahab seit 2006 — für Hotels, Restaurants, Geschäfte, Villen, Büros, Bewohner und Urlauber.',
      servicesHeading: (count) => `Leistungen (${count})`,
      contactHeading: 'Direktkontakt',
      whatsappShort: 'WhatsApp',
      switchToLight: 'Heller Modus',
      switchToDark: 'Dunkler Modus',
      copyright: (year) =>
        `© ${year} Compu Mob — Dahab, Südsinai. Alle Rechte vorbehalten.`,
      mapsTermsNote: 'Diese Website nutzt Google Maps gemäß den Google Maps Nutzungsbedingungen.',
    },
  },

  fr: {
    documentTitle: 'Compu Mob — Solutions IT & Sécurité Intelligente à Dahab',
    nav: {
      home: 'Accueil',
      services: 'Services',
      location: 'Localisation',
      aiHub: 'IA & Traduction',
      faq: 'FAQ',
      cta: 'Devis Gratuit',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      languageLabel: 'Choisir la langue',
    },
    hero: {
      locationTag: 'Dahab, Sinaï du Sud',
      sinceTag: 'Fiable depuis 2006',
      freeVisitTag: 'Visite et diagnostic gratuits',
      headline: 'Solutions IT & Sécurité Intelligente à Dahab',
      subtitle:
        'Compu Mob — votre partenaire technologique de confiance à Dahab. Vidéosurveillance CCTV, réseaux WiFi hôteliers, onduleurs UPS, maintenance informatique et support technique pour maisons, hôtels et entreprises.',
      primaryCta: 'Demander un conseil gratuit',
      secondaryCta: 'Découvrir nos services',
      directContactLabel: 'Téléphone / WhatsApp direct :',
      showcasePrompt: '8 expertises à Dahab — sélectionnez un service pour l’aperçu :',
      viewFullDetails: 'Voir tous les détails du service',
      proof: {
        sinceValue: 'Depuis 2006',
        sinceDesc: 'Expérience terrain continue à Dahab et au Sinaï du Sud',
        servicesValue: '8 Services',
        servicesDesc: 'IT, sécurité, réseau et secours électrique UPS réunis',
        freeVisitValue: 'Visite Gratuite',
        freeVisitDesc: 'Évaluation technique sur place à Dahab avant travaux',
        contractsValue: 'Contrats',
        contractsDesc: 'Maintenance régulière pour hôtels, cafés et bureaux',
      },
    },
    servicesSection: {
      eyebrow: 'Services du Centre Technique',
      heading: 'Huit services professionnels pour tous vos besoins à Dahab',
      subtitle:
        'De la vidéosurveillance, couverture WiFi et protection UPS jusqu’au dépannage informatique et l’impression rapide — chaque projet suit un plan rigoureux.',
      recommendedFor: 'Services recommandés pour',
      showAll: 'Tout afficher',
      detailsBtn: 'Détails du service',
      scopeCount: (n) => `${n} volets clés`,
    },
    whySection: {
      eyebrow: 'Pourquoi Compu Mob ?',
      heading: 'Un partenaire technique qui connaît Dahab',
      subtitle:
        'Le climat côtier de la mer Rouge exige du matériel résistant, des réseaux stables en haute saison et une intervention locale rapide.',
      items: [
        {
          number: '01',
          title: 'Expérience terrain à Dahab & Sinaï du Sud',
          description:
            'Présents depuis 2006, nous maîtrisons les besoins des établissements touristiques, villas et résidents.',
        },
        {
          number: '02',
          title: 'Équipe technique qualifiée',
          description:
            'Des architectures réfléchies et durables plutôt que de simples poses rapides.',
        },
        {
          number: '03',
          title: 'Intervention rapide',
          description:
            'Une panne n’attend pas — nos techniciens locaux interviennent rapidement à Dahab.',
        },
        {
          number: '04',
          title: 'Solutions sur mesure',
          description:
            'Chaque client a des besoins propres ; nous dimensionnons votre installation selon votre budget.',
        },
        {
          number: '05',
          title: 'Suivi & maintenance continue',
          description:
            'Nous assurons l’entretien, le suivi technique et les évolutions bien après la mise en service.',
        },
      ],
    },
    processSection: {
      eyebrow: 'Notre Méthode',
      heading: 'Quatre étapes claires de l’étude à la mise en service',
      steps: [
        {
          number: '01',
          title: 'Écoute & Conseil',
          description: 'Nous analysons votre projet ou votre panne avec précision.',
        },
        {
          number: '02',
          title: 'Visite sur site',
          description: 'Évaluation gratuite à Dahab et proposition technique adaptée.',
        },
        {
          number: '03',
          title: 'Installation & Formation',
          description: 'Pose soignée, paramétrage complet et formation à l’usage.',
        },
        {
          number: '04',
          title: 'Support & Suivi',
          description: 'Maintenance préventive et assistance technique réactive.',
        },
      ],
    },
    sectorsSection: {
      eyebrow: 'Au service de tous à Dahab',
      heading: 'Secteurs accompagnés',
      subtitle:
        'Choisissez votre secteur pour consulter les solutions IT, sécurité et énergie les mieux adaptées.',
      matchingCount: (n) => `${n} services adaptés à ce secteur`,
      sectors: [
        {
          id: 'hotels',
          name: 'Hôtels & Resorts',
          summary:
            'WiFi intégral chambres et plage, CCTV, serrures connectées, sonorisation, onduleurs UPS et contrats IT.',
        },
        {
          id: 'restaurants',
          name: 'Restaurants & Cafés',
          summary:
            'Caisses POS et imprimantes cuisine, WiFi clients stable, secours UPS, caméras et audio multi-zones.',
        },
        {
          id: 'shops',
          name: 'Commerces',
          summary:
            'Points de vente & code-barres, surveillance mobile, protection UPS, alarmes et dépannage rapide.',
        },
        {
          id: 'homes',
          name: 'Maisons & Villas',
          summary:
            'Vidéosurveillance, visiophones, serrures intelligentes, WiFi intégral et onduleur pour routeur.',
        },
        {
          id: 'offices',
          name: 'Bureaux & Sociétés',
          summary:
            'Câblage réseau & WiFi, onduleurs UPS, contrôle d’accès, maintenance informatique et impression.',
        },
        {
          id: 'residents',
          name: 'Résidents & Voyageurs',
          summary:
            'Réparation PC/Mac, WiFi télétravail avec Mini UPS et impression rapide via WhatsApp.',
        },
      ],
    },
    mapSection: {
      eyebrow: 'Localisation Google Maps',
      heading: 'Nous trouver à Dahab & calculer votre itinéraire',
      subtitle:
        'Localisez notre centre sur la carte interactive et calculez l’itinéraire en voiture ou à pied depuis votre hôtel ou position actuelle.',
      loadingMap: 'Chargement de la carte interactive...',
      missingApiKey: 'La clé API Google Maps n’est pas configurée.',
      placeLoading: 'Chargement des coordonnées Google Maps...',
      openInGoogleMaps: 'Ouvrir dans Google Maps',
      useMyLocation: 'Utiliser ma position',
      locatingUser: 'Localisation en cours...',
      originPlaceholder: 'Point de départ à Dahab (hôtel, rue, quartier...)',
      calculateRoute: 'Calculer l’itinéraire',
      clearRoute: 'Effacer',
      travelDriving: 'En voiture',
      travelWalking: 'À pied',
      routeDistance: 'Distance',
      routeDuration: 'Durée estimée',
      routeError: 'Impossible de calculer l’itinéraire. Essayez un autre point de départ.',
      geoError: 'Position inaccessible. Saisissez votre point de départ manuellement.',
      locationConsentNote:
        'Votre position n’est demandée qu’en cliquant sur « Utiliser ma position ». L’usage de la carte est régi par les conditions Google Maps.',
      serviceCoverageTitle: 'Zone d’intervention terrain',
      serviceCoverageDesc:
        'Tout Dahab (Lighthouse, Assalah, Mashraba, Lagoon) et le Sinaï du Sud sur demande.',
      phoneLabels: [
        'Ligne 1 — Conseils & Visites',
        'Ligne 2 — Support & Commandes',
      ],
    },
    aiHub: {
      eyebrow: 'Accueil IA Multilingue (5 Langues)',
      heading: 'Assistant Technique IA & Traducteur Vocal en Direct',
      subtitle:
        'Discutez avec notre conseiller IA Compu Mob en français ou utilisez la traduction vocale instantanée entre arabe, anglais, allemand, français et russe.',
      tabChat: 'Assistant Technique',
      tabTranslate: 'Traducteur Vocal Live',
      chat: {
        title: 'Conseiller Technique Compu Mob Dahab',
        subtitle:
          'Posez vos questions sur les caméras CCTV, le WiFi hôtelier, les onduleurs UPS, les caisses POS ou la maintenance.',
        modeStandard: 'Détaillé',
        modeFast: 'Rapide',
        placeholder: 'Votre question (ex. Quel onduleur UPS pour un routeur et des caméras ?)',
        send: 'Envoyer',
        thinking: 'Réflexion en cours...',
        clear: 'Nouvelle discussion',
        welcomeMessage:
          'Bienvenue chez Compu Mob Dahab ! Comment puis-je vous aider aujourd’hui pour la vidéosurveillance, le WiFi, les onduleurs UPS, la sécurité ou le dépannage ?',
        quickPrompts: [
          'Comment assurer un WiFi stable dans un hôtel à Dahab ?',
          'Quelle puissance d’onduleur UPS choisir pour un routeur et 4 caméras ?',
          'Proposez-vous des contrats de maintenance mensuels ?',
        ],
        errorFallback: 'Impossible de joindre l’assistant pour le moment. Veuillez réessayer.',
      },
      translate: {
        title: 'Traducteur Vocal en Temps Réel (Speech-to-Speech)',
        subtitle:
          'Parlez dans votre micro dans la langue de votre choix et écoutez la traduction immédiate — idéal pour les visiteurs à Dahab et nos techniciens.',
        targetLanguageLabel: 'Traduire vers :',
        voiceLabel: 'Voix :',
        voiceMirror: 'Reproduire la voix du locuteur',
        startButton: 'Démarrer la traduction vocale',
        stopButton: 'Arrêter la session',
        connecting: 'Connexion au service de traduction en direct...',
        listening: 'Écoute et traduction en direct — parlez maintenant',
        idle: 'Prêt — sélectionnez la langue cible puis démarrez',
        inputHeading: 'Entendu (Original)',
        outputHeading: 'Traduction vocale en direct',
        emptyTranscript: 'La transcription apparaîtra ici en temps réel...',
        micError: 'Veuillez autoriser l’accès au microphone pour la traduction vocale.',
        wsError: 'Connexion interrompue ou impossible de démarrer la session.',
      },
    },
    faqSection: {
      eyebrow: 'Réponses claires avant contact',
      heading: 'Questions Fréquentes',
      items: [
        {
          question: 'La visite de diagnostic est-elle gratuite ?',
          answer: 'Oui, la première consultation et la visite sur place à Dahab sont gratuites.',
        },
        {
          question: 'Quelles zones couvrez-vous ?',
          answer:
            'Nous intervenons dans tout Dahab et ses alentours, ainsi que dans le Sinaï du Sud sur demande.',
        },
        {
          question: 'Proposez-vous des contrats de maintenance ?',
          answer:
            'Oui, nous proposons des contrats d’entretien et de support IT régulier pour hôtels, restaurants et sociétés.',
        },
        {
          question: 'Combien de temps dure l’installation ?',
          answer:
            'Le délai dépend de l’ampleur du projet et est précisé dès la visite technique.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'Contact à Dahab',
      heading: 'Un projet ou une panne technique ?',
      subtitle:
        'Contactez-nous dès aujourd’hui — visite et évaluation gratuites à Dahab, ou message direct via WhatsApp.',
      directPhonesHeading: 'Numéros Directs Téléphone & WhatsApp',
      callBtn: 'Appeler',
      whatsappBtn: 'WhatsApp',
      coverageHeading: 'Zone couverte',
      coverageText: 'Tout Dahab & environs — Sinaï du Sud sur demande.',
      formTitle: 'Demander une consultation ou visite gratuite',
      formSubtitle:
        'Remplissez ce formulaire pour enregistrer votre demande et l’envoyer en un clic sur WhatsApp.',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom ou nom de l’établissement',
      phoneLabel: 'Téléphone / WhatsApp',
      phonePlaceholder: '+33... ou 010xxxxxxxx',
      serviceLabel: 'Service souhaité',
      generalOption: 'Conseil général / Projet multi-services',
      messageLabel: 'Votre message & détails',
      messagePlaceholder:
        'Décrivez brièvement votre besoin (hôtel, café, villa, boutique... et quartier à Dahab)',
      submitBtn: 'Envoyer la demande',
      freeNote: 'La première consultation et la visite à Dahab sont gratuites.',
      confirmHeading: (name) => `Demande enregistrée avec succès, ${name}`,
      confirmBodyPrefix: 'Service sélectionné :',
      confirmBodySuffix:
        'Pour une réponse encore plus rapide, envoyez votre récapitulatif directement sur WhatsApp :',
      sendToWhatsApp: 'Envoyer sur WhatsApp',
      copyDetails: 'Copier le résumé',
      copied: 'Copié',
      recentHeading: (count) => `Vos demandes récentes sur cet appareil (${count})`,
      clearHistory: 'Effacer l’historique',
      followUpWhatsApp: 'Continuer sur WhatsApp',
      quickWhatsAppPrefill:
        'Bonjour l’équipe Compu Mob à Dahab, je souhaite demander une consultation et visite gratuites.',
      validation: {
        name: 'Veuillez saisir un nom valide (au moins 2 caractères).',
        phoneRequired: 'Veuillez saisir votre numéro de téléphone.',
        phoneInvalid:
          'Numéro invalide (ex. 01000512227 ou format international commençant par +).',
        service: 'Veuillez sélectionner un service.',
        message: 'Veuillez décrire brièvement votre demande (au moins 8 caractères).',
      },
    },
    serviceDetail: {
      homeCrumb: 'Accueil',
      servicesCrumb: 'Services',
      serviceOf: (idx, total) => `Service ${idx} sur ${total}`,
      dahabTag: 'Dahab, Sinaï du Sud',
      whatsappDirect: 'WhatsApp direct',
      backHome: 'Retour à l’accueil',
      browseAll: (count) => `Tous les services (${count})`,
      problemEyebrow: 'Le problème résolu',
      problemHeading: 'Pourquoi une mise en œuvre professionnelle est essentielle',
      scopeEyebrow: 'Contenu du service',
      scopeHeading: (shortTitle) => `Ce que comprend ${shortTitle}`,
      stepsEyebrow: 'Étapes de réalisation',
      stepsHeading: 'Comment nous intervenons étape par étape',
      whyEyebrow: 'L’atout Compu Mob',
      whyHeading: 'Pourquoi nous choisir pour ce service ?',
      faqEyebrow: 'Questions fréquentes',
      faqHeading: (shortTitle) => `Questions courantes sur ${shortTitle}`,
      ctaEyebrow: 'Visite et diagnostic gratuits à Dahab',
      relatedHeading: 'Autres services Compu Mob utiles',
      allServicesBtn: (count) => `Tous les services (${count})`,
      detailsBtn: 'Détails du service',
    },
    footer: {
      about:
        'Centre technique et de sécurité intelligente à Dahab depuis 2006 — au service des hôtels, restaurants, commerces, villas, bureaux, résidents et voyageurs.',
      servicesHeading: (count) => `Nos Services (${count})`,
      contactHeading: 'Contact Direct',
      whatsappShort: 'WhatsApp',
      switchToLight: 'Mode clair',
      switchToDark: 'Mode sombre',
      copyright: (year) =>
        `© ${year} Compu Mob — Dahab, Sinaï du Sud. Tous droits réservés.`,
      mapsTermsNote: 'Ce site utilise Google Maps conformément aux conditions d’utilisation Google Maps.',
    },
  },

  ru: {
    documentTitle: 'Compu Mob — Комплексные IT и системы безопасности в Дахабе',
    nav: {
      home: 'Главная',
      services: 'Услуги',
      location: 'Карта',
      aiHub: 'ИИ и Перевод',
      faq: 'Вопросы',
      cta: 'Консультация',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      languageLabel: 'Выбрать язык',
    },
    hero: {
      locationTag: 'Дахаб, Южный Синай',
      sinceTag: 'Надёжность с 2006 года',
      freeVisitTag: 'Бесплатный осмотр объекта',
      headline: 'Комплексные IT и системы безопасности в Дахабе',
      subtitle:
        'Compu Mob — ваш надёжный технологический партнёр в Дахабе. Видеонаблюдение CCTV, стабильный WiFi для отелей и кафе, источники бесперебойного питания UPS, ремонт компьютеров и IT-поддержка для домов и бизнеса.',
      primaryCta: 'Заказать бесплатную консультацию',
      secondaryCta: 'Смотреть услуги',
      directContactLabel: 'Прямой телефон / WhatsApp:',
      showcasePrompt: '8 направлений центра в Дахабе — выберите услугу для обзора:',
      viewFullDetails: 'Подробнее об услуге',
      proof: {
        sinceValue: 'С 2006 года',
        sinceDesc: 'Опыт работы в Дахабе и Южном Синае',
        servicesValue: '8 услуг',
        servicesDesc: 'IT, безопасность, сети и резервное питание UPS в одном центре',
        freeVisitValue: 'Бесплатный выезд',
        freeVisitDesc: 'Осмотр и оценка объекта в Дахабе до начала работ',
        contractsValue: 'Обслуживание',
        contractsDesc: 'Регулярная IT-поддержка отелей, кафе и офисов',
      },
    },
    servicesSection: {
      eyebrow: 'Услуги технического центра',
      heading: 'Восемь профессиональных направлений для любых задач в Дахабе',
      subtitle:
        'От систем видеонаблюдения, бесшовного WiFi и защиты питания UPS до ремонта техники и быстрой печати — чёткий план и гарантия на работу.',
      recommendedFor: 'Рекомендуемые услуги для сектора:',
      showAll: 'Показать все',
      detailsBtn: 'Подробнее',
      scopeCount: (n) => `${n} направления работ`,
    },
    whySection: {
      eyebrow: 'Почему Compu Mob?',
      heading: 'Технический партнёр, который знает специфику Дахаба',
      subtitle:
        'Прибрежный климат Красного моря требует защищённого оборудования, стабильных сетей в высокий сезон и быстрого выезда на объект.',
      items: [
        {
          number: '01',
          title: 'Опыт работы в Дахабе и Южном Синае',
          description:
            'Работаем с 2006 года, хорошо знаем климат, отели, дайв-центры и жилые комплексы города.',
        },
        {
          number: '02',
          title: 'Профессиональная команда',
          description:
            'Продуманные инженерные решения, а не просто быстрая установка оборудования.',
        },
        {
          number: '03',
          title: 'Быстрый отклик',
          description:
            'Поломки не ждут — оперативно выезжаем на объекты по всему Дахабу.',
        },
        {
          number: '04',
          title: 'Индивидуальный подход',
          description:
            'Подбираем конфигурацию под площадь, нагрузку и бюджет каждого клиента.',
        },
        {
          number: '05',
          title: 'Постоянная поддержка и сервис',
          description:
            'Сопровождаем системы после монтажа: диагностика, замена батарей и техподдержка.',
        },
      ],
    },
    processSection: {
      eyebrow: 'Как мы работаем',
      heading: 'Четыре понятных этапа от заявки до запуска',
      steps: [
        {
          number: '01',
          title: 'Консультация',
          description: 'Выслушиваем задачу или проблему и уточняем детали.',
        },
        {
          number: '02',
          title: 'Осмотр объекта',
          description: 'Бесплатный выезд по Дахабу и подбор оптимального решения.',
        },
        {
          number: '03',
          title: 'Монтаж и настройка',
          description: 'Аккуратная установка, программирование и обучение персонала.',
        },
        {
          number: '04',
          title: 'Поддержка',
          description: 'Плановое обслуживание и оперативная техническая помощь.',
        },
      ],
    },
    sectorsSection: {
      eyebrow: 'Работаем со всеми в Дахабе',
      heading: 'Секторы, которые мы обслуживаем',
      subtitle:
        'Выберите ваш сектор, чтобы увидеть наиболее подходящие технические и охранные решения.',
      matchingCount: (n) => `${n} подходящих услуг для этого сектора`,
      sectors: [
        {
          id: 'hotels',
          name: 'Отели и кемпы',
          summary:
            'Полное покрытие WiFi в номерах и у моря, CCTV, умные замки, звук, UPS и договоры IT-поддержки.',
        },
        {
          id: 'restaurants',
          name: 'Рестораны и кафе',
          summary:
            'Кассовые системы POS и кухонные принтеры, гостевой WiFi, UPS для кассы, камеры и фоновый звук.',
        },
        {
          id: 'shops',
          name: 'Магазины',
          summary:
            'POS и сканеры штрихкодов, удалённое видеонаблюдение, защита питания UPS, сигнализация и ремонт.',
        },
        {
          id: 'homes',
          name: 'Дома и виллы',
          summary:
            'Камеры наблюдения, видеодомофоны, умные замки, мощный WiFi и UPS для роутера.',
        },
        {
          id: 'offices',
          name: 'Офисы и компании',
          summary:
            'Проводные и беспроводные сети, ИБП UPS, контроль доступа, обслуживание ПК и печать.',
        },
        {
          id: 'residents',
          name: 'Жители и туристы',
          summary:
            'Ремонт ноутбуков и ПК, стабильный интернет для удалённой работы с Mini UPS, печать через WhatsApp.',
        },
      ],
    },
    mapSection: {
      eyebrow: 'Мы на Google Картах',
      heading: 'Наше расположение в Дахабе и маршруты',
      subtitle:
        'Найдите центр Compu Mob на интерактивной карте и постройте маршрут на машине или пешком от вашего отеля или текущей точки.',
      loadingMap: 'Загрузка интерактивной карты...',
      missingApiKey: 'Ключ Google Maps API не настроен.',
      placeLoading: 'Загрузка данных места из Google Maps...',
      openInGoogleMaps: 'Открыть в Google Картах',
      useMyLocation: 'Моё местоположение',
      locatingUser: 'Определение координат...',
      originPlaceholder: 'Начальная точка в Дахабе (отель, улица, район...)',
      calculateRoute: 'Построить маршрут',
      clearRoute: 'Сбросить',
      travelDriving: 'На авто',
      travelWalking: 'Пешком',
      routeDistance: 'Расстояние',
      routeDuration: 'Время в пути',
      routeError: 'Не удалось построить маршрут. Попробуйте другую точку в Дахабе.',
      geoError: 'Нет доступа к геолокации. Введите начальную точку вручную.',
      locationConsentNote:
        'Геолокация запрашивается только при нажатии «Моё местоположение». Использование карты регулируется условиями Google Maps.',
      serviceCoverageTitle: 'Зона выезда специалистов',
      serviceCoverageDesc:
        'Весь Дахаб (Лайтхаус, Ассала, Машраба, Лагуна) и Южный Синай по запросу.',
      phoneLabels: [
        'Линия 1 — Консультации и осмотр',
        'Линия 2 — Техподдержка и заказы',
      ],
    },
    aiHub: {
      eyebrow: 'Мультиязычный ИИ-сервис (5 языков)',
      heading: 'ИИ-консультант и голосовой переводчик в реальном времени',
      subtitle:
        'Задайте вопрос нашему ИИ-консультанту Compu Mob на русском языке или используйте синхронный голосовой переводчик между арабским, английским, немецким, французским и русским.',
      tabChat: 'Технический консультант',
      tabTranslate: 'Голосовой переводчик Live',
      chat: {
        title: 'Технический консультант Compu Mob Дахаб',
        subtitle:
          'Спрашивайте про камеры CCTV, WiFi для отелей, выбор UPS, кассы POS или ремонт ноутбуков.',
        modeStandard: 'Подробно',
        modeFast: 'Быстро',
        placeholder: 'Задайте вопрос (например: Какой UPS выбрать для роутера и камер?)',
        send: 'Отправить',
        thinking: 'Готовлю ответ...',
        clear: 'Новый чат',
        welcomeMessage:
          'Добро пожаловать в Compu Mob Дахаб! Чем я могу помочь по видеонаблюдению, WiFi, источникам питания UPS, умной безопасности или ремонту техники?',
        quickPrompts: [
          'Как настроить стабильный WiFi в отеле в Дахабе?',
          'Какой мощности UPS нужен для роутера и 4 камер?',
          'Есть ли у вас ежемесячное IT-обслуживание?',
        ],
        errorFallback: 'Не удалось связаться с ассистентом. Попробуйте ещё раз.',
      },
      translate: {
        title: 'Синхронный голосовой переводчик (Speech-to-Speech)',
        subtitle:
          'Говорите в микрофон на любом языке и сразу слышите переведённую речь — удобно для туристов, резидентов Дахаба и мастеров.',
        targetLanguageLabel: 'Переводить речь на:',
        voiceLabel: 'Голос:',
        voiceMirror: 'Повторять тембр говорящего',
        startButton: 'Начать голосовой перевод',
        stopButton: 'Остановить сессию',
        connecting: 'Подключение к серверу живого перевода...',
        listening: 'Слушаю и перевожу в реальном времени — говорите',
        idle: 'Готово — выберите целевой язык и нажмите «Начать»',
        inputHeading: 'Распознано (оригинал)',
        outputHeading: 'Живой голосовой перевод',
        emptyTranscript: 'Текст появится здесь в реальном времени во время речи...',
        micError: 'Разрешите доступ к микрофону для запуска голосового перевода.',
        wsError: 'Соединение прервано или не удалось запустить сессию перевода.',
      },
    },
    faqSection: {
      eyebrow: 'Понятные ответы заранее',
      heading: 'Частые вопросы',
      items: [
        {
          question: 'Осмотр объекта бесплатный?',
          answer: 'Да, первичная консультация и выезд на осмотр в Дахабе бесплатны.',
        },
        {
          question: 'В каких районах вы работаете?',
          answer:
            'Обслуживаем весь Дахаб и пригороды, а также выезжаем по Южному Синаю по запросу.',
        },
        {
          question: 'Есть ли договоры на обслуживание?',
          answer:
            'Да, предлагаем регулярную техподдержку и обслуживание для отелей, кафе и офисов.',
        },
        {
          question: 'Сколько времени занимает монтаж?',
          answer:
            'Срок зависит от объёма работ и точно определяется сразу после осмотра.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'Связаться с нами в Дахабе',
      heading: 'Есть проект или техническая поломка?',
      subtitle:
        'Свяжитесь с нами сегодня — бесплатно приедем на оценку в Дахабе или ответим сразу в WhatsApp.',
      directPhonesHeading: 'Прямые номера телефона и WhatsApp',
      callBtn: 'Позвонить',
      whatsappBtn: 'WhatsApp',
      coverageHeading: 'Зона обслуживания',
      coverageText: 'Весь Дахаб и окрестности — Южный Синай по запросу.',
      formTitle: 'Заявка на бесплатную консультацию или осмотр',
      formSubtitle:
        'Заполните форму, чтобы сохранить заявку и отправить готовое сообщение в WhatsApp.',
      nameLabel: 'Имя',
      namePlaceholder: 'Ваше имя или название компании',
      phoneLabel: 'Телефон / WhatsApp',
      phonePlaceholder: '+7... или 010xxxxxxxx',
      serviceLabel: 'Услуга',
      generalOption: 'Общая консультация / Комплексный проект',
      messageLabel: 'Сообщение и детали',
      messagePlaceholder:
        'Кратко опишите задачу (отель, кафе, вилла, магазин... и район в Дахабе)',
      submitBtn: 'Отправить заявку',
      freeNote: 'Первая консультация и осмотр в Дахабе бесплатны.',
      confirmHeading: (name) => `Заявка успешно сохранена, ${name}`,
      confirmBodyPrefix: 'Выбранная услуга:',
      confirmBodySuffix:
        'Для самого быстрого ответа отправьте готовую сводку заявки в WhatsApp:',
      sendToWhatsApp: 'Отправить в WhatsApp',
      copyDetails: 'Скопировать',
      copied: 'Скопировано',
      recentHeading: (count) => `Ваши недавние заявки на этом устройстве (${count})`,
      clearHistory: 'Очистить историю',
      followUpWhatsApp: 'Продолжить в WhatsApp',
      quickWhatsAppPrefill:
        'Здравствуйте, команда Compu Mob в Дахабе! Хочу заказать бесплатную консультацию и осмотр.',
      validation: {
        name: 'Введите корректное имя (минимум 2 символа).',
        phoneRequired: 'Укажите номер телефона для связи.',
        phoneInvalid:
          'Введите корректный номер (например, 01000512227 или международный с +).',
        service: 'Выберите услугу.',
        message: 'Кратко опишите запрос (минимум 8 символов).',
      },
    },
    serviceDetail: {
      homeCrumb: 'Главная',
      servicesCrumb: 'Услуги',
      serviceOf: (idx, total) => `Услуга ${idx} из ${total}`,
      dahabTag: 'Дахаб, Южный Синай',
      whatsappDirect: 'Написать в WhatsApp',
      backHome: 'На главную',
      browseAll: (count) => `Все услуги центра (${count})`,
      problemEyebrow: 'Какую задачу решаем',
      problemHeading: 'Почему важна профессиональная реализация',
      scopeEyebrow: 'Что входит',
      scopeHeading: (shortTitle) => `Что включает услуга «${shortTitle}»`,
      stepsEyebrow: 'Этапы работ',
      stepsHeading: 'Как мы выполняем проект шаг за шагом',
      whyEyebrow: 'Преимущества Compu Mob',
      whyHeading: 'Почему выбирают нас для этой услуги?',
      faqEyebrow: 'Частые вопросы',
      faqHeading: (shortTitle) => `Вопросы об услуге «${shortTitle}»`,
      ctaEyebrow: 'Бесплатный осмотр в Дахабе',
      relatedHeading: 'Другие полезные услуги Compu Mob',
      allServicesBtn: (count) => `Все услуги (${count})`,
      detailsBtn: 'Подробнее',
    },
    footer: {
      about:
        'Профессиональный центр IT и систем безопасности в Дахабе с 2006 года — для отелей, ресторанов, магазинов, вилл, офисов, жителей и туристов.',
      servicesHeading: (count) => `Услуги центра (${count})`,
      contactHeading: 'Прямая связь',
      whatsappShort: 'WhatsApp',
      switchToLight: 'Светлая тема',
      switchToDark: 'Тёмная тема',
      copyright: (year) =>
        `© ${year} Compu Mob — Дахаб, Южный Синай. Все права защищены.`,
      mapsTermsNote: 'На сайте используются сервисы Google Maps в соответствии с условиями Google Maps.',
    },
  },
};
