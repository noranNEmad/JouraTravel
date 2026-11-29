import React, { useState, useEffect, useRef } from 'react';
import { 
  Moon, Star, CheckCircle, Phone, Calendar, MapPin, 
  Users, Sparkles, Building2, Plane, Check, ArrowRight,
  ShieldCheck, Clock, Award, ChevronLeft, ChevronRight, MessageSquare, Tent
} from 'lucide-react';
import { getUmrahPackages, getHajjPackages } from '../utils/umrahData';
import { bookingsApi } from '../api';
import { sendTelegramNotification } from '../utils/telegramNotification';
import ReviewsSection from './ReviewsSection';
import { useLanguage } from '../context/LanguageContext';

export default function ReligiousPage({ onBookTrip, user, activeType = 'umrah', onTypeChange }) {
  const { isRtl, t } = useLanguage();
  const [currentType, setCurrentType] = useState(activeType); // 'umrah' | 'hajj'
  const [packages, setPackages] = useState(activeType === 'hajj' ? getHajjPackages() : getUmrahPackages());
  const [selectedPackage, setSelectedPackage] = useState(packages[0]);
  const [roomType, setRoomType] = useState('quad'); // 'double' | 'triple' | 'quad'
  
  // Booking Form State
  const [fullName, setFullName] = useState(user ? user.fullName : '');
  const [phone, setPhone] = useState(user ? user.phoneNumber || '' : '');
  const [travelDate, setTravelDate] = useState(
    new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0]
  );
  const [adultsCount, setAdultsCount] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [infantsCount, setInfantsCount] = useState(0);
  const [additionalDetails, setAdditionalDetails] = useState('');
  
  // Coupon
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');

  // Submission Status
  const [submitting, setSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [bookingError, setBookingError] = useState('');

  // Active slide index for packages carousel & refs
  const [activeSlide, setActiveSlide] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const sliderRef = useRef(null);
  const cardRefs = useRef([]);

  // Sync when activeType prop changes from Navbar
  useEffect(() => {
    if (activeType && activeType !== currentType) {
      handleSwitchType(activeType);
    }
  }, [activeType]);

  const handleSwitchType = (newType) => {
    setCurrentType(newType);
    if (onTypeChange) onTypeChange(newType);
    const data = newType === 'hajj' ? getHajjPackages() : getUmrahPackages();
    setPackages(data);
    if (data.length > 0) setSelectedPackage(data[0]);
    setActiveSlide(0);
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  // Check scroll limits to update arrows and active dot
  const updateScrollStatus = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const current = Math.abs(container.scrollLeft);

    setCanScrollPrev(current > 15);
    setCanScrollNext(current < maxScroll - 15);

    if (maxScroll > 0) {
      const fraction = current / maxScroll;
      const idx = Math.min(packages.length - 1, Math.round(fraction * (packages.length - 1)));
      setActiveSlide(idx);
    }
  };

  // Immediate 1-click scroll forward (shows the next hidden card directly!)
  const handleNextSlide = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const firstCard = container.querySelector('[data-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : 380;
    container.scrollBy({ left: -step, behavior: 'smooth' });
  };

  // Immediate 1-click scroll backward
  const handlePrevSlide = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const firstCard = container.querySelector('[data-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : 380;
    container.scrollBy({ left: step, behavior: 'smooth' });
  };

  // Direct dot click navigation
  const scrollToCard = (index) => {
    setActiveSlide(index);
    if (!sliderRef.current) return;
    const target = cardRefs.current[index];
    if (target) {
      if (index === 0) {
        target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      } else {
        target.scrollIntoView({ behavior: 'smooth', inline: 'end', block: 'nearest' });
      }
    }
  };

  // Listen for admin package updates
  useEffect(() => {
    const handleUpdate = () => {
      const updated = currentType === 'hajj' ? getHajjPackages() : getUmrahPackages();
      setPackages(updated);
      if (updated.length > 0) setSelectedPackage(updated[0]);
    };
    window.addEventListener('umrahPackagesUpdated', handleUpdate);
    window.addEventListener('hajjPackagesUpdated', handleUpdate);
    return () => {
      window.removeEventListener('umrahPackagesUpdated', handleUpdate);
      window.removeEventListener('hajjPackagesUpdated', handleUpdate);
    };
  }, [currentType]);

  // Update scroll status on mount and resize
  useEffect(() => {
    updateScrollStatus();
    window.addEventListener('resize', updateScrollStatus);
    return () => window.removeEventListener('resize', updateScrollStatus);
  }, [packages]);

  // Calculate pricing
  const basePricePerPerson = selectedPackage?.prices[roomType] || 33500;
  const subtotal = (basePricePerPerson * adultsCount) + (childrenCount * (basePricePerPerson * 0.7)) + (infantsCount * 5000);
  const finalPrice = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const clean = couponCode.trim().toUpperCase();
    if (!clean) return;

    if (clean === 'JOURA10' || clean === 'INTRIP10' || clean === 'BARAKA' || clean === 'HAJJ') {
      const discount = Math.round(subtotal * 0.10);
      setDiscountAmount(discount);
      setCouponMessage(`تم تطبيق كود البركة! خصم 10% بقيمة ${discount.toLocaleString()} ج.م`);
    } else if (clean === 'WELCOME' || clean === 'OMRAH') {
      const discount = 2000;
      setDiscountAmount(discount);
      setCouponMessage(`تم تطبيق كود الترحيب! خصم بقيمة 2,000 ج.م`);
    } else {
      setDiscountAmount(0);
      setCouponMessage('كود الخصم غير صالح أو منتهي. جرب كود: BARAKA أو JOURA10');
    }
  };

  const handleSelectPackageAndScroll = (pkg, defaultRoom = 'quad') => {
    setSelectedPackage(pkg);
    setRoomType(defaultRoom);
    const formElem = document.getElementById('religious-booking-form');
    if (formElem) {
      formElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    setBookingError('');
    setSubmitting(true);

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const waClientLink = cleanPhone.startsWith('0') 
      ? `https://wa.me/2${cleanPhone}` 
      : `https://wa.me/${cleanPhone}`;

    const reference = (currentType === 'hajj' ? 'HAJ-' : 'UMR-') + Math.floor(100000 + Math.random() * 900000);
    const roomLabel = roomType === 'double' ? 'ثنائية (Double)' : roomType === 'triple' ? 'ثلاثية (Triple)' : roomType === 'quad' ? 'رباعية (Quad)' : 'مفردة (Single)';

    const religiousWhatsAppMessage = `🕋 *طلب حجز برنامج ${currentType === 'hajj' ? 'حج' : 'عمرة'} جديد - Joura Travel*
━━━━━━━━━━━━━━━━━━
📌 *بيانات البرنامج الديني:*
• نوع الرحلة: ${currentType === 'hajj' ? 'حج مبارك' : 'عمرة مقبولة'}
• اسم البرنامج: ${selectedPackage?.title || 'برنامج معتمد'}
• الموعد المفضل للسفر: ${travelDate || preferredMonth || 'حسب المتاح'}
• عدد الأفراد: ${adultsCount} بالغين | ${childrenCount} أطفال | ${infantsCount} رضع
• نوع الغرفة: ${roomLabel}

👤 *بيانات العميل للتواصل المباشر:*
• الاسم بالكامل: ${fullName}
• رقم الهاتف: ${phone}
• البريد الإلكتروني: ${email || (user ? user.email : 'غير متوفر')}
${additionalDetails ? `• طلبات خاصة أو ملاحظات: ${additionalDetails}\n` : ''}
💰 *الحساب والأسعار:*
• المبلغ الإجمالي التقديري: ${finalPrice.toLocaleString()} ج.م
${couponCode ? `• كود الخصم: ${couponCode} (-${discountAmount} ج.م)\n` : ''}• كود الحجز: #${reference}
━━━━━━━━━━━━━━━━━━
📲 *اضغط هنا لمراسلة العميل على واتساب:*
${waClientLink}

📞 *رابط الاتصال الهاتفي بالعميل:*
tel:${phone}`;

    const adminWhatsAppNumber = '201025924914'; // +20 10 25924914 (01025924914)
    const waUrl = `https://api.whatsapp.com/send?phone=${adminWhatsAppNumber}&text=${encodeURIComponent(religiousWhatsAppMessage)}`;

    // Automatically open WhatsApp with all the application data without getting blocked by popup blocker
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
      tripTitle: `${selectedPackage?.title || 'برنامج رحلة دينية'} (${currentType === 'hajj' ? 'حج' : 'عمرة'})`,
      bookingRef: reference,
      customerName: fullName,
      customerPhone: phone,
      customerEmail: user ? user.email : '',
      travelDate: travelDate || preferredMonth,
      peopleCount: adultsCount + childrenCount + infantsCount,
      selectedHotel: roomLabel,
      additionalDetails,
      finalTotalPrice: finalPrice
    });

    try {
      const notesCombined = `[رحلة ${currentType === 'hajj' ? 'حج' : 'عمرة'}] نوع الغرفة: ${roomLabel} | البالغين: ${adultsCount} | الأطفال: ${childrenCount} | الرضع: ${infantsCount} | ${additionalDetails ? 'ملاحظات: ' + additionalDetails : ''}`;

      const payload = {
        tripId: 1,
        customerName: fullName,
        customerPhone: phone,
        customerEmail: user ? user.email : 'guest@jouratravel.com',
        numberOfPeople: adultsCount + childrenCount + infantsCount,
        travelDate: travelDate,
        selectedHotel: `${selectedPackage.title} - ${roomLabel}`,
        couponCode: couponCode || null,
        discountAmount: discountAmount,
        isCouples: roomType === 'double',
        marriageProofNote: roomType === 'double' ? 'حجز غرفة ثنائية' : '',
        additionalDetails: notesCombined
      };

      const res = await bookingsApi.create(payload);
      setBookingSuccess({
        ...res.data,
        bookingReference: res.data?.id || reference,
        customerName: fullName,
        customerPhone: phone,
        totalPrice: finalPrice,
        waUrl
      });
    } catch (err) {
      console.error(err);
      setBookingError('تم استلام طلبك المبدئي بنجاح! وسيتواصل معك مستشار رحلات الحج والعمرة خلال دقائق.');
      setBookingSuccess({
        bookingReference: reference,
        customerName: fullName,
        customerPhone: phone,
        totalPrice: finalPrice,
        waUrl
      });
    } finally {
      setSubmitting(false);
    }
  };

  const isHajj = currentType === 'hajj';

  return (
    <div className="bg-white min-h-screen text-right font-['Cairo',sans-serif]">
      
      {/* 1. TOP BANNER: Matching in-trip.com Navy Blue Header with Golden Title & Emblem */}
      <section className="bg-[#0a3871] text-white py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
        {/* Subtle decorative Islamic pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          
          {/* Sub-Tabs Switcher Pill: Toggle between Umrah and Hajj */}
          <div className="inline-flex bg-black/40 backdrop-blur-md p-1.5 rounded-2xl border border-white/20 shadow-2xl">
            <button
              type="button"
              onClick={() => handleSwitchType('umrah')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer flex items-center gap-2 ${
                !isHajj 
                  ? 'bg-[#ffcc00] text-slate-950 shadow-lg scale-105' 
                  : 'text-white hover:text-amber-300'
              }`}
            >
              <Moon className="w-4 h-4 fill-current" />
              <span>{t('tabUmrahBtn')}</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchType('hajj')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer flex items-center gap-2 ${
                isHajj 
                  ? 'bg-[#ffcc00] text-slate-950 shadow-lg scale-105' 
                  : 'text-white hover:text-amber-300'
              }`}
            >
              <Tent className="w-4 h-4" />
              <span>{t('tabHajjBtn')}</span>
            </button>
          </div>

          {/* Golden Yellow Title from Screenshot */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#ffcc00] tracking-tight drop-shadow-md">
            {isHajj 
              ? t('religiousHeroTitleHajj')
              : t('religiousHeroTitleUmrah')}
          </h1>

          {/* Center Emblem Illustration */}
          <div className="relative w-64 h-48 sm:w-80 sm:h-56 mx-auto flex items-center justify-center">
            <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-gradient-to-t from-sky-400/30 to-emerald-400/20 border-2 border-white/20 backdrop-blur-xs flex items-center justify-center shadow-2xl relative overflow-hidden">
              <div className="absolute bottom-4 inset-x-0 flex justify-center items-end gap-1.5 opacity-90">
                <div className="w-16 h-16 bg-gradient-to-t from-emerald-700 to-emerald-500 rounded-t-full relative shadow-lg">
                  <div className="w-1 h-3 bg-amber-400 mx-auto -mt-2 rounded-t" />
                </div>
                <div className="w-16 h-16 bg-slate-950 border-t-2 border-amber-400 shadow-2xl relative z-10 flex flex-col justify-between p-1">
                  <div className="h-2 border-b border-amber-400/80 w-full" />
                  <div className="w-3 h-5 bg-amber-400 rounded-t-sm self-end" />
                </div>
                <div className="w-4 h-24 bg-slate-100/90 rounded-t-md relative flex flex-col items-center">
                  <div className="w-2 h-4 bg-amber-400 rounded-t-full -mt-2" />
                  <div className="w-full h-1 bg-amber-500 mt-2" />
                </div>
              </div>
              <div className="absolute bottom-1 inset-x-0 h-8 bg-gradient-to-t from-[#0a3871] to-transparent" />
            </div>

            <div className={`absolute -bottom-2 ${isRtl ? '-left-2 sm:left-4 -rotate-12' : '-right-2 sm:right-4 rotate-12'} z-20 transform hover:scale-105 transition duration-500`}>
              <div className="bg-white text-[#0a3871] p-3 sm:p-4 rounded-full shadow-2xl border-2 border-amber-400 flex items-center justify-center">
                <Plane className="w-8 h-8 sm:w-10 sm:h-10 text-[#0a3871] fill-[#0a3871]" />
              </div>
            </div>
          </div>

          <p className="text-blue-100 text-xs sm:text-sm font-semibold max-w-xl mx-auto leading-relaxed">
            {isHajj
              ? t('religiousHeroDescHajj')
              : t('religiousHeroDescUmrah')}
          </p>
        </div>
      </section>

      {/* 2. SECTION: الفنادق و الأسعار (Matching Screenshot with 1-Click Slider) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {isHajj ? t('hotelsAndPricingHajj') : t('hotelsAndPricing')}
          </h2>
          <div className="flex justify-center items-center gap-1.5 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {isRtl ? `استعرض باقات ${isHajj ? 'الحج' : 'العمرة'} المتاحة وأسعار الغرف الثنائية والثلاثية والرباعية` : `Browse available ${isHajj ? 'Hajj' : 'Umrah'} packages and room occupancy rates`}
          </p>
        </div>

        {/* Packages Horizontal Carousel / Slider Container */}
        <div className="relative group px-1">
          
          {/* Scroll Right Button (السابق) */}
          {packages.length > 3 && (
            <button
              type="button"
              onClick={handlePrevSlide}
              disabled={!canScrollPrev}
              aria-label="السابق"
              className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#0a3871] shadow-2xl border border-slate-200 flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="w-6 h-6 stroke-[3]" />
            </button>
          )}

          {/* Scroll Left Button (التالي) */}
          {packages.length > 3 && (
            <button
              type="button"
              onClick={handleNextSlide}
              disabled={!canScrollNext}
              aria-label="التالي"
              className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#0a3871] shadow-2xl border border-slate-200 flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6 stroke-[3]" />
            </button>
          )}

          {/* Scrollable Cards Wrapper */}
          <div 
            ref={sliderRef}
            onScroll={updateScrollStatus}
            className="flex gap-6 overflow-x-auto pb-6 pt-2 px-1 scroll-smooth snap-x snap-mandatory scrollbar-none"
          >
            {packages.map((pkg, idx) => (
              <div 
                key={pkg.id || idx}
                data-card="true"
                ref={(el) => (cardRefs.current[idx] = el)}
                className={`w-[88%] sm:w-[48%] lg:w-[calc(33.333%-1.05rem)] shrink-0 snap-start bg-white rounded-3xl overflow-hidden border-2 transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl hover:-translate-y-1 ${
                  selectedPackage?.id === pkg.id 
                    ? 'border-[#0a3871] ring-4 ring-blue-100' 
                    : 'border-slate-200 hover:border-blue-400'
                }`}
              >
                {/* Poster Header */}
                <div>
                  <div className="relative h-56 bg-slate-950 overflow-hidden">
                    <img 
                      src={pkg.posterUrl} 
                      alt={pkg.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    
                    {/* Badge */}
                    <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-black px-3 py-1 rounded-full shadow-md">
                      {pkg.badge || (isHajj ? 'حج معتمد' : 'عمرة معتمدة')}
                    </div>

                    <div className="absolute bottom-4 right-4 left-4 text-white">
                      <span className="text-[11px] font-bold text-amber-300 block mb-1">
                        {pkg.season} • {pkg.durationText}
                      </span>
                      <h3 className="text-base sm:text-lg font-black leading-snug drop-shadow-md">
                        {pkg.title}
                      </h3>
                    </div>
                  </div>

                  {/* Pricing Table (غرفة ثنائية / ثلاثية / رباعية) */}
                  <div className="p-5 space-y-4">
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
                      <span className="text-[11px] font-bold text-slate-400 block mb-2">
                        {t('roomPricingDistribution')}
                      </span>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                          <span className="text-[10px] font-bold text-slate-500 block">{t('roomDouble')}</span>
                          <div className="text-xs sm:text-sm font-black text-[#0a3871] mt-0.5">
                            {pkg.prices.double.toLocaleString()}
                          </div>
                          <span className="text-[9px] text-slate-400">{t('perPersonCur')}</span>
                        </div>

                        <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                          <span className="text-[10px] font-bold text-slate-500 block">{t('roomTriple')}</span>
                          <div className="text-xs sm:text-sm font-black text-[#0a3871] mt-0.5">
                            {pkg.prices.triple.toLocaleString()}
                          </div>
                          <span className="text-[9px] text-slate-400">{t('perPersonCur')}</span>
                        </div>

                        <div className="bg-blue-50/80 p-2.5 rounded-xl border border-blue-200">
                          <span className="text-[10px] font-bold text-blue-800 block">{t('roomQuad')}</span>
                          <div className="text-xs sm:text-sm font-black text-blue-900 mt-0.5">
                            {pkg.prices.quad.toLocaleString()}
                          </div>
                          <span className="text-[9px] text-blue-600 font-semibold">{t('bestValue')}</span>
                        </div>
                      </div>
                    </div>

                    {/* Hotels Information */}
                    <div className="space-y-2 text-xs">
                      <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Building2 className="w-4 h-4 text-[#0a3871] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 block">{t('makkahHotelLabel')}</strong>
                          <span className="text-slate-600">{pkg.makkahHotel}</span>
                          <span className="text-[10px] text-emerald-700 block font-bold mt-0.5">({pkg.makkahDistance})</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Building2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 block">{t('madinahHotelLabel')}</strong>
                          <span className="text-slate-600">{pkg.madinahHotel}</span>
                          <span className="text-[10px] text-emerald-700 block font-bold mt-0.5">({pkg.madinahDistance})</span>
                        </div>
                      </div>

                      {pkg.mashairDetails && (
                        <div className="flex items-start gap-2 bg-emerald-50/70 p-3 rounded-xl border border-emerald-100 text-emerald-900">
                          <Tent className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <div>
                            <strong className="block text-emerald-950 font-black">{t('mashairCampsLabel')}</strong>
                            <span className="text-[11px] leading-relaxed">{pkg.mashairDetails}</span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-2 bg-amber-50/50 p-2.5 rounded-xl border border-amber-200/50 text-slate-700 font-semibold">
                        <Plane className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span className="text-[11px] truncate">{pkg.airline}</span>
                      </div>
                    </div>

                    {/* Included features */}
                    <div>
                      <span className="text-[11px] font-bold text-slate-500 block mb-1.5">{t('packageInclusions')}</span>
                      <ul className="space-y-1 text-[11px] text-slate-600">
                        {pkg.features.slice(0, 4).map((f, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>

                {/* Action Button */}
                <div className="p-5 pt-0 border-t border-slate-100 mt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectPackageAndScroll(pkg, 'quad')}
                    className="w-full bg-[#0a3871] hover:bg-[#072852] text-white font-black text-xs py-3 rounded-xl transition duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-900/10"
                  >
                    <span>{t('selectPackageBookNow')}</span>
                    <ArrowRight className={`w-4 h-4 ${isRtl ? '' : 'rotate-180'}`} />
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Interactive Dots Indicator */}
        <div className="flex justify-center items-center gap-2 mt-6">
          {packages.map((_, i) => (
            <button 
              key={i} 
              type="button"
              onClick={() => scrollToCard(i)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeSlide === i 
                  ? 'w-8 bg-[#0a3871] shadow-xs' 
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
              title={`الانتقال إلى الباقة ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 3. SECTION: Booking Form */}
      <section id="religious-booking-form" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-2xl mx-auto">
          
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {isHajj ? t('bookHajjNow') : t('bookUmrahNow')}
            </h2>
            <div className="flex justify-center items-center gap-1.5 mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              {t('religiousFormSubtitle')}
            </p>
          </div>

          {bookingSuccess ? (
            <div className="bg-white p-8 rounded-3xl border border-emerald-200 shadow-xl text-center space-y-4 animate-in fade-in zoom-in-95">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-9 h-9" />
              </div>
              <h3 className="text-xl font-black text-slate-900">
                {isHajj 
                  ? (isRtl ? 'حجاً مبروراً وذنباً مغفوراً مقدماً!' : 'Blessed Hajj Ahead! Reservation Received') 
                  : (isRtl ? 'تقبل الله مقدماً! تم تسجيل طلب الحجز بنجاح' : 'Umrah Request Submitted Successfully!')}
              </h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                {isRtl ? `شكراً لاختيارك جورا ترافيل (Joura Travel) لرحلات ${isHajj ? 'الحج' : 'العمرة'}. رقم مرجع حجزك هو:` : `Thank you for choosing Joura Travel. Your booking reference is:`}
                <span className="font-mono font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded mx-1">
                  #{bookingSuccess.bookingReference}
                </span>
              </p>
              <div className={`bg-slate-50 p-4 rounded-2xl text-xs space-y-1 text-slate-700 max-w-sm mx-auto border border-slate-100 ${isRtl ? 'text-right' : 'text-left'}`}>
                <div><strong>{isRtl ? 'الاسم:' : 'Name:'}</strong> {fullName}</div>
                <div><strong>{isRtl ? 'رقم الهاتف للتواصل:' : 'Phone Number:'}</strong> <a href={`tel:${phone}`} className="text-blue-700 font-bold hover:underline">{phone}</a></div>
                <div><strong>{isRtl ? 'البرنامج:' : 'Package:'}</strong> {selectedPackage?.title}</div>
                <div><strong>{isRtl ? 'المبلغ الإجمالي التقديري:' : 'Estimated Total:'}</strong> {finalPrice.toLocaleString()} {t('egp')}</div>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={bookingSuccess.waUrl || `https://wa.me/201025924914?text=${encodeURIComponent(`السلام عليكم جورا ترافيل، قمت بحجز ${isHajj ? 'حج' : 'عمرة'} برقم مرجع: ${bookingSuccess.bookingReference} باسم ${fullName}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20"
                >
                  <Phone className="w-4 h-4" />
                  <span>{isRtl ? 'إرسال الطلب لواتساب 01025924914' : 'Send to WhatsApp (+20 10 25924914)'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setBookingSuccess(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-6 py-3 rounded-xl transition cursor-pointer"
                >
                  {isRtl ? 'حجز طلب آخر' : 'Book Another'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitBooking} className={`bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-5 text-xs ${isRtl ? 'text-right' : 'text-left'}`}>
              
              {/* Full Name */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isRtl ? 'الاسم بالكامل *' : 'Full Name *'}</label>
                <input
                  type="text"
                  required
                  placeholder={isRtl ? "اكتب اسم المسافر ثلاثي كما في جواز السفر" : "Full name as in passport"}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isRtl ? 'رقم الهاتف (واتساب) *' : 'Phone Number (WhatsApp) *'}</label>
                <input
                  type="tel"
                  required
                  placeholder="01xxxxxxxxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]"
                />
              </div>

              {/* Travel Date */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isRtl ? 'تاريخ السفر المطلوب *' : 'Desired Travel Date *'}</label>
                <input
                  type="date"
                  required
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]"
                />
              </div>

              {/* Package & Hotel selection */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isHajj ? (isRtl ? 'برنامج الحج المختار' : 'Selected Hajj Package') : (isRtl ? 'الفندق / برنامج العمرة المختار' : 'Selected Umrah Package')}
                </label>
                <select
                  value={selectedPackage?.id}
                  onChange={(e) => {
                    const found = packages.find(p => p.id === e.target.value);
                    if (found) setSelectedPackage(found);
                  }}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-[#0a3871] focus:outline-none focus:border-[#0a3871]"
                >
                  {packages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} - ({p.durationText})
                    </option>
                  ))}
                </select>
              </div>

              {/* Room Type Selector */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">{t('roomTypeSelector')}</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setRoomType('double')}
                    className={`p-2.5 rounded-xl border text-center transition cursor-pointer font-bold ${
                      roomType === 'double'
                        ? 'border-[#0a3871] bg-blue-50 text-[#0a3871] ring-2 ring-blue-100'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    <span>{t('roomDouble')}</span>
                    <span className="block text-[10px] font-mono mt-0.5">
                      {selectedPackage?.prices.double.toLocaleString()} {t('egp')}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRoomType('triple')}
                    className={`p-2.5 rounded-xl border text-center transition cursor-pointer font-bold ${
                      roomType === 'triple'
                        ? 'border-[#0a3871] bg-blue-50 text-[#0a3871] ring-2 ring-blue-100'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    <span>{t('roomTriple')}</span>
                    <span className="block text-[10px] font-mono mt-0.5">
                      {selectedPackage?.prices.triple.toLocaleString()} {t('egp')}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRoomType('quad')}
                    className={`p-2.5 rounded-xl border text-center transition cursor-pointer font-bold ${
                      roomType === 'quad'
                        ? 'border-[#0a3871] bg-blue-50 text-[#0a3871] ring-2 ring-blue-100'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    <span>{t('roomQuad')} ({t('bestValue')})</span>
                    <span className="block text-[10px] font-mono mt-0.5">
                      {selectedPackage?.prices.quad.toLocaleString()} {t('egp')}
                    </span>
                  </button>
                </div>
              </div>

              {/* Counts: Adults, Children, Infants */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">{t('adultsCountLabel')}</label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={adultsCount}
                    onChange={(e) => setAdultsCount(Math.max(1, Number(e.target.value)))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-center"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">{t('childrenCountLabel')}</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={childrenCount}
                    onChange={(e) => setChildrenCount(Math.max(0, Number(e.target.value)))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-center"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">{t('infantsCountLabel')}</label>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    value={infantsCount}
                    onChange={(e) => setInfantsCount(Math.max(0, Number(e.target.value)))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-center"
                  />
                </div>
              </div>

              {/* Additional Details */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isRtl ? 'تفاصيل إضافية' : 'Special Notes or Requests'}</label>
                <textarea
                  rows={2}
                  placeholder={isRtl ? "أي طلبات خاصة بخصوص قرب الغرف، كبار سن، كرسي متحرك، أو تفضيل خطوط طيران معينة..." : "Special requests regarding rooms, elderly assistance, wheelchair, airlines..."}
                  value={additionalDetails}
                  onChange={(e) => setAdditionalDetails(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                />
              </div>

              {/* Coupon Code */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isRtl ? 'قسيمة الخصم' : 'Discount Promo Code'}</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={isRtl ? "كود الخصم (مثال: BARAKA أو JOURA10)" : "Promo code (e.g. JOURA10)"}
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2.5 rounded-xl font-bold cursor-pointer"
                  >
                    {isRtl ? 'تطبيق' : 'Apply'}
                  </button>
                </div>
                {couponMessage && (
                  <p className={`text-[11px] font-bold mt-1.5 ${discountAmount > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                    {couponMessage}
                  </p>
                )}
              </div>

              {/* Total Summary */}
              <div className="bg-blue-50/80 p-4 rounded-2xl border border-blue-200/80 flex justify-between items-center">
                <div>
                  <span className="text-[11px] font-bold text-slate-500 block">{t('estimatedTotal')}</span>
                  <div className="text-xl sm:text-2xl font-black text-[#0a3871]">
                    {finalPrice.toLocaleString()} <span className="text-xs font-bold">{t('egp')}</span>
                  </div>
                </div>
                {discountAmount > 0 && (
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-lg">
                    {isRtl ? `خصم: -${discountAmount.toLocaleString()} ج.م` : `Discount: -${discountAmount.toLocaleString()} EGP`}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#0a3871] hover:bg-[#072852] text-white font-black text-sm py-4 rounded-xl transition duration-200 shadow-xl shadow-blue-900/20 cursor-pointer disabled:opacity-50"
              >
                {submitting ? (isRtl ? 'جاري تسجيل الطلب...' : 'Submitting Request...') : (isRtl ? 'تأكيد طلب الحجز الآن' : 'Confirm Pilgrimage Reservation Now')}
              </button>

            </form>
          )}

        </div>
      </section>

      {/* 4. SECTION: ليه تسافر مع جورا ترافيل ؟ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-slate-100">
        <div className="text-center mb-10">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {isHajj 
              ? (isRtl ? 'ليه تؤدي فريضة الحج مع جورا ترافيل ؟' : 'Why Perform Hajj with Joura Travel?') 
              : (isRtl ? 'ليه تسافر مع جورا ترافيل ؟' : 'Why Choose Joura Travel?')}
          </h2>
          <div className="flex justify-center items-center gap-1.5 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          
          <div className="flex flex-col items-center space-y-3 p-6 rounded-2xl bg-slate-50/60 border border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 text-[#0a2240] flex items-center justify-center shadow-sm">
              <Award className="w-7 h-7 text-[#d4af37]" />
            </div>
            <h3 className="font-black text-slate-800 text-sm">
              {isHajj 
                ? (isRtl ? 'باقات حج معتمدة رسمياً' : 'Official Licensed Hajj Packages') 
                : (isRtl ? 'عروض مميزة تناسب جميع الميزانيات' : 'Packages Tailored to All Budgets')}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isHajj
                ? (isRtl ? 'كافة برامجنا مرخصة من وزارة السياحة المصرية وغرفة الشركات بتأشيرات حج نظامية موثقة دون أي مخاطرة.' : 'Fully licensed by the Egyptian Ministry of Tourism with verified official Hajj visas.')
                : (isRtl ? 'نوفر لك تشكيلة واسعة من برامج العمرة الاقتصادية والـ 5 نجوم بأفضل الأسعار الرسمية دون أي مصاريف خفية.' : 'A wide selection of economy and 5-star Umrah packages with transparent pricing and no hidden fees.')}
            </p>
          </div>

          <div className="flex flex-col items-center space-y-3 p-6 rounded-2xl bg-slate-50/60 border border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shadow-sm">
              <Clock className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="font-black text-slate-800 text-sm">
              {isHajj 
                ? (isRtl ? 'مخيمات منى وعرفات المطورة' : 'Upgraded Air-conditioned Camps') 
                : (isRtl ? 'دعم على مدار الساعة لضمان راحتك' : '24/7 Dedicated Support')}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isHajj
                ? (isRtl ? 'خيام فندقية مكيفة بموقع متميز بمجر الكبش بمنى وعرفات مع بوفيهات مفتوحة وخدمات رعاية متكاملة.' : 'Hotel-standard air-conditioned tents in prime locations at Mina and Arafat with open buffets.')
                : (isRtl ? 'فريق خدمة عملاء متواجد على مدار 24/7 للإجابة على استفساراتك وتيسير كافة إجراءات السفر والتأشيرة.' : 'Our customer support team is available round-the-clock to guide your pilgrimage journey.')}
            </p>
          </div>

          <div className="flex flex-col items-center space-y-3 p-6 rounded-2xl bg-slate-50/60 border border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center shadow-sm">
              <Users className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="font-black text-slate-800 text-sm">
              {isHajj 
                ? (isRtl ? 'علماء ووعاظ لشرح المناسك خطوة بخطوة' : 'Expert Religious Mentors') 
                : (isRtl ? 'فريق ذو خبرة لمساعدتك في كل خطوة' : 'Experienced Tour Leaders')}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isHajj
                ? (isRtl ? 'مرافقة دينية وطبية كاملة طوال أيام المناسك والتشريق لضمان أداء الفريضة على الوجه الأكمل.' : 'Full medical and religious guidance throughout the sacred pilgrimage days.')
                : (isRtl ? 'مشرفون دينيون وإداريون معتمدون يرافقون الفوج من لحظة السفر بمطار القاهرة وحتى العودة بسلامة الله.' : 'Certified scholars and administrators accompany groups from departure until safe return.')}
            </p>
          </div>

        </div>
      </section>

      {/* 5. SECTION: آراء عملائنا (Facebook Reviews) */}
      <ReviewsSection 
        facebookUrl="https://www.facebook.com/photo?fbid=122125994151374919&set=pcb.122125994229374919"
      />

    </div>
  );
}
