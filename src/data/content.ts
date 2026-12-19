export type Lang = 'ar' | 'fr';

export type PackageId = 'transport-stay-7d' | 'stay-only-4d' | 'stay-only-5d';

export interface PackageOption {
  id: PackageId;
  featured: boolean;
  priceNum: number;
  priceFormattedAr: string;
  priceFormattedFr: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  duration: Record<Lang, string>;
  transportIncluded: boolean;
  dates: Record<Lang, string>;
  cta: Record<Lang, string>;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: Record<Lang, string>;
  title: Record<Lang, string>;
  caption: Record<Lang, string>;
  layout: 'wide' | 'square' | 'tall';
}

export interface TimelineStep {
  id: string;
  dateLabel: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  highlight?: boolean;
}

export interface DepartureOption {
  id: string;
  label: Record<Lang, string>;
  requiresTransport?: boolean;
}

export const AGENCY_INFO = {
  brandName: 'NANOU VOYAGE & TOURISME',
  shortName: 'NANOU VOYAGE',
  phoneDisplay: '0659549975',
  phoneIntl: '+213659549975',
  whatsappNumber: '213659549975',
  logoSrc: '/assets/images/nanou_logo.jpg',
  heroPhotoSrc: '/assets/images/photo_sunset_arches.jpg',
  spotlightPhotoSrc: '/assets/images/photo_marina_sunset.jpg',
  hotelName: 'HOTEL MAJESTY GOLF',
  hotelStars: 3,
  destination: {
    ar: 'ياسمين الحمامات – تونس',
    fr: 'Yasmine Hammamet – Tunisie',
  },
  address: {
    ar: 'عنابة وسط المدينة أمام متوسطة سويداني بوجمعة وصالة الوطن',
    fr: 'Annaba centre-ville, en face du CEM Souidani Boudjemaa et de la salle El Watan',
  },
  dates: {
    ar: 'انطلاق 26 ديسمبر 2026 — عودة 01 جانفي 2027',
    fr: 'Départ le 26 décembre 2026 — Retour le 01 janvier 2027',
  },
  departureDate: {
    ar: '26 ديسمبر 2026',
    fr: '26 décembre 2026',
  },
  returnDate: {
    ar: '01 جانفي 2027',
    fr: '01 janvier 2027',
  },
};

export const PACKAGES: PackageOption[] = [
  {
    id: 'transport-stay-7d',
    featured: true,
    priceNum: 32999,
    priceFormattedAr: '32,999 دج',
    priceFormattedFr: '32 999 DA',
    title: {
      ar: 'النقل + الإقامة',
      fr: 'Transport + Hébergement',
    },
    subtitle: {
      ar: 'العرض الرئيسي لعطلة ديسمبر',
      fr: 'Offre principale — Vacances de décembre',
    },
    duration: {
      ar: '07 أيام / 05 ليالي',
      fr: '07 jours / 05 nuits',
    },
    transportIncluded: true,
    dates: {
      ar: 'انطلاق 26 ديسمبر 2026 · عودة 01 جانفي 2027',
      fr: 'Départ 26 déc. 2026 · Retour 01 janv. 2027',
    },
    cta: {
      ar: 'احجز هذا العرض',
      fr: 'Réserver cette offre',
    },
  },
  {
    id: 'stay-only-4d',
    featured: false,
    priceNum: 15999,
    priceFormattedAr: '15,999 دج',
    priceFormattedFr: '15 999 DA',
    title: {
      ar: 'الإقامة دون نقل',
      fr: 'Hébergement sans transport',
    },
    subtitle: {
      ar: 'صيغة مرنة للمسافرين بسياراتهم الخاصة',
      fr: 'Formule flexible sans transport inclus',
    },
    duration: {
      ar: '04 أيام',
      fr: '04 jours',
    },
    transportIncluded: false,
    dates: {
      ar: 'فندق Majesty Golf 3 نجوم — ياسمين الحمامات',
      fr: 'Hôtel Majesty Golf 3★ — Yasmine Hammamet',
    },
    cta: {
      ar: 'احجز إقامة 04 أيام',
      fr: 'Réserver 04 jours',
    },
  },
  {
    id: 'stay-only-5d',
    featured: false,
    priceNum: 19999,
    priceFormattedAr: '19,999 دج',
    priceFormattedFr: '19 999 DA',
    title: {
      ar: 'الإقامة دون نقل',
      fr: 'Hébergement sans transport',
    },
    subtitle: {
      ar: 'إقامة ممتدة للاستمتاع بأجواء ياسمين الحمامات',
      fr: 'Séjour prolongé à Yasmine Hammamet',
    },
    duration: {
      ar: '05 أيام',
      fr: '05 jours',
    },
    transportIncluded: false,
    dates: {
      ar: 'فندق Majesty Golf 3 نجوم — ياسمين الحمامات',
      fr: 'Hôtel Majesty Golf 3★ — Yasmine Hammamet',
    },
    cta: {
      ar: 'احجز إقامة 05 أيام',
      fr: 'Réserver 05 jours',
    },
  },
];

// 5 strictly unique photos for the editorial gallery (zero overlap with hero or spotlight photo)
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'majesty-entrance',
    src: '/assets/images/photo_majesty_entrance.jpg',
    alt: {
      ar: 'مدخل فندق ماجيستي غولف في ياسمين الحمامات',
      fr: "Entrée principale de l'Hôtel Majesty Golf à Yasmine Hammamet",
    },
    title: {
      ar: 'مدخل HOTEL MAJESTY GOLF',
      fr: "L'entrée de l'Hôtel Majesty Golf",
    },
    caption: {
      ar: 'واجهة الفندق الرسمية بلمسة معمارية تونسية أصيلة وأعمدة رخامية رحبة.',
      fr: 'Façade officielle à l’architecture tunisienne soignée et accueil lumineux.',
    },
    layout: 'wide',
  },
  {
    id: 'blue-pool-sea',
    src: '/assets/images/photo_blue_pool_sea.jpg',
    alt: {
      ar: 'مسبح أزرق بإطلالة على شاطئ ومرسى ياسمين الحمامات',
      fr: 'Piscine bleue panoramique face à la mer et la marina de Yasmine Hammamet',
    },
    title: {
      ar: 'إطلالة بانورامية على الميناء والبحر',
      fr: 'Horizon méditerranéen & marina',
    },
    caption: {
      ar: 'تدرجات الأزرق المتوسطي بين المسبح الواسع والشاطئ الرملي ومرفأ اليخوت.',
      fr: 'Un camaïeu de bleus entre bassin géométrique, plage dorée et port de plaisance.',
    },
    layout: 'wide',
  },
  {
    id: 'aerial-pool',
    src: '/assets/images/photo_aerial_pool.jpg',
    alt: {
      ar: 'منظر جوي للمسبح الكبير وشاطئ ياسمين الحمامات',
      fr: 'Vue aérienne des piscines et du littoral de Yasmine Hammamet',
    },
    title: {
      ar: 'قلب المنتجع السياحي',
      fr: 'Au cœur de la station balnéaire',
    },
    caption: {
      ar: 'فضاءات مفتوحة وأحواض سباحة تحيط بها أشجار النخيل والمساحات الخضراء.',
      fr: 'Espaces ouverts, jardins de palmiers et bassins ensoleillés face au large.',
    },
    layout: 'square',
  },
  {
    id: 'pool-hotel',
    src: '/assets/images/photo_pool_hotel.jpg',
    alt: {
      ar: 'مسبح الفندق الهادئ وسط الحدائق وأشجار النخيل',
      fr: "Piscine extérieure entourée d'architecture blanche et de palmiers",
    },
    title: {
      ar: 'هدوء المسبح وأقواس العمارة',
      fr: 'Quiétude autour du bassin',
    },
    caption: {
      ar: 'محيط هادئ للاسترخاء وسط تصميم أبيض دافئ يعكس طابع الحمامات المتوسطي.',
      fr: 'Une atmosphère paisible aux façades blanches typiques du golfe de Hammamet.',
    },
    layout: 'square',
  },
  {
    id: 'hammamet-coast',
    src: '/assets/images/photo_hammamet_coast.jpg',
    alt: {
      ar: 'مشهد جوي لشريط شاطئ ياسمين الحمامات السياحي',
      fr: 'Vue aérienne du littoral et de la plage de Yasmine Hammamet',
    },
    title: {
      ar: 'ساحل ياسمين الحمامات',
      fr: 'La côte de Yasmine Hammamet',
    },
    caption: {
      ar: 'شريط ساحلي ممتد بمياه فيروزية صافية ومنتجعات مطلة مباشرة على البحر.',
      fr: 'Une promenade côtière bordée de sable fin et d’eaux turquoise limpides.',
    },
    layout: 'square',
  },
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    id: 'annaba-departure',
    dateLabel: {
      ar: '26 ديسمبر 2026',
      fr: '26 décembre 2026',
    },
    title: {
      ar: 'الانطلاق من عنابة',
      fr: "Départ d'Annaba",
    },
    description: {
      ar: 'انطلاق الرحلة نحو ياسمين الحمامات – تونس، انطلاقاً من مدينة عنابة.',
      fr: 'Lancement du voyage vers Yasmine Hammamet – Tunisie au départ d’Annaba.',
    },
    highlight: true,
  },
  {
    id: 'neighboring-wilayas',
    dateLabel: {
      ar: 'المحطات على الطريق',
      fr: 'Sur l’itinéraire',
    },
    title: {
      ar: 'المرور عبر الولايات المجاورة',
      fr: 'Passage par les wilayas voisines',
    },
    description: {
      ar: 'يتابع المسار رحلته مروراً بالولايات المجاورة لالتحاق المسافرين المسجلين.',
      fr: 'Poursuite de l’itinéraire à travers les wilayas voisines pour les voyageurs inscrits.',
    },
  },
  {
    id: 'setif-constantine',
    dateLabel: {
      ar: 'نقاط انطلاق إضافية',
      fr: 'Départs additionnels',
    },
    title: {
      ar: 'انطلاقات إضافية من سطيف وقسنطينة',
      fr: 'Départs supplémentaires de Sétif et Constantine',
    },
    description: {
      ar: 'إمكانية الالتحاق بالرحلة عبر نقاط الانطلاق الإضافية المبرمجة من سطيف وقسنطينة.',
      fr: 'Possibilité de rejoindre le voyage via les départs supplémentaires organisés depuis Sétif et Constantine.',
    },
  },
  {
    id: 'return',
    dateLabel: {
      ar: '01 جانفي 2027',
      fr: '01 janvier 2027',
    },
    title: {
      ar: 'العودة',
      fr: 'Retour',
    },
    description: {
      ar: 'اختتام عطلة ديسمبر والعودة إلى أرض الوطن محملين بأجمل الذكريات.',
      fr: 'Clôture du séjour de décembre et retour vers l’Algérie.',
    },
    highlight: true,
  },
];

export const DEPARTURE_OPTIONS: DepartureOption[] = [
  {
    id: 'annaba',
    label: { ar: 'عنابة', fr: 'Annaba' },
    requiresTransport: true,
  },
  {
    id: 'constantine',
    label: { ar: 'قسنطينة', fr: 'Constantine' },
    requiresTransport: true,
  },
  {
    id: 'setif',
    label: { ar: 'سطيف', fr: 'Sétif' },
    requiresTransport: true,
  },
  {
    id: 'neighboring',
    label: { ar: 'ولاية مجاورة (يُحدد في الملاحظات)', fr: 'Wilaya voisine (à préciser)' },
    requiresTransport: true,
  },
  {
    id: 'direct',
    label: { ar: 'دون نقل — الوصول مباشرة للفندق', fr: 'Sans transport — Arrivée directe à l’hôtel' },
    requiresTransport: false,
  },
];

export const UI_COPY = {
  nav: {
    offer: { ar: 'العرض الرئيسي', fr: "L'offre" },
    hotel: { ar: 'الفندق والمعرض', fr: 'Hôtel & Galerie' },
    packages: { ar: 'خيارات الإقامة', fr: 'Formules' },
    itinerary: { ar: 'مسار الرحلة', fr: 'Itinéraire' },
    bookNow: { ar: 'احجز الآن', fr: 'Réserver' },
    switchLang: { ar: 'FR', fr: 'العربية' },
    switchLangAria: {
      ar: 'التبديل إلى اللغة الفرنسية',
      fr: "Passer en arabe",
    },
    menuOpen: { ar: 'فتح القائمة', fr: 'Ouvrir le menu' },
    menuClose: { ar: 'إغلاق القائمة', fr: 'Fermer le menu' },
  },
  hero: {
    kicker: {
      ar: 'عطلة ديسمبر 2026 / 2027 · ياسمين الحمامات – تونس',
      fr: 'Vacances de décembre 2026 / 2027 · Yasmine Hammamet – Tunisie',
    },
    headline: {
      ar: 'شتاء مختلف... وذكريات تبدأ من تونس',
      fr: 'Un hiver différent... des souvenirs inoubliables en Tunisie',
    },
    secondaryLine: {
      ar: 'Un hiver différent... des souvenirs inoubliables en Tunisie',
      fr: 'شتاء مختلف... وذكريات تبدأ من تونس',
    },
    subtitle: {
      ar: 'رحلة سياحية منظمة مع NANOU VOYAGE & TOURISME للإقامة في فندق Majesty Golf 3 نجوم في قلب ياسمين الحمامات.',
      fr: 'Séjour organisé par NANOU VOYAGE & TOURISME à l’Hôtel Majesty Golf 3★ au cœur de Yasmine Hammamet.',
    },
    discoverCta: { ar: 'اكتشف العرض', fr: "Découvrir l'offre" },
    reserveLink: { ar: 'طلب حجز عبر واتساب', fr: 'Réserver via WhatsApp' },
    startingFrom: { ar: 'ابتداءً من', fr: 'À partir de' },
    only: { ar: 'فقط', fr: 'seulement' },
    durationLabel: { ar: '07 أيام / 05 ليالي', fr: '07 jours / 05 nuits' },
    departLabel: { ar: 'الانطلاق', fr: 'Départ' },
    returnLabel: { ar: 'العودة', fr: 'Retour' },
    heroImgAlt: {
      ar: 'أقواس معمارية ذهبية وإطلالة بحرية في تونس عند الغروب',
      fr: 'Arches architecturales dorées et horizon marin au coucher du soleil en Tunisie',
    },
  },
  mainOffer: {
    sectionKicker: { ar: 'العرض الرئيسي', fr: 'Offre principale' },
    sectionTitle: {
      ar: 'رحلة عطلة ديسمبر في أبهى تفاصيلها',
      fr: 'Votre séjour de décembre à prix clair',
    },
    startingText: {
      ar: 'ابتداءً من 32,999 دج فقط',
      fr: 'À partir de 32 999 DA seulement',
    },
    summaryText: {
      ar: 'اختر العرض الذي يجمع بين النقل والإقامة لمدة 07 أيام / 05 ليالي في فندق Majesty Golf ثلاث نجوم، أو اختر إحدى صيغ الإقامة دون نقل.',
      fr: 'Profitez de la formule Transport + Hébergement (07 jours / 05 nuits) à l’Hôtel Majesty Golf 3★, ou optez pour un séjour sans transport.',
    },
    hotelRowLabel: { ar: 'الفندق', fr: 'Hôtel' },
    destinationRowLabel: { ar: 'الوجهة', fr: 'Destination' },
    durationRowLabel: { ar: 'المدة', fr: 'Durée' },
    departureRowLabel: { ar: 'تاريخ الانطلاق', fr: 'Date de départ' },
    returnRowLabel: { ar: 'تاريخ العودة', fr: 'Date de retour' },
    ctaBook: { ar: 'احجز العرض الرئيسي', fr: "Réserver l'offre principale" },
    ctaCompare: { ar: 'مقارنة جميع العروض', fr: 'Comparer les formules' },
    spotlightImgAlt: {
      ar: 'غروب الشمس الذهبي فوق مرسى ياسمين الحمامات في تونس',
      fr: 'Coucher de soleil doré sur la marina de Yasmine Hammamet en Tunisie',
    },
    spotlightCaption: {
      ar: 'مرسى ياسمين الحمامات — تونس',
      fr: 'Marina de Yasmine Hammamet — Tunisie',
    },
    transparencyNote: {
      ar: 'الأسعار والتواريخ المعروضة هي التفاصيل الرسمية المعلنة من طرف الوكالة، والتأكيد النهائي يتم مباشرة مع فريق الحجز.',
      fr: 'Tarifs et dates officiels communiqués par l’agence. Confirmation finale effectuée directement par notre équipe.',
    },
  },
  hotel: {
    sectionKicker: { ar: 'الفندق والوجهة', fr: 'Hôtel & Destination' },
    sectionTitle: {
      ar: 'HOTEL MAJESTY GOLF — ياسمين الحمامات',
      fr: 'HOTEL MAJESTY GOLF — Yasmine Hammamet',
    },
    starsLabel: {
      ar: 'تصنيف 3 نجوم',
      fr: 'Hôtel 3 étoiles',
    },
    description: {
      ar: 'استكشف صوراً حقيقية للفندق والمنطقة السياحية ياسمين الحمامات في تونس. انقر على أي صورة لعرضها بالحجم الكامل والتنقل بينها بسلاسة.',
      fr: 'Découvrez les photos réelles de l’hôtel et de la station balnéaire de Yasmine Hammamet en Tunisie. Cliquez sur une photo pour l’agrandir.',
    },
    zoomHint: { ar: 'انقر للتكبير', fr: 'Agrandir' },
  },
  packages: {
    sectionKicker: { ar: 'خيارات الإقامة', fr: 'Formules disponibles' },
    sectionTitle: {
      ar: 'ثلاث صيغ واضحة تناسب خطتك للسفر',
      fr: 'Trois formules claires selon votre mode de voyage',
    },
    subtitle: {
      ar: 'اختر الصيغة المناسبة لك وسيتم تحديدها تلقائياً في نموذج الحجز عبر واتساب.',
      fr: 'Sélectionnez une formule : elle sera automatiquement pré-remplie dans votre demande WhatsApp.',
    },
    primaryTag: { ar: 'العرض الرئيسي', fr: 'Offre principale' },
    transportYes: { ar: 'يشمل النقل + الإقامة', fr: 'Transport + Hébergement inclus' },
    transportNo: { ar: 'إقامة فقط دون نقل', fr: 'Hébergement seul sans transport' },
    compareNote: {
      ar: 'جميع العروض خاصة بفندق Majesty Golf (3 نجوم) في ياسمين الحمامات – تونس.',
      fr: 'Toutes les formules concernent l’Hôtel Majesty Golf (3★) à Yasmine Hammamet – Tunisie.',
    },
  },
  itinerary: {
    sectionKicker: { ar: 'مسار الرحلة', fr: 'Itinéraire du voyage' },
    sectionTitle: {
      ar: 'رحلة منظمة من عنابة حتى العودة',
      fr: "Un parcours clair, d'Annaba jusqu'au retour",
    },
    subtitle: {
      ar: 'تعرّف على المحطات الرسمية للرحلة والتواريخ المعتمدة من وكالة NANOU VOYAGE & TOURISME.',
      fr: 'Les étapes officielles et les dates confirmées pour la session de décembre 2026 / janvier 2027.',
    },
    note: {
      ar: 'سيتم تزويد المسافرين بمواقيت الانطلاق الدقيقة ونقاط التجمع عند تأكيد الحجز مباشرة من طرف الوكالة.',
      fr: 'Les horaires précis et points de rendez-vous sont communiqués directement par l’agence lors de la confirmation.',
    },
  },
  booking: {
    sectionKicker: { ar: 'طلب الحجز عبر واتساب', fr: 'Demande de réservation' },
    sectionTitle: {
      ar: 'أرسل طلب حجزك مباشرة عبر واتساب',
      fr: 'Préparez votre demande de réservation WhatsApp',
    },
    subtitle: {
      ar: 'املأ بياناتك أدناه ليتم تجهيز رسالة واتساب منظمة بالكامل وإرسالها إلى رقم الوكالة الرسمي 0659549975.',
      fr: 'Complétez le formulaire ci-dessous pour générer un message structuré destiné à notre ligne officielle 0659549975.',
    },
    disclaimerTitle: {
      ar: 'تنبيه هام حول التأكيد',
      fr: 'Information importante sur la confirmation',
    },
    disclaimerBody: {
      ar: 'إرسال الطلب عبر واتساب لا يُعدّ تأكيداً نهائياً للحجز. يتم التأكيد النهائي وتثبيت الأماكن مباشرة من طرف وكالة NANOU VOYAGE & TOURISME.',
      fr: "L'ouverture de WhatsApp ne vaut pas confirmation automatique de la réservation. La validation finale est effectuée directement par l'agence NANOU VOYAGE & TOURISME.",
    },
    fields: {
      fullName: { ar: 'الاسم واللقب *', fr: 'Nom et prénom *' },
      fullNamePlaceholder: { ar: 'مثال: أحمد بن علي', fr: 'Ex. : Ahmed Benali' },
      phone: { ar: 'رقم الهاتف *', fr: 'Numéro de téléphone *' },
      phonePlaceholder: { ar: 'مثال: 0659549975', fr: 'Ex. : 0659549975' },
      travelers: { ar: 'عدد المسافرين *', fr: 'Nombre de voyageurs *' },
      package: { ar: 'اختيار العرض *', fr: 'Choix de la formule *' },
      departure: { ar: 'مكان الانطلاق *', fr: 'Lieu de départ *' },
      notes: { ar: 'ملاحظات اختيارية', fr: 'Remarques optionnelles' },
      notesPlaceholder: {
        ar: 'مثال: اسم الولاية المجاورة، تفضيل الغرفة، استفسار إضافي...',
        fr: 'Ex. : précision sur votre wilaya, type de chambre, question...',
      },
    },
    errors: {
      fullName: {
        ar: 'يرجى إدخال الاسم واللقب بشكل صحيح (3 أحرف على الأقل).',
        fr: 'Veuillez saisir votre nom et prénom (au moins 3 caractères).',
      },
      phone: {
        ar: 'يرجى إدخال رقم هاتف صحيح (8 إلى 15 رقماً).',
        fr: 'Veuillez saisir un numéro de téléphone valide (8 à 15 chiffres).',
      },
      travelers: {
        ar: 'يرجى تحديد عدد المسافرين بين 1 و 20.',
        fr: 'Veuillez indiquer entre 1 et 20 voyageurs.',
      },
      package: {
        ar: 'يرجى اختيار أحد العروض المتوفرة.',
        fr: 'Veuillez sélectionner une formule.',
      },
      departure: {
        ar: 'يرجى اختيار مكان الانطلاق.',
        fr: 'Veuillez sélectionner un lieu de départ.',
      },
    },
    submitBtn: {
      ar: 'تجهيز طلب الحجز عبر واتساب',
      fr: 'Préparer la demande WhatsApp',
    },
    readyTitle: {
      ar: 'رسالة طلب الحجز جاهزة للإرسال',
      fr: 'Votre message WhatsApp est prêt',
    },
    readySubtitle: {
      ar: 'اضغط على الزر أدناه لفتح محادثة واتساب مع رقم الوكالة 0659549975 وإرسال الرسالة. تذكير: التأكيد النهائي يتم من طرف الوكالة.',
      fr: "Cliquez ci-dessous pour ouvrir WhatsApp vers le 0659549975 et envoyer la demande. Rappel : la confirmation finale est faite par l'agence.",
    },
    openWhatsAppBtn: {
      ar: 'فتح واتساب وإرسال الطلب',
      fr: 'Ouvrir WhatsApp et envoyer',
    },
    copyBtn: { ar: 'نسخ نص الرسالة', fr: 'Copier le message' },
    copiedBtn: { ar: 'تم نسخ الرسالة', fr: 'Message copié' },
    editBtn: { ar: 'تعديل البيانات', fr: 'Modifier les informations' },
    agencyDirectTitle: { ar: 'معلومات الوكالة المباشرة', fr: 'Coordonnées directes' },
    phoneLabel: { ar: 'الهاتف والحجز عبر واتساب', fr: 'Téléphone & WhatsApp' },
    addressLabel: { ar: 'عنوان الوكالة', fr: "Adresse de l'agence" },
    directCallBtn: { ar: 'اتصال مباشر', fr: 'Appeler' },
  },
  footer: {
    tagline: {
      ar: 'تجربتكم الشتوية إلى ياسمين الحمامات – تونس، بعناية ووضوح.',
      fr: 'Votre séjour d’hiver à Yasmine Hammamet – Tunisie, en toute clarté.',
    },
    quickLinks: { ar: 'روابط سريعة', fr: 'Navigation' },
    contact: { ar: 'التواصل والحجز', fr: 'Contact & Réservation' },
    rights: {
      ar: 'جميع الحقوق محفوظة © 2026 NANOU VOYAGE & TOURISME',
      fr: 'Tous droits réservés © 2026 NANOU VOYAGE & TOURISME',
    },
  },
  lightbox: {
    close: { ar: 'إغلاق', fr: 'Fermer' },
    prev: { ar: 'الصورة السابقة', fr: 'Photo précédente' },
    next: { ar: 'الصورة التالية', fr: 'Photo suivante' },
  },
};
