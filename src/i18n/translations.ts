import { CategoryFilter, ProductCategory } from '../types';

export type Language = 'en' | 'fr' | 'ar';

export interface TranslationBundle {
  announcement: string;
  lookbook: string;
  trackOrder: string;
  help: string;
  nav: {
    search: string;
    track: string;
    wishlist: string;
    wishShort: string;
    admin: string;
    adminDashboard: string;
  };
  categories: Record<CategoryFilter, string>;
  categoryTaglines: Record<ProductCategory, string>;
  shopCategoryCta: (label: string) => string;
  carousel: {
    eyebrow: string;
    heading: string;
    oneOfOneBadge: string;
  };
  splitBanner: {
    eyebrow: string;
    headlineTop: string;
    headlineBottom: string;
    body: string;
    cta: string;
    seriesTag: string;
  };
  trust: {
    fastDeliveryTitle: string;
    fastDeliveryDesc: string;
    easyReturnsTitle: string;
    easyReturnsDesc: string;
    qualityTitle: string;
    qualityDesc: string;
    secureTitle: string;
    secureDesc: string;
  };
  catalog: {
    eyebrow: string;
    heading: string;
    emptyTitle: string;
    emptyDesc: string;
    oneOfOne: string;
    reserveCod: string;
    viewPiece: string;
    reserveOneOfOne: string;
    viewDetails: string;
  };
  filters: {
    clothesSizeLabel: string;
    shoeSizeLabel: string;
    allSizes: string;
    sortLabel: string;
    sortFeatured: string;
    sortNewest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    noCarouselMatches: string;
    budgetAll: string;
    budgetUnder300: string;
    budget300to700: string;
    budget700plus: string;
    showingCount: (count: number) => string;
    clearFilters: string;
  };
  quickView: {
    availableBadge: string;
    editionLabel: string;
    codFee: string;
    lockedTitle: string;
    lockedDesc: string;
    reserveHeading: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    addressPlaceholder: string;
    submitting: string;
    confirmCta: string;
    justReservedError: string;
    reservedEyebrow: string;
    orderHeading: string;
    reservedThanks: (name: string, phone: string) => string;
    pieceLabel: string;
    cityLabel: string;
    totalCodLabel: string;
    returnBtn: string;
  };
  wishlist: {
    heading: string;
    emptyTitle: string;
    emptyDesc: string;
  };
  search: {
    placeholder: string;
    trending: string;
    featuredCurations: string;
    matchingPieces: (count: number) => string;
    noResults: (query: string) => string;
  };
  utility: {
    trackHeader: string;
    helpHeader: string;
    trackTitle: string;
    trackDesc: string;
    trackPlaceholder: string;
    locateBtn: string;
    notFound: string;
    pieceLabel: string;
    clientLabel: string;
    helpTitle: string;
    helpAuthTitle: string;
    helpAuthDesc: string;
    helpCodTitle: string;
    helpCodDesc: string;
    helpCondTitle: string;
    helpCondDesc: string;
  };
  footer: {
    brandDesc: string;
    shopAtelier: string;
    allPieces: string;
    clientService: string;
    codDelivery: string;
    sizingCondition: string;
    atelierAdmin: string;
    dispatchTitle: string;
    dispatchDesc: string;
    emailPlaceholder: string;
    subscribeBtn: string;
    subscribedMsg: string;
    rights: string;
    cities: string;
  };
  toasts: {
    removedWishlist: string;
    savedWishlist: string;
    reservedOrder: (code: string) => string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    announcement:
      '1-OF-1 CURATED PIECES • CASH ON DELIVERY ACROSS MOROCCO (25 DH)',
    lookbook: 'LOOKBOOK',
    trackOrder: 'TRACK ORDER',
    help: 'HELP',
    nav: {
      search: 'SEARCH',
      track: 'TRACK',
      wishlist: 'WISHLIST',
      wishShort: 'WISH',
      admin: 'ADMIN',
      adminDashboard: 'ADMIN DASHBOARD',
    },
    categories: {
      ALL: 'ALL',
      Clothes: 'CLOTHES',
      Watches: 'WATCHES',
      Shoes: 'SHOES',
      Packs: 'PACKS',
    },
    categoryTaglines: {
      Clothes: 'Vintage jackets, tailored coats, classic shirts & trousers.',
      Watches: 'Classic leather-strap dress watches & vintage chronographs.',
      Shoes: 'Classic leather brogues, loafers & Goodyear-welted boots.',
      Packs: 'Curated 1-of-1 complete outfit bundles ready to wear.',
    },
    shopCategoryCta: (label) => `SHOP ${label} →`,
    carousel: {
      eyebrow: '1-OF-1 ATELIER ARCHIVE LOOKBOOK',
      heading: 'FEATURED COLLECTION',
      oneOfOneBadge: '1-OF-1 PIECE',
    },
    splitBanner: {
      eyebrow: 'NEW SEASON',
      headlineTop: 'NEW',
      headlineBottom: 'VIBES',
      body: 'Structured double-breasted wool, softened vintage shoulders, and hand-burnished calfskin footwear. Designed in quiet monochrome tones that anchor every wardrobe season after season.',
      cta: 'EXPLORE COLLECTION',
      seriesTag: 'ARCHIVAL SERIES NO. 04',
    },
    trust: {
      fastDeliveryTitle: 'FAST DELIVERY',
      fastDeliveryDesc: '25 DH flat express courier across all Moroccan cities.',
      easyReturnsTitle: 'EASY RETURNS',
      easyReturnsDesc: 'Complimentary 30-day atelier collection & exchanges.',
      qualityTitle: 'QUALITY ASSURED',
      qualityDesc: 'Authenticated vintage fabrics & Goodyear-welted leather.',
      secureTitle: 'CASH ON DELIVERY',
      secureDesc: 'Inspect your 1-of-1 parcel upon arrival before paying.',
    },
    catalog: {
      eyebrow: '1-OF-1 CURATED ARCHIVE PIECES',
      heading: 'CURATED PIECES',
      emptyTitle: 'No pieces match your filters',
      emptyDesc:
        'Try clearing active size or budget filters to explore more 1-of-1 pieces.',
      oneOfOne: '1-OF-1 PIECE',
      reserveCod: 'RESERVE (COD)',
      viewPiece: 'VIEW PIECE',
      reserveOneOfOne: 'RESERVE 1-OF-1 (COD)',
      viewDetails: 'VIEW DETAILS',
    },
    filters: {
      clothesSizeLabel: 'CLOTHES SIZE',
      shoeSizeLabel: 'SHOE SIZE (EU)',
      allSizes: 'ALL',
      sortLabel: 'SORT',
      sortFeatured: 'Featured',
      sortNewest: 'Newest Arrivals',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      noCarouselMatches: 'No 1-of-1 pieces match this exact size',
      budgetAll: 'All Prices',
      budgetUnder300: 'Under 300 DH',
      budget300to700: '300 – 700 DH',
      budget700plus: '700+ DH',
      showingCount: (count) =>
        `Showing ${count} piece${count === 1 ? '' : 's'}`,
      clearFilters: 'Clear Filters',
    },
    quickView: {
      availableBadge: '1-OF-1 AVAILABLE',
      editionLabel: '1-OF-1 EDITION',
      codFee: '+ 25 DH COD Delivery',
      lockedTitle: 'THIS 1-OF-1 PIECE IS',
      lockedDesc:
        'Each BON ÉTAT item is a single archival piece and cannot be double-booked.',
      reserveHeading: 'RESERVE NOW — CASH ON DELIVERY',
      namePlaceholder: 'Full Name *',
      phonePlaceholder: 'Phone (e.g. 0661...) *',
      addressPlaceholder: 'Delivery Address *',
      submitting: 'LOCKING 1-OF-1 PIECE...',
      confirmCta: 'CONFIRM COD ORDER',
      justReservedError: 'Sorry, this 1-of-1 piece was just reserved',
      reservedEyebrow: '1-OF-1 PIECE RESERVED',
      orderHeading: 'Order',
      reservedThanks: (name, phone) =>
        `Thank you, ${name}. This 1-of-1 piece is now locked exclusively for you (status: قيد الانتظار). Our courier team will call ${phone} shortly.`,
      pieceLabel: 'PIECE',
      cityLabel: 'DELIVERY CITY',
      totalCodLabel: 'CASH ON DELIVERY TOTAL',
      returnBtn: 'RETURN TO ARCHIVE',
    },
    wishlist: {
      heading: 'WISHLIST',
      emptyTitle: 'No pieces saved yet',
      emptyDesc:
        'Tap the heart icon on any 1-of-1 garment, watch, shoe, or outfit pack to curate your personal archive.',
    },
    search: {
      placeholder: 'SEARCH CLOTHES, WATCHES, SHOES, OR PACKS...',
      trending: 'TRENDING:',
      featuredCurations: 'FEATURED CURATIONS',
      matchingPieces: (count) =>
        `${count} MATCHING PIECE${count === 1 ? '' : 'S'}`,
      noResults: (query) =>
        `No pieces matched "${query}". Try searching for suit, watch, brogue, or pack.`,
    },
    utility: {
      trackHeader: 'TRACK ATELIER DISPATCH',
      helpHeader: 'CLIENT CONCIERGE & SIZING',
      trackTitle: 'Trace Your 1-of-1 Order',
      trackDesc:
        'Enter your order code (e.g. BE-1042) or phone number to view live fulfillment status.',
      trackPlaceholder: 'BE-1042 or 0661...',
      locateBtn: 'LOCATE',
      notFound: 'No order matched that code or phone number.',
      pieceLabel: 'Piece',
      clientLabel: 'Client',
      helpTitle: '1-of-1 Sizing, Condition & COD Delivery',
      helpAuthTitle: 'AUTHENTICATED 1-OF-1 CURATION',
      helpAuthDesc:
        'Every garment, watch, shoe, and outfit pack is a single authenticated archival piece. Once reserved via Cash on Delivery, it is locked exclusively for your order.',
      helpCodTitle: 'CASH ON DELIVERY ACROSS MOROCCO',
      helpCodDesc:
        'Flat 25 DH express courier delivery nationwide. Inspect your parcel upon arrival and settle in cash directly with the courier.',
      helpCondTitle: 'CONDITION GRADING',
      helpCondDesc:
        'Deadstock / 10/10 (Unworn) • 9.5/10 (Mint archival condition) • 9/10 (Lightly worn, freshly steamed & conditioned).',
    },
    footer: {
      brandDesc:
        'Curating timeless 1-of-1 tailoring, classic dress watches, Goodyear-welted footwear, and complete archival outfit packs.',
      shopAtelier: 'SHOP ATELIER',
      allPieces: 'ALL 1-OF-1 PIECES',
      clientService: 'CLIENT SERVICE',
      codDelivery: 'COD & DELIVERY',
      sizingCondition: 'SIZING & CONDITION',
      atelierAdmin: 'ATELIER ADMIN',
      dispatchTitle: 'PRIVATE ARCHIVE DISPATCH',
      dispatchDesc:
        'Receive early invitations to 1-of-1 archival drops, vintage watch acquisitions, and curated outfit packs.',
      emailPlaceholder: 'ENTER YOUR EMAIL',
      subscribeBtn: 'SUBSCRIBE',
      subscribedMsg:
        'Welcome to the Maison. Your invitation has been registered.',
      rights: '© 2026 BON ÉTAT — CLASSIC & VINTAGE. ALL RIGHTS RESERVED.',
      cities: 'CASABLANCA • RABAT • MARRAKECH ARCHIVE',
    },
    toasts: {
      removedWishlist: 'Removed from wishlist',
      savedWishlist: 'Saved to wishlist',
      reservedOrder: (code) => `Reserved ${code} — قيد الانتظار`,
    },
  },

  fr: {
    announcement:
      'PIÈCES UNIQUES 1 SUR 1 • PAIEMENT À LA LIVRAISON PARTOUT AU MAROC (25 DH)',
    lookbook: 'LOOKBOOK',
    trackOrder: 'SUIVI COMMANDE',
    help: 'AIDE',
    nav: {
      search: 'RECHERCHER',
      track: 'SUIVI',
      wishlist: 'FAVORIS',
      wishShort: 'FAV',
      admin: 'ADMIN',
      adminDashboard: 'TABLEAU ADMIN',
    },
    categories: {
      ALL: 'TOUT',
      Clothes: 'VÊTEMENTS',
      Watches: 'MONTRES',
      Shoes: 'CHAUSSURES',
      Packs: 'PACKS',
    },
    categoryTaglines: {
      Clothes: 'Vestes vintage, manteaux tailleur, chemises et pantalons.',
      Watches: 'Montres habillées à bracelet cuir et chronographes vintage.',
      Shoes: 'Richelieus brogues, mocassins et bottines cousu Goodyear.',
      Packs: 'Ensembles complets 1 sur 1 prêts à porter.',
    },
    shopCategoryCta: (label) => `DÉCOUVRIR ${label} →`,
    carousel: {
      eyebrow: 'LOOKBOOK ARCHIVE 1 SUR 1',
      heading: 'COLLECTION VEDETTE',
      oneOfOneBadge: 'PIÈCE 1 SUR 1',
    },
    splitBanner: {
      eyebrow: 'NOUVELLE SAISON',
      headlineTop: 'NEW',
      headlineBottom: 'VIBES',
      body: 'Laine croisée structurée, épaules vintage assouplies et souliers en cuir patiné à la main. Une palette monochrome intemporelle conçue pour traverser les saisons.',
      cta: 'EXPLORER LA COLLECTION',
      seriesTag: 'SÉRIE ARCHIVE N° 04',
    },
    trust: {
      fastDeliveryTitle: 'LIVRAISON RAPIDE',
      fastDeliveryDesc: 'Tarif unique 25 DH partout au Maroc par coursier express.',
      easyReturnsTitle: 'RETOURS FACILES',
      easyReturnsDesc: 'Échanges et retours sous 30 jours en toute sérénité.',
      qualityTitle: 'QUALITÉ CERTIFIÉE',
      qualityDesc: 'Tissus nobles authentifiés et cuirs cousus Goodyear.',
      secureTitle: 'PAIEMENT À LA LIVRAISON',
      secureDesc: 'Vérifiez votre pièce unique à la réception avant de payer.',
    },
    catalog: {
      eyebrow: 'PIÈCES D’ARCHIVE UNIQUES 1 SUR 1',
      heading: 'PIÈCES SÉLECTIONNÉES',
      emptyTitle: 'Aucune pièce ne correspond aux filtres',
      emptyDesc:
        'Réinitialisez les filtres de taille ou de budget pour voir toute la collection.',
      oneOfOne: 'PIÈCE 1 SUR 1',
      reserveCod: 'RÉSERVER (COD)',
      viewPiece: 'VOIR LA PIÈCE',
      reserveOneOfOne: 'RÉSERVER 1 SUR 1 (COD)',
      viewDetails: 'VOIR DÉTAILS',
    },
    filters: {
      clothesSizeLabel: 'TAILLE VÊTEMENTS',
      shoeSizeLabel: 'POINTURE (EU)',
      allSizes: 'TOUT',
      sortLabel: 'TRIER',
      sortFeatured: 'En vedette',
      sortNewest: 'Plus récents',
      sortPriceAsc: 'Prix : Croissant',
      sortPriceDesc: 'Prix : Décroissant',
      noCarouselMatches: 'Aucune pièce 1 sur 1 pour cette taille exacte',
      budgetAll: 'Tous les prix',
      budgetUnder300: 'Moins de 300 DH',
      budget300to700: '300 – 700 DH',
      budget700plus: '700+ DH',
      showingCount: (count) =>
        `${count} pièce${count <= 1 ? '' : 's'} disponible${count <= 1 ? '' : 's'}`,
      clearFilters: 'Réinitialiser',
    },
    quickView: {
      availableBadge: '1 SUR 1 DISPONIBLE',
      editionLabel: 'ÉDITION 1 SUR 1',
      codFee: '+ 25 DH Livraison COD',
      lockedTitle: 'CETTE PIÈCE 1 SUR 1 EST',
      lockedDesc:
        'Chaque article BON ÉTAT est une pièce d’archive unique et ne peut être réservé deux fois.',
      reserveHeading: 'RÉSERVER — PAIEMENT À LA LIVRAISON',
      namePlaceholder: 'Nom complet *',
      phonePlaceholder: 'Téléphone (ex. 0661...) *',
      addressPlaceholder: 'Adresse de livraison *',
      submitting: 'RÉSERVATION EN COURS...',
      confirmCta: 'CONFIRMER LA COMMANDE',
      justReservedError: "Désolé, cette pièce unique vient d'être réservée",
      reservedEyebrow: 'PIÈCE 1 SUR 1 RÉSERVÉE',
      orderHeading: 'Commande',
      reservedThanks: (name, phone) =>
        `Merci ${name}. Cette pièce unique est désormais bloquée pour vous (statut : قيد الانتظار). Notre équipe vous contactera au ${phone}.`,
      pieceLabel: 'PIÈCE',
      cityLabel: 'VILLE DE LIVRAISON',
      totalCodLabel: 'TOTAL À PAYER À LA LIVRAISON',
      returnBtn: 'RETOUR À L’ARCHIVE',
    },
    wishlist: {
      heading: 'FAVORIS',
      emptyTitle: 'Aucun favori enregistré',
      emptyDesc:
        'Cliquez sur le cœur pour sauvegarder vos pièces d’archive préférées.',
    },
    search: {
      placeholder: 'RECHERCHER VÊTEMENTS, MONTRES, CHAUSSURES, PACKS...',
      trending: 'TENDANCES :',
      featuredCurations: 'SÉLECTION EN VEDETTE',
      matchingPieces: (count) =>
        `${count} PIÈCE${count === 1 ? '' : 'S'} TROUVÉE${count === 1 ? '' : 'S'}`,
      noResults: (query) =>
        `Aucun résultat pour « ${query} ». Essayez costume, montre, brogue ou pack.`,
    },
    utility: {
      trackHeader: 'SUIVI EXPÉDITION ATELIER',
      helpHeader: 'SERVICE CLIENT & TAILLES',
      trackTitle: 'Suivre votre commande 1 sur 1',
      trackDesc:
        'Saisissez votre code commande (ex. BE-1042) ou numéro de téléphone.',
      trackPlaceholder: 'BE-1042 ou 0661...',
      locateBtn: 'LOCALISER',
      notFound: 'Aucune commande trouvée pour cette référence.',
      pieceLabel: 'Pièce',
      clientLabel: 'Client',
      helpTitle: 'Tailles, État & Paiement à la livraison',
      helpAuthTitle: 'CURATION AUTHENTIFIÉE 1 SUR 1',
      helpAuthDesc:
        'Chaque vêtement, montre, paire de chaussures et pack est une pièce d’archive unique réservée exclusivement dès confirmation.',
      helpCodTitle: 'PAIEMENT À LA LIVRAISON AU MAROC',
      helpCodDesc:
        'Livraison express à 25 DH partout au Maroc. Règlement en espèces directement au livreur après vérification.',
      helpCondTitle: 'ÉTAT DES PIÈCES',
      helpCondDesc:
        'Deadstock / 10/10 (Neuf) • 9.5/10 (État irréprochable) • 9/10 (Très peu porté, nettoyé et préparé).',
    },
    footer: {
      brandDesc:
        'Tailoring intemporel 1 sur 1, montres classiques, souliers cousus Goodyear et packs complets d’archive.',
      shopAtelier: 'BOUTIQUE ATELIER',
      allPieces: 'TOUTES LES PIÈCES',
      clientService: 'SERVICE CLIENT',
      codDelivery: 'LIVRAISON & COD',
      sizingCondition: 'TAILLES & ÉTAT',
      atelierAdmin: 'ADMIN ATELIER',
      dispatchTitle: 'LETTRE PRIVÉE DE L’ARCHIVE',
      dispatchDesc:
        'Recevez en avant-première nos nouvelles pièces uniques, montres vintage et packs exclusifs.',
      emailPlaceholder: 'VOTRE E-MAIL',
      subscribeBtn: 'S’ABONNER',
      subscribedMsg: 'Bienvenue à la Maison. Votre inscription est confirmée.',
      rights: '© 2026 BON ÉTAT — CLASSIC & VINTAGE. TOUS DROITS RÉSERVÉS.',
      cities: 'CASABLANCA • RABAT • MARRAKECH ARCHIVE',
    },
    toasts: {
      removedWishlist: 'Retiré des favoris',
      savedWishlist: 'Ajouté aux favoris',
      reservedOrder: (code) => `Réservé ${code} — قيد الانتظار`,
    },
  },

  ar: {
    announcement:
      'قطع فريدة حصرية (قطعة واحدة من كل موديل) • الدفع عند الاستلام بجميع مدن المغرب (25 درهم)',
    lookbook: 'كتالوج الأناقة',
    trackOrder: 'تتبع الطلب',
    help: 'مساعدة',
    nav: {
      search: 'بحث',
      track: 'تتبع الطلب',
      wishlist: 'المفضلة',
      wishShort: 'المفضلة',
      admin: 'الإدارة',
      adminDashboard: 'لوحة الإدارة',
    },
    categories: {
      ALL: 'الكل',
      Clothes: 'ملابس',
      Watches: 'ساعات',
      Shoes: 'أحذية',
      Packs: 'باقات كاملة',
    },
    categoryTaglines: {
      Clothes: 'جاكيتات كلاسيكية، معاطف مفصلة، قمصان وسراويل فاخرة.',
      Watches: 'ساعات كلاسيكية بأساور جلدية وكرونوغراف فينتاج أصلي.',
      Shoes: 'أحذية بروغ جلدية، موكاسين وأحذية مخيطة يدوياً.',
      Packs: 'باقات إطلالة كاملة حصرية (قطعة واحدة جاهزة للارتداء).',
    },
    shopCategoryCta: (label) => `تسوق ${label} ←`,
    carousel: {
      eyebrow: 'أرشيف الأناقة الحصري • قطعة واحدة',
      heading: 'التشكيلة المختارة',
      oneOfOneBadge: 'قطعة حصرية 1/1',
    },
    splitBanner: {
      eyebrow: 'موسم جديد',
      headlineTop: 'أناقة',
      headlineBottom: 'كلاسيكية',
      body: 'صوف فاخر مفصل بدقة، قصات كلاسيكية مريحة وأحذية جلدية مصقولة يدوياً. تصاميم بألوان هادئة تمنحك حضوراً راقياً في كل موسم.',
      cta: 'استكشف التشكيلة',
      seriesTag: 'إصدار الأرشيف رقم 04',
    },
    trust: {
      fastDeliveryTitle: 'توصيل سريع',
      fastDeliveryDesc: 'توصيل موحد 25 درهم لجميع المدن المغربية.',
      easyReturnsTitle: 'استبدال سهل',
      easyReturnsDesc: 'إمكانية المعاينة والاستبدال خلال 30 يوماً.',
      qualityTitle: 'جودة مضمونة',
      qualityDesc: 'قطع أصلية منتقاة بعناية بأجود الأقمشة والجلود.',
      secureTitle: 'الدفع عند الاستلام',
      secureDesc: 'عاين طلبك عند الوصول وادفع نقداً للموزع.',
    },
    catalog: {
      eyebrow: 'قطع حصرية منتقاة • قطعة واحدة من كل موديل',
      heading: 'قطع مختارة بعناية',
      emptyTitle: 'لا توجد قطع مطابقة للفلاتر الحالية',
      emptyDesc: 'جرب مسح فلاتر المقاس أو السعر لعرض المزيد من القطع الفريدة.',
      oneOfOne: 'قطعة واحدة 1/1',
      reserveCod: 'احجز الآن (COD)',
      viewPiece: 'عرض القطعة',
      reserveOneOfOne: 'حجز القطعة (الدفع عند الاستلام)',
      viewDetails: 'عرض التفاصيل',
    },
    filters: {
      clothesSizeLabel: 'مقاس الملابس',
      shoeSizeLabel: 'مقاس الحذاء (EU)',
      allSizes: 'الكل',
      sortLabel: 'ترتيب',
      sortFeatured: 'المختارة',
      sortNewest: 'الأحدث',
      sortPriceAsc: 'السعر: من الأقل إلى الأعلى',
      sortPriceDesc: 'السعر: من الأعلى إلى الأقل',
      noCarouselMatches: 'لا توجد قطع حصرية بهذا المقاس حالياً',
      budgetAll: 'كل الأسعار',
      budgetUnder300: 'أقل من 300 درهم',
      budget300to700: '300 – 700 درهم',
      budget700plus: '700+ درهم',
      showingCount: (count) => `${count} قطع متوفرة`,
      clearFilters: 'مسح الفلاتر',
    },
    quickView: {
      availableBadge: 'متوفرة • قطعة واحدة',
      editionLabel: 'إصدار حصري 1/1',
      codFee: '+ 25 درهم للتوصيل',
      lockedTitle: 'حالة هذه القطعة:',
      lockedDesc:
        'كل قطعة في متجر BON ÉTAT فريدة من نوعها ولا يمكن حجزها مرتين.',
      reserveHeading: 'احجز الآن — الدفع عند الاستلام',
      namePlaceholder: 'الاسم الكامل *',
      phonePlaceholder: 'رقم الهاتف (مثال 0661...) *',
      addressPlaceholder: 'عنوان التوصيل *',
      submitting: 'جاري تأكيد الحجز...',
      confirmCta: 'تأكيد الطلب عند الاستلام',
      justReservedError: 'عذراً، تم حجز هذه القطعة الفريدة للتو',
      reservedEyebrow: 'تم حجز القطعة الحصرية',
      orderHeading: 'طلب رقم',
      reservedThanks: (name, phone) =>
        `شكراً لك ${name}. تم حجز هذه القطعة الحصرية باسمك (الحالة: قيد الانتظار). سيتصل بك فريق التوصيل على الرقم ${phone} قريباً.`,
      pieceLabel: 'القطعة',
      cityLabel: 'مدينة التوصيل',
      totalCodLabel: 'المبلغ الإجمالي عند الاستلام',
      returnBtn: 'العودة إلى المتجر',
    },
    wishlist: {
      heading: 'المفضلة',
      emptyTitle: 'قائمة المفضلة فارغة',
      emptyDesc:
        'اضغط على أيقونة القلب لحفظ القطع الكلاسيكية والساعات والأحذية المفضلة لديك.',
    },
    search: {
      placeholder: 'ابحث عن ملابس، ساعات، أحذية أو باقات...',
      trending: 'الأكثر بحثاً:',
      featuredCurations: 'مختارات مميزة',
      matchingPieces: (count) => `تم العثور على ${count} قطعة`,
      noResults: (query) =>
        `لم يتم العثور على نتائج لـ "${query}". جرب البحث عن بدلة، ساعة أو حذاء.`,
    },
    utility: {
      trackHeader: 'تتبع شحنتك',
      helpHeader: 'خدمة العملاء والمقاسات',
      trackTitle: 'تتبع طلبك الحصري',
      trackDesc: 'أدخل رمز الطلب (مثال BE-1042) أو رقم هاتفك لمعرفة حالة الطلب.',
      trackPlaceholder: 'BE-1042 أو 0661...',
      locateBtn: 'بحث',
      notFound: 'لم يتم العثور على طلب بهذا الرمز أو الرقم.',
      pieceLabel: 'القطعة',
      clientLabel: 'العميل',
      helpTitle: 'المقاسات، الحالة والتوصيل عند الاستلام',
      helpAuthTitle: 'قطع أصلية حصرية (1 من 1)',
      helpAuthDesc:
        'كل قطعة ملابس أو ساعة أو حذاء أو باقة هي قطعة أصلية واحدة يتم قفلها حصرياً باسمك فور تأكيد الطلب.',
      helpCodTitle: 'الدفع عند الاستلام بجميع مدن المغرب',
      helpCodDesc:
        'توصيل سريع بسعر ثابت 25 درهم. يمكنك فحص الطلب عند الاستلام والدفع نقداً للموزع.',
      helpCondTitle: 'تصنيف الحالة',
      helpCondDesc:
        '10/10 (جديدة تماماً) • 9.5/10 (حالة ممتازة جداً) • 9/10 (استعمال خفيف ونظيفة بالكامل).',
    },
    footer: {
      brandDesc:
        'متجر متخصص في القطع الكلاسيكية الفاخرة 1 من 1، الساعات الأصيلة، الأحذية الجلدية، والباقات الكاملة.',
      shopAtelier: 'الأقسام',
      allPieces: 'جميع القطع',
      clientService: 'خدمة العملاء',
      codDelivery: 'التوصيل والدفع',
      sizingCondition: 'المقاسات والحالة',
      atelierAdmin: 'لوحة الإدارة',
      dispatchTitle: 'النشرة الخاصة للأرشيف',
      dispatchDesc:
        'توصل بأحدث القطع الفريدة، الساعات الكلاسيكية، والباقات الكاملة فور وصولها.',
      emailPlaceholder: 'أدخل بريدك الإلكتروني',
      subscribeBtn: 'اشتراك',
      subscribedMsg: 'مرحباً بك في الدار. تم تسجيل اشتراكك بنجاح.',
      rights: '© 2026 BON ÉTAT — CLASSIC & VINTAGE. جميع الحقوق محفوظة.',
      cities: 'الدار البيضاء • الرباط • مراكش',
    },
    toasts: {
      removedWishlist: 'تمت الإزالة من المفضلة',
      savedWishlist: 'تم الحفظ في المفضلة',
      reservedOrder: (code) => `تم حجز الطلب ${code} — قيد الانتظار`,
    },
  },
};
