import React, { useState } from 'react';
import { 
  Plane, FileText, CheckCircle2, Phone, MapPin, Globe, 
  Calendar, Users, Award, Clock, Star, MessageSquare, 
  ArrowRight, ShieldCheck, QrCode, CreditCard, Sparkles, Check, Send
} from 'lucide-react';
import { bookingsApi } from '../api';
import { sendTelegramNotification } from '../utils/telegramNotification';
import ReviewsSection from './ReviewsSection';
import { useLanguage } from '../context/LanguageContext';

export default function FlightsPage({ user }) {
  const { isRtl, t } = useLanguage();
  // Form State
  const [requestType, setRequestType] = useState('roundTrip'); // 'oneWay' | 'roundTrip' | 'multiCity' | 'entryVisa' | 'visa'
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [departureDate, setDepartureDate] = useState(
    new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
  );
  const [returnDate, setReturnDate] = useState(
    new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0]
  );
  const [fullName, setFullName] = useState(user ? user.fullName : '');
  const [phone, setPhone] = useState(user ? user.phoneNumber || '' : '');
  const [adultsCount, setAdultsCount] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [infantsCount, setInfantsCount] = useState(0);
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponMessage, setCouponMessage] = useState('');

  // Submission State
  const [submitting, setSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [bookingError, setBookingError] = useState('');

  // Reviews active dot
  const [activeReviewDot, setActiveReviewDot] = useState(0);

  const requestTypeLabels = {
    oneWay: isRtl ? 'طيران ذهاب فقط' : 'One-way Flight',
    roundTrip: isRtl ? 'طيران ذهاب وعودة' : 'Round-trip Flight',
    multiCity: isRtl ? 'طيران وجهات متعددة' : 'Multi-city Flight',
    entryVisa: isRtl ? 'تأشيرة دخول' : 'Entry Visa',
    visa: isRtl ? 'تأشيرة' : 'Visa'
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    if (couponCode.trim().toUpperCase() === 'JOURA10' || couponCode.trim().toUpperCase() === 'INTRIP10' || couponCode.trim().toUpperCase() === 'FLIGHT10') {
      setCouponApplied(true);
      setCouponMessage(isRtl ? '✓ تم تطبيق خصم 10% بنجاح على رسوم الخدمة!' : '✓ 10% discount applied successfully on service fees!');
    } else {
      setCouponApplied(false);
      setCouponMessage(isRtl ? 'كود الخصم غير صحيح أو منتهي الصلاحية' : 'Coupon code is invalid or expired');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setBookingError('');

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const waClientLink = cleanPhone.startsWith('0') 
      ? `https://wa.me/2${cleanPhone}` 
      : `https://wa.me/${cleanPhone}`;

    const notesSummary = `[طلب ${requestTypeLabels[requestType]}] من: ${fromCity || 'غير محدد'} | إلى: ${toCity || 'غير محدد'} | تاريخ المغادرة: ${departureDate} ${requestType === 'roundTrip' ? '| تاريخ العودة: ' + returnDate : ''} | البالغين: ${adultsCount} | الأطفال: ${childrenCount} | الرضع: ${infantsCount} | ${additionalDetails ? 'ملاحظات: ' + additionalDetails : ''}`;

    const reference = 'FLT-' + Math.floor(100000 + Math.random() * 900000);

    const flightWhatsAppMessage = `✈️ *طلب حجز طيران وتأشيرة جديد - Joura Travel*
━━━━━━━━━━━━━━━━━━
📌 *تفاصيل الطلب:*
• نوع الخدمة: ${requestTypeLabels[requestType]}
• خط السير: من ${fromCity || 'غير محدد'} إلى ${toCity || 'غير محدد'}
• تاريخ المغادرة: ${departureDate || 'غير محدد'}
${requestType === 'roundTrip' && returnDate ? `• تاريخ العودة: ${returnDate}\n` : ''}• عدد المسافرين: ${adultsCount} بالغين | ${childrenCount} أطفال | ${infantsCount} رضع
• درجة السفر: ${travelClass === 'business' ? 'رجال أعمال (Business)' : travelClass === 'first' ? 'الدرجة الأولى (First)' : 'الدرجة السياحية (Economy)'}

👤 *بيانات العميل للتواصل المباشر:*
• الاسم بالكامل: ${fullName}
• رقم الهاتف: ${phone}
• البريد الإلكتروني: ${email || (user ? user.email : 'غير متوفر')}
${additionalDetails ? `• ملاحظات إضافية: ${additionalDetails}\n` : ''}• كود الطلب: #${reference}
━━━━━━━━━━━━━━━━━━
📲 *اضغط هنا لمراسلة العميل على واتساب:*
${waClientLink}

📞 *رابط الاتصال الهاتفي بالعميل:*
tel:${phone}`;

    const adminWhatsAppNumber = '201025924914'; // +20 10 25924914 (01025924914)
    const waUrl = `https://api.whatsapp.com/send?phone=${adminWhatsAppNumber}&text=${encodeURIComponent(flightWhatsAppMessage)}`;

    // Automatically open WhatsApp with all application data without getting blocked by popup blocker
    let waWindow = null;
    try {
      waWindow = window.open(waUrl, '_blank');
    } catch (err) {
      console.warn('Popup blocked', err);
    }

    if (!waWindow || waWindow.closed || typeof waWindow.closed === 'undefined') {
      window.location.href = waUrl;
    }

    // Instant Telegram Bot notification directly to owner's phone
    sendTelegramNotification({
      tripTitle: `طيران وتأشيرات (${requestTypeLabels[requestType]})`,
      bookingRef: reference,
      customerName: fullName,
      customerPhone: phone,
      customerEmail: user ? user.email : '',
      travelDate: departureDate,
      peopleCount: adultsCount + childrenCount + infantsCount,
      selectedHotel: `من: ${fromCity} إلى: ${toCity}`,
      additionalDetails: notesSummary,
      finalTotalPrice: 0
    });

    const payload = {
      tripId: 1, // Generic reference
      customerName: fullName,
      customerPhone: phone,
      customerEmail: user ? user.email : 'guest@jouratravel.com',
      numberOfPeople: adultsCount + childrenCount + infantsCount,
      bookingDate: new Date().toISOString(),
      travelDate: departureDate,
      totalPrice: 0, // Quotation request
      status: 'Pending',
      additionalDetails: notesSummary
    };

    try {
      await bookingsApi.create(payload);
      setBookingSuccess({
        bookingReference: reference,
        customerName: fullName,
        customerPhone: phone,
        requestType: requestTypeLabels[requestType],
        from: fromCity,
        to: toCity,
        date: departureDate,
        waUrl,
        message: flightWhatsAppMessage
      });
    } catch (err) {
      console.error(err);
      // Offline fallback guarantee
      setBookingSuccess({
        bookingReference: reference,
        customerName: fullName,
        customerPhone: phone,
        requestType: requestTypeLabels[requestType],
        from: fromCity,
        to: toCity,
        date: departureDate,
        waUrl,
        message: flightWhatsAppMessage
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Reviews Data matching brand
  const reviews = [
    {
      id: 1,
      name: 'Hazem M. Atef',
      rating: 5,
      comment: 'شركة جورا ترافيل محترمة جدا واسعارهم ممتازة جدا ودقة في المواعيد واهتمام كبير من لحظة الحجز وحتى العودة من الرحلة. شكراً لكل فريق العمل.',
      link: 'https://www.facebook.com/profile.php?id=61591247588071&ref=PROFILE_EDIT_xav_ig_profile_page_web#'
    },
    {
      id: 2,
      name: 'Yasmine Yasser',
      rating: 5,
      comment: 'رحلة ممتازة جداً و تنظيم وخدمة متميزة جداً وأسعار مناسبة جداً حجزنا تذاكر طيران وتأشيرة مع جورا ترافيل وطلعت في أقل من 24 ساعة.',
      link: 'https://www.facebook.com/profile.php?id=61591247588071&ref=PROFILE_EDIT_xav_ig_profile_page_web#'
    },
    {
      id: 3,
      name: 'Reem Abaza',
      rating: 5,
      comment: 'The trip with Joura Travel is well organized and the organizers are very helpful and flexible in changing plans if the majority of travelers agree.',
      link: 'https://www.facebook.com/profile.php?id=61591247588071&ref=PROFILE_EDIT_xav_ig_profile_page_web#'
    }
  ];

  return (
    <div className={`bg-white min-h-screen ${isRtl ? 'text-right' : 'text-left'} font-['Cairo',sans-serif]`}>
      
      {/* 1. HERO HEADER (Matches screenshot) */}
      <section className="relative bg-[#0a3871] pt-14 pb-28 text-center text-white overflow-hidden shadow-inner">
        {/* Subtle patterned overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 tracking-tight flex items-center justify-center gap-3 flex-wrap">
            <span className="text-white drop-shadow-md">{t('flightsHeading')}</span>
            <span className="text-amber-400 font-['Poppins',sans-serif] drop-shadow-md">Flight and Visas</span>
          </h1>

          {/* Visa & Flight Emblem matching screenshot */}
          <div className="inline-flex items-center justify-center p-3.5 bg-white text-[#0a3871] rounded-2xl shadow-2xl border-2 border-white/20 transform hover:scale-105 transition duration-200">
            <div className="flex items-center gap-2.5 px-3 py-1">
              <div className="flex flex-col items-center">
                <Globe className="w-8 h-8 text-[#0a3871]" />
                <span className="text-[10px] font-black tracking-widest text-[#0a3871] -mt-1 font-mono">VISA</span>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <Plane className="w-9 h-9 text-[#0a3871] -rotate-45" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. REQUEST & BOOKING FORM CARD (Matches screenshot) */}
      <section className="max-w-3xl mx-auto px-4 -mt-16 relative z-20 mb-16">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-10">
          
          {bookingSuccess ? (
            <div className="py-10 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">تم تسجيل طلبكم بنجاح!</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                سيتواصل معكم مسؤول قسم الطيران والتأشيرات عبر الواتساب فوراً لتزويدكم بأفضل الأسعار المتاحة ومتابعة الإجراءات.
              </p>
              
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl max-w-sm mx-auto text-xs space-y-1.5 font-bold text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-400">كود الطلب:</span>
                  <span className="font-mono text-[#0a3871]">{bookingSuccess.bookingReference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">الاسم:</span>
                  <span>{bookingSuccess.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">رقم الهاتف:</span>
                  <a href={`tel:${bookingSuccess.customerPhone}`} className="font-bold text-blue-700 hover:underline">
                    {bookingSuccess.customerPhone}
                  </a>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">الخدمة:</span>
                  <span className="text-amber-600">{bookingSuccess.requestType}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-3">
                <a
                  href={bookingSuccess.waUrl || `https://wa.me/201025924914?text=${encodeURIComponent(`مرحباً جورا ترافيل، أود متابعة طلبي برقم ${bookingSuccess.bookingReference} الخاص بـ ${bookingSuccess.requestType}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs px-6 py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>إرسال الطلب لواتساب 01025924914</span>
                </a>
                <button
                  onClick={() => setBookingSuccess(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-5 py-3 rounded-xl transition cursor-pointer"
                >
                  طلب جديد
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs">
              
              {/* Radio Group: نوع الطلب */}
              <div>
                <label className="block font-bold text-slate-800 mb-2">{isRtl ? 'نوع الطلب' : 'Request Type'}</label>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-700">
                  
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="requestType"
                      value="oneWay"
                      checked={requestType === 'oneWay'}
                      onChange={() => setRequestType('oneWay')}
                      className="w-4 h-4 text-[#0a3871] focus:ring-[#0a3871] cursor-pointer"
                    />
                    <span>{isRtl ? 'طيران ذهاب فقط' : 'One-way Flight'}</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="requestType"
                      value="roundTrip"
                      checked={requestType === 'roundTrip'}
                      onChange={() => setRequestType('roundTrip')}
                      className="w-4 h-4 text-[#0a3871] focus:ring-[#0a3871] cursor-pointer"
                    />
                    <span>{isRtl ? 'طيران ذهاب وعودة' : 'Round-trip Flight'}</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="requestType"
                      value="multiCity"
                      checked={requestType === 'multiCity'}
                      onChange={() => setRequestType('multiCity')}
                      className="w-4 h-4 text-[#0a3871] focus:ring-[#0a3871] cursor-pointer"
                    />
                    <span>{isRtl ? 'طيران وجهات متعددة' : 'Multi-city Flight'}</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="requestType"
                      value="entryVisa"
                      checked={requestType === 'entryVisa'}
                      onChange={() => setRequestType('entryVisa')}
                      className="w-4 h-4 text-[#0a3871] focus:ring-[#0a3871] cursor-pointer"
                    />
                    <span>{isRtl ? 'تأشيرة دخول' : 'Entry Visa'}</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="requestType"
                      value="visa"
                      checked={requestType === 'visa'}
                      onChange={() => setRequestType('visa')}
                      className="w-4 h-4 text-[#0a3871] focus:ring-[#0a3871] cursor-pointer"
                    />
                    <span>{isRtl ? 'تأشيرة' : 'Visa'}</span>
                  </label>

                </div>
              </div>

              {/* من * */}
              <div>
                <label className="block font-bold text-slate-800 mb-1">{isRtl ? 'من *' : 'From *'}</label>
                <input
                  type="text"
                  required={!requestType.toLowerCase().includes('visa')}
                  placeholder={isRtl ? "المدينة أو المطار" : "Departure City or Airport"}
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0a3871] focus:ring-1 focus:ring-[#0a3871]"
                />
              </div>

              {/* إلى * */}
              <div>
                <label className="block font-bold text-slate-800 mb-1">{isRtl ? 'إلى *' : 'To *'}</label>
                <input
                  type="text"
                  required
                  placeholder={isRtl ? "المدينة أو المطار أو الدولة المطلوبة للتأشيرة" : "Arrival City, Airport or Visa Destination"}
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0a3871] focus:ring-1 focus:ring-[#0a3871]"
                />
              </div>

              {/* Two columns: تاريخ المغادرة * / تاريخ العودة */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">{isRtl ? 'تاريخ المغادرة *' : 'Departure Date *'}</label>
                  <input
                    type="date"
                    required
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 focus:outline-none focus:border-[#0a3871]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">
                    {isRtl ? `تاريخ العودة ${requestType === 'oneWay' ? '(غير مطلوب للذهاب فقط)' : ''}` : `Return Date ${requestType === 'oneWay' ? '(Not required for one-way)' : ''}`}
                  </label>
                  <input
                    type="date"
                    disabled={requestType === 'oneWay'}
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className={`w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 focus:outline-none focus:border-[#0a3871] ${
                      requestType === 'oneWay' ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : ''
                    }`}
                  />
                </div>
              </div>

              {/* Two columns: الاسم * / رقم الهاتف * */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">{isRtl ? 'الاسم بالكامل *' : 'Full Name *'}</label>
                  <input
                    type="text"
                    required
                    placeholder={isRtl ? "اكتب الاسم ثلاثي كما في جواز السفر" : "Full name as in passport"}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0a3871]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">{isRtl ? 'رقم الهاتف (واتساب) *' : 'Phone Number (WhatsApp) *'}</label>
                  <input
                    type="tel"
                    required
                    placeholder="01xxxxxxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0a3871]"
                  />
                </div>
              </div>

              {/* عدد الأفراد * */}
              <div>
                <label className="block font-bold text-slate-800 mb-1">{isRtl ? 'عدد الأفراد (بالغين) *' : 'Number of Adults *'}</label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  required
                  placeholder={isRtl ? "عدد البالغين" : "Adults Count"}
                  value={adultsCount}
                  onChange={(e) => setAdultsCount(Math.max(1, Number(e.target.value)))}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0a3871]"
                />
              </div>

              {/* Two columns: الأطفال / الرضع */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">{isRtl ? 'الأطفال' : 'Children'}</label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    placeholder={isRtl ? "من 2 إلى 11 سنة" : "2 to 11 years"}
                    value={childrenCount || ''}
                    onChange={(e) => setChildrenCount(Math.max(0, Number(e.target.value)))}
                    className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0a3871]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">{isRtl ? 'الرضع' : 'Infants'}</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    placeholder={isRtl ? "من 0 إلى سنتين" : "0 to 2 years"}
                    value={infantsCount || ''}
                    onChange={(e) => setInfantsCount(Math.max(0, Number(e.target.value)))}
                    className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0a3871]"
                  />
                </div>
              </div>

              {/* تفاصيل إضافية */}
              <div>
                <label className="block font-bold text-slate-800 mb-1">{isRtl ? 'تفاصيل إضافية' : 'Additional Request Details'}</label>
                <textarea
                  rows={3}
                  placeholder={isRtl ? "أخبرنا بأي تفاصيل أو شركة طيران مفضلة أو ملاحظات..." : "Tell us about airline preferences, flight times, or luggage notes..."}
                  value={additionalDetails}
                  onChange={(e) => setAdditionalDetails(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0a3871]"
                />
              </div>

              {/* قسيمة الخصم */}
              <div>
                <label className="block font-bold text-slate-800 mb-1">{isRtl ? 'قسيمة الخصم' : 'Discount Promo Code'}</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={isRtl ? "أدخل كود الخصم (مثال: JOURA10)" : "Enter promo code (e.g. JOURA10)"}
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0a3871]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="bg-[#0a3871] hover:bg-[#072a56] text-white px-5 py-3 rounded-xl font-bold cursor-pointer transition"
                  >
                    {isRtl ? 'تطبيق' : 'Apply'}
                  </button>
                </div>
                {couponMessage && (
                  <p className={`text-[11px] font-bold mt-1.5 ${couponApplied ? 'text-emerald-600' : 'text-rose-500'}`}>
                    {couponMessage}
                  </p>
                )}
              </div>

              {/* Submit Button (Centered blue button 'Book now') */}
              <div className="pt-4 text-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-56 bg-[#0a3871] hover:bg-[#072a56] text-white font-bold text-sm py-3 rounded-xl shadow-lg transition duration-200 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (isRtl ? 'جاري الإرسال...' : 'Submitting...') : (isRtl ? 'إرسال طلب الحجز والتسعير' : 'Submit Booking Request')}
                </button>
              </div>

            </form>
          )}

        </div>
      </section>

      {/* 3. OFFICIAL JOURA TRAVEL CONTACT & PAYMENT FLYER */}
      <section className="max-w-2xl mx-auto px-4 mb-20">
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden text-center">
          
          {/* Top Logo & QR Header */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="w-14 h-14 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center p-2 shadow-xs">
              <QrCode className="w-full h-full text-slate-800" />
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border border-[#d4af37]/50 shadow-md bg-[#0a2240]">
                <img src="/joura-logo.jpg" alt="Joura Travel" className="w-full h-full object-cover" />
              </div>
              <div className="text-right leading-tight">
                <div className="text-lg font-black text-[#0a2240] flex items-center gap-1">
                  <span>Joura</span>
                  <span className="text-[#d4af37]">Travel</span>
                </div>
                <div className="text-[10px] text-slate-400 font-serif tracking-widest italic">
                  Travel with Intention
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            {/* Blue pill badge */}
            <div className="inline-block bg-[#0a2240] text-white text-xs font-bold px-5 py-1.5 rounded-full shadow-xs">
              قسم الطيران والتأشيرات
            </div>

            {/* Red header */}
            <h3 className="text-xl sm:text-2xl font-black text-rose-600">
              طرق الإستفسار عن رحلات الطيران و التأشيرات
            </h3>

            {/* Phone numbers in dark badge */}
            <div dir="ltr" className="bg-[#0a2240] text-white py-2.5 px-6 rounded-2xl font-mono text-sm sm:text-base font-bold tracking-wider inline-block">
              +20 10 25924914
            </div>

            {/* Red Alert Note */}
            <p className="text-rose-600 font-bold text-xs sm:text-sm">
              متاح التواصل مباشرة عبر الاتصال أو الواتساب: <span className="font-mono underline">01025924914</span>
            </p>

            {/* Gray box: payment details */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 text-xs text-slate-700 space-y-3 font-semibold leading-relaxed">
              <p className="text-[#0a2240] font-bold">
                متاح جميع طرق التقسيط برسوم إضافية
              </p>
              
              <div className="space-y-1.5 text-slate-800">
                <p className="font-bold text-slate-900">ممكن تحول مصاريف الرحلة على:</p>
                <div className="bg-white p-2 rounded-xl border border-slate-200 font-mono text-[#0a2240] font-bold">
                  حساب بنك CIB رقم : 100054623887
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-slate-200 font-mono text-xs leading-loose text-rose-600 font-bold">
                  فودافون كاش : <br />
                  01025924914
                </div>
                <div className="bg-white p-2 rounded-xl border border-slate-200 font-mono text-purple-700 font-bold">
                  انستا باي InstaPay : 01025924914
                </div>
              </div>

              <p className="text-slate-600 font-bold pt-1">
                أو مندوبنا يوصلك لحد باب البيت أو مكان شغلك
              </p>

              <div className="text-[11px] text-slate-500 space-y-0.5 pt-1 border-t border-slate-200">
                <p>• في حالة تحويل فودافون كاش يتم إضافة 1% رسوم خدمة التحويل</p>
                <p className="text-emerald-700 font-bold">• متاح تحويل عن طريق Insta Pay و CIB بدون رسوم</p>
              </div>
            </div>

            {/* Address */}
            <div className="bg-slate-100 p-3.5 rounded-2xl text-slate-800 text-xs font-bold leading-normal">
              <span className="text-rose-600 block mb-1">الحجز في مقر الشركة:</span>
              179 الدور الأرضي، سيدي جابر على البحر - أمام السيرك إشارة البحر، أعلى جراج التحرير على البحر مباشرة
            </div>
          </div>

          {/* Bottom Contact Icons Bar */}
          <div className="bg-[#0a2240] text-white p-3.5 grid grid-cols-4 gap-2 text-[10px] font-bold">
            <a href="tel:+201025924914" className="flex flex-col items-center gap-1 hover:text-[#d4af37] transition">
              <Phone className="w-4 h-4" />
              <span>اتصال</span>
            </a>
            <a href="https://wa.me/201025924914" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 hover:text-emerald-400 transition">
              <MessageSquare className="w-4 h-4" />
              <span>واتساب</span>
            </a>
            <div className="flex flex-col items-center gap-1">
              <MapPin className="w-4 h-4 text-[#d4af37]" />
              <span>مقر الشركة</span>
            </div>
            <a href="tel:+201025924914" className="flex flex-col items-center gap-1 hover:text-[#d4af37] transition">
              <Clock className="w-4 h-4" />
              <span>خدمة العملاء</span>
            </a>
          </div>

        </div>
      </section>

      {/* 4. SECTION: ليه تسافر مع جورا ترافيل ؟ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-slate-100">
        <div className="text-center mb-10">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {isRtl ? 'ليه تسافر مع جورا ترافيل ؟' : 'Why Travel with Joura Travel?'}
          </h2>
          <div className="flex justify-center items-center gap-1.5 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          
          <div className="flex flex-col items-center space-y-3 p-6 rounded-2xl bg-slate-50/60 border border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 text-[#0a3871] flex items-center justify-center shadow-sm">
              <CreditCard className="w-7 h-7" />
            </div>
            <h3 className="font-black text-slate-800 text-sm">
              {isRtl ? 'عروض مميزة تناسب جميع الميزانيات' : 'Special Offers for Every Budget'}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isRtl 
                ? 'أسعار طيران وتأشيرات تنافسية بدون عمولات خفية، مع إمكانية التقسيط المريح لكافة الرحلات.'
                : 'Competitive flight and visa rates with no hidden fees, plus flexible installment plans for all trips.'}
            </p>
          </div>

          <div className="flex flex-col items-center space-y-3 p-6 rounded-2xl bg-slate-50/60 border border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shadow-sm">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="font-black text-slate-800 text-sm">
              {isRtl ? 'دعم على مدار الساعة لضمان راحتك' : '24/7 Support for Your Peace of Mind'}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isRtl
                ? 'فريق متواجد 24/7 لمتابعة حجزك وتأكيد التذاكر ومساعدتك في أي تعديل أو استفسار أثناء سفرك.'
                : 'Dedicated 24/7 support team to track bookings, confirm tickets, and assist with any travel changes.'}
            </p>
          </div>

          <div className="flex flex-col items-center space-y-3 p-6 rounded-2xl bg-slate-50/60 border border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center shadow-sm">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="font-black text-slate-800 text-sm">
              {isRtl ? 'فريق ذو خبرة لمساعدتك في كل خطوة من رحلتك' : 'Expert Team Guiding Every Step'}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isRtl
                ? 'خبراء في شروط وإجراءات السفارات والتأشيرات الدولية لتفادي أي رفض وضمان قبول ملفك.'
                : 'Experts in international embassy procedures and visa applications to avoid rejection and ensure approval.'}
            </p>
          </div>

        </div>
      </section>

      {/* 5. SECTION: آراء عملائنا (Facebook Reviews) */}
      <ReviewsSection 
        facebookUrl="https://www.facebook.com/photo?fbid=122125994151374919&set=pcb.122125994229374919"
        title="آراء عملائنا ومسافرينا في الطيران والتأشيرات"
      />

    </div>
  );
}
