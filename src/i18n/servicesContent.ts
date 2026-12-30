import { SERVICES, type ServiceItem } from '../data/services';
import type { Locale } from './types';
import { JA_SERVICES, KO_SERVICES, ZH_SERVICES } from './servicesCjk';

type LocalizedServiceFields = Omit<
  ServiceItem,
  'id' | 'slug' | 'index' | 'icon' | 'featuredSpan' | 'sectors'
>;

type NonArabicLocale = Exclude<Locale, 'ar'>;

const SERVICE_TRANSLATIONS: Record<
  NonArabicLocale,
  Record<string, LocalizedServiceFields>
> = {
  en: {
    cctv: {
      title: 'CCTV Surveillance Systems',
      shortTitle: 'CCTV Cameras',
      partnerLabel: 'Authorized Tiandy Dealer',
      cardSummary:
        'Authorized Tiandy dealer in Dahab — genuine surveillance cameras, NVR/DVR setup, official warranty, and remote mobile viewing.',
      pageHeadline: 'CCTV Surveillance Systems in Dahab — Authorized Tiandy Dealer',
      pageIntro:
        'As an Authorized Tiandy Dealer in Dahab, Compu Mob delivers end-to-end surveillance solutions with genuine cameras and recorders, official warranty, clean installation, and clear smartphone monitoring.',
      problemStatement:
        'Need to monitor your hotel, shop, or villa remotely with dependable night vision and genuine hardware? A professionally designed Tiandy CCTV system eliminates blind spots and reliability risks.',
      includes: [
        'On-site inspection to map entrances and eliminate blind spots.',
        'Genuine Tiandy indoor and weather-resistant outdoor cameras built for Dahab coastal heat with official warranty.',
        'NVR/DVR setup, storage sizing, and secure smartphone app streaming.',
        'Clean concealed cabling, periodic maintenance, and authorized after-sales support.',
      ],
      executionSteps: [
        { number: '01', title: 'Site Inspection', description: 'Survey lighting, entry points, and coverage zones in Dahab.' },
        { number: '02', title: 'System Proposal', description: 'Recommend Tiandy camera models (IP/HD), count, and retention storage.' },
        { number: '03', title: 'Installation & Setup', description: 'Clean mounting, tidy cabling, and smartphone app pairing.' },
        { number: '04', title: 'Training & Warranty', description: 'Walkthrough of playback features with official Tiandy dealer warranty.' },
      ],
      whyUsPoints: [
        'Authorized Tiandy Dealer — 100% genuine cameras and NVR/DVR units backed by official warranty and local support.',
        'Field experience in Dahab since 2006 using coastal-grade weatherproof hardware.',
        'Workmanship warranty on installation and cabling with fast local technical support inside Dahab.',
      ],
      faqs: [
        { question: 'Are the CCTV cameras genuine with official warranty?', answer: 'Yes, Compu Mob is an Authorized Tiandy Dealer supplying 100% original Tiandy cameras and NVR/DVR recorders with official warranty and local service in Dahab.' },
        { question: 'Do the cameras work clearly at night?', answer: 'Yes, we install Tiandy infrared and ColorMaker full-color low-light night-vision cameras tailored to your site.' },
        { question: 'Can I view cameras from my phone while traveling?', answer: 'Yes, we configure secure mobile access for live feeds and recorded playback anywhere.' },
        { question: 'How long does installation take?', answer: 'Typically 1 to 3 days depending on camera count and property size.' },
      ],
      ctaTitle: 'Book a free Tiandy CCTV site inspection in Dahab',
      ctaSubtitle: 'We visit your site and provide a clear coverage plan backed by official Tiandy dealer warranty.',
      ctaButtonLabel: 'Request CCTV Inspection',
      whatsappPrefill: 'Hello Compu Mob, I would like a free consultation and inspection for Tiandy CCTV surveillance in Dahab.',
    },
    networking: {
      title: 'Networking & Internet Solutions',
      shortTitle: 'Networking & WiFi',
      cardSummary:
        'Structured wired & wireless networks, complete WiFi coverage, and stable internet solutions for hotels, cafes, and villas.',
      pageHeadline: 'Professional WiFi Coverage & Network Infrastructure in Dahab',
      pageIntro:
        'We engineer high-stability wired and wireless networks covering every room, courtyard, and terrace in Dahab hotels, cafes, villas, and coworking spaces.',
      problemStatement:
        'Dead WiFi zones in distant rooms or dropped connections during peak guest hours hurt reviews and remote productivity. Proper access-point planning solves it permanently.',
      includes: [
        'Access Point & Mesh layout planning for seamless whole-property coverage.',
        'Structured Cat6/fiber cabling and clean network rack & switch organization.',
        'Bandwidth management, dual-WAN failover, and guest/admin network isolation.',
        'Signal interference diagnostics and outdoor wireless links between buildings.',
      ],
      executionSteps: [
        { number: '01', title: 'Signal & Load Audit', description: 'Assess walls, outdoor zones, user load, and internet lines.' },
        { number: '02', title: 'Network Blueprint', description: 'Plan AP positions, switch capacity, and clean cable routes.' },
        { number: '03', title: 'Install & Secure', description: 'Deploy hardware, isolate staff/guest SSIDs, and balance speeds.' },
        { number: '04', title: 'Test & Support', description: 'Verify coverage in every corner with ongoing local support.' },
      ],
      whyUsPoints: [
        'Proven hospitality networking deployments across Dahab hotels, camps, and cafes.',
        'Commercial-grade access points engineered for high concurrent users.',
        'Dedicated network segmentation keeping POS, cameras, and admin traffic secure.',
      ],
      faqs: [
        { question: 'Can you cover multi-story hotels and beachfront areas?', answer: 'Yes, we combine indoor and weatherproof outdoor access points for seamless roaming.' },
        { question: 'Can we combine two internet lines to avoid outages?', answer: 'Yes, we configure automatic failover and load balancing across multiple ISPs.' },
        { question: 'Do you set up home WiFi for remote workers?', answer: 'Absolutely — we build stable, low-latency home setups ideal for video calls in Dahab.' },
      ],
      ctaTitle: 'Get reliable WiFi in every room and outdoor space',
      ctaSubtitle: 'Book a free Dahab site check for a properly engineered network plan.',
      ctaButtonLabel: 'Request Network Assessment',
      whatsappPrefill: 'Hello Compu Mob, I need a consultation for WiFi coverage and networking in Dahab.',
    },
    'smart-security': {
      title: 'Smart Security Systems',
      shortTitle: 'Smart Security',
      cardSummary:
        'Video & audio intercoms, intrusion alarms, access control, and smart door locks.',
      pageHeadline: 'Smart Security, Intercoms & Access Control in Dahab',
      pageIntro:
        'Upgrade entrances for villas, holiday apartments, offices, and hotels with video intercoms, smart locks, access control, and instant-alert alarm systems.',
      problemStatement:
        'Managing physical keys for guests or staff and lacking entrance visibility creates daily security risks. Smart security gives you effortless control from anywhere.',
      includes: [
        'IP and analog video/audio intercom systems with remote door release.',
        'Smart locks for villas & rentals (fingerprint, RFID card, temporary PIN, app).',
        'Access control & staff attendance terminals for offices and hospitality.',
        'Motion sensors, door contacts, and alarm systems with instant phone alerts.',
      ],
      executionSteps: [
        { number: '01', title: 'Entry Assessment', description: 'Inspect doors, gates, and daily guest/staff access workflows.' },
        { number: '02', title: 'Hardware Matching', description: 'Select locks, intercoms, and sensors suited to door materials.' },
        { number: '03', title: 'Precision Install', description: 'Clean installation plus user codes, RFID cards, and app setup.' },
        { number: '04', title: 'Handover & Support', description: 'Full training on managing access codes with ongoing local care.' },
      ],
      whyUsPoints: [
        'Unified integration across smart locks, cameras, and WiFi by one team.',
        'Practical remote PIN solutions built for Dahab holiday rentals and villas.',
        'Reliable local support whenever batteries, cards, or settings need attention.',
      ],
      faqs: [
        { question: 'Can I generate temporary PIN codes for hotel or Airbnb guests remotely?', answer: 'Yes, supported smart locks let you create time-limited guest codes right from your phone.' },
        { question: 'Do smart locks and alarms work during power outages?', answer: 'Yes, locks run on long-life batteries with emergency key/power backup, and alarms include backup batteries.' },
        { question: 'Can you install a video intercom on a distant villa gate?', answer: 'Yes, we run protected outdoor cabling or network intercoms linked to indoor monitors and mobile apps.' },
      ],
      ctaTitle: 'Upgrade your property access and security today',
      ctaSubtitle: 'Request a free inspection for smart locks, video intercoms, or alarms.',
      ctaButtonLabel: 'Request Smart Security Visit',
      whatsappPrefill: 'Hello Compu Mob, I would like a consultation on smart security systems (intercom, smart locks, alarm) in Dahab.',
    },
    'it-support': {
      title: 'Computer Maintenance & IT Support',
      shortTitle: 'PC Repair & IT Support',
      cardSummary:
        'Hardware & software repairs, preventive maintenance, and ongoing IT support contracts for businesses.',
      pageHeadline: 'Computer Repair & Business IT Support Contracts in Dahab',
      pageIntro:
        'Fast, trustworthy diagnostics, hardware upgrades, OS optimization, data recovery, and recurring IT support contracts for hotels, offices, and residents in Dahab.',
      problemStatement:
        'A sudden reception PC crash or slow laptop stalls operations and risks important files. You need a nearby specialist who diagnoses accurately and respects your data.',
      includes: [
        'Hardware diagnostics, component replacement, RAM & SSD speed upgrades.',
        'OS installation, genuine software setup, malware removal, and security hardening.',
        'Data recovery assistance and automated backup configuration.',
        'Monthly/annual IT maintenance contracts with priority on-site visits in Dahab.',
      ],
      executionSteps: [
        { number: '01', title: 'Accurate Diagnosis', description: 'Check your device at our Dahab center or on-site at your office.' },
        { number: '02', title: 'Clear Quote', description: 'Transparent breakdown of fault, options, cost, and turnaround.' },
        { number: '03', title: 'Repair & Stress Test', description: 'Clean repair with thermal, stability, and data safety checks.' },
        { number: '04', title: 'Delivery & Follow-Up', description: 'Ready-to-work handover plus preventive guidance.' },
      ],
      whyUsPoints: [
        'Rapid local dispatch in Dahab to minimize business downtime.',
        'Strict confidentiality and safe handling of personal and business data.',
        'Single-vendor maintenance covering computers, networks, printers, and UPS.',
      ],
      faqs: [
        { question: 'Do you offer on-site IT visits for hotels and offices?', answer: 'Yes, we provide scheduled and urgent on-site visits across Dahab plus remote support.' },
        { question: 'Can an older laptop be made much faster without buying new?', answer: 'Usually yes — an SSD upgrade, RAM boost, and thermal cleaning dramatically improve speed.' },
        { question: 'What is included in a business maintenance contract?', answer: 'Routine preventive checks, priority troubleshooting, backup verification, and network care.' },
      ],
      ctaTitle: 'Need urgent PC repair or an IT support plan?',
      ctaSubtitle: 'Contact our Dahab team for fast diagnostics or a custom business contract.',
      ctaButtonLabel: 'Request IT Support',
      whatsappPrefill: 'Hello Compu Mob, I need computer maintenance or IT support in Dahab.',
    },
    'audio-pa': {
      title: 'Sound & PA Systems',
      shortTitle: 'Audio & PA Systems',
      cardSummary:
        'Professional sound and paging systems for cafes, hotels, and hospitality venues.',
      pageHeadline: 'Commercial Audio & PA Systems for Cafes & Hotels in Dahab',
      pageIntro:
        'Balanced, crystal-clear indoor and outdoor multi-zone sound systems engineered for Dahab restaurants, beach lounges, hotels, and public areas.',
      problemStatement:
        'Poor speaker placement creates loud hotspots and dead corners, while standard indoor speakers fail quickly in Dahab’s coastal sun and humidity.',
      includes: [
        'Acoustic layout with ceiling, wall-mount, and weatherproof outdoor speakers.',
        'Commercial amplifiers and multi-zone volume control for separate areas.',
        'Public address (PA) & reception paging systems for hotels and resorts.',
        'Clean, shielded audio cabling and balanced sound calibration.',
      ],
      executionSteps: [
        { number: '01', title: 'Acoustic Survey', description: 'Evaluate indoor halls, terraces, ambient noise, and zones.' },
        { number: '02', title: 'Speaker Layout', description: 'Match speaker wattage and placement for even coverage.' },
        { number: '03', title: 'Install & Tune', description: 'Mount hardware cleanly and balance zone audio levels.' },
        { number: '04', title: 'Train & Maintain', description: 'Simple daily playback training plus ongoing local service.' },
      ],
      whyUsPoints: [
        'Weatherproof outdoor speakers chosen specifically for Red Sea coastal venues.',
        'Independent zone control for dining rooms, lounges, pools, and receptions.',
        'Tidy cable concealment that preserves your venue’s interior design.',
      ],
      faqs: [
        { question: 'Can we set different volume levels for indoor and outdoor seating?', answer: 'Yes, multi-zone amplifiers let you adjust each zone independently.' },
        { question: 'Are outdoor speakers protected against sea air and sun?', answer: 'Yes, we supply IP-rated weather-resistant outdoor speakers built for coastal climates.' },
        { question: 'Can staff play music via Bluetooth or a cashier PC?', answer: 'Yes, modern amplifiers support Bluetooth, network streaming, USB, and line-in.' },
      ],
      ctaTitle: 'Equip your Dahab venue with balanced commercial audio',
      ctaSubtitle: 'Request a free site survey for indoor and outdoor speaker design.',
      ctaButtonLabel: 'Request Audio Survey',
      whatsappPrefill: 'Hello Compu Mob, I would like a consultation for a sound and PA system in Dahab.',
    },
    pos: {
      title: 'Point of Sale (POS) Systems',
      shortTitle: 'POS Systems',
      cardSummary:
        'Supply, setup, and programming of cashier & POS systems for restaurants and shops.',
      pageHeadline: 'POS & Cashier Systems for Restaurants & Shops in Dahab',
      pageIntro:
        'Complete point-of-sale setups including touch terminals, thermal receipt & kitchen printers, barcode scanners, software configuration, and staff training.',
      problemStatement:
        'Manual order tickets and unreliable cashier setups cause billing errors, slow table service, and blind spots in daily inventory and sales reports.',
      includes: [
        'Touchscreen POS terminals, cash drawers, and compact cashier stations.',
        'Thermal receipt printers, networked kitchen/bar printers, and barcode scanners.',
        'POS software installation, menu/product entry, and cashier permission setup.',
        'Hands-on staff training and rapid local support during peak seasons.',
      ],
      executionSteps: [
        { number: '01', title: 'Workflow Review', description: 'Map tables, kitchen stations, inventory, and receipt needs.' },
        { number: '02', title: 'Hardware & Network', description: 'Supply compatible POS devices and reliable local LAN links.' },
        { number: '03', title: 'Setup & Testing', description: 'Configure menus, printers, drawers, and test real orders.' },
        { number: '04', title: 'Training & Support', description: 'Train staff with rapid local backup whenever needed.' },
      ],
      whyUsPoints: [
        'All-in-one delivery (hardware + network + UPS + support) from one Dahab center.',
        'Durable commercial printers and terminals built for long hospitality shifts.',
        'Fast local response so your checkout never stalls during busy hours.',
      ],
      faqs: [
        { question: 'Can one POS print automatically to separate kitchen and bar printers?', answer: 'Yes, we route orders over the local network to each prep station automatically.' },
        { question: 'Does the POS keep working if the internet drops?', answer: 'We configure local network operation so billing and kitchen printing stay online.' },
        { question: 'Do you support printer repairs and spare parts in Dahab?', answer: 'Yes, we service thermal printers, scanners, and cash drawers locally.' },
      ],
      ctaTitle: 'Streamline sales and service with a dependable POS system',
      ctaSubtitle: 'Book a free consultation for your restaurant, cafe, or retail shop in Dahab.',
      ctaButtonLabel: 'Request POS Setup',
      whatsappPrefill: 'Hello Compu Mob, I would like a consultation for a POS cashier system in Dahab.',
    },
    'printing-office': {
      title: 'Printing & Office Services',
      shortTitle: 'Printing & Office',
      cardSummary:
        'High-resolution printing, copying, scanning, and lamination — with instant WhatsApp file submission.',
      pageHeadline: 'Fast Printing & Office Services in Dahab — Send Files via WhatsApp',
      pageIntro:
        'Crisp color and black-and-white printing, photocopying, high-res scanning, binding, and thermal lamination for residents, tourists, and businesses in Dahab.',
      problemStatement:
        'Need boarding passes, contracts, menus, visas, or study documents printed cleanly without waiting in line? Send your files on WhatsApp and pick them up ready.',
      includes: [
        'Sharp color and B&W document printing (PDF, Word, images).',
        'Document & passport photocopying plus high-res PDF scanning.',
        'Thermal lamination, binding, and neat finishing for menus and reports.',
        'Direct WhatsApp file submission so your order is ready on arrival.',
      ],
      executionSteps: [
        { number: '01', title: 'Send via WhatsApp or Visit', description: 'Send files with copy count, color preference, and paper size.' },
        { number: '02', title: 'Layout Check', description: 'Verify margins, clarity, and formatting before printing.' },
        { number: '03', title: 'Fast Print & Finish', description: 'Clean printing, lamination, or binding as requested.' },
        { number: '04', title: 'Ready Pickup', description: 'Collect organized documents promptly at our Dahab center.' },
      ],
      whyUsPoints: [
        'Send files ahead via WhatsApp to save time.',
        'Consistent print quality for official documents, menus, and travel papers.',
        'Friendly, fast service for tourists, expats, dive centers, and offices.',
      ],
      faqs: [
        { question: 'How do I send files for printing on WhatsApp?', answer: 'Send your PDF or image to 01000512227 or 01005090026 and mention copy count and color/B&W.' },
        { question: 'Can you scan documents and send them as PDF?', answer: 'Yes, we scan clearly to PDF and deliver via WhatsApp, email, or USB drive.' },
        { question: 'Do you print and laminate restaurant menus?', answer: 'Yes, we produce durable color-printed and laminated menus and hotel notices.' },
      ],
      ctaTitle: 'Send your files via WhatsApp and pick them up ready',
      ctaSubtitle: 'Fast printing, scanning, and lamination for everyone in Dahab.',
      ctaButtonLabel: 'Send Files via WhatsApp',
      whatsappPrefill: 'Hello Compu Mob, I would like to send files for printing/office services in Dahab.',
    },
    'ups-power': {
      title: 'Power Solutions & UPS Systems',
      shortTitle: 'Power & UPS',
      cardSummary:
        'Supply, installation, and maintenance of UPS backup units protecting CCTV, WiFi, POS, and PCs from outages and voltage surges.',
      pageHeadline: 'Power Backup & UPS Systems in Dahab — Uninterrupted Protection',
      pageIntro:
        'We size, supply, install, and maintain reliable UPS power backup units so your cameras, WiFi routers, POS cashiers, and computers stay online during power cuts or voltage fluctuations.',
      problemStatement:
        'Sudden power cuts or voltage swings interrupt CCTV recording, disconnect guest WiFi and remote-work calls, and risk damaging cashiers and drives. Properly sized UPS units keep critical gear running smoothly.',
      includes: [
        'Accurate electrical load sizing to choose the right Line-Interactive or Online UPS.',
        'UPS installation for DVR/NVR security systems, network racks, POS terminals, and PCs.',
        'Compact Mini DC UPS units keeping WiFi routers online for hours during outages.',
        'Battery health diagnostics, genuine battery replacement, and surge/AVR protection.',
      ],
      executionSteps: [
        { number: '01', title: 'Load Calculation', description: 'Audit connected devices, wattage, and desired backup runtime.' },
        { number: '02', title: 'UPS Selection', description: 'Match capacity and battery bank to home, office, or hotel needs.' },
        { number: '03', title: 'Safe Installation', description: 'Clean wiring, load distribution, and live failover testing.' },
        { number: '04', title: 'Battery Maintenance', description: 'Periodic battery checks and fast local replacement in Dahab.' },
      ],
      whyUsPoints: [
        'Accurate load engineering so you neither undersize nor overspend.',
        'Seamless integration with CCTV, WiFi, and POS systems we maintain.',
        'Local replacement batteries and rapid service right in Dahab.',
      ],
      faqs: [
        { question: 'How long can a router or CCTV system run on a UPS during an outage?', answer: 'Depending on load and battery capacity, runtime ranges from 30 minutes for PCs up to 4–8 hours for routers and dedicated backup setups.' },
        { question: 'Does a UPS also protect against voltage surges and drops?', answer: 'Yes, units with Automatic Voltage Regulation (AVR) shield sensitive electronics from spikes and brownouts.' },
        { question: 'Can you replace batteries inside an existing UPS?', answer: 'Yes, we test your unit and install fresh quality batteries to restore full backup runtime.' },
      ],
      ctaTitle: 'Protect your devices and internet from power cuts today',
      ctaSubtitle: 'Request a free load assessment to pick the right UPS unit in Dahab.',
      ctaButtonLabel: 'Request UPS Consultation',
      whatsappPrefill: 'Hello Compu Mob, I would like a consultation on power solutions and UPS systems in Dahab.',
    },
    'mobile-accessories': {
      title: 'Mobile Accessories, Audio & Creator Gear',
      shortTitle: 'Mobile Accessories',
      cardSummary:
        'Genuine PD fast chargers & power banks, MagSafe cases & tempered glass, Bluetooth audio, and RGB creator tripods.',
      pageHeadline: 'Mobile Accessories, Audio & Creator Gear in Dahab',
      pageIntro:
        'Compu Mob’s Dahab showroom stocks genuine mobile accessories, GaN/PD fast chargers, high-capacity power banks, Bluetooth speakers & earbuds, and RGB/ring-light creator kits ready for immediate pickup.',
      problemStatement:
        'Counterfeit cables and cheap adapters degrade phone batteries quickly, while boat trips, diving days, and remote work in Dahab demand reliable backup power and protective gear without waiting for shipping.',
      includes: [
        'Genuine GaN & USB-C PD fast chargers plus durable braided cables for smartphones and laptops.',
        'High-capacity power banks and multi-port charging stations built for Dahab boat days, desert trips, and remote work.',
        'Shockproof protective & MagSafe cases alongside precision dust-free tempered glass screen installation.',
        'Bluetooth earbuds, portable RGB speakers, gaming headsets, ring lights, RGB tubes, and 360° creator tripods.',
      ],
      executionSteps: [
        { number: '01', title: 'Device Matching', description: 'Confirm your phone or laptop model, required wattage, and daily use case.' },
        { number: '02', title: 'Genuine Selection', description: 'Compare certified chargers, cases, and audio gear directly at our Dahab counter.' },
        { number: '03', title: 'Test & Precision Fit', description: 'Test charging speed or speaker sound live and get bubble-free glass installation.' },
        { number: '04', title: 'Local Support & Reserve', description: 'Pick up immediately in Dahab or message WhatsApp to reserve items ahead.' },
      ],
      whyUsPoints: [
        'Certified genuine chargers and cables that safeguard battery health instead of risking short circuits.',
        'Charging, cases, audio, and creator lighting all available in stock in Dahab without delivery waits.',
        'Instant WhatsApp stock checks so you know your exact model is waiting before visiting.',
      ],
      faqs: [
        { question: 'Are your PD fast chargers and power banks safe for iPhone and Samsung?', answer: 'Yes, we stock genuine USB-C PD and GaN chargers and tested cables that protect battery health.' },
        { question: 'Do you install tempered glass screen protectors cleanly in-store?', answer: 'Yes, we apply edge-to-edge tempered glass and camera lens protectors cleanly inside our Dahab shop.' },
        { question: 'Do you carry tripods and RGB lighting for creators in Dahab?', answer: 'Yes, we stock ring lights, RGB light bars, 360° selfie tripods, and portable audio gear.' },
      ],
      ctaTitle: 'Shop genuine mobile accessories at Compu Mob Dahab today',
      ctaSubtitle: 'Message us on WhatsApp to check stock or visit our Dahab showroom directly.',
      ctaButtonLabel: 'Check Stock & Prices on WhatsApp',
      whatsappPrefill: 'Hello Compu Mob, I would like to check availability and prices for mobile accessories in Dahab.',
    },
  },

  de: {
    cctv: {
      title: 'Videoüberwachung (CCTV)',
      shortTitle: 'CCTV-Kameras',
      partnerLabel: 'Autorisierter Tiandy-Fachhändler',
      cardSummary: 'Autorisierter Tiandy-Fachhändler in Dahab — Original-Überwachungskameras, Montage, offizielle Garantie und App-Fernzugriff.',
      pageHeadline: 'Videoüberwachung (CCTV) in Dahab — Autorisierter Tiandy-Fachhändler',
      pageIntro: 'Als autorisierter Tiandy-Fachhändler in Dahab liefert Compu Mob komplette Überwachungslösungen mit Original-Hardware, offizieller Garantie, sauberer Montage und sicherem Smartphone-Zugriff.',
      problemStatement: 'Möchten Sie Ihr Hotel, Geschäft oder Ihre Villa zuverlässig aus der Ferne im Blick behalten? Ein professionell geplantes Tiandy-CCTV-System schützt ohne tote Winkel.',
      includes: [
        'Vor-Ort-Begehung zur optimalen Kamerapositionierung.',
        'Original Tiandy Innen- und wetterfeste Außenkameras für das Klima in Dahab mit offizieller Garantie.',
        'Einrichtung von NVR/DVR-Rekordern und sicherer Smartphone-App.',
        'Saubere Verkabelung, regelmäßige Wartung und autorisierter Support.',
      ],
      executionSteps: [
        { number: '01', title: 'Besichtigung', description: 'Prüfung von Zugängen, Lichtverhältnissen und Blickwinkeln.' },
        { number: '02', title: 'Konzept', description: 'Auswahl passender Tiandy-Kameras (IP/HD), Anzahl und Speicherdauer.' },
        { number: '03', title: 'Montage & App', description: 'Saubere Installation und Einrichtung auf Ihrem Smartphone.' },
        { number: '04', title: 'Einweisung & Garantie', description: 'Erklärung der Bedienung mit offizieller Tiandy-Garantie und lokalem Support.' },
      ],
      whyUsPoints: [
        'Autorisierter Tiandy-Fachhändler — 100 % Originalgeräte mit offizieller Garantie und Ersatzteilversorgung.',
        'Vor-Ort-Erfahrung in Dahab seit 2006 mit witterungsbeständiger Hardware.',
        'Garantie auf Montage und schneller lokaler Support in Dahab bei jeder Störung.',
      ],
      faqs: [
        { question: 'Sind die Kameras original mit offizieller Garantie?', answer: 'Ja, Compu Mob ist autorisierter Tiandy-Fachhändler in Dahab und liefert Original-Kameras und NVR/DVR-Systeme mit offizieller Garantie.' },
        { question: 'Funktionieren die Kameras auch nachts klar?', answer: 'Ja, mit Tiandy Infrarot- oder farbiger ColorMaker-Nachtsicht je nach Einsatzort.' },
        { question: 'Kann ich die Kameras weltweit per App sehen?', answer: 'Ja, Live-Bild und Aufnahmen sind sicher über Ihr Smartphone abrufbar.' },
        { question: 'Wie lange dauert die Installation?', answer: 'In der Regel 1 bis 3 Tage je nach Anlagengröße.' },
      ],
      ctaTitle: 'Kostenlose Tiandy-CCTV-Besichtigung in Dahab anfragen',
      ctaSubtitle: 'Wir prüfen Ihr Objekt vor Ort und erstellen einen klaren Plan mit offizieller Tiandy-Garantie.',
      ctaButtonLabel: 'CCTV-Besichtigung anfragen',
      whatsappPrefill: 'Hallo Compu Mob, ich interessiere mich für eine kostenlose Beratung zu Tiandy CCTV-Kameras in Dahab.',
    },
    networking: {
      title: 'Netzwerke & Internet (WLAN)',
      shortTitle: 'Netzwerk & WLAN',
      cardSummary: 'Kabel- und Funknetzwerke, flächendeckendes WLAN und stabiles Internet für Hotels, Cafés und Villen.',
      pageHeadline: 'Professionelle Netzwerke & Hotel-WLAN in Dahab',
      pageIntro: 'Wir planen und installieren stabile kabelgebundene und kabellose Netzwerke für alle Zimmer, Terrassen und Arbeitsbereiche in Dahab.',
      problemStatement: 'Schwaches WLAN in entfernten Zimmern oder Ausfälle bei vielen Gästen schaden Bewertungen und Produktivität. Durchdachte Access-Point-Planung löst das Problem dauerhaft.',
      includes: [
        'Access-Point- und Mesh-Planung für lückenlose Abdeckung.',
        'Strukturierte Cat6-/Glasfaserverkabelung und saubere Netzwerkschränke.',
        'Bandbreitensteuerung, Dual-WAN-Failover und Trennung von Gäste- und Büronetz.',
        'Störungsanalyse und Außenfunkstrecken zwischen Gebäuden.',
      ],
      executionSteps: [
        { number: '01', title: 'Messung & Analyse', description: 'Prüfung von Wänden, Außenbereichen und Nutzerzahl.' },
        { number: '02', title: 'Netzwerkplan', description: 'Festlegung aller Access-Point-Standorte und Leitungen.' },
        { number: '03', title: 'Aufbau & Absicherung', description: 'Montage, Konfiguration und Sicherheitssegmentierung.' },
        { number: '04', title: 'Test & Betreuung', description: 'Abdeckungstest in jedem Bereich plus laufender Support.' },
      ],
      whyUsPoints: [
        'Praxiserfahrung in Hotels, Camps, Cafés und Coworking-Spaces in Dahab.',
        'Professionelle Netzwerktechnik für hohe Gleichzeitigkeit.',
        'Sichere Trennung von Kassen-, Kamera- und Gästenetz.',
      ],
      faqs: [
        { question: 'Können mehrstöckige Hotels und Strandbereiche abgedeckt werden?', answer: 'Ja, durch Kombination aus Innen- und wetterfesten Outdoor-Access-Points.' },
        { question: 'Lassen sich zwei Internetleitungen bündeln?', answer: 'Ja, mit automatischem Failover und Lastverteilung.' },
        { question: 'Richten Sie auch Home-Office-WLAN für Villen ein?', answer: 'Ja, sehr stabil für Videokonferenzen und Remote-Arbeit in Dahab.' },
      ],
      ctaTitle: 'Stabiles WLAN in jedem Raum und Außenbereich',
      ctaSubtitle: 'Vereinbaren Sie eine kostenlose Messung vor Ort in Dahab.',
      ctaButtonLabel: 'Netzwerk-Check anfragen',
      whatsappPrefill: 'Hallo Compu Mob, ich brauche Beratung zu WLAN und Netzwerk in Dahab.',
    },
    'smart-security': {
      title: 'Smarte Sicherheitssysteme',
      shortTitle: 'Smart Security',
      cardSummary: 'Video-/Audio-Gegensprechanlagen, Alarmanlagen, Zutrittskontrolle und smarte Schlösser.',
      pageHeadline: 'Smarte Sicherheit, Intercom & Zutrittskontrolle in Dahab',
      pageIntro: 'Moderne Zutrittslösungen für Villen, Ferienwohnungen, Büros und Hotels: Video-Intercom, smarte Türschlösser, Zutrittskontrolle und Alarmanlagen.',
      problemStatement: 'Schlüsselübergaben und fehlende Eingangskontrolle sorgen für Risiken im Alltag. Smarte Sicherheit bietet volle Kontrolle per App, Code oder Karte.',
      includes: [
        'Video- und Audio-Gegensprechanlagen mit Türöffnung per App.',
        'Smarte Türschlösser (Fingerabdruck, RFID-Karte, Zeit-PIN, App).',
        'Zutrittskontrolle und Zeiterfassung für Personal.',
        'Einbruchmeldeanlagen und Sensoren mit sofortigen Handy-Alarmen.',
      ],
      executionSteps: [
        { number: '01', title: 'Zugangsanalyse', description: 'Prüfung von Türen, Toren und Nutzungsabläufen.' },
        { number: '02', title: 'Systemauswahl', description: 'Auswahl passender Schlösser, Intercoms und Sensoren.' },
        { number: '03', title: 'Saubere Montage', description: 'Präziser Einbau sowie Einrichtung von Codes und Karten.' },
        { number: '04', title: 'Einweisung', description: 'Schulung zur Rechteverwaltung und lokaler Support.' },
      ],
      whyUsPoints: [
        'Nahtlose Kombination mit Kameras und WLAN aus einer Hand.',
        'Ideal für Ferienvermietung und Boutique-Hotels in Dahab.',
        'Schnelle Hilfe vor Ort bei Wartung oder Anpassungen.',
      ],
      faqs: [
        { question: 'Kann ich temporäre Gäste-Codes aus der Ferne erstellen?', answer: 'Ja, kompatible smarte Schlösser unterstützen zeitbegrenzte PINs per App.' },
        { question: 'Funktionieren Schlösser bei Stromausfall?', answer: 'Ja, sie arbeiten batteriebetrieben mit Notschlüssel und Notstromanschluss.' },
        { question: 'Ist Video-Intercom an entfernten Gartentoren möglich?', answer: 'Ja, mit geschützter Außenleitung oder Netzwerkanbindung.' },
      ],
      ctaTitle: 'Sichern Sie Eingänge modern und komfortabel',
      ctaSubtitle: 'Kostenlose Besichtigung für Intercom, smarte Schlösser oder Alarmanlagen.',
      ctaButtonLabel: 'Beratung Smart Security',
      whatsappPrefill: 'Hallo Compu Mob, ich möchte eine Beratung zu smarten Sicherheitssystemen in Dahab.',
    },
    'it-support': {
      title: 'Computerwartung & IT-Support',
      shortTitle: 'PC-Service & Support',
      cardSummary: 'Fehlerbehebung, regelmäßige Wartung und IT-Supportverträge für Betriebe und Privatkunden.',
      pageHeadline: 'Computerreparatur & IT-Supportverträge in Dahab',
      pageIntro: 'Schnelle Diagnose, Hardware-Upgrades, Systemoptimierung, Datenrettung und laufende IT-Wartungsverträge für Unternehmen, Hotels und Privatpersonen in Dahab.',
      problemStatement: 'Ein plötzlicher PC-Ausfall an der Rezeption oder im Home-Office stoppt den Betrieb. Ein lokaler Fachbetrieb hilft schnell und sicher.',
      includes: [
        'Hardwarediagnose, Komponententausch sowie RAM- und SSD-Upgrades.',
        'Betriebssystem-Installation, Virenbeseitigung und Systemsicherheit.',
        'Datenrettung und automatische Backup-Konzepte.',
        'Monatliche und jährliche IT-Wartungsverträge mit Vor-Ort-Service.',
      ],
      executionSteps: [
        { number: '01', title: 'Präzise Diagnose', description: 'Prüfung im Zentrum oder direkt bei Ihnen in Dahab.' },
        { number: '02', title: 'Transparenter Vorschlag', description: 'Klare Übersicht zu Ursache, Kosten und Dauer.' },
        { number: '03', title: 'Reparatur & Test', description: 'Fachgerechte Instandsetzung inkl. Stabilitätstest.' },
        { number: '04', title: 'Übergabe & Pflege', description: 'Einsatzbereite Übergabe und laufender Support.' },
      ],
      whyUsPoints: [
        'Schnelle Einsätze vor Ort in Dahab für minimale Ausfallzeiten.',
        'Vertraulicher Umgang mit Geschäfts- und Privatdaten.',
        'Ein Ansprechpartner für PCs, Netzwerke, Drucker und USV.',
      ],
      faqs: [
        { question: 'Kommen Sie auch direkt ins Hotel oder Büro?', answer: 'Ja, wir bieten Vor-Ort-Termine in Dahab sowie Fernwartung.' },
        { question: 'Lässt sich ein langsamer Laptop sinnvoll aufrüsten?', answer: 'Meistens ja — SSD-Upgrade, mehr RAM und Reinigung bringen deutliche Leistung.' },
        { question: 'Was beinhaltet ein Wartungsvertrag?', answer: 'Regelmäßige Checks, bevorzugte Störungshilfe, Backup-Kontrolle und Netzwerkpflege.' },
      ],
      ctaTitle: 'Brauchen Sie schnelle PC-Hilfe oder einen Wartungsvertrag?',
      ctaSubtitle: 'Kontaktieren Sie unser Team in Dahab für Diagnose oder ein Angebot.',
      ctaButtonLabel: 'IT-Support anfragen',
      whatsappPrefill: 'Hallo Compu Mob, ich benötige Computerreparatur oder IT-Support in Dahab.',
    },
    'audio-pa': {
      title: 'Audio- & Durchsagesysteme',
      shortTitle: 'Audio & Beschallung',
      cardSummary: 'Professionelle Sound- und Beschallungssysteme für Cafés, Hotels und Tourismusanlagen.',
      pageHeadline: 'Professionelle Audio- & PA-Systeme in Dahab',
      pageIntro: 'Ausgewogener, klarer Klang für Restaurants, Cafés, Hotels und Außenbereiche in Dahab mit getrennter Zonensteuerung.',
      problemStatement: 'Ungeplante Lautsprecher klingen ungleichmäßig und gehen im salzigen Küstenklima schnell kaputt. Wir planen wetterfeste Multi-Zone-Systeme.',
      includes: [
        'Decken-, Wand- und wetterfeste Außenlautsprecher.',
        'Verstärker und Multi-Zone-Lautstärkeregelung pro Bereich.',
        'Durchsagesysteme (PA) für Rezeption und Anlagen.',
        'Saubere, abgeschirmte Verkabelung und Klangabstimmung.',
      ],
      executionSteps: [
        { number: '01', title: 'Raumanalyse', description: 'Beurteilung von Innen-, Außenflächen und Zonen.' },
        { number: '02', title: 'Klangplanung', description: 'Passende Leistung und gleichmäßige Lautsprecherverteilung.' },
        { number: '03', title: 'Montage & Abstimmung', description: 'Saubere Installation und Einpegelung aller Zonen.' },
        { number: '04', title: 'Einweisung', description: 'Einfache Bedienung und laufende Betreuung.' },
      ],
      whyUsPoints: [
        'Wetterfeste Lautsprecher geeignet für Sonne und Meeresluft in Dahab.',
        'Separate Lautstärke für Innenraum, Terrasse und Empfang.',
        'Unauffällige Kabelführung passend zu Ihrem Ambiente.',
      ],
      faqs: [
        { question: 'Kann jeder Bereich getrennt geregelt werden?', answer: 'Ja, dank Multi-Zone-Verstärkern steuern Sie jede Zone separat.' },
        { question: 'Sind die Außenlautsprecher wetterfest?', answer: 'Ja, wir verwenden geschützte Outdoor-Lautsprecher für das Küstenklima.' },
        { question: 'Ist Bluetooth-Wiedergabe möglich?', answer: 'Ja, per Bluetooth, Netzwerk, USB oder Kassen-PC.' },
      ],
      ctaTitle: 'Perfekter Sound für Ihr Café oder Hotel in Dahab',
      ctaSubtitle: 'Kostenlose Vor-Ort-Planung für Innen- und Außenbeschallung.',
      ctaButtonLabel: 'Audio-Beratung anfragen',
      whatsappPrefill: 'Hallo Compu Mob, ich möchte eine Beratung für ein Audiosystem in Dahab.',
    },
    pos: {
      title: 'Kassensysteme (POS)',
      shortTitle: 'Kassensysteme (POS)',
      cardSummary: 'Ausstattung, Installation und Einrichtung von Kassensystemen für Restaurants und Läden.',
      pageHeadline: 'POS-Kassensysteme für Restaurants & Geschäfte in Dahab',
      pageIntro: 'Komplette Kassenlösungen mit Touch-Terminals, Bon- und Küchendruckern, Barcodescannern, Software-Einrichtung und Schulung.',
      problemStatement: 'Manuelle Zettelwirtschaft führt zu Abrechnungsfehlern und langsamer Bedienung. Ein stabiles POS-System schafft Tempo und Überblick.',
      includes: [
        'Touch-Kassenterminals, Kassenladen und kompakte Stationen.',
        'Thermobondrucker, Netzwerk-Küchendrucker und Barcodescanner.',
        'Software-Einrichtung, Artikelpflege und Benutzerrechte.',
        'Mitarbeiterschulung und schneller lokaler Support.',
      ],
      executionSteps: [
        { number: '01', title: 'Ablaufanalyse', description: 'Aufnahme von Kassenplätzen, Küche, Bar und Lager.' },
        { number: '02', title: 'Hardware & Netz', description: 'Lieferung abgestimmter Geräte und stabiler LAN-Anbindung.' },
        { number: '03', title: 'Einrichtung & Test', description: 'Konfiguration von Menüs, Druckern und Testbuchungen.' },
        { number: '04', title: 'Schulung & Support', description: 'Praxiseinweisung und schnelle Hilfe vor Ort.' },
      ],
      whyUsPoints: [
        'Alles aus einer Hand: Kasse, Netzwerk, USV und Wartung in Dahab.',
        'Robuste Geräte für den täglichen Gastronomiebetrieb.',
        'Kurze Reaktionszeiten in der Hochsaison.',
      ],
      faqs: [
        { question: 'Können Küchen- und Bardrucker getrennt angesteuert werden?', answer: 'Ja, Bestellungen werden automatisch an die jeweilige Station gedruckt.' },
        { question: 'Läuft die Kasse auch bei kurzem Internetausfall weiter?', answer: 'Ja, lokale Netzwerk-Einrichtung hält Kasse und Küchendruck betriebsbereit.' },
        { question: 'Reparieren Sie auch Bondrucker in Dahab?', answer: 'Ja, wir warten Drucker, Scanner und Kassenhardware vor Ort.' },
      ],
      ctaTitle: 'Zuverlässige POS-Technik für Ihr Geschäft in Dahab',
      ctaSubtitle: 'Kostenlose Beratung zur passenden Kassenausstattung.',
      ctaButtonLabel: 'POS-Beratung anfragen',
      whatsappPrefill: 'Hallo Compu Mob, ich interessiere mich für ein POS-Kassensystem in Dahab.',
    },
    'printing-office': {
      title: 'Druck- & Büroservice',
      shortTitle: 'Druck & Büroservice',
      cardSummary: 'Drucken, Kopieren, Scannen und Laminieren — bequem Dateien per WhatsApp senden.',
      pageHeadline: 'Schneller Druck- & Büroservice in Dahab — Dateien per WhatsApp',
      pageIntro: 'Hochwertiger Farb- und Schwarzweißdruck, Kopien, PDF-Scans, Binden und Laminieren für Bewohner, Urlauber und Unternehmen.',
      problemStatement: 'Flugtickets, Verträge, Speisekarten oder Unterlagen schnell und sauber drucken? Senden Sie die Datei vorab per WhatsApp und holen Sie alles fertig ab.',
      includes: [
        'Farb- und Schwarzweißdruck (PDF, Word, Fotos).',
        'Kopien von Ausweisen und Dokumenten sowie hochauflösende Scans.',
        'Thermolaminierung und Bindung für Speisekarten und Berichte.',
        'Direkter Dateiversand über WhatsApp ohne Wartezeit.',
      ],
      executionSteps: [
        { number: '01', title: 'Per WhatsApp senden', description: 'Datei mit Kopienzahl und Farbwunsch schicken.' },
        { number: '02', title: 'Formatprüfung', description: 'Prüfung von Rändern, Größe und Lesbarkeit.' },
        { number: '03', title: 'Schneller Druck', description: 'Sauberer Ausdruck inkl. Laminierung oder Bindung.' },
        { number: '04', title: 'Sofort abholen', description: 'Ordentlich vorbereitet im Zentrum in Dahab abholen.' },
      ],
      whyUsPoints: [
        'Zeitsparend durch Vorab-Versand via WhatsApp.',
        'Klare Druckqualität für offizielle Dokumente und Menüs.',
        'Schneller, freundlicher Service für Gäste und Betriebe.',
      ],
      faqs: [
        { question: 'Wie sende ich Dateien per WhatsApp?', answer: 'Einfach als PDF oder Bild an 01000512227 oder 01005090026 mit gewünschter Stückzahl.' },
        { question: 'Können Dokumente als PDF gescannt werden?', answer: 'Ja, wir senden den Scan direkt per WhatsApp, E-Mail oder auf USB.' },
        { question: 'Drucken und laminieren Sie Speisekarten?', answer: 'Ja, farbig und robust laminiert für den Gastronomie-Alltag.' },
      ],
      ctaTitle: 'Dateien jetzt per WhatsApp senden & fertig abholen',
      ctaSubtitle: 'Schneller Druck-, Scan- und Laminierservice in Dahab.',
      ctaButtonLabel: 'Dateien per WhatsApp senden',
      whatsappPrefill: 'Hallo Compu Mob, ich möchte Dateien zum Drucken in Dahab senden.',
    },
    'ups-power': {
      title: 'Energielösungen & USV-Anlagen (UPS)',
      shortTitle: 'Stromschutz & UPS',
      cardSummary: 'Lieferung, Installation und Wartung von USV-Geräten zum Schutz von Kameras, WLAN, Kassen und PCs bei Stromausfall.',
      pageHeadline: 'Energielösungen & USV-Anlagen (UPS) in Dahab — Sicherer Dauerbetrieb',
      pageIntro: 'Compu Mob dimensioniert, installiert und wartet professionelle USV-Notstromsysteme für Überwachungskameras, Router, Kassensysteme und Computer in Dahab.',
      problemStatement: 'Plötzliche Stromausfälle oder Spannungsschwankungen unterbrechen Videoaufnahmen, trennen das Internet und gefährden Kassen sowie Festplatten. Eine korrekt berechnete USV schützt zuverlässig.',
      includes: [
        'Exakte Lastberechnung zur Auswahl der passenden Line-Interactive- oder Online-USV.',
        'USV-Installation für DVR/NVR-Kameras, Netzwerkschränke, Kassen und PCs.',
        'Kompakte Mini-DC-USV-Geräte für stundenlanges Weiterlaufen von Router & WLAN.',
        'Batterietest, Batteriewechsel und Überspannungsschutz (AVR).',
      ],
      executionSteps: [
        { number: '01', title: 'Lastanalyse', description: 'Erfassung aller Geräte, Leistung und gewünschten Überbrückungszeit.' },
        { number: '02', title: 'Geräteauswahl', description: 'Passende USV-Kapazität für Haus, Büro oder Hotel.' },
        { number: '03', title: 'Sichere Montage', description: 'Geordnete Verkabelung und realer Umschalt-Test.' },
        { number: '04', title: 'Batterieservice', description: 'Regelmäßige Prüfung und lokaler Batterietausch in Dahab.' },
      ],
      whyUsPoints: [
        'Ingenieursmäßige Dimensionierung ohne Unter- oder Überdimensionierung.',
        'Direkt abgestimmt auf Ihre CCTV-, WLAN- und POS-Technik.',
        'Ersatzbatterien und schnelle Wartung direkt vor Ort in Dahab.',
      ],
      faqs: [
        { question: 'Wie lange laufen Router oder Kameras über eine USV?', answer: 'Je nach Leistung ca. 30 Minuten bei PCs bis zu 4–8 Stunden bei Routern und Mini-USV-Systemen.' },
        { question: 'Schützt die USV auch vor Spannungsspitzen?', answer: 'Ja, Geräte mit AVR gleichen Unter- und Überspannungen automatisch aus.' },
        { question: 'Wechseln Sie auch Batterien bestehender USV-Geräte?', answer: 'Ja, wir prüfen das Gerät und verbauen hochwertige Ersatzbatterien.' },
      ],
      ctaTitle: 'Schützen Sie Technik & Internet vor Stromausfällen',
      ctaSubtitle: 'Kostenlose Lastberechnung und USV-Empfehlung in Dahab.',
      ctaButtonLabel: 'USV-Beratung anfragen',
      whatsappPrefill: 'Hallo Compu Mob, ich möchte eine Beratung zu Energielösungen und USV-Geräten (UPS) in Dahab.',
    },
    'mobile-accessories': {
      title: 'Handy-Zubehör, Audio & Creator-Equipment',
      shortTitle: 'Handy-Zubehör',
      cardSummary:
        'Originale PD-Schnellladegeräte & Powerbanks, MagSafe-Hüllen & Panzerglas, Bluetooth-Audio sowie RGB- & Stativ-Sets.',
      pageHeadline: 'Handy-Zubehör, Audio & Creator-Equipment in Dahab',
      pageIntro:
        'Im Compu Mob Store in Dahab finden Sie geprüfte Schnellladegeräte, Powerbanks, Schutzcases, Panzerglas-Montage, Bluetooth-Kopfhörer, portable Lautsprecher und RGB-Lichtstative direkt zum Mitnehmen.',
      problemStatement:
        'Billige Nachbau-Kabel schädigen den Smartphone-Akku, und bei Bootstouren oder Remote Work in Dahab brauchen Sie sofort verlässliche Powerbanks, Schutzcases oder passendes Fotozubehör ohne Lieferwartezeit.',
      includes: [
        'Originale GaN- und USB-C-PD-Schnellladegeräte sowie robuste Kabel für Smartphones und Laptops.',
        'Leistungsstarke Powerbanks für Tauchausflüge, Wüstentrips und mobile Arbeitstage in Dahab.',
        'Stoßfeste Hüllen (inkl. MagSafe) und staubfreie Panzerglas-Montage direkt vor Ort.',
        'Bluetooth-Kopfhörer, Gaming-Headsets, portable Party-Speaker, Ringlichter, RGB-Stäbe und 360°-Stative.',
      ],
      executionSteps: [
        { number: '01', title: 'Modellabgleich', description: 'Passende Ladeleistung, Hülle oder Halterung exakt für Ihr Gerät wählen.' },
        { number: '02', title: 'Qualität vergleichen', description: 'Geprüftes Originalzubehör direkt an der Theke in Dahab ansehen.' },
        { number: '03', title: 'Test & Montage', description: 'Ladegeschwindigkeit oder Sound live testen und Panzerglas blasenfrei montieren.' },
        { number: '04', title: 'Sofort mitnehmen', description: 'Vorrat direkt in Dahab prüfen oder vorab bequem per WhatsApp reservieren.' },
      ],
      whyUsPoints: [
        'Geprüfte Originalqualität zum Schutz Ihres Smartphone-Akkus.',
        'Große Auswahl von Ladetechnik bis Creator-Beleuchtung direkt in Dahab auf Lager.',
        'Schnelle Bestandsprüfung per WhatsApp vor Ihrem Besuch.',
      ],
      faqs: [
        { question: 'Sind die Schnellladegeräte sicher für iPhone und Samsung?', answer: 'Ja, wir führen originale USB-C PD- und GaN-Ladegeräte mit sauberem Überspannungsschutz.' },
        { question: 'Bringen Sie das Panzerglas direkt sauber an?', answer: 'Ja, unser Team montiert Displayschutz- und Kameragläser blasenfrei im Geschäft in Dahab.' },
        { question: 'Gibt es auch Stative und RGB-Lichter für Videos?', answer: 'Ja, wir haben Ringlichter, RGB-Lichtstäbe, 360°-Stative und Bluetooth-Lautsprecher vorrätig.' },
      ],
      ctaTitle: 'Handy-Zubehör direkt bei Compu Mob in Dahab finden',
      ctaSubtitle: 'Fragen Sie die Verfügbarkeit kurz per WhatsApp an oder kommen Sie direkt vorbei.',
      ctaButtonLabel: 'Verfügbarkeit per WhatsApp prüfen',
      whatsappPrefill: 'Hallo Compu Mob, ich möchte Verfügbarkeit und Preise für Handy-Zubehör in Dahab anfragen.',
    },
  },

  fr: {
    cctv: {
      title: 'Vidéosurveillance (CCTV)',
      shortTitle: 'Caméras CCTV',
      partnerLabel: 'Distributeur agréé Tiandy',
      cardSummary: 'Distributeur agréé Tiandy à Dahab — caméras d’origine, installation professionnelle, garantie officielle et accès mobile.',
      pageHeadline: 'Vidéosurveillance (CCTV) à Dahab — Distributeur agréé Tiandy',
      pageIntro: 'Distributeur agréé Tiandy à Dahab, Compu Mob conçoit, fournit, installe et entretient des systèmes CCTV d’origine avec garantie officielle et visualisation fluide sur smartphone.',
      problemStatement: 'Besoin de surveiller votre hôtel, boutique ou villa à distance avec du matériel fiable ? Un système Tiandy bien conçu garantit une couverture complète sans angles morts.',
      includes: [
        'Visite sur site pour définir les meilleurs angles de vue.',
        'Caméras Tiandy d’origine (intérieures et extérieures résistantes à l’air marin) avec garantie officielle.',
        'Configuration NVR/DVR, stockage optimisé et application mobile sécurisée.',
        'Câblage propre, maintenance préventive et service après-vente agréé.',
      ],
      executionSteps: [
        { number: '01', title: 'Visite terrain', description: 'Étude des accès, zones clés et éclairage nocturne.' },
        { number: '02', title: 'Proposition adaptée', description: 'Choix des caméras Tiandy (IP/HD) et durée d’enregistrement.' },
        { number: '03', title: 'Pose & Configuration', description: 'Installation soignée et connexion sur téléphone.' },
        { number: '04', title: 'Formation & Garantie', description: 'Prise en main complète avec garantie officielle Tiandy et support local.' },
      ],
      whyUsPoints: [
        'Distributeur agréé Tiandy — équipements 100 % d’origine avec garantie officielle et suivi technique.',
        'Expérience à Dahab depuis 2006 avec du matériel adapté au climat côtier.',
        'Garantie sur la pose et support technique local rapide à Dahab.',
      ],
      faqs: [
        { question: 'Les caméras sont-elles d’origine avec garantie officielle ?', answer: 'Oui, Compu Mob est distributeur agréé Tiandy et fournit des caméras et enregistreurs NVR/DVR d’origine avec garantie officielle à Dahab.' },
        { question: 'Les caméras filment-elles clairement la nuit ?', answer: 'Oui, vision nocturne infrarouge ou couleur Tiandy ColorMaker selon le site.' },
        { question: 'Puis-je consulter les caméras depuis mon téléphone ?', answer: 'Oui, accès direct en temps réel et relecture des enregistrements.' },
        { question: 'Quelle est la durée d’installation ?', answer: 'Généralement de 1 à 3 jours selon la taille du site.' },
      ],
      ctaTitle: 'Demandez une visite CCTV Tiandy gratuite à Dahab',
      ctaSubtitle: 'Évaluation sur place et plan de couverture clair avec garantie officielle Tiandy.',
      ctaButtonLabel: 'Demander une visite CCTV',
      whatsappPrefill: 'Bonjour Compu Mob, je souhaite une consultation gratuite pour la vidéosurveillance Tiandy (CCTV) à Dahab.',
    },
    networking: {
      title: 'Réseaux & Internet (WiFi)',
      shortTitle: 'Réseaux & WiFi',
      cardSummary: 'Réseaux filaires et sans fil, couverture WiFi complète et internet stable pour hôtels, cafés et villas.',
      pageHeadline: 'Réseaux Professionnels & Couverture WiFi à Dahab',
      pageIntro: 'Nous concevons des réseaux filaires et WiFi fiables couvrant chaque chambre, terrasse et espace de travail à Dahab.',
      problemStatement: 'Un WiFi faible dans les chambres ou instable en heure de pointe pénalise vos clients et votre télétravail. Une architecture réseau dédiée règle le problème.',
      includes: [
        'Planification de bornes Access Points et Mesh sans coupures.',
        'Câblage structuré Cat6/fibre et baies réseau organisées.',
        'Gestion de bande passante, secours multi-lignes et séparation clients/admin.',
        'Correction des interférences et liaisons sans fil entre bâtiments.',
      ],
      executionSteps: [
        { number: '01', title: 'Audit de signal', description: 'Analyse des murs, extérieurs et nombre d’utilisateurs.' },
        { number: '02', title: 'Plan réseau', description: 'Positionnement optimal des bornes et commutateurs.' },
        { number: '03', title: 'Déploiement sécurisé', description: 'Installation, réglage des débits et sécurisation.' },
        { number: '04', title: 'Tests & Suivi', description: 'Vérification dans chaque pièce avec assistance locale.' },
      ],
      whyUsPoints: [
        'Expertise confirmée dans les hôtels, cafés et espaces coworking de Dahab.',
        'Matériel professionnel supportant de nombreux appareils simultanés.',
        'Séparation sécurisée entre réseau invités, caisses POS et caméras.',
      ],
      faqs: [
        { question: 'Pouvez-vous couvrir un hôtel sur plusieurs étages et la plage ?', answer: 'Oui, avec des bornes intérieures et extérieures étanches.' },
        { question: 'Peut-on combiner deux lignes internet contre les coupures ?', answer: 'Oui, via basculement automatique (Failover / Load Balancing).' },
        { question: 'Équipez-vous les villas pour le télétravail ?', answer: 'Oui, nous installons des réseaux domestiques stables pour les appels vidéo.' },
      ],
      ctaTitle: 'Un WiFi fluide dans chaque espace de votre établissement',
      ctaSubtitle: 'Réservez un audit gratuit sur site à Dahab.',
      ctaButtonLabel: 'Demander un audit réseau',
      whatsappPrefill: 'Bonjour Compu Mob, j’ai besoin d’un conseil pour la couverture WiFi et le réseau à Dahab.',
    },
    'smart-security': {
      title: 'Systèmes de Sécurité Intelligente',
      shortTitle: 'Sécurité Intelligente',
      cardSummary: 'Visiophones et interphones, alarmes, contrôle d’accès et serrures connectées.',
      pageHeadline: 'Sécurité Intelligente, Visiophones & Contrôle d’Accès à Dahab',
      pageIntro: 'Sécurisez les accès de votre villa, résidence, hôtel ou bureau grâce aux visiophones, serrures intelligentes, contrôle d’accès et alarmes connectées.',
      problemStatement: 'La gestion des clés physiques et le manque de contrôle des entrées compliquent le quotidien. Les accès intelligents simplifient la sécurité.',
      includes: [
        'Visiophones et interphones avec ouverture à distance.',
        'Serrures connectées (empreinte, badge RFID, code temporaire, application).',
        'Contrôle d’accès et pointage du personnel.',
        'Alarmes anti-intrusion et détecteurs avec alertes sur smartphone.',
      ],
      executionSteps: [
        { number: '01', title: 'Étude des accès', description: 'Inspection des portes, portails et besoins quotidiens.' },
        { number: '02', title: 'Choix matériel', description: 'Sélection d’équipements adaptés à vos portes.' },
        { number: '03', title: 'Pose soignée', description: 'Installation propre et programmation des badges/codes.' },
        { number: '04', title: 'Formation', description: 'Prise en main simple et suivi technique local.' },
      ],
      whyUsPoints: [
        'Intégration harmonieuse avec vos caméras et votre WiFi.',
        'Parfait pour locations touristiques et appart-hôtels à Dahab.',
        'Support local rapide pour réglages et entretien.',
      ],
      faqs: [
        { question: 'Puis-je créer un code temporaire à distance pour un locataire ?', answer: 'Oui, via l’application dédiée sur les serrures compatibles.' },
        { question: 'La serrure fonctionne-t-elle en cas de coupure de courant ?', answer: 'Oui, fonctionnement sur piles longue durée avec clé mécanique et secours USB.' },
        { question: 'Installez-vous des visiophones sur portails éloignés ?', answer: 'Oui, en liaison filaire protégée ou IP avec renvoi sur mobile.' },
      ],
      ctaTitle: 'Modernisez la sécurité de vos accès dès aujourd’hui',
      ctaSubtitle: 'Visite gratuite à Dahab pour choisir la solution adaptée.',
      ctaButtonLabel: 'Conseil Sécurité Intelligente',
      whatsappPrefill: 'Bonjour Compu Mob, je souhaite un conseil pour des systèmes de sécurité intelligente à Dahab.',
    },
    'it-support': {
      title: 'Maintenance Informatique & Support IT',
      shortTitle: 'Maintenance & Support IT',
      cardSummary: 'Dépannage, entretien périodique et contrats de support informatique pour professionnels.',
      pageHeadline: 'Dépannage PC & Contrats de Support IT à Dahab',
      pageIntro: 'Diagnostic fiable, réparations matérielles, mises à niveau SSD/RAM, récupération de données et contrats de maintenance IT pour entreprises et particuliers à Dahab.',
      problemStatement: 'Un poste de réception ou un ordinateur personnel en panne bloque votre activité. Profitez d’une assistance locale rapide et confidentielle.',
      includes: [
        'Diagnostic matériel, remplacement de pièces et mises à niveau SSD/RAM.',
        'Installation système, nettoyage antivirus et sécurisation.',
        'Récupération de données et sauvegardes automatiques.',
        'Contrats mensuels ou annuels de support IT sur site à Dahab.',
      ],
      executionSteps: [
        { number: '01', title: 'Diagnostic précis', description: 'Examen au centre ou directement dans vos locaux.' },
        { number: '02', title: 'Devis clair', description: 'Explication transparente de la panne, du prix et du délai.' },
        { number: '03', title: 'Réparation & Test', description: 'Intervention soignée avec tests de stabilité.' },
        { number: '04', title: 'Remise & Suivi', description: 'Appareil prêt à l’emploi et conseils préventifs.' },
      ],
      whyUsPoints: [
        'Intervention rapide à Dahab pour limiter tout arrêt d’activité.',
        'Respect strict de la confidentialité de vos fichiers.',
        'Un seul partenaire pour PC, réseaux, imprimantes et UPS.',
      ],
      faqs: [
        { question: 'Intervenez-vous directement sur site ?', answer: 'Oui, déplacements rapides à Dahab et téléassistance.' },
        { question: 'Peut-on accélérer un ancien ordinateur portable ?', answer: 'Oui, un passage au SSD et un ajout de mémoire transforment les performances.' },
        { question: 'Que couvre un contrat de maintenance ?', answer: 'Visites préventives, priorité de dépannage, suivi sauvegardes et réseau.' },
      ],
      ctaTitle: 'Besoin d’un dépannage ou d’un contrat IT ?',
      ctaSubtitle: 'Contactez notre équipe technique à Dahab dès maintenant.',
      ctaButtonLabel: 'Demander du support IT',
      whatsappPrefill: 'Bonjour Compu Mob, j’ai besoin d’un dépannage informatique ou support IT à Dahab.',
    },
    'audio-pa': {
      title: 'Systèmes Audio & Sonorisation',
      shortTitle: 'Audio & Sonorisation',
      cardSummary: 'Sonorisation professionnelle et appels internes pour cafés, hôtels et lieux touristiques.',
      pageHeadline: 'Sonorisation Professionnelle & Systèmes PA à Dahab',
      pageIntro: 'Conception et pose de systèmes audio équilibrés multi-zones pour restaurants, cafés, hôtels et espaces extérieurs à Dahab.',
      problemStatement: 'Des enceintes mal placées créent un son irrégulier et s’usent vite au soleil marin. Nous concevons des installations durables et harmonieuses.',
      includes: [
        'Enceintes encastrées, murales et extérieures résistantes aux intempéries.',
        'Amplificateurs professionnels et contrôle indépendant par zone.',
        'Systèmes d’annonces internes (PA) pour hôtels et réceptions.',
        'Câblage blindé discret et calibration acoustique.',
      ],
      executionSteps: [
        { number: '01', title: 'Étude acoustique', description: 'Analyse des espaces intérieurs, terrasses et zones.' },
        { number: '02', title: 'Plan de diffusion', description: 'Choix des puissances et emplacements équilibrés.' },
        { number: '03', title: 'Pose & Réglage', description: 'Installation propre et équilibrage sonore.' },
        { number: '04', title: 'Formation', description: 'Prise en main simple pour votre équipe.' },
      ],
      whyUsPoints: [
        'Enceintes extérieures conçues pour le soleil et l’air marin de Dahab.',
        'Volume réglable séparément pour chaque espace.',
        'Finition propre respectant votre décoration.',
      ],
      faqs: [
        { question: 'Peut-on régler le volume de chaque zone séparément ?', answer: 'Oui, grâce aux amplificateurs multi-zones.' },
        { question: 'Les enceintes extérieures résistent-elles au bord de mer ?', answer: 'Oui, nous installons des modèles étanches adaptés au climat côtier.' },
        { question: 'Peut-on diffuser de la musique en Bluetooth ?', answer: 'Oui, via Bluetooth, réseau, USB ou ordinateur.' },
      ],
      ctaTitle: 'Équipez votre établissement d’un son clair et équilibré',
      ctaSubtitle: 'Visite gratuite à Dahab pour étudier votre sonorisation.',
      ctaButtonLabel: 'Demander une étude audio',
      whatsappPrefill: 'Bonjour Compu Mob, je souhaite un conseil pour un système audio à Dahab.',
    },
    pos: {
      title: 'Systèmes de Caisse (POS)',
      shortTitle: 'Caisses POS',
      cardSummary: 'Fourniture, installation et paramétrage de caisses pour restaurants et commerces.',
      pageHeadline: 'Systèmes de Caisse (POS) pour Restaurants & Boutiques à Dahab',
      pageIntro: 'Équipement complet de points de vente : écrans tactiles, imprimantes tickets et cuisine, lecteurs code-barres, logiciel et formation.',
      problemStatement: 'La prise de commande manuelle génère des erreurs de caisse et ralentit le service. Un POS bien configuré fluidifie vos ventes et stocks.',
      includes: [
        'Terminaux tactiles POS, tiroirs-caisses et postes compacts.',
        'Imprimantes thermiques caisse/cuisine et scanners code-barres.',
        'Paramétrage du logiciel, menus, articles et droits utilisateurs.',
        'Formation du personnel et support local réactif.',
      ],
      executionSteps: [
        { number: '01', title: 'Analyse métier', description: 'Définition des postes caisse, cuisine, bar et stock.' },
        { number: '02', title: 'Matériel & Réseau', description: 'Fourniture compatible et raccordement réseau stable.' },
        { number: '03', title: 'Installation', description: 'Configuration complète et tests de commandes réels.' },
        { number: '04', title: 'Formation & Support', description: 'Formation de l’équipe et assistance locale rapide.' },
      ],
      whyUsPoints: [
        'Solution clé en main (matériel + réseau + UPS + maintenance) à Dahab.',
        'Matériel robuste conçu pour de longues journées de service.',
        'Dépannage rapide en pleine saison touristique.',
      ],
      faqs: [
        { question: 'Peut-on imprimer séparément en cuisine et au bar ?', answer: 'Oui, chaque commande est routée automatiquement vers la bonne imprimante.' },
        { question: 'La caisse continue-t-elle en cas de coupure internet ?', answer: 'Oui, le réseau local maintient l’encaissement et l’impression cuisine.' },
        { question: 'Assurez-vous l’entretien des imprimantes tickets ?', answer: 'Oui, réparation et pièces disponibles localement à Dahab.' },
      ],
      ctaTitle: 'Optimisez vos ventes avec une caisse POS fiable',
      ctaSubtitle: 'Demandez une étude gratuite pour votre restaurant ou magasin.',
      ctaButtonLabel: 'Demander un devis POS',
      whatsappPrefill: 'Bonjour Compu Mob, je souhaite un conseil pour un système de caisse POS à Dahab.',
    },
    'printing-office': {
      title: 'Impression & Services Bureautiques',
      shortTitle: 'Impression & Bureau',
      cardSummary: 'Impression, photocopie, scan et plastification — avec envoi direct des fichiers par WhatsApp.',
      pageHeadline: 'Impression Rapide & Bureautique à Dahab — Envoi via WhatsApp',
      pageIntro: 'Impression couleur et noir & blanc haute netteté, photocopie, numérisation PDF, reliure et plastification à chaud pour résidents, voyageurs et entreprises.',
      problemStatement: 'Besoin d’imprimer billets d’avion, contrats, menus ou documents sans attente ? Envoyez vos fichiers par WhatsApp et récupérez-les prêts.',
      includes: [
        'Impression couleur et N&B nette (PDF, Word, images).',
        'Photocopie de documents/passeports et numérisation PDF haute qualité.',
        'Plastification à chaud et reliure propre pour menus et dossiers.',
        'Réception directe des fichiers par WhatsApp avant votre passage.',
      ],
      executionSteps: [
        { number: '01', title: 'Envoi WhatsApp ou visite', description: 'Transmettez le fichier avec nombre d’exemplaires et couleur.' },
        { number: '02', title: 'Vérification', description: 'Contrôle des marges et de la lisibilité avant impression.' },
        { number: '03', title: 'Impression rapide', description: 'Tirage propre et plastification/reliure selon besoin.' },
        { number: '04', title: 'Retrait immédiat', description: 'Documents prêts à récupérer sans attente à Dahab.' },
      ],
      whyUsPoints: [
        'Gain de temps grâce à l’envoi préalable via WhatsApp.',
        'Qualité régulière pour documents officiels et cartes de restaurant.',
        'Accueil rapide pour touristes, résidents et professionnels.',
      ],
      faqs: [
        { question: 'Comment envoyer mes fichiers par WhatsApp ?', answer: 'Envoyez votre PDF ou image au 01000512227 ou 01005090026 en précisant le nombre de copies.' },
        { question: 'Faites-vous le scan en PDF ?', answer: 'Oui, envoi immédiat par WhatsApp, e-mail ou clé USB.' },
        { question: 'Imprimez-vous et plastifiez-vous les menus ?', answer: 'Oui, impression couleur et plastification durable.' },
      ],
      ctaTitle: 'Envoyez vos fichiers sur WhatsApp et retirez-les prêts',
      ctaSubtitle: 'Service rapide d’impression, scan et plastification à Dahab.',
      ctaButtonLabel: 'Envoyer via WhatsApp',
      whatsappPrefill: 'Bonjour Compu Mob, je souhaite envoyer des fichiers à imprimer à Dahab.',
    },
    'ups-power': {
      title: 'Solutions d’Énergie & Onduleurs UPS',
      shortTitle: 'Énergie & UPS',
      cardSummary: 'Fourniture, installation et maintenance d’onduleurs UPS protégeant caméras, WiFi, caisses et PC contre les coupures.',
      pageHeadline: 'Solutions d’Énergie & Onduleurs UPS à Dahab — Continuité Totale',
      pageIntro: 'Compu Mob dimensionne, fournit, installe et entretient vos onduleurs UPS pour maintenir caméras, routeurs WiFi, caisses POS et ordinateurs actifs en cas de coupure ou surtension.',
      problemStatement: 'Une coupure de courant ou variation de tension interrompt la vidéosurveillance, coupe le WiFi et risque d’endommager vos appareils. Un UPS bien dimensionné protège votre activité.',
      includes: [
        'Calcul précis de puissance pour choisir un UPS Line-Interactive ou Online adapté.',
        'Installation UPS pour enregistreurs CCTV, baies réseau, caisses POS et PC.',
        'Mini DC UPS compacts gardant le routeur WiFi actif plusieurs heures.',
        'Test et remplacement de batteries UPS et protection régulateur AVR.',
      ],
      executionSteps: [
        { number: '01', title: 'Bilan de charge', description: 'Inventaire des équipements, puissance et autonomie voulue.' },
        { number: '02', title: 'Choix de l’UPS', description: 'Sélection de la capacité idéale maison, bureau ou hôtel.' },
        { number: '03', title: 'Installation sûre', description: 'Raccordement propre et test réel de bascule sur batterie.' },
        { number: '04', title: 'Entretien batteries', description: 'Suivi périodique et remplacement local à Dahab.' },
      ],
      whyUsPoints: [
        'Calcul technique précis évitant sous-dimensionnement ou surcoût.',
        'Intégration directe avec vos systèmes CCTV, WiFi et POS.',
        'Batteries de rechange et maintenance disponibles sur place à Dahab.',
      ],
      faqs: [
        { question: 'Combien de temps un routeur ou CCTV tient-il sur UPS ?', answer: 'De 30 minutes pour des postes PC jusqu’à 4 à 8 heures pour routeurs et configurations dédiées.' },
        { question: 'L’UPS protège-t-il contre les variations de tension ?', answer: 'Oui, les modèles avec régulation AVR protègent contre pics et baisses de tension.' },
        { question: 'Remplacez-vous les batteries d’anciens onduleurs ?', answer: 'Oui, nous testons l’appareil et installons des batteries neuves de qualité.' },
      ],
      ctaTitle: 'Protégez vos équipements et votre internet contre les coupures',
      ctaSubtitle: 'Étude gratuite de charge pour choisir votre UPS à Dahab.',
      ctaButtonLabel: 'Demander un conseil UPS',
      whatsappPrefill: 'Bonjour Compu Mob, je souhaite un conseil pour des solutions d’énergie et onduleurs UPS à Dahab.',
    },
    'mobile-accessories': {
      title: 'Accessoires Mobile, Audio & Création Vidéo',
      shortTitle: 'Accessoires Mobile',
      cardSummary:
        'Chargeurs rapides PD & batteries externes, coques MagSafe & verre trempé, audio Bluetooth, trépieds et éclairages RGB.',
      pageHeadline: 'Accessoires Mobile, Audio & Matériel Créateurs à Dahab',
      pageIntro:
        'La boutique Compu Mob à Dahab propose des accessoires certifiés : chargeurs GaN/PD, power banks haute capacité, coques antichoc, pose de verre trempé, écouteurs Bluetooth, enceintes portables et kits lumineux RGB.',
      problemStatement:
        'Les câbles bas de gamme abîment la batterie de votre téléphone, et vos sorties bateau, plongées ou journées de télétravail à Dahab exigent une énergie fiable et une protection immédiate sans attendre une livraison.',
      includes: [
        'Chargeurs rapides GaN et USB-C PD d’origine avec câbles tressés résistants pour téléphones et laptops.',
        'Batteries externes (Power Banks) haute capacité idéales pour sorties mer, safari et télétravail.',
        'Coques de protection (dont MagSafe) et pose soignée sans bulles de verre trempé écran et objectif.',
        'Écouteurs sans fil, enceintes portables, anneaux LED, barres RGB et trépieds vidéo 360°.',
      ],
      executionSteps: [
        { number: '01', title: 'Choix compatible', description: 'Identification exacte du modèle de téléphone et de la puissance de charge.' },
        { number: '02', title: 'Qualité certifiée', description: 'Comparaison directe au comptoir parmi des accessoires testés et fiables.' },
        { number: '03', title: 'Essai & Pose', description: 'Test audio/charge en magasin et pose précise de protection en verre trempé.' },
        { number: '04', title: 'Dispo immédiate', description: 'Enlèvement immédiat à Dahab ou réservation rapide via WhatsApp.' },
      ],
      whyUsPoints: [
        'Accessoires authentiques protégeant durablement votre batterie et connectique.',
        'Charge, protection, audio et éclairage créateur disponibles sur place à Dahab.',
        'Vérification instantanée du stock via WhatsApp avant votre passage.',
      ],
      faqs: [
        { question: 'Vos chargeurs rapides sont-ils sûrs pour iPhone et Samsung ?', answer: 'Oui, nous sélectionnons des chargeurs USB-C PD et GaN certifiés respectant votre batterie.' },
        { question: 'Posez-vous le verre trempé directement en boutique ?', answer: 'Oui, pose propre sans poussière ni bulles effectuée sur place à Dahab.' },
        { question: 'Avez-vous des trépieds et lumières RGB pour filmer ?', answer: 'Oui, anneaux LED, tubes RGB, trépieds 360° et micros/enceintes disponibles en magasin.' },
      ],
      ctaTitle: 'Équipez votre smartphone chez Compu Mob à Dahab',
      ctaSubtitle: 'Écrivez-nous sur WhatsApp pour vérifier le stock ou passez en boutique.',
      ctaButtonLabel: 'Vérifier le stock sur WhatsApp',
      whatsappPrefill: 'Bonjour Compu Mob, je souhaite vérifier la disponibilité et les prix d’accessoires mobile à Dahab.',
    },
  },

  ru: {
    cctv: {
      title: 'Видеонаблюдение (CCTV)',
      shortTitle: 'Камеры CCTV',
      partnerLabel: 'Официальный дилер Tiandy',
      cardSummary: 'Официальный дилер Tiandy в Дахабе — оригинальные камеры, монтаж, официальная гарантия и просмотр со смартфона.',
      pageHeadline: 'Системы видеонаблюдения CCTV в Дахабе — Официальный дилер Tiandy',
      pageIntro: 'Как официальный дилер Tiandy в Дахабе, Compu Mob выполняет полный цикл: проектирование, поставку оригинального оборудования с гарантией, монтаж, настройку NVR/DVR и сервис.',
      problemStatement: 'Нужно надёжно контролировать отель, магазин или виллу удалённо? Профессионально спроектированная система Tiandy решает задачу без слепых зон.',
      includes: [
        'Осмотр объекта и подбор оптимальных углов обзора.',
        'Оригинальные внутренние и уличные влагозащищённые камеры Tiandy с официальной гарантией.',
        'Настройка регистраторов (NVR/DVR) и защищённого мобильного приложения.',
        'Аккуратная прокладка кабеля, диагностика и официальная поддержка.',
      ],
      executionSteps: [
        { number: '01', title: 'Осмотр объекта', description: 'Анализ входов, освещения и критических зон.' },
        { number: '02', title: 'Подбор решения', description: 'Выбор камер Tiandy (IP/HD) и объёма архива под бюджет.' },
        { number: '03', title: 'Монтаж и настройка', description: 'Скрытая прокладка кабелей и привязка к смартфону.' },
        { number: '04', title: 'Обучение и гарантия', description: 'Инструктаж, официальная гарантия Tiandy и локальная поддержка.' },
      ],
      whyUsPoints: [
        'Официальный дилер Tiandy — 100% оригинальные камеры и регистраторы с официальной гарантией.',
        'Опыт работы в Дахабе с 2006 года и оборудование для прибрежного климата.',
        'Гарантия на монтаж и оперативная техподдержка в Дахабе.',
      ],
      faqs: [
        { question: 'Оборудование оригинальное и с официальной гарантией?', answer: 'Да, Compu Mob является официальным дилером Tiandy в Дахабе и поставляет оригинальные камеры и NVR/DVR с официальной гарантией и обслуживанием.' },
        { question: 'Хорошо ли камеры снимают ночью?', answer: 'Да, ставим камеры Tiandy с ИК-подсветкой или цветным ночным видением ColorMaker.' },
        { question: 'Можно ли смотреть камеры с телефона из другой страны?', answer: 'Да, настраиваем защищённый удалённый просмотр и архив.' },
        { question: 'Сколько длится установка?', answer: 'Обычно от 1 до 3 дней в зависимости от числа камер.' },
      ],
      ctaTitle: 'Закажите бесплатный осмотр под камеры Tiandy в Дахабе',
      ctaSubtitle: 'Приедем на объект, составим схему покрытия и точную смету с официальной гарантией Tiandy.',
      ctaButtonLabel: 'Заказать осмотр CCTV',
      whatsappPrefill: 'Здравствуйте, Compu Mob! Нужна консультация и осмотр по видеонаблюдению Tiandy (CCTV) в Дахабе.',
    },
    networking: {
      title: 'Сети и интернет (WiFi)',
      shortTitle: 'Сети и WiFi',
      cardSummary: 'Проводные и беспроводные сети, полное покрытие WiFi и стабильный интернет для отелей, кафе и вилл.',
      pageHeadline: 'Построение сетей и бесшовного WiFi в Дахабе',
      pageIntro: 'Проектируем стабильные проводные и WiFi-сети для всех номеров, террас, ресторанов и рабочих пространств в Дахабе.',
      problemStatement: 'Слабый сигнал в дальних комнатах и обрывы при наплыве гостей снижают рейтинг отеля и мешают удалённой работе. Правильная архитектура сети решает это навсегда.',
      includes: [
        'Расстановка точек доступа (Access Points) и Mesh без разрывов.',
        'Прокладка кабеля Cat6/оптики и аккуратная сборка сетевых шкафов.',
        'Распределение скорости, резервирование каналов (Failover) и изоляция гостевой сети.',
        'Устранение помех и уличные беспроводные мосты между корпусами.',
      ],
      executionSteps: [
        { number: '01', title: 'Замер и анализ', description: 'Оценка стен, уличных зон, нагрузки и каналов связи.' },
        { number: '02', title: 'Схема сети', description: 'План размещения точек доступа и коммутаторов.' },
        { number: '03', title: 'Монтаж и защита', description: 'Установка, балансировка скорости и разделение сетей.' },
        { number: '04', title: 'Тест и поддержка', description: 'Проверка покрытия в каждой точке и дальнейший сервис.' },
      ],
      whyUsPoints: [
        'Опыт оснащения отелей, кемпов, кафе и коворкингов Дахаба.',
        'Коммерческое оборудование для большого числа устройств.',
        'Надёжная изоляция сети управления, касс и камер от гостевого WiFi.',
      ],
      faqs: [
        { question: 'Можно ли покрыть многоэтажный отель и пляжную зону?', answer: 'Да, сочетаем внутренние и уличные всепогодные точки доступа.' },
        { question: 'Можно ли объединить два интернет-канала от обрывов?', answer: 'Да, настраиваем автоматическое переключение и балансировку.' },
        { question: 'Делаете ли стабильный WiFi для удалённой работы дома?', answer: 'Да, собираем надёжные домашние решения для видеозвонков в Дахабе.' },
      ],
      ctaTitle: 'Стабильный WiFi в каждом уголке вашего объекта',
      ctaSubtitle: 'Закажите бесплатный выезд и оценку сети в Дахабе.',
      ctaButtonLabel: 'Заказать аудит сети',
      whatsappPrefill: 'Здравствуйте, Compu Mob! Нужна консультация по покрытию WiFi и сети в Дахабе.',
    },
    'smart-security': {
      title: 'Умные системы безопасности',
      shortTitle: 'Умная безопасность',
      cardSummary: 'Видеодомофоны, сигнализация, контроль доступа и умные замки.',
      pageHeadline: 'Умная безопасность, домофоны и контроль доступа в Дахабе',
      pageIntro: 'Современная защита входов для вилл, апартаментов, отелей и офисов: видеодомофоны, умные замки, СКУД и охранные сигнализации.',
      problemStatement: 'Физические ключи для гостей и отсутствие контроля входа создают риски. Умные системы дают удобный и безопасный доступ со смартфона.',
      includes: [
        'Видео- и аудиодомофоны с удалённым открытием двери.',
        'Умные замки (отпечаток, RFID-карта, временный PIN-код, приложение).',
        'Системы контроля доступа и учёта рабочего времени.',
        'Охранная сигнализация и датчики движения с мгновенными уведомлениями.',
      ],
      executionSteps: [
        { number: '01', title: 'Осмотр входов', description: 'Оценка дверей, ворот и сценариев доступа.' },
        { number: '02', title: 'Подбор устройств', description: 'Выбор замков, домофонов и датчиков под тип дверей.' },
        { number: '03', title: 'Монтаж и настройка', description: 'Аккуратная установка и программирование кодов/карт.' },
        { number: '04', title: 'Инструктаж', description: 'Обучение управлению доступом и локальная поддержка.' },
      ],
      whyUsPoints: [
        'Интеграция с камерами и сетью силами одной команды.',
        'Удобные решения с временными кодами для аренды жилья в Дахабе.',
        'Быстрый сервис на месте при любых вопросах.',
      ],
      faqs: [
        { question: 'Можно ли удалённо выдать временный код гостю?', answer: 'Да, умные замки с приложением позволяют создавать временные PIN-коды.' },
        { question: 'Работают ли замки при отключении электричества?', answer: 'Да, питание от батареек плюс аварийный ключ и порт резервного питания.' },
        { question: 'Можно ли поставить видеодомофон на дальние ворота виллы?', answer: 'Да, прокладываем защищённую линию или IP-домофон с выводом на телефон.' },
      ],
      ctaTitle: 'Обновите безопасность входов уже сегодня',
      ctaSubtitle: 'Бесплатный осмотр для подбора домофона, замка или сигнализации.',
      ctaButtonLabel: 'Заказать консультацию',
      whatsappPrefill: 'Здравствуйте, Compu Mob! Интересуют умные системы безопасности (домофон, замки, сигнализация) в Дахабе.',
    },
    'it-support': {
      title: 'Ремонт компьютеров и IT-поддержка',
      shortTitle: 'Ремонт и IT-поддержка',
      cardSummary: 'Ремонт неисправностей, профилактика и договоры IT-обслуживания организаций.',
      pageHeadline: 'Ремонт ПК, ноутбуков и IT-поддержка бизнеса в Дахабе',
      pageIntro: 'Точная диагностика, замена комплектующих, ускорение SSD/RAM, восстановление данных и регулярные договоры IT-поддержки для отелей, офисов и жителей Дахаба.',
      problemStatement: 'Поломка компьютера на ресепшене или рабочего ноутбука останавливает дела и угрожает данным. Нужен надёжный мастер рядом.',
      includes: [
        'Диагностика и ремонт железа, апгрейд оперативной памяти и SSD.',
        'Установка ОС и программ, удаление вирусов, защита системы.',
        'Восстановление данных и настройка автоматического резервного копирования.',
        'Ежемесячные и годовые договоры IT-обслуживания с выездом по Дахабу.',
      ],
      executionSteps: [
        { number: '01', title: 'Точная диагностика', description: 'Проверка в сервис-центре или на выезде.' },
        { number: '02', title: 'Прозрачная смета', description: 'Согласование причины, цены и сроков до ремонта.' },
        { number: '03', title: 'Ремонт и тест', description: 'Качественный ремонт и проверка под нагрузкой.' },
        { number: '04', title: 'Выдача и сервис', description: 'Готовое устройство и профилактические рекомендации.' },
      ],
      whyUsPoints: [
        'Быстрый выезд по Дахабу для минимизации простоев.',
        'Бережное и конфиденциальное обращение с вашими файлами.',
        'Единая поддержка ПК, сетей, принтеров и ИБП.',
      ],
      faqs: [
        { question: 'Выезжаете ли вы в отели и офисы?', answer: 'Да, выполняем выездное обслуживание по Дахабу и удалённую помощь.' },
        { question: 'Можно ли ускорить старый ноутбук без покупки нового?', answer: 'Чаще всего да: установка SSD, добавление RAM и чистка дают огромный прирост.' },
        { question: 'Что входит в договор обслуживания?', answer: 'Плановая профилактика, приоритетный выезд, контроль бэкапов и сети.' },
      ],
      ctaTitle: 'Нужен ремонт компьютера или договор IT-поддержки?',
      ctaSubtitle: 'Свяжитесь с нашей командой в Дахабе для быстрой диагностики.',
      ctaButtonLabel: 'Запросить IT-поддержку',
      whatsappPrefill: 'Здравствуйте, Compu Mob! Нужен ремонт компьютера или IT-поддержка в Дахабе.',
    },
    'audio-pa': {
      title: 'Звуковые системы и оповещение (PA)',
      shortTitle: 'Звук и оповещение',
      cardSummary: 'Профессиональный звук и внутреннее оповещение для кафе, отелей и курортов.',
      pageHeadline: 'Профессиональные аудиосистемы и PA для кафе и отелей в Дахабе',
      pageIntro: 'Проектируем и монтируем сбалансированный многозонный звук для ресторанов, пляжных лаунжей, отелей и общественных зон Дахаба.',
      problemStatement: 'Случайная расстановка колонок даёт неравномерную громкость, а обычная акустика быстро выходит из строя у моря. Мы ставим надёжные влагозащищённые системы.',
      includes: [
        'Потолочная, настенная и уличная влагозащищённая акустика.',
        'Усилители и независимое управление громкостью по зонам (Multi-Zone).',
        'Системы внутреннего оповещения (PA) для отелей и ресепшена.',
        'Экранированная проводка и акустическая настройка.',
      ],
      executionSteps: [
        { number: '01', title: 'Акустический осмотр', description: 'Оценка залов, террас, уровня шума и зон.' },
        { number: '02', title: 'Схема акустики', description: 'Подбор мощности и равномерное размещение колонок.' },
        { number: '03', title: 'Монтаж и настройка', description: 'Аккуратная установка и баланс звука по зонам.' },
        { number: '04', title: 'Обучение', description: 'Простое управление воспроизведением и сервис.' },
      ],
      whyUsPoints: [
        'Всепогодные уличные колонки для солнца и морского воздуха Дахаба.',
        'Раздельная регулировка зала, террасы, бассейна и ресепшена.',
        'Аккуратный монтаж без нарушения интерьера.',
      ],
      faqs: [
        { question: 'Можно ли регулировать громкость отдельно для каждой зоны?', answer: 'Да, многозонные усилители позволяют управлять каждой зоной отдельно.' },
        { question: 'Выдерживают ли уличные колонки морской воздух?', answer: 'Да, используем защищённые уличные модели для прибрежного климата.' },
        { question: 'Можно ли включать музыку по Bluetooth или с ПК?', answer: 'Да, поддерживаются Bluetooth, сеть, USB и линейный вход.' },
      ],
      ctaTitle: 'Профессиональный звук для вашего заведения в Дахабе',
      ctaSubtitle: 'Закажите бесплатный осмотр для расчёта акустики.',
      ctaButtonLabel: 'Заказать расчёт звука',
      whatsappPrefill: 'Здравствуйте, Compu Mob! Нужна консультация по аудиосистеме в Дахабе.',
    },
    pos: {
      title: 'Кассовые системы (POS)',
      shortTitle: 'Кассы (POS)',
      cardSummary: 'Поставка, установка и настройка кассовых систем для ресторанов и магазинов.',
      pageHeadline: 'Кассовые системы (POS) для ресторанов и магазинов в Дахабе',
      pageIntro: 'Полное оснащение точек продаж: сенсорные терминалы, чековые и кухонные принтеры, сканеры штрихкодов, настройка ПО и обучение персонала.',
      problemStatement: 'Ручной учёт заказов ведёт к ошибкам в чеках, задержкам на кухне и потере контроля над складом и выручкой.',
      includes: [
        'Сенсорные POS-терминалы, денежные ящики и компактные кассы.',
        'Термопринтеры чеков, сетевые кухонные принтеры и сканеры штрихкодов.',
        'Настройка ПО, загрузка меню/товаров и прав кассиров.',
        'Обучение персонала и быстрая техподдержка на месте.',
      ],
      executionSteps: [
        { number: '01', title: 'Анализ процессов', description: 'Определение касс, кухни, бара и учёта склада.' },
        { number: '02', title: 'Оборудование и сеть', description: 'Подбор совместимой техники и стабильной локальной сети.' },
        { number: '03', title: 'Запуск и тесты', description: 'Настройка меню, принтеров и тестовые заказы.' },
        { number: '04', title: 'Обучение и сервис', description: 'Обучение команды и оперативная поддержка.' },
      ],
      whyUsPoints: [
        'Комплексно из одних рук: касса, сеть, UPS и обслуживание в Дахабе.',
        'Надёжное коммерческое оборудование для плотных смен.',
        'Оперативное реагирование в высокий туристический сезон.',
      ],
      faqs: [
        { question: 'Можно ли печатать заказы отдельно на кухню и в бар?', answer: 'Да, заказы автоматически уходят на нужный сетевой принтер.' },
        { question: 'Будет ли касса работать при отключении интернета?', answer: 'Да, локальная сеть обеспечивает стабильную работу кассы и кухни.' },
        { question: 'Обслуживаете ли вы чековые принтеры в Дахабе?', answer: 'Да, выполняем ремонт и замену комплектующих локально.' },
      ],
      ctaTitle: 'Ускорьте обслуживание с надёжной POS-системой',
      ctaSubtitle: 'Бесплатная консультация для ресторана, кафе или магазина в Дахабе.',
      ctaButtonLabel: 'Заказать POS-систему',
      whatsappPrefill: 'Здравствуйте, Compu Mob! Интересует установка кассовой системы POS в Дахабе.',
    },
    'printing-office': {
      title: 'Печать и офисные услуги',
      shortTitle: 'Печать и офис',
      cardSummary: 'Печать, копирование, сканирование и ламинирование — можно заранее отправить файлы через WhatsApp.',
      pageHeadline: 'Быстрая печать и офисные услуги в Дахабе — отправка по WhatsApp',
      pageIntro: 'Чёткая цветная и ч/б печать, копирование, сканирование в PDF, переплёт и ламинирование для жителей, туристов и компаний в Дахабе.',
      problemStatement: 'Нужно быстро распечатать билеты, договоры, меню или документы без очередей? Отправьте файлы в WhatsApp и заберите готовыми.',
      includes: [
        'Цветная и чёрно-белая печать документов (PDF, Word, фото).',
        'Ксерокопия документов и паспортов, сканирование в PDF.',
        'Термоламинирование и аккуратный переплёт меню и отчётов.',
        'Приём файлов напрямую через WhatsApp заранее.',
      ],
      executionSteps: [
        { number: '01', title: 'Отправьте в WhatsApp', description: 'Пришлите файл, количество копий и цветность.' },
        { number: '02', title: 'Проверка макета', description: 'Проверяем поля, масштаб и чёткость перед печатью.' },
        { number: '03', title: 'Быстрая печать', description: 'Аккуратная печать, ламинирование или переплёт.' },
        { number: '04', title: 'Быстрая выдача', description: 'Забирайте готовый комплект в нашем центре в Дахабе.' },
      ],
      whyUsPoints: [
        'Экономия времени благодаря отправке файлов через WhatsApp.',
        'Высокое качество печати для официальных бумаг и меню.',
        'Удобный сервис для туристов, резидентов и офисов.',
      ],
      faqs: [
        { question: 'Как отправить файлы на печать через WhatsApp?', answer: 'Отправьте PDF или фото на 01000512227 или 01005090026 и укажите число копий.' },
        { question: 'Можете отсканировать документы в PDF?', answer: 'Да, отправим готовый PDF в WhatsApp, на почту или на флешку.' },
        { question: 'Печатаете и ламинируете меню для кафе?', answer: 'Да, делаем прочную цветную печать с ламинированием.' },
      ],
      ctaTitle: 'Отправьте файлы в WhatsApp и заберите готовыми',
      ctaSubtitle: 'Быстрая печать, сканирование и ламинирование в Дахабе.',
      ctaButtonLabel: 'Отправить файлы в WhatsApp',
      whatsappPrefill: 'Здравствуйте, Compu Mob! Хочу отправить файлы на печать в Дахабе.',
    },
    'ups-power': {
      title: 'Решения питания и установка ИБП (UPS)',
      shortTitle: 'Питание и UPS',
      cardSummary: 'Поставка, монтаж и обслуживание ИБП (UPS) для защиты камер, WiFi, касс и ПК от отключений и скачков напряжения.',
      pageHeadline: 'Решения резервного питания и установка ИБП (UPS) в Дахабе',
      pageIntro: 'Compu Mob рассчитывает, поставляет, устанавливает и обслуживает источники бесперебойного питания UPS, чтобы ваши камеры, роутеры, кассы и ПК работали без перебоев.',
      problemStatement: 'Внезапное отключение света или скачок напряжения останавливает запись камер, обрывает интернет для гостей и удалённой работы и может повредить технику. Грамотно подобранный UPS защищает ваши системы.',
      includes: [
        'Точный расчёт нагрузки и подбор ИБП (Line-Interactive или Online).',
        'Установка UPS для видеорегистраторов, сетевых стоек, касс POS и ПК.',
        'Компактные Mini DC UPS — сохраняют работу WiFi-роутера на несколько часов.',
        'Диагностика и замена аккумуляторов UPS, стабилизация напряжения (AVR).',
      ],
      executionSteps: [
        { number: '01', title: 'Расчёт нагрузки', description: 'Определяем мощность приборов и нужное время автономной работы.' },
        { number: '02', title: 'Подбор ИБП', description: 'Выбираем оптимальную модель для дома, офиса или отеля.' },
        { number: '03', title: 'Безопасный монтаж', description: 'Аккуратное подключение и проверка переключения при отключении сети.' },
        { number: '04', title: 'Сервис батарей', description: 'Регулярная проверка и быстрая замена аккумуляторов в Дахабе.' },
      ],
      whyUsPoints: [
        'Инженерный расчёт без переплаты и без нехватки мощности.',
        'Полная совместимость с вашими системами CCTV, WiFi и POS.',
        'Наличие сменных аккумуляторов и быстрый сервис в Дахабе.',
      ],
      faqs: [
        { question: 'Сколько часов роутер или камеры работают от UPS?', answer: 'В зависимости от нагрузки и батареи: от 30 минут для ПК до 4–8 часов для роутеров и Mini UPS.' },
        { question: 'Защищает ли UPS от скачков напряжения?', answer: 'Да, модели со стабилизатором AVR защищают электронику от перепадов сети.' },
        { question: 'Меняете ли вы батареи в старых ИБП?', answer: 'Да, проверяем устройство и устанавливаем новые качественные аккумуляторы.' },
      ],
      ctaTitle: 'Защитите технику и интернет от отключений света',
      ctaSubtitle: 'Бесплатный расчёт нагрузки и подбор ИБП (UPS) в Дахабе.',
      ctaButtonLabel: 'Консультация по UPS',
      whatsappPrefill: 'Здравствуйте, Compu Mob! Нужна консультация по решениям питания и установке UPS в Дахабе.',
    },
    'mobile-accessories': {
      title: 'Аксессуары для смартфонов, аудио и свет для съёмки',
      shortTitle: 'Мобильные аксессуары',
      cardSummary:
        'Быстрые зарядки PD и пауэрбанки, чехлы MagSafe и защитные стёкла, Bluetooth-колонки, штативы и RGB-свет.',
      pageHeadline: 'Мобильные аксессуары, аудио и оборудование для съёмки в Дахабе',
      pageIntro:
        'В магазине Compu Mob в Дахабе всегда в наличии проверенные аксессуары для смартфонов и ноутбуков: быстрые зарядки GaN/PD, мощные пауэрбанки, чехлы, поклейка защитных стёкол, наушники, колонки и RGB-свет для контента.',
      problemStatement:
        'Дешёвые поддельные кабели быстро портят аккумулятор, а на морских прогулках, дайвинге или удалёнке в Дахабе надёжный пауэрбанк, чехол или штатив нужны здесь и сейчас без ожидания доставки.',
      includes: [
        'Оригинальные быстрые зарядки GaN и USB-C PD и прочные кабели в оплётке для телефонов и ноутбуков.',
        'Ёмкие пауэрбанки для яхт, сафари и работы в кафе Дахаба.',
        'Ударопрочные чехлы (включая MagSafe) и аккуратная поклейка защитных стёкол на экран и камеру.',
        'Bluetooth-наушники, игровые гарнитуры, портативные колонки, кольцевые лампы, RGB-свет и штативы 360°.',
      ],
      executionSteps: [
        { number: '01', title: 'Подбор под модель', description: 'Определяем модель устройства и точную мощность быстрой зарядки.' },
        { number: '02', title: 'Выбор качества', description: 'Сравниваете проверенные оригинальные аксессуары на витрине в Дахабе.' },
        { number: '03', title: 'Тест и поклейка', description: 'Проверка зарядки/звука при вас и чистая поклейка стекла без пузырьков.' },
        { number: '04', title: 'Бронь в WhatsApp', description: 'Покупка сразу в магазине или быстрый резерв через WhatsApp до визита.' },
      ],
      whyUsPoints: [
        'Сертифицированные зарядки и кабели, безопасные для батареи смартфона.',
        'Зарядка, защита, аудио и свет для съёмки собраны в одном месте в Дахабе.',
        'Моментальная проверка наличия нужной модели через WhatsApp.',
      ],
      faqs: [
        { question: 'Безопасны ли ваши быстрые зарядки и пауэрбанки для iPhone и Samsung?', answer: 'Да, мы продаём проверенные адаптеры USB-C PD и GaN с защитой от перегрева и скачков.' },
        { question: 'Клеите ли вы защитное стекло прямо в магазине?', answer: 'Да, аккуратно клеим защитные стёкла на экран и камеры прямо в центре Compu Mob в Дахабе.' },
        { question: 'Есть ли штативы и RGB-свет для съёмки видео?', answer: 'Да, в наличии кольцевые лампы, RGB-палки, 360° штативы и портативные колонки.' },
      ],
      ctaTitle: 'Выберите оригинальные аксессуары в Compu Mob в Дахабе',
      ctaSubtitle: 'Напишите в WhatsApp, чтобы уточнить наличие, или заходите к нам в магазин.',
      ctaButtonLabel: 'Уточнить наличие в WhatsApp',
      whatsappPrefill: 'Здравствуйте, Compu Mob! Хочу уточнить наличие и цены на мобильные аксессуары в Дахабе.',
    },
  },
  zh: ZH_SERVICES,
  ko: KO_SERVICES,
  ja: JA_SERVICES,
};

export function getLocalizedServices(locale: Locale): ServiceItem[] {
  if (locale === 'ar') return SERVICES;
  const dict = SERVICE_TRANSLATIONS[locale];
  return SERVICES.map((base) => {
    const translated = dict[base.slug];
    if (!translated) return base;
    return {
      ...base,
      ...translated,
    };
  });
}

export function getLocalizedServiceBySlug(
  locale: Locale,
  slug: string,
): ServiceItem | undefined {
  return getLocalizedServices(locale).find((s) => s.slug === slug);
}

export function getLocalizedServicesForSector(
  locale: Locale,
  sectorId: ServiceItem['sectors'][number],
): ServiceItem[] {
  return getLocalizedServices(locale).filter((s) =>
    s.sectors.includes(sectorId),
  );
}

export function getLocalizedRelatedServices(
  locale: Locale,
  currentSlug: string,
  limit = 3,
): ServiceItem[] {
  const localized = getLocalizedServices(locale);
  const current = localized.find((s) => s.slug === currentSlug);
  const others = localized.filter((s) => s.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  return [...others]
    .sort((a, b) => {
      const aOverlap = a.sectors.filter((sec) =>
        current.sectors.includes(sec),
      ).length;
      const bOverlap = b.sectors.filter((sec) =>
        current.sectors.includes(sec),
      ).length;
      return bOverlap - aOverlap;
    })
    .slice(0, limit);
}
