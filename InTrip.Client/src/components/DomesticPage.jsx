import React, { useState, useEffect } from 'react';
import { 
  Umbrella, Snowflake, Gift, ArrowLeft, ArrowDown, Sparkles, 
  Filter, CheckCircle2, MapPin, Clock 
} from 'lucide-react';
import TripCard from './TripCard';

export default function DomesticPage({ trips, onSelectTrip, initialSeason = null }) {
  const [selectedSeason, setSelectedSeason] = useState(initialSeason);

  useEffect(() => {
    if (initialSeason) {
      setSelectedSeason(initialSeason);
      setTimeout(() => {
        scrollToTrips();
      }, 150);
    }
  }, [initialSeason]);

  const scrollToTrips = () => {
    const el = document.getElementById('season-trips');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSeasonClick = (season) => {
    setSelectedSeason(season);
    setTimeout(() => {
      scrollToTrips();
    }, 100);
  };

  // Filter domestic trips accurately
  const summerTrips = trips.filter(t => 
    t.title?.includes('دهب') || 
    t.title?.includes('شرم') || 
    t.title?.includes('الغردقة') || 
    t.destination?.name?.includes('دهب') || 
    t.destination?.name?.includes('شرم') || 
    t.destination?.name?.includes('الغردقة') ||
    t.category?.slug === 'beach-summer'
  );

  const winterTrips = trips.filter(t => 
    t.title?.includes('سيوة') || 
    t.title?.includes('أسوان') || 
    t.title?.includes('النوبة') || 
    t.title?.includes('الفيوم') || 
    t.destination?.name?.includes('سيوة') || 
    t.destination?.name?.includes('أسوان') || 
    t.destination?.name?.includes('الفيوم') ||
    t.category?.slug === 'safari-adventure' ||
    t.category?.slug === 'cultural-heritage'
  );

  const eidTrips = trips; // all holiday trips

  const displayedTrips = selectedSeason === 'summer' 
    ? (summerTrips.length > 0 ? summerTrips : trips)
    : selectedSeason === 'winter' 
      ? (winterTrips.length > 0 ? winterTrips : trips)
      : selectedSeason === 'eid' 
        ? eidTrips 
        : trips;

  const currentTitle = selectedSeason === 'summer' 
    ? 'رحلات الصيف والمصايف (دهب، شرم الشيخ، الغردقة)'
    : selectedSeason === 'winter'
      ? 'رحلات الشتاء والدفء (سيوة، أسوان، النوبة، سفاري)'
      : selectedSeason === 'eid'
        ? 'باقات وعروض رحلات إجازة العيد'
        : 'جميع رحلات السياحة الداخلية المتاحة';

  return (
    <div className="bg-white min-h-screen py-10 text-right font-['Cairo',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title & Breadcrumb */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0a3871] bg-blue-50 px-3.5 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>السياحة الداخلية في مصر</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#0a3871]">
            اختر نوع وموسم رحلتك
          </h1>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">
            اضغط على أي موسم من المواسم الثلاثة لاستعراض وحجز رحلاتك بأسعار تنافسية وبرامج متكاملة
          </p>
        </div>

        {/* 3 Main Season Cards - Matching the exact In-Trip design */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: رحلات الصيف (Right in RTL) */}
          <div 
            onClick={() => handleSeasonClick('summer')}
            className={`relative rounded-2xl border-2 ${
              selectedSeason === 'summer' 
                ? 'border-amber-500 ring-4 ring-amber-500/20 shadow-2xl bg-amber-50/20' 
                : 'border-[#0a3871] hover:border-amber-500 hover:shadow-xl'
            } bg-white p-8 sm:p-10 flex flex-col items-center justify-between text-center transition-all duration-300 cursor-pointer group transform hover:-translate-y-1`}
          >
            {/* Exclusive Tag */}
            <div className="absolute top-0 right-0 bg-[#008a20] text-white text-[10px] font-black tracking-wider px-3.5 py-1 rounded-tr-xl rounded-bl-xl uppercase shadow-xs">
              EXCLUSIVE
            </div>

            <div className="my-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 flex items-center justify-center text-[#0a3871] group-hover:scale-110 group-hover:bg-[#0a3871] group-hover:text-white transition duration-300 shadow-sm">
                <Umbrella className="w-10 h-10 stroke-[1.8]" />
              </div>
              <h3 className="text-2xl font-black text-[#0a3871] mt-5 mb-1 group-hover:text-amber-600 transition">
                رحلات الصيف
              </h3>
              <p className="text-xs text-slate-400 font-medium">دهب، شرم الشيخ، الغردقة، مرسى علم</p>
            </div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); handleSeasonClick('summer'); }}
              className="w-full max-w-[200px] bg-gradient-to-r from-[#0052cc] to-[#0a3871] hover:from-[#0a3871] hover:to-[#0052cc] text-white font-black py-3 px-6 rounded-xl shadow-md shadow-blue-900/20 text-sm transition transform group-hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>خطط رحلتك</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: رحلات الشتاء (Middle) */}
          <div 
            onClick={() => handleSeasonClick('winter')}
            className={`relative rounded-2xl border-2 ${
              selectedSeason === 'winter' 
                ? 'border-amber-500 ring-4 ring-amber-500/20 shadow-2xl bg-amber-50/20' 
                : 'border-[#0a3871] hover:border-amber-500 hover:shadow-xl'
            } bg-white p-8 sm:p-10 flex flex-col items-center justify-between text-center transition-all duration-300 cursor-pointer group transform hover:-translate-y-1`}
          >
            <div className="my-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 flex items-center justify-center text-[#0a3871] group-hover:scale-110 group-hover:bg-[#0a3871] group-hover:text-white transition duration-300 shadow-sm">
                <Snowflake className="w-10 h-10 stroke-[1.8]" />
              </div>
              <h3 className="text-2xl font-black text-[#0a3871] mt-5 mb-1 group-hover:text-amber-600 transition">
                رحلات الشتاء
              </h3>
              <p className="text-xs text-slate-400 font-medium">سيوة، الأقصر وأسوان، النوبة، الفيوم</p>
            </div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); handleSeasonClick('winter'); }}
              className="w-full max-w-[200px] bg-gradient-to-r from-[#0052cc] to-[#0a3871] hover:from-[#0a3871] hover:to-[#0052cc] text-white font-black py-3 px-6 rounded-xl shadow-md shadow-blue-900/20 text-sm transition transform group-hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>خطط رحلتك</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: رحلات العيد (Left in RTL) */}
          <div 
            onClick={() => handleSeasonClick('eid')}
            className={`relative rounded-2xl border-2 ${
              selectedSeason === 'eid' 
                ? 'border-amber-500 ring-4 ring-amber-500/20 shadow-2xl bg-amber-50/20' 
                : 'border-[#0a3871] hover:border-amber-500 hover:shadow-xl'
            } bg-white p-8 sm:p-10 flex flex-col items-center justify-between text-center transition-all duration-300 cursor-pointer group transform hover:-translate-y-1`}
          >
            <div className="my-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 flex items-center justify-center text-[#0a3871] group-hover:scale-110 group-hover:bg-[#0a3871] group-hover:text-white transition duration-300 shadow-sm">
                <Gift className="w-10 h-10 stroke-[1.8]" />
              </div>
              <h3 className="text-2xl font-black text-[#0a3871] mt-5 mb-1 group-hover:text-amber-600 transition">
                رحلات العيد
              </h3>
              <p className="text-xs text-slate-400 font-medium">باقات إجازات عيد الفطر وعيد الأضحى</p>
            </div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); handleSeasonClick('eid'); }}
              className="w-full max-w-[200px] bg-gradient-to-r from-[#0052cc] to-[#0a3871] hover:from-[#0a3871] hover:to-[#0052cc] text-white font-black py-3 px-6 rounded-xl shadow-md shadow-blue-900/20 text-sm transition transform group-hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>خطط رحلتك</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Indicator Callout Banner */}
        <div className="bg-gradient-to-r from-blue-50 via-amber-50 to-blue-50 border border-[#0a3871]/20 rounded-2xl p-4 mb-10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-bold text-xs sm:text-sm text-[#0a3871]">
              {selectedSeason 
                ? `أنت تتصفح حالياً: ${currentTitle}`
                : 'اضغط على أي كرت بالأعلى للتصفية، أو استعرض كل الرحلات بالأسفل مباشرة'}
            </span>
          </div>

          <button
            onClick={scrollToTrips}
            className="flex items-center gap-1.5 text-xs font-black text-amber-700 hover:text-amber-800 bg-white px-3 py-1.5 rounded-lg shadow-xs border border-amber-200 transition cursor-pointer"
          >
            <span>الانتقال للرحلات</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>

        {/* Trips Catalog for Selected Season */}
        <div id="season-trips" className="pt-8 border-t border-slate-200 scroll-mt-24">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <span className="text-amber-600 text-xs font-bold">البرامج والحجوزات المتاحة</span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{currentTitle}</h2>
              <p className="text-xs text-slate-500 mt-0.5">اضغط على "تفاصيل وحجز" على أي رحلة للاطلاع على البرنامج اليومي والحجز الفوري</p>
            </div>

            {selectedSeason && (
              <button
                onClick={() => setSelectedSeason(null)}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl font-bold transition cursor-pointer border border-slate-200"
              >
                إظهار كل الرحلات
              </button>
            )}
          </div>

          {displayedTrips.length === 0 ? (
            <div className="py-20 text-center text-slate-400 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <p className="text-base font-bold text-slate-700">لا توجد رحلات مسجلة في هذا القسم حالياً</p>
              <p className="text-xs mt-1">يمكن لمدير النظام (Admin) إضافة رحلات جديدة من لوحة التحكم</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  onSelectTrip={onSelectTrip}
                />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
