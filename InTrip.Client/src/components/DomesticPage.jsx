import React, { useState, useEffect } from 'react';
import { 
  Umbrella, Snowflake, Gift, ArrowLeft, ArrowRight, ArrowDown, Sparkles, 
  Filter, CheckCircle2, MapPin, Clock 
} from 'lucide-react';
import TripCard from './TripCard';
import LiveWeatherWidget from './LiveWeatherWidget';
import { useLanguage } from '../context/LanguageContext';

export default function DomesticPage({ trips, onSelectTrip, initialSeason = null }) {
  const { isRtl, t } = useLanguage();
  const [selectedSeason, setSelectedSeason] = useState(initialSeason);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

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
    ? (isRtl ? 'رحلات الصيف والمصايف (دهب، شرم الشيخ، الغردقة)' : 'Summer & Beach Trips (Dahab, Sharm, Hurghada)')
    : selectedSeason === 'winter'
      ? (isRtl ? 'رحلات الشتاء والدفء (سيوة، أسوان، النوبة، سفاري)' : 'Winter & Warmth (Siwa, Aswan, Nubia, Safari)')
      : selectedSeason === 'eid'
        ? (isRtl ? 'باقات وعروض رحلات إجازة العيد' : 'Holiday & Eid Vacation Deals')
        : (isRtl ? 'جميع رحلات السياحة الداخلية المتاحة' : 'All Available Domestic Egypt Trips');

  return (
    <div className={`bg-white min-h-screen py-10 ${isRtl ? 'text-right' : 'text-left'} font-['Cairo',sans-serif]`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title & Breadcrumb */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0a3871] bg-blue-50 px-3.5 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{t('domesticHeading')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#0a3871]">
            {isRtl ? 'اختر نوع وموسم رحلتك' : 'Choose Your Travel Season'}
          </h1>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">
            {t('domesticSubheading')}
          </p>
        </div>

        {/* 3 Main Season Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: Summer */}
          <div 
            onClick={() => handleSeasonClick('summer')}
            className={`relative rounded-2xl border-2 ${
              selectedSeason === 'summer' 
                ? 'border-amber-500 ring-4 ring-amber-500/20 shadow-2xl bg-amber-50/20' 
                : 'border-[#0a3871] hover:border-amber-500 hover:shadow-xl'
            } bg-white p-8 sm:p-10 flex flex-col items-center justify-between text-center transition-all duration-300 cursor-pointer group transform hover:-translate-y-1`}
          >
            <div className={`absolute top-0 ${isRtl ? 'right-0 rounded-tr-xl rounded-bl-xl' : 'left-0 rounded-tl-xl rounded-br-xl'} bg-[#008a20] text-white text-[10px] font-black tracking-wider px-3.5 py-1 uppercase shadow-xs`}>
              EXCLUSIVE
            </div>

            <div className="my-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 flex items-center justify-center text-[#0a3871] group-hover:scale-110 group-hover:bg-[#0a3871] group-hover:text-white transition duration-300 shadow-sm">
                <Umbrella className="w-10 h-10 stroke-[1.8]" />
              </div>
              <h3 className="text-2xl font-black text-[#0a3871] mt-5 mb-1 group-hover:text-amber-600 transition">
                {isRtl ? 'رحلات الصيف' : 'Summer Holidays'}
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                {isRtl ? 'دهب، شرم الشيخ، الغردقة، مرسى علم' : 'Dahab, Sharm, Hurghada, Marsa Alam'}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); handleSeasonClick('summer'); }}
              className="w-full max-w-[200px] bg-gradient-to-r from-[#0052cc] to-[#0a3871] hover:from-[#0a3871] hover:to-[#0052cc] text-white font-black py-3 px-6 rounded-xl shadow-md shadow-blue-900/20 text-sm transition transform group-hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{isRtl ? 'خطط رحلتك' : 'Plan Trip'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Winter */}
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
                {isRtl ? 'رحلات الشتاء' : 'Winter & Nile Trips'}
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                {isRtl ? 'سيوة، أسوان، الأقصر، الفيوم' : 'Siwa, Aswan, Luxor, Fayoum'}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); handleSeasonClick('winter'); }}
              className="w-full max-w-[200px] bg-gradient-to-r from-[#0052cc] to-[#0a3871] hover:from-[#0a3871] hover:to-[#0052cc] text-white font-black py-3 px-6 rounded-xl shadow-md shadow-blue-900/20 text-sm transition transform group-hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{isRtl ? 'خطط رحلتك' : 'Plan Trip'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Eid & Holidays */}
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
                {isRtl ? 'رحلات العيد' : 'Holiday & Eid Trips'}
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                {isRtl ? 'إجازات الأعياد وعطلات نهاية الأسبوع' : 'Long weekends and holiday getaways'}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); handleSeasonClick('eid'); }}
              className="w-full max-w-[200px] bg-gradient-to-r from-[#0052cc] to-[#0a3871] hover:from-[#0a3871] hover:to-[#0052cc] text-white font-black py-3 px-6 rounded-xl shadow-md shadow-blue-900/20 text-sm transition transform group-hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{isRtl ? 'خطط رحلتك' : 'Plan Trip'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Live Weather Widget for Top Tourist Destinations */}
        <div className="my-8">
          <LiveWeatherWidget onSelectCity={(city) => {
            if (city.includes('شرم') || city.includes('دهب')) {
              setSelectedSeason('summer');
            } else if (city.includes('سيوة') || city.includes('الأقصر')) {
              setSelectedSeason('winter');
            }
            scrollToTrips();
          }} />
        </div>

        {/* Trips Display Section */}
        <div id="season-trips" className="pt-8 border-t border-slate-100">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-black text-slate-900">{currentTitle}</h2>
              <p className="text-xs text-slate-500 mt-1">
                {isRtl ? `عرض ${displayedTrips.length} رحلة متاحة للحجز المباشر` : `Showing ${displayedTrips.length} trips available for booking`}
              </p>
            </div>

            {selectedSeason && (
              <button
                onClick={() => setSelectedSeason(null)}
                className="text-xs text-amber-600 hover:text-amber-700 font-bold bg-amber-50 px-3.5 py-1.5 rounded-xl border border-amber-200 transition cursor-pointer"
              >
                {isRtl ? 'عرض كل الرحلات بدون تصفية' : 'Show All Trips'}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedTrips.map((trip) => (
              <TripCard 
                key={trip.id} 
                trip={trip} 
                onSelectTrip={onSelectTrip} 
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
