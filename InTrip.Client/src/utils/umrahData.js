// Umrah and Hajj Data helper for managing packages across Client & Admin

const STORAGE_KEY_UMRAH = 'intrip_umrah_packages';
const STORAGE_KEY_HAJJ = 'intrip_hajj_packages';

export const DEFAULT_UMRAH_PACKAGES = [
  {
    id: 'umrah-1',
    title: 'عمرة منتصف رجب - رحلة إلى مكة والمدينة (10 أيام و 11 يوم)',
    season: 'شهر رجب المبارك',
    durationDays: 10,
    durationNights: 9,
    durationText: '10 أيام و 11 يوم',
    makkahHotel: 'فندق 5 نجوم ساحة الحرم المكي (شامل بوفيه الإفطار)',
    makkahDistance: 'مباشر على ساحة الحرم',
    madinahHotel: 'فندق 4 نجوم المنطقة المركزية الشمالية (روف المدينة)',
    madinahDistance: 'خطوات من المسجد النبوي الشريف',
    airline: 'مصر للطيران (طيران مباشر القاهرة / جدة - المدينة / القاهرة)',
    prices: {
      double: 42500, // ثنائي
      triple: 37000, // ثلاثي
      quad: 33500    // رباعي
    },
    features: [
      'تأشيرة العمرة والباركود وتأمين طبي شامل',
      'تذاكر الطيران المباشر ذهاب وعودة',
      'انتقالات داخلية بأحدث الأتوبيسات السياحية VIP',
      'مزارات مكة المكرمة والمدينة المنورة كاملة',
      'مشرف ديني وإداري مرافق طوال الرحلة',
      'شنطة هدايا وكتيب الأدعية ومظلة المعتمر'
    ],
    posterUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80',
    badge: 'الأكثر طلباً'
  },
  {
    id: 'umrah-2',
    title: 'عمرة رجبية و رأس السنة - شعبان (10 أيام / 9 ليالي)',
    season: 'رجب وشعبان والمولد',
    durationDays: 10,
    durationNights: 9,
    durationText: '10 أيام / 9 ليالي',
    makkahHotel: 'فندق أبراج الصفوة / رويال دار الإيمان',
    makkahDistance: 'صف أول إطلالة مباشرة على الكعبة المشرفة',
    madinahHotel: 'فندق دار التقوى / موفنبيك المدينة',
    madinahDistance: 'المنطقة المركزية الجنوبية',
    airline: 'الخطوط الجوية السعودية (طيران مباشر)',
    prices: {
      double: 45000,
      triple: 39500,
      quad: 35500
    },
    features: [
      'إقامة VIP فاخرة 5 نجوم شاملة بوفيه الإفطار',
      'تأشيرة العمرة والباركود وتأمين شامل',
      'استقبال وتوديع VIP في المطارات',
      'جولات مزارات جبل النور، غار ثور، ومسجد قباء',
      'مشرف ديني معتمد من الأوقاف للإرشاد والفتوى'
    ],
    posterUrl: 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=800&q=80',
    badge: 'فاخر 5 نجوم VIP'
  },
  {
    id: 'umrah-3',
    title: 'رحلات العمرة الاقتصادية والـ 4 نجوم (15 يوم / 14 ليلة)',
    season: 'البرنامج الاقتصادي الموفر',
    durationDays: 15,
    durationNights: 14,
    durationText: '15 يوم / 14 ليلة',
    makkahHotel: 'فندق 4 نجوم شارع إبراهيم الخليل',
    makkahDistance: 'باصات توصيل VIP خاصة للحرم على مدار 24 ساعة',
    madinahHotel: 'فندق 4 نجوم المنطقة المركزية الغربية',
    madinahDistance: 'مسافة 350 متر عن الحرم النبوي',
    airline: 'طيران مباشر مجدول',
    prices: {
      double: 36000,
      triple: 31500,
      quad: 28000
    },
    features: [
      'أفضل سعر اقتصادي مع ضمان جودة الخدمة',
      'تأشيرة العمرة وباركود بوابة العمرة المصرية',
      'تذاكر الطيران والانتقالات المكيفة',
      'زيارة معالم مكة المكرمة وجبل أحد ومسجد قباء',
      'إشراف كامل من مشرفي منصة إن تريب'
    ],
    posterUrl: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80',
    badge: 'اقتصادي موفر'
  },
  {
    id: 'umrah-4',
    title: 'عمرة شهر رمضان المبارك وختم القرآن (14 يوماً)',
    season: 'شهر رمضان المعظم',
    durationDays: 14,
    durationNights: 13,
    durationText: '14 يوم / 13 ليلة',
    makkahHotel: 'فندق سويس أوتيل مكة / هيلتون المؤتمرات',
    makkahDistance: 'مباشر على ساحة الحرم المكي الشريف',
    madinahHotel: 'فندق شذا المدينة / ميلينيوم العقيق',
    madinahDistance: 'صف أول أمام الحرم النبوي',
    airline: 'مصر للطيران (رحلات مباشرة مجدولة)',
    prices: {
      double: 54000,
      triple: 48000,
      quad: 42000
    },
    features: [
      'حضور صلاة التراويح والتهجد بالمسجد الحرام',
      'بوفيه إفطار وسحور فاخر يومياً',
      'تأشيرة العمرة وتأمين طبي ورعاية 24 ساعة',
      'انتقالات الحرمين بقطار الحرمين السريع VIP',
      'إشراف ديني ومرافقة علمية طوال الأيام'
    ],
    posterUrl: 'https://images.unsplash.com/photo-1590076215667-875d4ef2d7ee?auto=format&fit=crop&w=800&q=80',
    badge: 'موسم رمضان VIP'
  }
];

export const DEFAULT_HAJJ_PACKAGES = [
  {
    id: 'hajj-1',
    title: 'الحج السياحي 5 نجوم VIP (طيران مباشر صالات الحجاج)',
    season: 'موسم الحج 1447هـ / 2026م',
    durationDays: 14,
    durationNights: 13,
    durationText: '14 يوم / 13 ليلة',
    makkahHotel: 'فندق أبراج الساعة فيرمونت مكة / سويس أوتيل',
    makkahDistance: 'مباشر على ساحة الحرم المكي الشريف',
    madinahHotel: 'فندق دار التقوى / موفنبيك المدينة المنورة',
    madinahDistance: 'صف أول أمام باب السلام بالمسجد النبوي',
    mashairDetails: 'مخيمات مجر الكبش VIP المكيفة بمنى وعرفات مع بوفيه مفتوح 24 ساعة',
    airline: 'مصر للطيران (صالات الحجاج VIP - طيران مباشر)',
    prices: {
      double: 345000,
      triple: 295000,
      quad: 260000
    },
    features: [
      'تأشيرة الحج الرسمية وتأمين طبي شامل',
      'إقامة 5 نجوم فاخرة مع بوفيه إفطار وعشاء فاخر',
      'مخيمات منى وعرفات الألمانية المطورة والمكيفة VIP',
      'قطار المشاعر السريع لنقل الحجاج بين منى وعرفات ومزدلفة',
      'طاقم أطباء ووعاظ معتمدون من الأزهر لمرافقة الحجاج',
      'وجبات وبوفيهات مفتوحة ومشروبات على مدار 24 ساعة بالمشاعر'
    ],
    posterUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80',
    badge: 'حج سياحي فاخر 5 نجوم'
  },
  {
    id: 'hajj-2',
    title: 'برنامج الحج الاقتصادي طيران (تحسين 4 و 5 نجوم)',
    season: 'موسم الحج الاقتصادي المعتمد',
    durationDays: 18,
    durationNights: 17,
    durationText: '18 يوم / 17 ليلة',
    makkahHotel: 'فندق 4 نجوم شارع إبراهيم الخليل وباصات خاصة للحرم',
    makkahDistance: 'باصات ترددية خاصة للحرم على مدار 24 ساعة',
    madinahHotel: 'فندق 4 نجوم المنطقة المركزية الشمالية',
    madinahDistance: 'مسافة 250 متر عن ساحات الحرم النبوي',
    mashairDetails: 'مخيمات منى وعرفات المطورة والمكيفة مع وجبات جافة وساخنة',
    airline: 'طيران مباشر (مصر للطيران أو الخطوط السعودية)',
    prices: {
      double: 225000,
      triple: 195000,
      quad: 175000
    },
    features: [
      'تأشيرة حج رسمية صادرة من وزارة السياحة المصرية',
      'تذاكر الطيران ذهاب وعودة مع صالات الحجاج',
      'إقامة فندقية مريحة بمكة المكرمة والمدينة المنورة',
      'مخيمات منى وعرفات المطورة المكيفة ووجبات كاملة',
      'مرشد ديني وإداري معتمد لتيسير أداء المناسك',
      'هدايا الحجاج وكتيبات الإرشاد وماء زمزم'
    ],
    posterUrl: 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=800&q=80',
    badge: 'حج طيران اقتصادي'
  },
  {
    id: 'hajj-3',
    title: 'برنامج الحج البري الفاخر (أتوبيسات مرسيدس VIP)',
    season: 'حج بري متميز معتمد',
    durationDays: 22,
    durationNights: 21,
    durationText: '22 يوم / 21 ليلة',
    makkahHotel: 'فندق سياحي مميز بمكة المكرمة (شامل باصات الحرم)',
    makkahDistance: 'باصات مخصصة للفوج طوال الصلوات',
    madinahHotel: 'فندق سياحي المنطقة المركزية بالمدينة المنورة',
    madinahDistance: 'خطوات مشي للمسجد النبوي الشريف',
    mashairDetails: 'مخيمات منى وعرفات المجهزة والمكيفة بالكامل',
    airline: 'أتوبيسات مرسيدس 600 VIP حديثة ومكيفة ومجهزة بشاشات وحمام',
    prices: {
      double: 185000,
      triple: 160000,
      quad: 140000
    },
    features: [
      'أفضل أسعار الحج الرسمي المعتمد من الدولة',
      'انتقالات بأحدث الأتوبيسات السياحية مع سائقين مدربين',
      'إقامة فندقية شاملة الوجبات في مكة والمدينة',
      'خيام المشاعر المطورة مع كافة الخدمات المعيشية',
      'إشراف طبي وإداري وديني مستمر طوال الرحلة'
    ],
    posterUrl: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80',
    badge: 'حج بري فاخر'
  },
  {
    id: 'hajj-4',
    title: 'برنامج الحج السريع المميز (9 أيام فقط - رجال أعمال VIP)',
    season: 'حج سريع VIP لرجال الأعمال',
    durationDays: 9,
    durationNights: 8,
    durationText: '9 أيام / 8 ليالي',
    makkahHotel: 'فندق سويس أوتيل المقام / رافلز مكة قصر',
    makkahDistance: 'إطلالة كعبة مباشرة وأسانسير لساحة الحرم',
    madinahHotel: 'فندق المدينة هيلتون / دار الإيمان إنتركونتيننتال',
    madinahDistance: 'مباشر على بلاط المسجد النبوي',
    mashairDetails: 'مخيمات كبار الزوار بمنى وعرفات مع خدمات 7 نجوم خاصة',
    airline: 'طيران خاص / درجة أولى ورجال أعمال الخطوط السعودية',
    prices: {
      double: 385000,
      triple: 340000,
      quad: 310000
    },
    features: [
      'البرنامج المثالي لمن لا يمتلك وقتاً طويلاً (فترة المناسك فقط)',
      'انتقالات خاصة بسيارات VIP وقطار المشاعر السريع',
      'إقامة في أفخم فنادق الحرمين الشريفين',
      'خدمة كونسيرج ومساعد خاص بالمشاعر المقدسة',
      'كافة الوجبات بوفيه مفتوح مع طهاة عالميين'
    ],
    posterUrl: 'https://images.unsplash.com/photo-1590076215667-875d4ef2d7ee?auto=format&fit=crop&w=800&q=80',
    badge: 'حج سريع رجال أعمال'
  }
];

export function getUmrahPackages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_UMRAH);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_UMRAH, JSON.stringify(DEFAULT_UMRAH_PACKAGES));
      return DEFAULT_UMRAH_PACKAGES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      if (parsed.length === 3 && !parsed.some(p => p.id === 'umrah-4')) {
        const merged = [...parsed, DEFAULT_UMRAH_PACKAGES[3]];
        localStorage.setItem(STORAGE_KEY_UMRAH, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    }
    return DEFAULT_UMRAH_PACKAGES;
  } catch (e) {
    return DEFAULT_UMRAH_PACKAGES;
  }
}

export function saveUmrahPackages(packages) {
  try {
    localStorage.setItem(STORAGE_KEY_UMRAH, JSON.stringify(packages));
    window.dispatchEvent(new Event('umrahPackagesUpdated'));
  } catch (e) {
    console.error('Failed to save umrah packages', e);
  }
}

export function getHajjPackages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_HAJJ);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_HAJJ, JSON.stringify(DEFAULT_HAJJ_PACKAGES));
      return DEFAULT_HAJJ_PACKAGES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_HAJJ_PACKAGES;
  } catch (e) {
    return DEFAULT_HAJJ_PACKAGES;
  }
}

export function saveHajjPackages(packages) {
  try {
    localStorage.setItem(STORAGE_KEY_HAJJ, JSON.stringify(packages));
    window.dispatchEvent(new Event('hajjPackagesUpdated'));
  } catch (e) {
    console.error('Failed to save hajj packages', e);
  }
}
