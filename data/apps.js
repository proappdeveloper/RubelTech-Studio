/**
 * RubelTech Studio — Android Applications Data
 * ---------------------------------------------------------------------------
 * Each app supports:
 * - `description`: Short description (shown on app cards and in details modal)
 * - `longDescription`: Full description & key features (shown in details modal)
 * - `playStoreUrl`: Leave "" if unpublished; add valid Google Play URL when live
 * ---------------------------------------------------------------------------
 */

window.RUBELTECH_APP_CATEGORIES = [
  "Productivity",
  "Utilities",
  "Security",
  "Education",
  "Finance",
  "Lifestyle",
  "Tools"
];

window.RUBELTECH_APPS = [
  {
    id: "fastsend-local-share",
    name: "FastSend",
    packageName: "com.fastsend.localfileshare",
    icon: "assets/icons/apps/fastsend.webp",
    description: "Fast offline local file sharing across devices over Wi-Fi without needing mobile data or cables.",
    longDescription: [
      "FastSend is a high-speed local file transfer solution built for sharing photos, videos, documents, and folders directly between Android and desktop devices over your local Wi-Fi network.",
      "Key Features:\n• Direct local Wi-Fi transfer with no internet or mobile data required.\n• Secure TLS transport with certificate fingerprint pinning and single-use QR pairing tokens.\n• SHA-256 chunk and full-file integrity verification.\n• Pause and resume support with persistent transfer tracking.\n• Seamless Android Photo Picker, Storage Access Framework, and QR scanner integration."
    ],
    category: "Tools",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.fastsend.localfileshare",
    status: "Available on Google Play",
    screenshots: [
      "assets/screenshots/apps/fastsend/screen-1.webp",
      "assets/screenshots/apps/fastsend/screen-2.webp",
      "assets/screenshots/apps/fastsend/screen-3.webp",
      "assets/screenshots/apps/fastsend/screen-4.webp"
    ]
  },
  {
    id: "smart-tv-remote",
    name: "Smart TV Remote",
    packageName: "com.smarttvremote.wificast",
    icon: "assets/icons/apps/smart-tv-remote.webp",
    description: "Control your Smart TV over Wi-Fi with intuitive navigation, media controls, and quick device pairing.",
    longDescription: [
      "Smart TV Remote transforms your Android smartphone into a responsive Wi-Fi remote control for supported Smart TVs and Android TV receiver devices.",
      "Key Features:\n• Quick local network discovery and pairing with Smart TV Remote Receiver.\n• Smooth D-pad navigation, volume, playback, and shortcut controls.\n• Built-in keyboard input for faster searching and typing on your TV screen.\n• Clean, dark-friendly remote layout designed for comfortable one-handed use."
    ],
    category: "Tools",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.smarttvremote.wificast",
    status: "Available on Google Play",
    screenshots: [
      "assets/screenshots/apps/smart-tv-remote/screen-1.webp",
      "assets/screenshots/apps/smart-tv-remote/screen-2.webp",
      "assets/screenshots/apps/smart-tv-remote/screen-3.webp",
      "assets/screenshots/apps/smart-tv-remote/screen-4.webp"
    ]
  },
  {
    id: "gold-calculator-live",
    name: "Gold Calculator : Live Price",
    packageName: "com.goldcalculator.liveprice",
    icon: "assets/icons/apps/gold-calculator.webp",
    description: "Calculate gold value, weight units, purity karats, and live price conversions quickly and accurately.",
    longDescription: [
      "Gold Calculator : Live Price helps buyers, jewelers, and investors calculate gold prices accurately across different weights, purities, and local units.",
      "Key Features:\n• Instant calculation by Gram, Vori/Tola, Anna, Rotti, and Ounce.\n• Supports 24K, 22K, 21K, 18K, and custom purity karat calculations.\n• Live price reference and manual rate entry for offline use.\n• Clear breakdown of total metal value, making charges, and final cost."
    ],
    category: "Finance",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.goldcalculator.liveprice",
    status: "Available on Google Play",
    screenshots: [
      "assets/screenshots/apps/gold-calculator/screen-1.webp",
      "assets/screenshots/apps/gold-calculator/screen-2.webp",
      "assets/screenshots/apps/gold-calculator/screen-3.webp",
      "assets/screenshots/apps/gold-calculator/screen-4.webp"
    ]
  },
  {
    id: "doctor-care-bd",
    name: "Doctor Care Thakurgaon Panchagarh",
    packageName: "com.doctorcare.thakurgaon",
    icon: "assets/icons/apps/doctor-care-bd.webp",
    description: "Healthcare directory for Thakurgaon & Panchagarh districts to find doctors, hospitals, clinics, and emergency services.",
    longDescription: [
      "Doctor Care Thakurgaon Panchagarh is a dedicated regional healthcare directory app helping residents of Thakurgaon and Panchagarh districts in Bangladesh find trusted medical care quickly.",
      "Key Features:\n• Browse 120+ doctors across 15+ specialties including Medicine, Cardiology, Child Specialist, Gynecology, Orthopedics, Dermatology, ENT, Dental, Neurology, Surgery, and Eye.\n• Search by doctor name, specialty, hospital, or district.\n• Directory of hospitals, clinics, pharmacies, diagnostic centers, and emergency contacts.\n• Clean bilingual-friendly interface built for fast offline and online lookup."
    ],
    category: "Lifestyle",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.doctorcare.thakurgaon",
    status: "Available on Google Play",
    screenshots: [
      "assets/screenshots/apps/doctor-care-bd/screen-1.webp",
      "assets/screenshots/apps/doctor-care-bd/screen-2.webp",
      "assets/screenshots/apps/doctor-care-bd/screen-3.webp",
      "assets/screenshots/apps/doctor-care-bd/screen-4.webp"
    ]
  },
  {
    id: "wireless-pc-mouse-keyboard",
    name: "Wireless: PC Mouse & Keyboard",
    packageName: "com.wirelesspc.mousekeyboard",
    icon: "assets/icons/apps/wireless-pc.webp",
    description: "Turn your Android phone into a responsive wireless touchpad, mouse, and keyboard for your PC over local Wi-Fi.",
    longDescription: [
      "Wireless: PC Mouse & Keyboard lets you control your Windows PC wirelessly from your Android smartphone over your local Wi-Fi network using our lightweight companion receiver.",
      "Key Features:\n• Smooth multi-touch trackpad with left/right click, drag, and two-finger scroll.\n• Full wireless keyboard input including function, arrow, and shortcut keys.\n• Fast local network discovery and low-latency cursor response.\n• Ideal for presentations, media playback from the couch, or quick remote control."
    ],
    category: "Productivity",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.rubeltech.wirelesspcmousekeyboard",
    status: "Available on Google Play",
    screenshots: [
      "assets/screenshots/apps/wireless-pc/screen-1.webp",
      "assets/screenshots/apps/wireless-pc/screen-2.webp",
      "assets/screenshots/apps/wireless-pc/screen-3.webp",
      "assets/screenshots/apps/wireless-pc/screen-4.webp"
    ]
  },
  {
    id: "secure-vault-applock",
    name: "Secure Vault – App Locker",
    packageName: "com.securevault.applock",
    icon: "assets/icons/apps/secure-vault.webp",
    description: "Smart App Lock & privacy protection to secure private apps with PIN, pattern, password, or biometric unlock.",
    longDescription: [
      "Secure Vault – App Lock keeps your private apps safe from prying eyes. Lock messaging, gallery, banking, and social apps so only you can open them.",
      "Key Features:\n• 4+ digit PIN with an optional randomized keypad that shuffles digits every time.\n• Pattern lock with optional invisible-pattern mode and strong password support.\n• Fingerprint and biometric unlock via Android's official Biometric API.\n• Privacy-first local lock configuration with zero unnecessary cloud storage."
    ],
    category: "Security",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/app-screen-2.svg",
      "assets/screenshots/app-screen-1.svg"
    ]
  },
  {
    id: "shieldclean-antivirus",
    name: "ShieldClean: Antivirus & Phone Cleaner",
    packageName: "com.shieldclean.antivirus.cleaner",
    icon: "assets/icons/app-placeholder-3.svg",
    description: "Scan APKs, audit app permissions, analyze storage, and clean unwanted accessible files with on-device privacy.",
    longDescription: [
      "ShieldClean helps you inspect files, audit installed app permissions, analyze APK packages, and clean unwanted accessible files — all with transparent reporting and on-device privacy.",
      "Key Features:\n• Streaming SHA-256 hash matching and heuristic checks for disguised executables.\n• Quick Scan, Full Accessible Storage Scan, and Custom File/Folder Scan via Android Storage Access Framework.\n• Encrypted Quarantine Vault using Android Keystore AES-256-GCM.\n• APK Security Scanner and installed app permission auditor."
    ],
    category: "Security",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/shieldclean/screen-1.webp",
      "assets/screenshots/apps/shieldclean/screen-2.webp",
      "assets/screenshots/apps/shieldclean/screen-3.webp",
      "assets/screenshots/apps/shieldclean/screen-4.webp"
    ]
  },
  {
    id: "autotask-automation",
    name: "AutoTask: Device Automation",
    packageName: "com.autotask.deviceautomation",
    icon: "assets/icons/apps/autotask.webp",
    description: "Automate your Android device and simplify daily routines with Trigger-Constraint-Action macros.",
    longDescription: [
      "AutoTask: Device Automation empowers you to automate repetitive Android tasks and customize how your phone responds to everyday events.",
      "Key Features:\n• Flexible Trigger-Constraint-Action macro builder.\n• Supports battery level triggers, time schedules, notification rules, and routine workflows.\n• Local execution with no user account required and full control over macro history.\n• Clean Material 3 interface for creating, toggling, and testing automation rules."
    ],
    category: "Productivity",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/autotask/screen-1.webp"
    ]
  },
  {
    id: "batterycare-health-monitor",
    name: "BatteryCare: Health Monitor",
    packageName: "com.batterycare.healthmonitor",
    icon: "assets/icons/app-placeholder-2.svg",
    description: "Monitor battery temperature, charging health, voltage, and power usage insights to care for your device battery.",
    longDescription: [
      "BatteryCare: Health Monitor gives you clear, real-time visibility into your Android device's battery status, charging behavior, and thermal health.",
      "Key Features:\n• Live monitoring of battery level, temperature, voltage, and charging state.\n• Charging alerts to help avoid prolonged overheating or overcharging habits.\n• Historical battery health snapshots and clean status dashboards.\n• Lightweight background footprint designed not to drain your battery."
    ],
    category: "Utilities",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/app-screen-2.svg",
      "assets/screenshots/app-screen-1.svg"
    ]
  },
  {
    id: "cleanapp-bulk-uninstaller",
    name: "CleanApp – Bulk Apps Uninstaller",
    packageName: "com.cleanapp.bulkappsuninstaller",
    icon: "assets/icons/apps/cleanapp.webp",
    description: "Select and uninstall multiple unused Android apps quickly to free up storage and keep your device organized.",
    longDescription: [
      "CleanApp – Bulk App Uninstaller makes decluttering your Android phone effortless by letting you inspect installed user apps and remove multiple unwanted apps in one streamlined flow.",
      "Key Features:\n• Sort and filter installed apps by size, name, or install date.\n• Multi-select queue for fast batch uninstallation.\n• Shows app storage footprint and package details before removal.\n• Clean Material UI built for speed and clarity."
    ],
    category: "Utilities",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/cleanapp/screen-1.webp",
      "assets/screenshots/apps/cleanapp/screen-2.webp",
      "assets/screenshots/apps/cleanapp/screen-3.webp",
      "assets/screenshots/apps/cleanapp/screen-4.webp"
    ]
  },
  {
    id: "all-in-one-currency-converter",
    name: "All in One Currency Converter",
    packageName: "com.allinone.currencyconverter",
    icon: "assets/icons/apps/currency-converter.webp",
    description: "Fast, clean multi-currency converter supporting global exchange rates and quick travel or finance calculations.",
    longDescription: [
      "All in One Currency Converter delivers fast, reliable exchange rate conversions for travelers, freelancers, and everyday shoppers.",
      "Key Features:\n• Convert across major world currencies with clear, instant results.\n• Built-in calculator keypad for quick multi-currency math.\n• Offline fallback for last-synced rates when traveling without internet.\n• Clean interface with English and Bengali language support."
    ],
    category: "Finance",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/currency-converter/screen-1.webp",
      "assets/screenshots/apps/currency-converter/screen-2.webp",
      "assets/screenshots/apps/currency-converter/screen-3.webp",
      "assets/screenshots/apps/currency-converter/screen-4.webp"
    ]
  },
  {
    id: "hisab-khata-amar-dokan",
    name: "হিসাব খাতা (Amar Dokan)",
    packageName: "com.rubeltechstudio.hisabkhata",
    icon: "assets/icons/apps/hisab-khata.webp",
    description: "Simple digital ledger and shop accounting app for tracking daily sales, customer dues, and business records.",
    longDescription: [
      "হিসাব খাতা (Amar Dokan) is a practical digital khata and point-of-sale companion built for small shop owners and local businesses.",
      "Key Features:\n• Track daily sales, expenses, and customer credit/due (বাকি হিসাব) cleanly.\n• Manage customer profiles and transaction histories in one place.\n• Clear summary views for daily and monthly business totals.\n• Designed with simple, accessible Bengali-friendly workflows."
    ],
    category: "Finance",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/hisab-khata/screen-1.webp",
      "assets/screenshots/apps/hisab-khata/screen-2.webp",
      "assets/screenshots/apps/hisab-khata/screen-3.webp",
      "assets/screenshots/apps/hisab-khata/screen-4.webp"
    ]
  },
  {
    id: "zakat-calculator",
    name: "Zakat Calculator",
    packageName: "com.easy_way_forever.zakatcalculator",
    icon: "assets/icons/app-placeholder-1.svg",
    description: "Easy-to-use Zakat calculation tool for cash, gold, silver, savings, and business assets.",
    longDescription: [
      "Zakat Calculator is an offline-first Android utility powered by a precision BigDecimal engine to help you calculate annual Zakat obligations accurately.",
      "Key Features:\n• Guided 9-step calculator covering Cash, Bank balances, Gold, Silver, Investments, Business assets, Receivables, and Liabilities.\n• Supports Gold (85g) and Silver (595g) Nisab thresholds, Tola standard (11.6638g), and 25 ISO currencies.\n• Includes standalone Gold & Silver calculators, a 12-topic Zakat Guide, and optional annual reminders.\n• Localized in English, Bengali, Arabic (RTL), and Urdu (RTL) with Light & Dark themes."
    ],
    category: "Finance",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/zakat-calculator/screen-1.webp"
    ]
  },
  {
    id: "contact-data-backup",
    name: "Contact Data – Backup & Restore",
    packageName: "com.contactbackup.restore",
    icon: "assets/icons/apps/contact-data.webp",
    description: "Safely back up, export, and restore your phone contacts in seconds without losing important numbers.",
    longDescription: [
      "Contact Data – Backup & Restore makes it simple to protect your address book before switching phones, resetting your device, or organizing contacts.",
      "Key Features:\n• One-tap export of your contacts into standard portable backup files (VCF).\n• Fast restore flow to import saved contacts back onto any Android device.\n• Inspect contact counts and duplicate entries before backing up.\n• Works locally on your device without forcing cloud account sign-ins."
    ],
    category: "Utilities",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/contact-data/screen-1.webp",
      "assets/screenshots/apps/contact-data/screen-2.webp",
      "assets/screenshots/apps/contact-data/screen-3.webp",
      "assets/screenshots/apps/contact-data/screen-4.webp"
    ]
  },
  {
    id: "medicine-care-pill-reminder",
    name: "Medicine Care: Pill Reminder",
    packageName: "com.medicine.pillreminder",
    icon: "assets/icons/apps/medicine-care.webp",
    description: "Reliable daily medication schedule and pill reminder app to help you stay on track with prescriptions.",
    longDescription: [
      "Medicine Care: Pill Reminder helps patients and caregivers manage daily medication schedules reliably with timely alerts and clear dosage tracking.",
      "Key Features:\n• Schedule recurring medicine reminders by time of day and dosage instructions.\n• Track taken, skipped, and upcoming doses in a clear daily timeline.\n• Helpful refill and prescription notes so nothing is forgotten.\n• Clean, high-contrast UI suitable for users of all ages."
    ],
    category: "Lifestyle",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/medicine-care/screen-1.webp",
      "assets/screenshots/apps/medicine-care/screen-2.webp",
      "assets/screenshots/apps/medicine-care/screen-3.webp",
      "assets/screenshots/apps/medicine-care/screen-4.webp"
    ]
  },
  {
    id: "sonictune-equalizer",
    name: "SonicTune: Headphone Equalizer",
    packageName: "com.sonictune.equalizer",
    icon: "assets/icons/apps/sonictune.webp",
    description: "Customize your headphone sound with a 9-band graphic equalizer, bass tuning, AutoEQ profiles, and custom presets.",
    longDescription: [
      "SonicTune: Headphone Equalizer is a precision, offline-first Android audio equalizer built on native Android DSP APIs for richer headphone listening.",
      "Key Features:\n• 9-Band Graphic Equalizer (62 Hz – 16 kHz) with centered zero-gain sliders and instant reset.\n• 14 built-in presets plus custom user profiles.\n• Searchable AutoEQ headphone compensation profiles and GraphicEQ.txt import.\n• Bass Boost, Bass Tuner (40–160 Hz), ISO 226 Equal Loudness Compensation, and DynamicsProcessing limiter."
    ],
    category: "Tools",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/sonictune/screen-1.webp",
      "assets/screenshots/apps/sonictune/screen-2.webp",
      "assets/screenshots/apps/sonictune/screen-3.webp",
      "assets/screenshots/apps/sonictune/screen-4.webp"
    ]
  },
  {
    id: "terranav-offline-maps",
    name: "TerraNav: Offline Maps & GPS",
    packageName: "com.terranav.offlinemaps",
    icon: "assets/icons/apps/terranav.webp",
    description: "Explore offline maps, turn-by-turn GPS navigation, route planning, and GPS track recording anywhere.",
    longDescription: [
      "Navigate confidently without mobile data. TerraNav: Offline Maps & GPS brings downloadable OpenStreetMap vector maps, real offline turn-by-turn routing, POI search, and GPX track recording to your Android phone.",
      "Key Features:\n• Downloadable offline vector maps organized by continent and region with pause/resume.\n• True offline turn-by-turn navigation for Car, Motorcycle, Bicycle, Walking, and Hiking.\n• Voice guidance via Android Text-to-Speech, roundabout cues, and automatic offline rerouting.\n• Multi-stop route planner with waypoint reordering and GPX route export."
    ],
    category: "Tools",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/terranav/screen-1.webp",
      "assets/screenshots/apps/terranav/screen-2.webp",
      "assets/screenshots/apps/terranav/screen-3.webp",
      "assets/screenshots/apps/terranav/screen-4.webp"
    ]
  },
  {
    id: "whiteboard-draw-teach",
    name: "Whiteboard: Draw & Teach, PDF",
    packageName: "com.whiteboard.drawteachpdf",
    icon: "assets/icons/apps/whiteboard.webp",
    description: "Interactive digital whiteboard for drawing, teaching lessons, annotating notes, and exporting to PDF.",
    longDescription: [
      "Whiteboard: Draw & Teach, PDF is an intuitive digital canvas built for teachers, students, presenters, and visual thinkers.",
      "Key Features:\n• Smooth freehand drawing, pen colors, highlighter, shapes, and eraser tools.\n• Multi-page boards ideal for step-by-step lessons and study notes.\n• Import images or annotate documents directly on the canvas.\n• Export your whiteboard pages cleanly to PDF or image files for sharing."
    ],
    category: "Education",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/apps/whiteboard/screen-1.webp",
      "assets/screenshots/apps/whiteboard/screen-2.webp",
      "assets/screenshots/apps/whiteboard/screen-3.webp",
      "assets/screenshots/apps/whiteboard/screen-4.webp"
    ]
  },
  {
    id: "smart-tv-remote-receiver",
    name: "Smart TV Remote Receiver",
    packageName: "com.smarttvremote.receiver",
    icon: "assets/icons/app-placeholder-4.svg",
    description: "Companion Android TV receiver app for pairing and receiving remote commands from Smart TV Remote.",
    longDescription: [
      "Smart TV Remote Receiver runs on your Android TV or TV box to securely pair with the Smart TV Remote mobile app over your local Wi-Fi network.",
      "Key Features:\n• Fast local discovery and secure pairing code verification.\n• Low-latency reception of navigation, media, and keyboard input commands.\n• Designed specifically for TV screens with remote-friendly setup."
    ],
    category: "Tools",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/app-screen-2.svg",
      "assets/screenshots/app-screen-1.svg"
    ]
  }
];
