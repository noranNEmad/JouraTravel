import React, { useState, useEffect } from 'react';
import { 
  X, Clock, MapPin, CheckCircle, XCircle, Calendar, Users, 
  Phone, Mail, User, ShieldAlert, Building2, Tag, Heart, 
  FileCheck, Sparkles, Check, Info, ChevronUp, ChevronDown, Play,
  ExternalLink, CheckCircle2
} from 'lucide-react';
import { bookingsApi } from '../api';
import { sendTelegramNotification } from '../utils/telegramNotification';
import { useLanguage } from '../context/LanguageContext';

function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}

export default function TripDetailsModal({ trip, onClose, user, onBookingSuccess }) {
  const { isRtl, t, translateDestName } = useLanguage();
  const [peopleCount, setPeopleCount] = useState(1);
  const [customerName, setCustomerName] = useState(user ? user.fullName : '');
  const [customerEmail, setCustomerEmail] = useState(user ? user.email : '');
  const [customerPhone, setCustomerPhone] = useState('');
  
  // 1. Travel Date
  const defaultDate = trip?.startDate 
    ? new Date(trip.startDate).toISOString().split('T')[0] 
    : new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
  const [travelDate, setTravelDate] = useState(defaultDate);

  // 2. Parse Dynamic Hotels from Trip or Fallback Defaults
  let parsedHotels = [];
  try {
    parsedHotels = typeof trip?.hotels === 'string' ? JSON.parse(trip.hotels) : trip?.hotels || [];
  } catch (e) {
    parsedHotels = [];
  }

  const hotelOptions = parsedHotels.length > 0 ? parsedHotels : [
    {
      id: 'h1',
      name: `${trip?.destination?.name || 'المدينة'} - فندق 4 نجوم ديلوكس (شامل الإفطار)`,
      stars: 4,
      tag: 'الأكثر طلباً',
      priceDiff: 0,
      imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 'h2',
      name: `${trip?.destination?.name || 'المدينة'} - منتجع 5 نجوم شاطئي فاخر All-Inclusive`,
      stars: 5,
      tag: 'فاخر VIP',
      priceDiff: 650,
      imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 'h3',
      name: `${trip?.destination?.name || 'المدينة'} - كامب / فندق بوتيك تقليدي مميز`,
      stars: 3,
      tag: 'اقتصادي هادئ',
      priceDiff: -200,
      imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const [selectedHotel, setSelectedHotel] = useState(hotelOptions[0].name);
  const [hotelExtraPerPerson, setHotelExtraPerPerson] = useState(hotelOptions[0].priceDiff || 0);

  // 3. Couples & Marriage Proof
  const [isCouples, setIsCouples] = useState(false);
  const [marriageProofNote, setMarriageProofNote] = useState('');

  // 4. Coupon Code & Discounts
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // 5. Additional Details & Notes
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [notes, setNotes] = useState('');

  // 6. Itinerary Accordion State
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [isPlayingDayVideo, setIsPlayingDayVideo] = useState(false);

  useEffect(() => {
    setIsPlayingDayVideo(false);
  }, [activeDayIdx]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookingSuccessData, setBookingSuccessData] = useState(null);

  // Handle ESC key and lock body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!trip) return null;

  // Parse Itinerary
  let itinerary = [];
  try {
    itinerary = typeof trip.itinerary === 'string' ? JSON.parse(trip.itinerary) : trip.itinerary || [];
  } catch (e) {
    itinerary = [];
  }

  // Parse Inclusions & Exclusions
  let included = [];
  try {
    included = typeof trip.included === 'string' ? JSON.parse(trip.included) : trip.included || [];
  } catch (e) {
    included = [];
  }

  let excluded = [];
  try {
    excluded = typeof trip.excluded === 'string' ? JSON.parse(trip.excluded) : trip.excluded || [];
  } catch (e) {
    excluded = [];
  }

  // Price Calculation
  const basePricePerPerson = trip.price + hotelExtraPerPerson;
  const subtotal = basePricePerPerson * peopleCount;
  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const finalTotalPrice = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');

    const clean = couponCode.trim().toUpperCase();
    if (!clean) return;

    if (clean === 'JOURA10' || clean === 'INTRIP10') {
      const discount = Math.round(subtotal * 0.10);
      setAppliedCoupon({ code: clean, discount, label: 'خصم 10% خاص بجورا ترافيل (Joura Travel)' });
    } else if (clean === 'WELCOME' || clean === 'WELCOME2026') {
      const discount = 200;
      setAppliedCoupon({ code: clean, discount, label: 'خصم ترحيبي 200 ج.م' });
    } else if (clean === 'EID' || clean === 'SUMMER') {
      const discount = 300;
      setAppliedCoupon({ code: clean, discount, label: 'خصم موسمي 300 ج.م' });
    } else {
      setCouponError('قسيمة الخصم غير صالحة أو منتهية. جرب كود: JOURA10 أو WELCOME');
      setAppliedCoupon(null);
    }
  };

  const handleHotelSelect = (hotel) => {
    setSelectedHotel(hotel.name);
    setHotelExtraPerPerson(hotel.priceDiff || 0);
  };

  const buildWhatsAppMessage = (bookingRef) => {
    const cleanPhone = customerPhone.replace(/[^0-9]/g, '');
    const waClientLink = cleanPhone.startsWith('0') 
      ? `https://wa.me/2${cleanPhone}` 
      : `https://wa.me/${cleanPhone}`;

    return `🌟 *طلب حجز رحلة جديد - Joura Travel* ✈️
━━━━━━━━━━━━━━━━━━
📌 *بيانات الرحلة المطلوبة:*
• اسم الرحلة: ${trip.title}
• تاريخ السفر: ${travelDate || 'حسب المتاح'}
• عدد الأفراد: ${peopleCount} فرد
• الفندق المختار: ${selectedHotel || 'الفندق الأساسي'}
• حجز متزوجين / كابلز: ${isCouples ? `نعم ${marriageProofNote ? `(إثبات: ${marriageProofNote})` : ''}` : 'لا'}

👤 *بيانات العميل للتواصل المباشر:*
• الاسم بالكامل: ${customerName}
• رقم الهاتف: ${customerPhone}
• البريد الإلكتروني: ${customerEmail}
${additionalDetails ? `• طلبات خاصة أو ملاحظات: ${additionalDetails}\n` : ''}
💰 *الحساب والأسعار:*
• المبلغ الإجمالي النهائي: ${finalTotalPrice.toLocaleString()} ج.م
${appliedCoupon ? `• كود الخصم: ${appliedCoupon.code} (خصم ${discountAmount} ج.م)\n` : ''}${bookingRef ? `• كود الحجز: #${bookingRef}\n` : ''}━━━━━━━━━━━━━━━━━━
📲 *رابط مراسلة العميل مباشرة على واتساب:*
${waClientLink}

📞 *رابط الاتصال بالعميل:*
tel:${customerPhone}`;
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');

    if (!customerName || !customerEmail || !customerPhone) {
      setError('يرجى ملء جميع الحقول الإلزامية (الاسم، البريد الإلكتروني، ورقم الهاتف)');
      return;
    }

    if (isCouples && !marriageProofNote.trim()) {
      setError('يرجى كتابة رقم قسيمة الزواج أو تأكيد الإثبات في خانة الكابلز');
      return;
    }

    const adminWhatsAppNumber = '201025924914'; // +20 10 25924914 (01025924914)
    const bookingRef = 'JOU-' + Math.floor(100000 + Math.random() * 900000);
    const message = buildWhatsAppMessage(bookingRef);
    const waUrl = `https://api.whatsapp.com/send?phone=${adminWhatsAppNumber}&text=${encodeURIComponent(message)}`;

    // 1. OPEN WHATSAPP SYNCHRONOUSLY to prevent browser popup blockers from blocking it
    let waWindow = null;
    try {
      waWindow = window.open(waUrl, '_blank');
    } catch (err) {
      console.warn('Popup blocked, will use fallback', err);
    }

    if (!waWindow || waWindow.closed || typeof waWindow.closed === 'undefined') {
      // Fallback: If browser blocked popup, open via location directly
      window.location.href = waUrl;
    }

    setLoading(true);
    setBookingSuccessData({
      bookingRef,
      message,
      waUrl,
      customerName,
      customerPhone,
      selectedHotel,
      finalTotalPrice
    });

    // Send instant Telegram Bot alert directly to owner's phone
    sendTelegramNotification({
      tripTitle: trip.title,
      bookingRef,
      customerName,
      customerPhone,
      customerEmail,
      travelDate,
      peopleCount,
      selectedHotel,
      isCouples,
      additionalDetails,
      finalTotalPrice
    });

    try {
      const res = await bookingsApi.create({
        tripId: trip.id,
        customerName,
        customerEmail,
        customerPhone,
        numberOfPeople: peopleCount,
        travelDate: travelDate ? new Date(travelDate) : trip.startDate,
        selectedHotel,
        couponCode: appliedCoupon ? appliedCoupon.code : null,
        discountAmount,
        isCouples,
        marriageProofNote: isCouples ? marriageProofNote : null,
        additionalDetails,
        notes,
      });

      if (onBookingSuccess) {
        onBookingSuccess(res.data);
      }
    } catch (err) {
      console.error('API booking error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Active day photo to display on left side
  const activeDay = itinerary[activeDayIdx] || itinerary[0];
  const activeDayImage = activeDay?.imageUrl || trip.mainImageUrl || "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80";

  return (
    <div 
      onClick={onClose}
      className={`fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex justify-center items-start p-3 sm:p-6 ${isRtl ? 'text-right' : 'text-left'} font-['Cairo',sans-serif]`}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl relative my-6 sm:my-10 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Prominent High-Contrast Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={isRtl ? "إغلاق النافذة" : "Close"}
          className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} z-30 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-slate-800 hover:text-rose-600 shadow-xl border border-slate-200/80 flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 cursor-pointer`}
        >
          <X className="w-6 h-6 stroke-[2.5]" />
        </button>

        {/* Modal Banner */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={trip.mainImageUrl || "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80"}
            alt={trip.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          <div className={`absolute bottom-6 ${isRtl ? 'right-6 left-6 text-right' : 'left-6 right-6 text-left'} text-white`}>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-lg">
                {trip.destination ? translateDestName(trip.destination.name) : (isRtl ? 'وجهة مميزة' : 'Top Destination')}
              </span>
              <span className="bg-white/20 backdrop-blur-md text-xs px-3 py-1 rounded-lg flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> {trip.durationDays} {t('days')} / {trip.durationNights} {t('nights')}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">{trip.title}</h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Details Column (Right side in RTL) */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-lg font-black text-slate-900 mb-2">{isRtl ? 'عن الرحلة' : 'About the Trip'}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{trip.description}</p>
            </div>

            {/* 1. الفنادق والأسعار وصور الغرف (Hotels & Pricing & Rooms) */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Building2 className="w-5 h-5 text-[#0a3871]" />
                <h3 className="text-lg font-black text-slate-900">{isRtl ? 'الفنادق والأسعار وصور الغرف' : 'Hotels, Pricing & Room Photos'}</h3>
              </div>
              <p className="text-xs text-slate-500 mb-4">{isRtl ? 'اضغط على أي فندق لاختياره ومعاينة مستوى الإقامة والغرفة:' : 'Click any hotel to choose it and preview room quality:'}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {hotelOptions.map((hotel, idx) => (
                  <div
                    key={hotel.id || idx}
                    onClick={() => handleHotelSelect(hotel)}
                    className={`rounded-2xl overflow-hidden border-2 transition-all cursor-pointer flex flex-col justify-between group/h ${
                      selectedHotel === hotel.name 
                        ? 'border-[#0a3871] bg-blue-50/40 shadow-lg ring-2 ring-[#0a3871]/20' 
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'
                    }`}
                  >
                    {/* Hotel Room Image */}
                    {hotel.imageUrl && (
                      <div className="relative h-28 w-full overflow-hidden bg-slate-100">
                        <img 
                          src={hotel.imageUrl} 
                          alt={hotel.name} 
                          className="w-full h-full object-cover group-hover/h:scale-105 transition duration-300"
                        />
                        <div className={`absolute top-2 ${isRtl ? 'right-2' : 'left-2'} bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md`}>
                          {isRtl ? 'غرفة فندقية' : 'Hotel Room'}
                        </div>
                      </div>
                    )}

                    <div className="p-3.5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-bold bg-[#0a3871] text-white px-2 py-0.5 rounded-md">
                            {hotel.tag || (isRtl ? 'فندق متاح' : 'Available')}
                          </span>
                          <span className="text-xs text-amber-500 font-bold">
                            {'★'.repeat(hotel.stars || 4)}
                          </span>
                        </div>
                        <h4 className="font-bold text-xs text-slate-900 leading-tight mb-2">
                          {hotel.name}
                        </h4>
                      </div>

                      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-slate-400 text-[11px]">{isRtl ? 'الفارق:' : 'Difference:'}</span>
                        <span className={`font-black ${hotel.priceDiff > 0 ? 'text-amber-600' : hotel.priceDiff < 0 ? 'text-emerald-600' : 'text-slate-700'}`}>
                          {hotel.priceDiff === 0 
                            ? (isRtl ? 'السعر الأساسي' : 'Standard Rate')
                            : hotel.priceDiff > 0 
                              ? `+ ${hotel.priceDiff} ${t('egp')}` 
                              : `- ${Math.abs(hotel.priceDiff)} ${t('egp')}`}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. برنامج الرحلة التفاعلي مع الصور والفيديوهات (Matching Image 2) */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-black text-slate-900">
                    {isRtl ? `برنامج الرحلة الـ ${trip.durationDays} أيام` : `${trip.durationDays}-Day Tour Itinerary`}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isRtl ? 'اضغط على أي يوم لاستعراض الأنشطة والمزارات اليومية والصور المرافقة له' : 'Click any day to browse daily activities, sights and media'}
                  </p>
                </div>
              </div>

              {/* 2-Column Itinerary & Places Visual Showcase matching Screenshot */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
                
                {/* Left Visual: Day photo / Places photo (Shorts/Reels Style) */}
                <div className="md:col-span-2 order-2 md:order-1">
                  <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-9/14 bg-slate-950 group">
                    {isPlayingDayVideo ? (
                      <div className="relative w-full h-full bg-black">
                        {activeDay?.videoUrl && !activeDay.videoUrl.endsWith('.mp4') && (activeDay.videoUrl.includes('youtube') || activeDay.videoUrl.includes('facebook')) ? (
                          <iframe
                            src={activeDay.videoUrl}
                            title={activeDay?.title || trip.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full border-0"
                          />
                        ) : (
                          <video
                            src={activeDay?.videoUrl || "/videos/reel-3482226018615376.mp4"}
                            poster={activeDayImage || "/videos/reel-welcome.jpg"}
                            controls
                            autoPlay
                            playsInline
                            loop
                            className="w-full h-full object-cover rounded-3xl"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => setIsPlayingDayVideo(false)}
                          className={`absolute top-3 ${isRtl ? 'left-3' : 'right-3'} bg-black/80 hover:bg-black text-white text-[11px] font-bold px-3 py-1 rounded-full z-20 transition cursor-pointer border border-white/20 shadow-md backdrop-blur-sm`}
                        >
                          {isRtl ? 'إغلاق الفيديو ✕' : 'Close Video ✕'}
                        </button>
                      </div>
                    ) : (
                      <div 
                        onClick={() => setIsPlayingDayVideo(true)}
                        className="w-full h-full cursor-pointer relative"
                        title={isRtl ? "اضغط لتشغيل فيديو اليوم والأنشطة الترفيهية" : "Click to play today's activity video"}
                      >
                        <img 
                          src={activeDayImage} 
                          alt={activeDay?.title || trip.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                        
                        {/* Shorts Badge matching in-trip.com */}
                        <div className={`absolute top-4 ${isRtl ? 'right-4' : 'left-4'} bg-black/70 backdrop-blur-md text-white text-xs font-black px-3 py-1 rounded-full flex items-center gap-1.5 border border-white/20 shadow-lg`}>
                          <Play className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                          <span className="tracking-wide">Shorts</span>
                        </div>

                        {/* Big YouTube Style Red Play Button in center */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full bg-red-600/90 group-hover:bg-red-600 text-white flex items-center justify-center shadow-2xl border-2 border-white/80 transform group-hover:scale-115 transition duration-300">
                            <Play className="w-6 h-6 fill-white ml-0.5" />
                          </div>
                        </div>

                        <div className={`absolute bottom-5 inset-x-5 text-white ${isRtl ? 'text-right' : 'text-left'}`}>
                          <span className="text-[11px] font-black text-amber-400 block mb-1">
                            {isRtl ? `معالم ومزارات اليوم ${activeDay?.day || activeDayIdx + 1}` : `Day ${activeDay?.day || activeDayIdx + 1} Attractions & Highlights`}
                          </span>
                          <h4 className="text-base font-black leading-snug drop-shadow-md">
                            {activeDay?.title}
                          </h4>
                          <span className="text-[10px] text-slate-300 mt-1 inline-flex items-center gap-1 font-semibold">
                            <span>{isRtl ? 'اضغط لمشاهدة فيديو النشاط' : 'Click to watch activity clip'}</span>
                            <span>▶</span>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Facebook & Instagram Channel hint below the video */}
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 px-1">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>{isRtl ? 'فيديو ترفيهي من صفحة Joura' : 'Entertainment Reel from Joura'}</span>
                    </span>
                    <a
                      href="https://www.facebook.com/profile.php?id=61591247588071&ref=PROFILE_EDIT_xav_ig_profile_page_web#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#1877F2] hover:underline"
                    >
                      {isRtl ? 'صفحة فيسبوك ↗' : 'Facebook Page ↗'}
                    </a>
                  </div>
                </div>

                {/* Right Accordion: Daily Schedule matching Image 2 */}
                <div className="md:col-span-3 order-1 md:order-2 space-y-3">
                  {itinerary.map((item, idx) => {
                    const isOpen = activeDayIdx === idx;
                    
                    // Split details into bullets if separated by periods, newlines or commas
                    let detailPoints = [];
                    if (item.details) {
                      detailPoints = item.details.split(/\r?\n|•|\. /).filter(p => p.trim().length > 0);
                    }
                    if (detailPoints.length === 0 && item.details) {
                      detailPoints = [item.details];
                    }

                    return (
                      <div 
                        key={idx} 
                        className={`rounded-2xl overflow-hidden border-2 transition-all duration-200 ${
                          isOpen 
                            ? 'border-[#0a3871] shadow-md bg-white' 
                            : 'border-slate-200 bg-slate-50/70 hover:border-slate-300'
                        }`}
                      >
                        {/* Day Header */}
                        <div
                          onClick={() => setActiveDayIdx(idx)}
                          className={`p-4 flex items-center justify-between cursor-pointer transition select-none ${
                            isOpen 
                              ? 'bg-[#0a3871] text-white' 
                              : 'text-[#0a3871] bg-white hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 font-black text-sm">
                            <span>{isRtl ? `اليوم ${item.day || idx + 1}:` : `Day ${item.day || idx + 1}:`}</span>
                            <span className="font-bold">{item.title}</span>
                          </div>

                          <div className="p-1 rounded-full flex items-center justify-center">
                            {isOpen ? (
                              <ChevronUp className="w-5 h-5 text-white" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-slate-500" />
                            )}
                          </div>
                        </div>

                        {/* Day Activities List */}
                        {isOpen && (
                          <div className="p-5 text-xs text-slate-700 space-y-3 bg-white animate-in fade-in duration-200 border-t border-slate-100">
                            {detailPoints.map((point, pIdx) => (
                              <div key={pIdx} className="flex items-start gap-2.5 leading-relaxed">
                                <span className="text-[#0a3871] font-black text-xs leading-none shrink-0 pt-0.5">♦</span>
                                <span className="font-semibold text-slate-800 text-xs sm:text-sm">{point}</span>
                              </div>
                            ))}

                            {item.activities && (
                              <div className="pt-2 text-[11px] text-amber-800 font-bold bg-amber-50/80 p-3 rounded-xl border border-amber-200/60 flex items-center gap-2">
                                <span>⭐</span>
                                <span>أنشطة إضافية مقترحة: {item.activities}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>

            {/* Inclusions and Exclusions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-4">
                <h4 className="text-xs font-bold text-emerald-800 flex items-center gap-1.5 mb-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" /> {isRtl ? 'تشمل الرحلة' : 'Included in Trip'}
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {included.map((inc, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-rose-50/70 border border-rose-100 rounded-2xl p-4">
                <h4 className="text-xs font-bold text-rose-800 flex items-center gap-1.5 mb-2.5">
                  <XCircle className="w-4 h-4 text-rose-600" /> {isRtl ? 'لا تشمل الرحلة' : 'Not Included'}
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {excluded.map((exc, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Meeting Point */}
            {trip.meetingPoint && (
              <div className="bg-amber-50/50 border border-amber-200/50 rounded-2xl p-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-900">{isRtl ? 'مكان وموعد التجمع' : 'Meeting Point & Timing'}</h4>
                  <p className="text-xs text-slate-600 mt-1">{trip.meetingPoint}</p>
                </div>
              </div>
            )}
          </div>

          {/* Booking Form Column */}
          <div className="lg:col-span-1">
            <div className={`bg-slate-50 border border-slate-200 rounded-3xl p-6 sticky top-6 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}>
              
              {bookingSuccessData ? (
                <div className="bg-white border-2 border-emerald-500/30 p-6 rounded-3xl text-center space-y-4 animate-in fade-in zoom-in-95 shadow-xl">
                  <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30 animate-bounce">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  
                  <div>
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                      {isRtl ? `كود الحجز: #${bookingSuccessData.bookingRef}` : `Booking Ref: #${bookingSuccessData.bookingRef}`}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 mt-2">
                      {isRtl ? 'تم تأكيد وإرسال طلبك بنجاح! 🚀' : 'Reservation Submitted Successfully! 🚀'}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {isRtl ? 'تم تحويل بيانات طلبك بالكامل إلى رقم واتساب الإدارة:' : 'Your request details have been prepared for WhatsApp support:'}
                      <br />
                      <strong dir="ltr" className="text-emerald-700 font-black text-sm block mt-0.5">01025924914 (+20 10 25924914)</strong>
                    </p>
                  </div>

                  {/* Summary Card */}
                  <div className={`bg-slate-50 p-4 rounded-2xl border border-slate-200 ${isRtl ? 'text-right' : 'text-left'} text-xs space-y-2 text-slate-700`}>
                    <div className="flex justify-between border-b border-slate-200/70 pb-1.5">
                      <span className="text-slate-400">{isRtl ? 'اسم العميل:' : 'Customer Name:'}</span>
                      <span className="font-bold text-slate-900">{bookingSuccessData.customerName}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200/70 pb-1.5">
                      <span className="text-slate-400">{isRtl ? 'رقم الهاتف للتواصل:' : 'Phone Number:'}</span>
                      <a href={`tel:${bookingSuccessData.customerPhone}`} className="font-bold text-blue-700 hover:underline">
                        {bookingSuccessData.customerPhone}
                      </a>
                    </div>
                    <div className="flex justify-between border-b border-slate-200/70 pb-1.5">
                      <span className="text-slate-400">{isRtl ? 'الفندق والإقامة:' : 'Accommodation:'}</span>
                      <span className="font-medium text-slate-800 truncate max-w-[190px]">{bookingSuccessData.selectedHotel}</span>
                    </div>
                    <div className="flex justify-between pt-1 font-bold">
                      <span className="text-slate-500">{isRtl ? 'المبلغ الإجمالي:' : 'Total Amount:'}</span>
                      <span className="font-black text-[#0a3871] text-sm">{bookingSuccessData.finalTotalPrice?.toLocaleString()} {t('egp')}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2 pt-2">
                    <a
                      href={bookingSuccessData.waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-black py-3 px-4 rounded-xl shadow-lg shadow-emerald-500/25 transition flex items-center justify-center gap-2 text-xs cursor-pointer"
                    >
                      <WhatsAppIcon className="w-5 h-5 text-white" />
                      <span>{isRtl ? 'إرسال البيانات إلى واتساب 01025924914' : 'Send to WhatsApp +20 10 25924914'}</span>
                    </a>

                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl transition text-xs cursor-pointer"
                    >
                      {isRtl ? 'إغلاق ومتابعة التصفح' : 'Close and Browse Trips'}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Header & Price per person */}
                  <div className="border-b border-slate-200 pb-4 mb-4">
                    <span className="text-xs text-slate-500">{isRtl ? 'سعر الفرد' : 'Price per person'}</span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="text-3xl font-black text-slate-900">{basePricePerPerson.toLocaleString()}</span>
                      <span className="text-xs font-bold text-slate-600">{t('egp')}</span>
                    </div>
                    <div className="mt-2 text-xs text-emerald-700 font-semibold bg-emerald-100/60 px-2 py-0.5 rounded-lg inline-block">
                      {isRtl ? `متاح ${trip.availableSeats} مقاعد` : `${trip.availableSeats} seats available`}
                    </div>
                  </div>

                  {error && (
                    <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <form onSubmit={handleBooking} className="space-y-3.5 text-xs">
                
                {/* 1. عدد الأفراد */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">{isRtl ? 'عدد الأفراد' : 'Number of Guests'}</label>
                  <div className="flex items-center justify-between bg-white border border-slate-300 rounded-xl p-1.5">
                    <button
                      type="button"
                      onClick={() => setPeopleCount(Math.max(1, peopleCount - 1))}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center transition cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-black text-slate-900 text-sm">{peopleCount} {isRtl ? 'أفراد' : 'guests'}</span>
                    <button
                      type="button"
                      onClick={() => setPeopleCount(Math.min(trip.availableSeats, peopleCount + 1))}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center transition cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* 2. تاريخ السفر */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#0a3871]" />
                    <span>{isRtl ? 'تاريخ السفر المطلوب' : 'Selected Travel Date'}</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]"
                  />
                </div>

                {/* 3. اختيار الفندق */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-[#0a3871]" />
                    <span>{isRtl ? 'الفندق المختار' : 'Hotel Option'}</span>
                  </label>
                  <select
                    value={selectedHotel}
                    onChange={(e) => {
                      const found = hotelOptions.find(h => h.name === e.target.value);
                      if (found) handleHotelSelect(found);
                    }}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-semibold text-xs focus:outline-none focus:border-[#0a3871]"
                  >
                    {hotelOptions.map((h, i) => (
                      <option key={h.id || i} value={h.name}>
                        {h.name} {h.priceDiff > 0 ? `(+${h.priceDiff} ${t('egp')})` : h.priceDiff < 0 ? `(-${Math.abs(h.priceDiff)} ${t('egp')})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 4. كابلز / متزوجين */}
                <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="isCouples"
                      checked={isCouples}
                      onChange={(e) => setIsCouples(e.target.checked)}
                      className="w-4 h-4 text-amber-600 rounded cursor-pointer"
                    />
                    <label htmlFor="isCouples" className="font-black text-amber-950 flex items-center gap-1 cursor-pointer">
                      <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                      <span>{isRtl ? 'حجز كابلز / متزوجين (Couples)' : 'Couples / Married Booking'}</span>
                    </label>
                  </div>

                  {isCouples && (
                    <div className="space-y-2 pt-1 animate-in fade-in duration-200">
                      <div className="bg-white/80 p-2 rounded-xl text-[11px] text-amber-900 border border-amber-200/60 flex items-start gap-1.5">
                        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{isRtl ? 'تنبيه الفندق: يشترط إبراز قسيمة الزواج أو إثبات الزواج في بطاقة الرقم القومي عند التسكين.' : 'Hotel rule: Proof of marriage is required during check-in.'}</span>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          {isRtl ? 'رقم قسيمة الزواج أو تأكيد الإثبات' : 'Marriage Certificate or ID Proof Note'}
                        </label>
                        <input
                          type="text"
                          required={isCouples}
                          placeholder={isRtl ? "رقم القسيمة أو ملاحظة إثبات الزواج..." : "Marriage certificate note..."}
                          value={marriageProofNote}
                          onChange={(e) => setMarriageProofNote(e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-amber-300 rounded-xl text-xs font-semibold focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Name */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">{isRtl ? 'الاسم بالكامل' : 'Full Name'}</label>
                  <div className="relative">
                    <User className={`w-4 h-4 text-slate-400 absolute ${isRtl ? 'right-3' : 'left-3'} top-2.5`} />
                    <input
                      type="text"
                      required
                      placeholder={isRtl ? "اسم الحاجز" : "Your Name"}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2 bg-white border border-slate-300 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]`}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">{isRtl ? 'رقم الهاتف (واتساب)' : 'Phone Number (WhatsApp)'}</label>
                  <div className="relative">
                    <Phone className={`w-4 h-4 text-slate-400 absolute ${isRtl ? 'right-3' : 'left-3'} top-2.5`} />
                    <input
                      type="tel"
                      required
                      placeholder="01xxxxxxxxx"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2 bg-white border border-slate-300 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]`}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">{isRtl ? 'البريد الإلكتروني' : 'Email Address'}</label>
                  <div className="relative">
                    <Mail className={`w-4 h-4 text-slate-400 absolute ${isRtl ? 'right-3' : 'left-3'} top-2.5`} />
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2 bg-white border border-slate-300 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]`}
                    />
                  </div>
                </div>

                {/* Coupon Code */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5 text-amber-600" />
                    <span>{isRtl ? 'قسيمة الخصم (Promo Code)' : 'Discount Promo Code'}</span>
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      placeholder={isRtl ? "كود الخصم (مثال: JOURA10)" : "Promo code (e.g. JOURA10)"}
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-white border border-slate-300 rounded-xl font-bold uppercase text-xs focus:outline-none focus:border-[#0a3871]"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="bg-[#0a3871] hover:bg-[#0052cc] text-white px-3 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer"
                    >
                      {isRtl ? 'تطبيق' : 'Apply'}
                    </button>
                  </div>

                  {appliedCoupon && (
                    <div className="mt-1 text-[11px] text-emerald-700 font-bold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{appliedCoupon.label} (-{appliedCoupon.discount} {t('egp')})</span>
                    </div>
                  )}

                  {couponError && (
                    <div className="mt-1 text-[10px] text-rose-600 font-semibold">
                      {couponError}
                    </div>
                  )}
                </div>

                {/* Additional Details */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">{isRtl ? 'تفاصيل إضافية أو طلبات خاصة' : 'Special Requests or Notes'}</label>
                  <textarea
                    rows={2}
                    placeholder={isRtl ? "أي رغبات بخصوص الغرفة، سرير إضافي، أماكن الباص..." : "Any preferences regarding room, extra bed, bus seats..."}
                    value={additionalDetails}
                    onChange={(e) => setAdditionalDetails(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-[#0a3871]"
                  />
                </div>

                {/* Total Box */}
                <div className="bg-amber-100/70 border border-amber-200/80 p-3.5 rounded-2xl space-y-1 text-amber-950">
                  <div className="flex justify-between items-center text-xs">
                    <span>{isRtl ? 'المجموع الأساسي:' : 'Subtotal:'}</span>
                    <span>{subtotal.toLocaleString()} {t('egp')}</span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between items-center text-xs text-emerald-700 font-bold">
                      <span>{isRtl ? 'الخصم المطبق:' : 'Applied Discount:'}</span>
                      <span>- {discountAmount.toLocaleString()} {t('egp')}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-2 border-t border-amber-300/60 font-black">
                    <span className="text-xs">{isRtl ? 'المبلغ الإجمالي النهائي:' : 'Final Total Amount:'}</span>
                    <span className="text-xl text-[#0a3871] font-black">{finalTotalPrice.toLocaleString()} {t('egp')}</span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black py-3 rounded-xl shadow-lg shadow-amber-500/25 transition cursor-pointer disabled:opacity-50 text-sm"
                >
                  {loading ? (isRtl ? 'جاري تأكيد الحجز...' : 'Confirming...') : (isRtl ? 'تأكيد الحجز الآن (Book Now)' : 'Confirm Booking Now')}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-1 text-xs font-bold text-slate-400 hover:text-slate-700 text-center transition cursor-pointer"
                >
                  {isRtl ? 'إلغاء وإغلاق النافذة' : 'Cancel and Close'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>

        </div>
      </div>
    </div>
  );
}
