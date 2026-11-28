import React, { createContext, useContext, useState, useEffect } from 'react';

const destinationMap = {
  'شرم الشيخ': 'Sharm El Sheikh',
  'الغردقة': 'Hurghada',
  'دهب': 'Dahab',
  'الأقصر': 'Luxor',
  'أسوان': 'Aswan',
  'سيوة': 'Siwa Oasis',
  'مرسى علم': 'Marsa Alam',
  'الإسكندرية': 'Alexandria',
  'نويبع': 'Nuweiba',
  'طابا': 'Taba',
  'العين السخنة': 'Ain Sokhna',
  'الساحل الشمالي': 'North Coast',
  'القاهرة': 'Cairo',
  'مصر': 'Egypt',
  'المملكة العربية السعودية': 'Saudi Arabia',
  'مكة المكرمة': 'Makkah',
  'المدينة المنورة': 'Madinah',
  'تركيا': 'Turkey',
  'دبي': 'Dubai',
  'جورجيا': 'Georgia',
  'أسوان والنوبة': 'Aswan & Nubia',
  'الأقصر وأسوان': 'Luxor & Aswan',
  'دهب ونويبع': 'Dahab & Nuweiba',
  'رأس شيطان': 'Ras Shitan',
  'طابا ونويبع': 'Taba & Nuweiba',
  'الفيوم': 'Fayoum'
};

const categoryMap = {
  'شاطئية وترفيهية': 'Beach & Leisure',
  'سفاري ومغامرات': 'Safari & Adventure',
  'ثقافية وتاريخية': 'Culture & History',
  'بحرية وغوص': 'Marine & Diving',
  'عائلية': 'Family Fun',
  'نايل كروز': 'Nile Cruise',
  'عمرة': 'Umrah',
  'حج': 'Hajj',
  'شهر عسل': 'Honeymoon',
  'طيران': 'Flights'
};

const tripTitleMap = {
  'سحر واحة الغروب وبحيرات الملح في سيوة': 'Magic of Sunset Oasis & Salt Lakes in Siwa',
  'مغامرة دهب والبلو هول وثري بولز': 'Dahab Adventure, Blue Hole & Three Pools',
  'عطلة الاستجمام واليخوت بشرم الشيخ': 'Relaxation Vacation & Luxury Yachts in Sharm El-Sheikh',
  'سحر النوبة والقرية النوبية ومعابد أسوان': 'Nubian Charm, Nubian Village & Aswan Temples',
  'يوم المغامرة الكامل بالفيوم ووادى الريان': 'Full Day Adventure in Fayoum & Wadi El-Rayan',
  'رحلة اليوم الواحد: شلالات وادي الريان، التزلج على الرمال، قعدة بدوية وحرب ألوان': 'One Day Trip: Wadi El-Rayan Falls, Sandboarding, Bedouin Camp & Color Festival',
  '٤ أيام / ٣ ليالٍ في منتجع 5 نجوم مع رحلة يخت فاخرة لمحمية رأس محمد وجزيرة تيران': '4 Days / 3 Nights in 5-Star Resort with Luxury Yacht Cruise to Ras Mohamed & Tiran',
  '٣ أيام / ليلتان بين ألوان بيوت النوبة المبهجة، معبد فيلة، وجزيرة هيسا بالنيل': '3 Days / 2 Nights among Colorful Nubian Houses, Philae Temple & Heissa Island on Nile',
  '٣ أيام / ليلتان في دهب مع سفاري لاند كروزر للكانيون والبلوهول وسهرة جبل الطويلات': '3 Days / 2 Nights in Dahab with Land Cruiser Safari to Canyon, Blue Hole & Mountain Night',
  '٤ أيام / ٣ ليالٍ في واحة سيوة الأسطورية: بحيرات الملح العائمة، سفاري بحر الرمال وعين كليوباترا': '4 Days / 3 Nights in Legendary Siwa: Floating Salt Lakes, Great Sand Sea Safari & Cleopatra Spring'
};

const translations = {
  ar: {
    // Top Bar
    topAnnouncement: 'أفضل عروض الرحلات والسياحة مع جورا ترافيل',
    customerSupport: 'خدمة العملاء والحجز:',
    whatsappSupport: 'تواصل عبر الواتساب:',
    
    // Navbar
    brandName: 'Joura',
    brandSuffix: 'Travel',
    brandTagline: 'Travel with Intention',
    home: 'الرئيسية',
    domestic: 'السياحة الداخلية',
    religious: 'السياحة الدينية',
    outbound: 'السياحة الخارجية',
    flights: 'الطيران و التأشيرات',
    videos: 'فيديوهات ترفيهية',
    adminPanel: 'لوحة الأدمن',
    myBookings: 'حجوزاتي',
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    logout: 'تسجيل الخروج',
    systemAdmin: 'مدير النظام',
    traveler: 'مسافر',
    langToggle: 'English',
    langCode: 'EN',

    // Domestic Dropdown
    sharm: 'رحلات شرم الشيخ',
    sharmDesc: 'أقوى العروض على فنادق خليج نعمة والغرقانة',
    hurghada: 'رحلات الغردقة والجونة',
    hurghadaDesc: 'أفضل المنتجعات الفندقية والألعاب المائية',
    dahab: 'رحلات دهب ونويبع',
    dahabDesc: 'مغامرات البلوهول والكانيون والتخييم البدوي',
    luxorAswan: 'رحلات الأقصر وأسوان نايل كروز',
    luxorAswanDesc: 'أرقى رحلات الكروز النيلية واستكشاف الحضارة',
    siwa: 'رحلات واحة سيوة',
    siwaDesc: 'سفاري وبحيرات الملح والعمارة البيئية',
    alex: 'رحلات الإسكندرية والساحل الشمالي',
    alexDesc: 'أجمل إطلالات البحر المتوسط وقصور المنتزه',
    marsaAlam: 'رحلات مرسى علم',
    marsaAlamDesc: 'عالم الغوص والشعاب المرجانية البكر',
    ainSokhna: 'رحلات العين السخنة',
    ainSokhnaDesc: 'داي يوز وقضاء أمتع عطلة نهاية أسبوع قريبة',

    // Religious Dropdown
    umrah: 'رحلات العمرة (طيران وبري)',
    umrahDesc: 'برامج عمرة متنوعة طوال العام (اقتصادي، مميز، VIP)',
    hajj: 'رحلات الحج والمزارات',
    hajjDesc: 'برامج حج متميزة وخدمات متكاملة للحجاج',

    // Hero Section
    heroBadge: 'الشركة الرائدة للسياحة والسفر في مصر والشرق الأوسط',
    heroTitle1: 'اكتشف روعة السفر',
    heroTitle2: 'وصمم رحلة أحلامك',
    heroDesc: 'جورا ترافيل رفيقك الأمثل في السياحة الداخلية، الخارجية، الدينية، وحجوزات الطيران والفنادق بأعلى معايير الرفاهية والجودة.',
    searchPlaceholder: 'ابحث عن وجهة، فندق، أو مغامرة...',
    allDestinations: 'جميع الوجهات',
    allCategories: 'جميع التصنيفات',
    searchButton: 'ابحث عن رحلتك',
    statTrips: 'رحلة مميزة',
    statTravelers: 'مسافر سعيد',
    statRating: 'تقييم العملاء',

    // Features Section
    whyChooseTitle: 'لماذا تختار الحجز مع جورا ترافيل؟',
    feature1Title: 'أفضل الأسعار التنافسية',
    feature1Desc: 'نضمن لك أفضل قيمة مقابل السعر مع عروض حصرية وتخفيضات مستمرة طوال العام.',
    feature2Title: 'دعم وخدمة 24/7',
    feature2Desc: 'فريق متخصص لمساعدتك في كل خطوة من التخطيط وحتى العودة سالماً.',
    feature3Title: 'أعلى معايير الأمان والجودة',
    feature3Desc: 'برامج سياحية منظمة بالكامل مع شركاء معتمدين وفنادق منتقاة بعناية.',
    feature4Title: 'تأكيد حجز فوري',
    feature4Desc: 'إجراءات حجز سلسة وسريعة مع إمكانية الدفع الآمن بأكثر من طريقة.',

    // Destinations Section
    destBadge: 'استكشف الوجهات',
    destTitle: 'أشهر المدن والوجهات السياحية',
    destSubtitle: 'اختر وجهتك المفضلة وتصفح كافة الرحلات المتاحة ببرامج شاملة وأسعار مميزة',
    egypt: 'مصر',

    // Trips Listing
    availableTrips: 'الرحلات المتاحة للحجز',
    availableTripsDesc: 'اختر وجهتك القادمة واستمتع بتجربة سفر استثنائية لا تُنسى',
    sortBy: 'الترتيب حسب:',
    newestFirst: 'الأحدث أولاً',
    priceLowHigh: 'السعر: من الأقل للأعلى',
    priceHighLow: 'السعر: من الأعلى للأقل',
    noTrips: 'لا توجد رحلات مطابقة لمعايير البحث الحالية.',
    resetFilters: 'إعادة ضبط الفلاتر',
    perPerson: 'للفرد',
    nights: 'ليالي',
    days: 'أيام',
    bookNow: 'احجز الآن',
    tripDetails: 'التفاصيل',
    egp: 'ج.م',
    remainingSeats: 'مقاعد متبقية',
    featuredBadge: 'مميزة ⭐',

    // Entertainment Videos Section
    videosBadge: 'فيديوهات وأجواء ترفيهية حية 🎥',
    videosTitle1: 'عيش أجواء الترفيه والمغامرة مع',
    videosSubtitle: 'شاهد لقطات وفيديوهات مسافرينا في رحلات اليخوت، سفاري البيتش باجي، الغوص في البلو هول، وأجمل اللحظات الترفيهية الموثقة على صفحتنا',
    videosPageBtn: 'فيديوهات البيدج',
    videosReelsBtn: 'ريلز إنستجرام',
    videosAddBtn: 'إضافة فيديو',
    videosTabAll: 'جميع الفيديوهات ✨',
    videosTabFeatured: 'الفيديو التعريفي ✈️',
    videosTabMarine: 'رحلات بحرية ويخوت ⛵',
    videosTabSafari: 'سفاري ومغامرات صحراوية 🚙',
    videosTabFamily: 'عائلية وأكوا بارك 🐬',
    videosTabNile: 'نايل كروز وسهرات نيلية 🚢',
    videosCtaTitle: 'هل تريد تصوير مميز وتوثيق رحلتك القادمة؟',
    videosCtaSubtitle: 'فريق جورا ترافيل يوثق أجمل لحظاتكم في كل رحلة بجودة عالية ومشاركتها معكم مجاناً',
    videosCtaBtn: 'احجز رحلتك وصور ذكرياتك معنا',

    // Reviews Section
    reviewsBadge: 'آراء وتجارب حقيقية 100% موثقة',
    reviewsTitle: 'آراء عملائنا ومسافرينا',
    reviewsSubtitle: 'لقطات وتقييمات موثقة بالكامل من صفحة Joura Travel الرسمية على فيسبوك',
    reviewsFacebookNotice: 'تابع آراء وتجارب المسافرين اليومية على فيسبوك',
    reviewsFacebookDesc: 'نعتز بثقة أكثر من 15,000 مسافر اختاروا جورا ترافيل، وشاركوا تجاربهم عبر مئات التقييمات الإيجابية الموثقة بالصور.',
    reviewsFacebookBtn: 'تصفح صفحة الفيسبوك والتقييمات',
    verifiedRating: 'تقييم معتمد',

    // Outbound Section
    outboundTitle: 'السياحة الخارجية والعالمية (Outbound)',
    outboundDesc: 'استكشف أروع الوجهات السياحية العالمية (تركيا، دبي، جورجيا، تايلاند، وأوروبا) بأقوى باقات الطيران والإقامة.',
    contactForOutbound: 'تواصل لحجز رحلتك الخارجية عبر الواتساب',

    // Auth Modal
    loginTitle: 'مرحباً بك مجدداً في جورا ترافيل',
    loginSubtitle: 'سجل دخولك لمتابعة رحلاتك وحجوزاتك',
    registerTitle: 'انضم إلى عائلة جورا ترافيل',
    registerSubtitle: 'أنشئ حسابك الجديد واستمتع بأقوى العروض والخصومات',
    emailLabel: 'البريد الإلكتروني',
    passwordLabel: 'كلمة المرور',
    fullNameLabel: 'الاسم بالكامل',
    phoneLabel: 'رقم الهاتف (موبايل)',
    loginBtn: 'تسجيل الدخول',
    registerBtn: 'إنشاء الحساب',
    noAccount: 'ليس لديك حساب بعد؟',
    haveAccount: 'لديك حساب بالفعل؟',
    createAccountLink: 'إنشاء حساب جديد',
    loginLink: 'سجل دخولك الآن',
    authError: 'حدث خطأ في التسجيل، تأكد من البيانات المدخلة',

    // Booking & Details Modal
    modalBookingSummary: 'ملخص الحجز وتأكيد المقاعد',
    modalTravelersCount: 'عدد الأفراد / المسافرين',
    modalCouponLabel: 'كوبون الخصم',
    modalCouponPlaceholder: 'أدخل الكود (مثال: JOURA10)',
    modalApplyCoupon: 'تطبيق الخصم',
    modalTotalPrice: 'المبلغ الإجمالي',
    modalSpecialRequests: 'أي ملاحظات أو طلبات خاصة؟',
    modalConfirmBooking: 'تأكيد الحجز الآن',
    modalWhatsappBooking: 'أو احجز مباشرة عبر الواتساب',
    modalProgramOverview: 'نظرة عامة على البرنامج',
    modalIncluded: 'يشمل السعر',
    modalNotIncluded: 'لا يشمل',
    modalDayByDay: 'جدول الرحلة يوماً بيوم',
    modalSeatsLeft: 'مقاعد متبقية',

    // My Bookings Modal
    myBookingsTitle: 'سجل حجوزاتي وطلباتي',
    myBookingsEmpty: 'لم تقم بحجز أي رحلات بعد',
    myBookingsEmptyDesc: 'تصفح رحلات جورا ترافيل واحجز رحلتك القادمة الآن!',
    bookingConfirmed: 'مؤكد',
    bookingPending: 'قيد المراجعة',
    bookingCancelled: 'ملغي',
    bookingTripName: 'اسم الرحلة',
    bookingDate: 'تاريخ الرحلة',
    bookingGuests: 'الأفراد',
    bookingPrice: 'السعر الإجمالي',
    bookingStatus: 'حالة الحجز',

    // Domestic Page
    domesticHeading: 'رحلات السياحة الداخلية في مصر',
    domesticSubheading: 'استمتع بأفضل العروض الحصرية على فنادق ومنتجعات البحر الأحمر، جنوب سيناء، وسياحة الآثار',
    seasonAll: 'جميع الرحلات',
    seasonSummer: 'رحلات الصيف والشواطئ ☀️',
    seasonWinter: 'رحلات الشتاء والدفء ❄️',
    seasonEid: 'رحلات إجازات الأعياد 🌙',

    // Religious Page
    religiousHeading: 'رحلات السياحة الدينية (العمرة والحج)',
    religiousSubheading: 'برامج عمرة وحج متكاملة بأرقى معايير الضيافة وخدمة ضيوف الرحمن بإشراف كامل',
    tabUmrah: '🕋 برامج العمرة',
    tabHajj: '🕌 برامج الحج',
    tabUmrahBtn: 'برامج رحلات العمرة',
    tabHajjBtn: 'رحلات الحج 1447هـ',
    religiousHeroTitleUmrah: 'رحلات العمرة شهر نوفمبر وديسمبر 10 ايام و11 يوم',
    religiousHeroTitleHajj: 'رحلات الحج السياحي الفاخر والاقتصادي 1447هـ / 2026م',
    religiousHeroDescUmrah: 'تيسير كامل لضيوف الرحمن، برامج موثقة ومعتمدة مع إشراف ديني وطبي كامل وإقامة ممتازة بأرقى فنادق مكة المكرمة والمدينة المنورة.',
    religiousHeroDescHajj: 'تيسير كامل لحجاج بيت الله الحرام، برامج حج سياحي معتمدة من وزارة السياحة المصرية وغرفة الشركات (5 نجوم طيران، واقتصادي طيران، وحج بري فاخر) مع مخيمات المشاعر منى وعرفات المطورة المكيفة وقطار المشاعر.',
    hotelsAndPricing: 'الفنادق و الأسعار',
    hotelsAndPricingHajj: 'الفنادق والأسعار لموسم الحج 1447هـ',
    hotelsPricingSubtitle: 'استعرض باقات الرحلات المتاحة وأسعار الغرف الثنائية والثلاثية والرباعية',
    roomPricingDistribution: 'توزيع الأسعار للفرد حسب نوع الغرفة:',
    roomDouble: 'غرفة ثنائية',
    roomTriple: 'غرفة ثلاثية',
    roomQuad: 'غرفة رباعية',
    bestValue: 'الأوفر',
    perPersonCur: 'ج.م / فرد',
    makkahHotelLabel: 'فندق مكة المكرمة:',
    madinahHotelLabel: 'فندق المدينة المنورة:',
    mashairCampsLabel: 'مخيمات المشاعر المقدسة:',
    packageInclusions: 'مشتملات البرنامج:',
    selectPackageBookNow: 'اختيار هذا البرنامج وحجز الآن',
    bookUmrahNow: 'احجز عمرتك الان',
    bookHajjNow: 'احجز رحلة الحج الآن',
    religiousFormSubtitle: 'سجل بياناتك وسيتم التواصل معك مباشرة لتأكيد حجز المقاعد وإصدار التأشيرة',
    roomTypeSelector: 'نوع وتوزيع الغرفة',
    adultsCountLabel: 'عدد الأفراد (بالغين)',
    childrenCountLabel: 'الأطفال (2-11 سنة)',
    infantsCountLabel: 'الرضع (أقل من سنتين)',
    notesOrRequests: 'ملاحظات أو رغبات خاصة',
    estimatedTotal: 'المبلغ الإجمالي التقديري:',
    confirmReligiousBooking: 'تأكيد طلب حجز الرحلة الآن',
    packageDuration: 'المدة:',
    makkahHotel: 'فندق مكة:',
    madinahHotel: 'فندق المدينة:',
    distanceMeters: 'متر من الحرم',
    bookReligiousBtn: 'احجز هذا البرنامج',

    // Flights Page
    flightsHeading: 'خدمات الطيران والتأشيرات الدولية',
    flightsSubheading: 'حجز تذاكر طيران على جميع الخطوط الجوية العالمية، واستخراج تأشيرات السفر بأعلى سرعة ونسبة قبول',
    tabFlights: '✈️ حجز تذاكر الطيران',
    tabVisas: '🛂 استخراج وتسهيل التأشيرات',
    flightFrom: 'محطة الإقلاع (من)',
    flightTo: 'محطة الوصول (إلى)',
    flightDepartDate: 'تاريخ السفر',
    flightReturnDate: 'تاريخ العودة',
    flightPassengers: 'عدد المسافرين',
    flightCabinClass: 'درجة السفر (سياحية / رجال أعمال)',
    searchFlights: 'طلب حجز وإيجاد أفضل سعر',
    visaDestination: 'الدولة المراد السفر إليها',
    visaType: 'نوع التأشيرة (سياحة / عمل / دراسة)',
    applicantName: 'اسم المتقدم',
    applicantPhone: 'رقم هاتف المتقدم',
    applyVisa: 'إرسال طلب التأشيرة للمراجعة',

    // Admin Dashboard
    adminTitle: 'لوحة إدارة النظام - Joura Travel',
    adminSubtitle: 'متابعة الحجوزات والرحلات والعملاء',
    tabTripsAdmin: 'إدارة الرحلات',
    tabBookingsAdmin: 'طلبات الحجز',
    tabVideosAdmin: 'إدارة الفيديوهات',
    tabReviewsAdmin: 'إدارة التقييمات',
    addNewTrip: 'إضافة رحلة جديدة',
    filterAll: 'الكل',

    // Chat AI Widget
    chatWidgetTitle: 'مساعد جورا الذكي ✈️',
    chatWidgetSubtitle: 'أنا هنا لمساعدتك في اختيار أفضل رحلة والإجابة عن استفساراتك',
    chatInputPlaceholder: 'اسألني عن أي رحلة، أسعار، أو برامج...',
    chatSendBtn: 'إرسال',

    // WhatsApp Popup Widget
    whatsappPopupTitle: 'دردش معنا على واتساب',
    whatsappPopupSubtitle: 'متواجدون على مدار 24 ساعة للرد على استفساراتكم وحجز الرحلات فورياً',
    whatsappStartBtn: 'بدء المحادثة الآن',

    // Footer
    footerAboutTitle: 'عن جورا ترافيل',
    footerAboutDesc: 'وكالتك السياحية الموثوقة لجميع رحلات السياحة الداخلية، الخارجية، الدينية، وتذاكر الطيران بأعلى جودة وأفضل الأسعار.',
    footerQuickLinks: 'روابط سريعة',
    footerContact: 'تواصل معنا',
    footerAddress: 'القاهرة، جمهورية مصر العربية',
    footerRights: 'جميع الحقوق محفوظة © 2026 جورا ترافيل (Joura Travel)'
  },
  en: {
    // Top Bar
    topAnnouncement: 'Best Tour & Travel Deals with Joura Travel',
    customerSupport: 'Customer Service & Booking:',
    whatsappSupport: 'WhatsApp Support:',
    
    // Navbar
    brandName: 'Joura',
    brandSuffix: 'Travel',
    brandTagline: 'Travel with Intention',
    home: 'Home',
    domestic: 'Domestic Tourism',
    religious: 'Religious Tourism',
    outbound: 'International Tours',
    flights: 'Flights & Visas',
    videos: 'Videos',
    adminPanel: 'Admin Panel',
    myBookings: 'My Bookings',
    login: 'Log In',
    register: 'Sign Up',
    logout: 'Log Out',
    systemAdmin: 'System Admin',
    traveler: 'Traveler',
    langToggle: 'العربية',
    langCode: 'AR',

    // Domestic Dropdown
    sharm: 'Sharm El Sheikh Trips',
    sharmDesc: 'Top offers in Naama Bay & Nabq luxury resorts',
    hurghada: 'Hurghada & El Gouna Trips',
    hurghadaDesc: 'Best beachfront resorts and water sports',
    dahab: 'Dahab & Nuweiba Trips',
    dahabDesc: 'Blue Hole adventures, canyons & Bedouin camping',
    luxorAswan: 'Luxor & Aswan Nile Cruise',
    luxorAswanDesc: 'Luxury Nile cruises discovering ancient Egypt',
    siwa: 'Siwa Oasis Trips',
    siwaDesc: 'Desert safari, salt lakes & eco-lodges',
    alex: 'Alexandria & North Coast',
    alexDesc: 'Mediterranean breeze and Montaza royal palaces',
    marsaAlam: 'Marsa Alam Trips',
    marsaAlamDesc: 'Pristine diving spots and untouched coral reefs',
    ainSokhna: 'Ain Sokhna Day-Use',
    ainSokhnaDesc: 'Quick and relaxing weekend beach getaways',

    // Religious Dropdown
    umrah: 'Umrah Trips (Air & Land)',
    umrahDesc: 'Year-round Umrah packages (Economy, Deluxe, VIP)',
    hajj: 'Hajj Packages & Holy Sites',
    hajjDesc: 'Comprehensive Hajj programs with premium services',

    // Hero Section
    heroBadge: 'Leading Travel & Tourism Agency in Egypt & Middle East',
    heroTitle1: 'Discover The World',
    heroTitle2: '& Design Your Dream Trip',
    heroDesc: 'Joura Travel is your premier partner for domestic, international, and religious tourism, flights, and hotels with unmatched luxury.',
    searchPlaceholder: 'Search destinations, hotels, adventures...',
    allDestinations: 'All Destinations',
    allCategories: 'All Categories',
    searchButton: 'Find Your Trip',
    statTrips: 'Curated Trips',
    statTravelers: 'Happy Travelers',
    statRating: 'Customer Rating',

    // Features Section
    whyChooseTitle: 'Why Choose Joura Travel?',
    feature1Title: 'Best Competitive Rates',
    feature1Desc: 'Guaranteed best value for money with exclusive offers and year-round discounts.',
    feature2Title: '24/7 Dedicated Support',
    feature2Desc: 'Expert team guiding you from initial planning until your safe return.',
    feature3Title: 'Safety & Premium Quality',
    feature3Desc: 'Fully organized tour programs with certified partners and handpicked hotels.',
    feature4Title: 'Instant Confirmation',
    feature4Desc: 'Seamless, quick booking procedures with multiple secure payment methods.',

    // Destinations Section
    destBadge: 'EXPLORE DESTINATIONS',
    destTitle: 'Top Cities & Destinations',
    destSubtitle: 'Choose your dream destination and browse all packages with all-inclusive rates',
    egypt: 'Egypt',

    // Trips Listing
    availableTrips: 'Available Trips for Booking',
    availableTripsDesc: 'Choose your next destination and experience an unforgettable journey',
    sortBy: 'Sort by:',
    newestFirst: 'Newest First',
    priceLowHigh: 'Price: Low to High',
    priceHighLow: 'Price: High to Low',
    noTrips: 'No trips match your current search criteria.',
    resetFilters: 'Reset Filters',
    perPerson: 'per person',
    nights: 'nights',
    days: 'days',
    bookNow: 'Book Now',
    tripDetails: 'Details',
    egp: 'EGP',
    remainingSeats: 'seats remaining',
    featuredBadge: 'Featured ⭐',

    // Entertainment Videos Section
    videosBadge: 'Live Entertainment & Travel Reels 🎥',
    videosTitle1: 'Experience Adventure & Thrill With',
    videosSubtitle: 'Watch authentic footage from our yacht cruises, desert quad safaris, Blue Hole dives, and joyful memories shared by travelers',
    videosPageBtn: 'Facebook Reels',
    videosReelsBtn: 'Instagram Reels',
    videosAddBtn: 'Add Video',
    videosTabAll: 'All Videos ✨',
    videosTabFeatured: 'Official Intro ✈️',
    videosTabMarine: 'Yachts & Diving ⛵',
    videosTabSafari: 'Desert Quad Safari 🚙',
    videosTabFamily: 'Family & Aqua Park 🐬',
    videosTabNile: 'Nile Cruise Evenings 🚢',
    videosCtaTitle: 'Want Professional Photography On Your Next Trip?',
    videosCtaSubtitle: 'Our team captures your best vacation moments in 4K resolution and delivers them to you complimentary',
    videosCtaBtn: 'Book Your Trip & Capture Memories',

    // Reviews Section
    reviewsBadge: '100% Verified Authentic Traveler Reviews',
    reviewsTitle: 'What Our Travelers Say',
    reviewsSubtitle: 'Real reviews and ratings documented directly from the official Joura Travel Facebook page',
    reviewsFacebookNotice: 'Follow Daily Traveler Stories On Facebook',
    reviewsFacebookDesc: 'Trusted by over 15,000 happy travelers who booked with Joura Travel and shared their unforgettable experiences.',
    reviewsFacebookBtn: 'Browse Facebook Page & Reviews',
    verifiedRating: 'Verified Review',

    // Outbound Section
    outboundTitle: 'International & World Tours (Outbound)',
    outboundDesc: 'Explore breathtaking world destinations (Turkey, Dubai, Georgia, Thailand, Europe) with premium flight & hotel packages.',
    contactForOutbound: 'Contact Us to Book International Tour via WhatsApp',

    // Auth Modal
    loginTitle: 'Welcome back to Joura Travel',
    loginSubtitle: 'Log in to track your trips and reservations',
    registerTitle: 'Join the Joura Travel Family',
    registerSubtitle: 'Create your account and unlock exclusive travel discounts',
    emailLabel: 'Email Address',
    passwordLabel: 'Password',
    fullNameLabel: 'Full Name',
    phoneLabel: 'Phone Number',
    loginBtn: 'Log In',
    registerBtn: 'Create Account',
    noAccount: "Don't have an account yet?",
    haveAccount: 'Already have an account?',
    createAccountLink: 'Create New Account',
    loginLink: 'Log In Now',
    authError: 'Login failed, please check your credentials',

    // Booking & Details Modal
    modalBookingSummary: 'Booking Summary & Seat Reservation',
    modalTravelersCount: 'Number of Travelers',
    modalCouponLabel: 'Discount Coupon',
    modalCouponPlaceholder: 'Enter promo code (e.g. JOURA10)',
    modalApplyCoupon: 'Apply Discount',
    modalTotalPrice: 'Total Amount',
    modalSpecialRequests: 'Any special requests or notes?',
    modalConfirmBooking: 'Confirm Booking Now',
    modalWhatsappBooking: 'Or Book Directly via WhatsApp',
    modalProgramOverview: 'Program Overview',
    modalIncluded: 'Included',
    modalNotIncluded: 'Not Included',
    modalDayByDay: 'Day-by-Day Itinerary',
    modalSeatsLeft: 'seats remaining',

    // My Bookings Modal
    myBookingsTitle: 'My Bookings History',
    myBookingsEmpty: 'You have no bookings yet',
    myBookingsEmptyDesc: 'Explore Joura Travel packages and book your next dream vacation!',
    bookingConfirmed: 'Confirmed',
    bookingPending: 'Pending',
    bookingCancelled: 'Cancelled',
    bookingTripName: 'Trip Name',
    bookingDate: 'Trip Date',
    bookingGuests: 'Travelers',
    bookingPrice: 'Total Price',
    bookingStatus: 'Status',

    // Domestic Page
    domesticHeading: 'Domestic Tourism & Egypt Holidays',
    domesticSubheading: 'Enjoy exclusive luxury deals on Red Sea resorts, South Sinai, Nile cruises, and historical wonders',
    seasonAll: 'All Trips',
    seasonSummer: 'Summer & Beach Holidays ☀️',
    seasonWinter: 'Winter & Nile Warmth ❄️',
    seasonEid: 'Holiday & Eid Getaways 🌙',

    // Religious Page
    religiousHeading: 'Religious Tourism (Umrah & Hajj)',
    religiousSubheading: 'Comprehensive Umrah and Hajj packages providing sacred hospitality and 24/7 dedicated assistance',
    tabUmrah: '🕋 Umrah Packages',
    tabHajj: '🕌 Hajj Programs',
    tabUmrahBtn: 'Umrah Packages',
    tabHajjBtn: 'Hajj Packages 1447 AH',
    religiousHeroTitleUmrah: 'Umrah Trips - November & December (10 & 11 Days)',
    religiousHeroTitleHajj: 'Luxury & Economy Hajj Packages 1447 AH / 2026 AD',
    religiousHeroDescUmrah: 'Complete assistance for the guests of the Most Merciful with certified religious programs and 5-star hospitality in Makkah & Madinah.',
    religiousHeroDescHajj: 'Certified pilgrimage programs under the Egyptian Ministry of Tourism with upgraded air-conditioned Mina & Arafat camps and holy sites train.',
    hotelsAndPricing: 'Hotels & Package Pricing',
    hotelsAndPricingHajj: 'Hotels & Pricing for Hajj 1447 AH',
    hotelsPricingSubtitle: 'Browse available packages and rates for Double, Triple, and Quad rooms',
    roomPricingDistribution: 'Per-person rate by room type:',
    roomDouble: 'Double Room',
    roomTriple: 'Triple Room',
    roomQuad: 'Quad Room',
    bestValue: 'Best Value',
    perPersonCur: 'EGP / person',
    makkahHotelLabel: 'Makkah Hotel:',
    madinahHotelLabel: 'Madinah Hotel:',
    mashairCampsLabel: 'Holy Sites Camps (Mina & Arafat):',
    packageInclusions: 'Package Inclusions:',
    selectPackageBookNow: 'Select This Package & Book Now',
    bookUmrahNow: 'Book Your Umrah Now',
    bookHajjNow: 'Book Your Hajj Now',
    religiousFormSubtitle: 'Submit your details and our team will contact you directly to confirm seats and visa processing',
    roomTypeSelector: 'Room Type & Distribution',
    adultsCountLabel: 'Number of Adults',
    childrenCountLabel: 'Children (2-11 yrs)',
    infantsCountLabel: 'Infants (< 2 yrs)',
    notesOrRequests: 'Special Requests or Notes',
    estimatedTotal: 'Estimated Total Price:',
    confirmReligiousBooking: 'Confirm Pilgrimage Reservation Now',
    packageDuration: 'Duration:',
    makkahHotel: 'Makkah Hotel:',
    madinahHotel: 'Madinah Hotel:',
    distanceMeters: 'meters from Haram',
    bookReligiousBtn: 'Book This Program',

    // Flights Page
    flightsHeading: 'International Flights & Visa Services',
    flightsSubheading: 'Book worldwide airline tickets on premier carriers, and obtain tourist/business visas with high approval rates',
    tabFlights: '✈️ Airline Ticket Booking',
    tabVisas: '🛂 Visa Processing & Issuance',
    flightFrom: 'Departure Airport (From)',
    flightTo: 'Arrival Destination (To)',
    flightDepartDate: 'Departure Date',
    flightReturnDate: 'Return Date',
    flightPassengers: 'Passengers',
    flightCabinClass: 'Cabin Class (Economy / Business)',
    searchFlights: 'Request Booking & Best Rate',
    visaDestination: 'Destination Country',
    visaType: 'Visa Type (Tourist / Business / Student)',
    applicantName: 'Applicant Full Name',
    applicantPhone: 'Applicant Phone Number',
    applyVisa: 'Submit Visa Application for Review',

    // Admin Dashboard
    adminTitle: 'Admin Management Panel - Joura Travel',
    adminSubtitle: 'Monitor reservations, trips, and customers',
    tabTripsAdmin: 'Manage Trips',
    tabBookingsAdmin: 'Booking Requests',
    tabVideosAdmin: 'Manage Videos',
    tabReviewsAdmin: 'Manage Reviews',
    addNewTrip: 'Add New Trip',
    filterAll: 'All',

    // Chat AI Widget
    chatWidgetTitle: 'Joura AI Travel Assistant ✈️',
    chatWidgetSubtitle: 'I am here to help you find the best vacation and answer your queries',
    chatInputPlaceholder: 'Ask me about any trip, hotel, or flight...',
    chatSendBtn: 'Send',

    // WhatsApp Popup Widget
    whatsappPopupTitle: 'Chat with Us on WhatsApp',
    whatsappPopupSubtitle: 'Available 24/7 for instant inquiries and reservations',
    whatsappStartBtn: 'Start Chat Now',

    // Footer
    footerAboutTitle: 'About Joura Travel',
    footerAboutDesc: 'Your trusted travel agency for domestic, outbound, religious tourism, and airline tickets with top quality and competitive prices.',
    footerQuickLinks: 'Quick Links',
    footerContact: 'Contact Us',
    footerAddress: 'Cairo, Arab Republic of Egypt',
    footerRights: 'All Rights Reserved © 2026 Joura Travel'
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    return localStorage.getItem('joura_language') || 'ar';
  });

  const setLang = (newLang) => {
    setLangState(newLang);
    localStorage.setItem('joura_language', newLang);
  };

  const toggleLanguage = () => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const t = (key) => {
    return translations[lang]?.[key] || translations['ar']?.[key] || key;
  };

  const translateDestName = (arabicName) => {
    if (lang === 'ar') return arabicName;
    return destinationMap[arabicName] || arabicName;
  };

  const translateCategoryName = (arabicCat) => {
    if (lang === 'ar') return arabicCat;
    return categoryMap[arabicCat] || arabicCat;
  };

  const translateTripTitle = (title) => {
    if (lang === 'ar' || !title) return title;
    return tripTitleMap[title] || title;
  };

  const isRtl = lang === 'ar';

  return (
    <LanguageContext.Provider value={{ 
      lang, 
      setLang, 
      toggleLanguage, 
      t, 
      translateDestName,
      translateCategoryName,
      translateTripTitle,
      isRtl 
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
