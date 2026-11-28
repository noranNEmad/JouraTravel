import React, { createContext, useContext, useState, useEffect } from 'react';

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

    // Trips Listing
    availableTrips: 'الرحلات المتاحة',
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

    // Outbound Section
    outboundTitle: 'السياحة الخارجية والعالمية',
    outboundDesc: 'استكشف أروع الوجهات السياحية العالمية (تركيا، دبي، جورجيا، تايلاند، وأوروبا) بأقوى باقات الطيران والإقامة.',
    contactForOutbound: 'تواصل لحجز رحلتك الخارجية',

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
    modalBookingSummary: 'ملخص الحجز',
    modalTravelersCount: 'عدد الأفراد / المسافرين',
    modalCouponLabel: 'كوبون الخصم',
    modalCouponPlaceholder: 'أدخل الكود (مثال: JOURA10)',
    modalApplyCoupon: 'تطبيق',
    modalTotalPrice: 'المبلغ الإجمالي',
    modalSpecialRequests: 'أي ملاحظات أو طلبات خاصة؟',
    modalConfirmBooking: 'تأكيد الحجز الآن',
    modalWhatsappBooking: 'أو احجز مباشرة عبر الواتساب',

    // My Bookings Modal
    myBookingsTitle: 'سجل حجوزاتي',
    myBookingsEmpty: 'لم تقم بحجز أي رحلات بعد',
    myBookingsEmptyDesc: 'تصفح رحلات جورا ترافيل واحجز رحلتك القادمة الآن!',
    bookingConfirmed: 'مؤكد',
    bookingPending: 'قيد المراجعة',
    bookingCancelled: 'ملغي',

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

    // Trips Listing
    availableTrips: 'Available Trips',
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

    // Outbound Section
    outboundTitle: 'International & World Tours',
    outboundDesc: 'Explore breathtaking world destinations (Turkey, Dubai, Georgia, Thailand, Europe) with premium flight & hotel packages.',
    contactForOutbound: 'Contact Us to Book International Tour',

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
    modalBookingSummary: 'Booking Summary',
    modalTravelersCount: 'Number of Travelers',
    modalCouponLabel: 'Discount Coupon',
    modalCouponPlaceholder: 'Enter promo code (e.g. JOURA10)',
    modalApplyCoupon: 'Apply',
    modalTotalPrice: 'Total Amount',
    modalSpecialRequests: 'Any special requests or notes?',
    modalConfirmBooking: 'Confirm Booking Now',
    modalWhatsappBooking: 'Or Book Directly via WhatsApp',

    // My Bookings Modal
    myBookingsTitle: 'My Bookings History',
    myBookingsEmpty: 'You have no bookings yet',
    myBookingsEmptyDesc: 'Explore Joura Travel packages and book your next dream vacation!',
    bookingConfirmed: 'Confirmed',
    bookingPending: 'Pending',
    bookingCancelled: 'Cancelled',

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

  const isRtl = lang === 'ar';

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t, isRtl }}>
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
