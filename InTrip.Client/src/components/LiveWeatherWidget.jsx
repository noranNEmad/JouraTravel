import React, { useState, useEffect } from 'react';
import { 
  Sun, CloudSun, Wind, MapPin, Sparkles, 
  Thermometer, Waves, Compass, RefreshCw, ArrowLeft, ArrowRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const DEFAULT_WEATHER_DATA = [
  {
    id: 'sharm',
    cityAr: 'شرم الشيخ',
    cityEn: 'Sharm El-Sheikh',
    temp: 26,
    conditionAr: 'مشمس ودافئ',
    conditionEn: 'Sunny & Warm',
    tipAr: '🏊‍♂️ مثالي للسباحة واليخوت وسنوركلينج رأس محمد',
    tipEn: '🏊‍♂️ Ideal for yachting, diving & Ras Mohamed',
    wind: 14,
    humidity: 48,
    icon: 'sun',
    accentColor: 'from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-500',
    lat: 27.9158,
    lon: 34.3299
  },
  {
    id: 'dahab',
    cityAr: 'دهب',
    cityEn: 'Dahab',
    temp: 25,
    conditionAr: 'نسيم معتدل وصافٍ',
    conditionEn: 'Clear & Fresh Breeze',
    tipAr: '🤿 ممتاز للغطس في البلو هول وسهرة الجبل',
    tipEn: '🤿 Perfect for Blue Hole diving & mountain nights',
    wind: 18,
    humidity: 52,
    icon: 'waves',
    accentColor: 'from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-500',
    lat: 28.5097,
    lon: 34.5136
  },
  {
    id: 'siwa',
    cityAr: 'سيوة',
    cityEn: 'Siwa Oasis',
    temp: 23,
    conditionAr: 'طقس صحراوي صافٍ وممتع',
    conditionEn: 'Clear Pleasant Desert Sky',
    tipAr: '🚙 رائع لسفاري بحر الرمال وبحيرات الملح',
    tipEn: '🚙 Great for Great Sand Sea safari & salt lakes',
    wind: 11,
    humidity: 42,
    icon: 'cloud-sun',
    accentColor: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-500',
    lat: 29.2032,
    lon: 25.5195
  },
  {
    id: 'luxor',
    cityAr: 'الأقصر',
    cityEn: 'Luxor',
    temp: 27,
    conditionAr: 'شمس دافئة وطقس شتوي مثالي',
    conditionEn: 'Warm Sun & Ideal Winter Weather',
    tipAr: '🎈 رائع لمنطاد الفجر وزيارة المعابد والنايل كروز',
    tipEn: '🎈 Best for hot air balloons & Nile cruise',
    wind: 9,
    humidity: 38,
    icon: 'sun',
    accentColor: 'from-yellow-500/20 to-amber-500/10 border-yellow-500/30 text-yellow-500',
    lat: 25.6872,
    lon: 32.6396
  }
];

export default function LiveWeatherWidget({ onSelectCity }) {
  const { isRtl, t } = useLanguage();
  const [weatherData, setWeatherData] = useState(DEFAULT_WEATHER_DATA);
  const [isLive, setIsLive] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch live weather data asynchronously from Open-Meteo in the client browser
  useEffect(() => {
    let isMounted = true;

    async function fetchLiveWeather() {
      try {
        const promises = DEFAULT_WEATHER_DATA.map(async (item) => {
          try {
            const res = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${item.lat}&longitude=${item.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Africa%2FCairo`,
              { cache: 'no-store' }
            );
            if (!res.ok) return item;
            const data = await res.json();
            if (data && data.current) {
              const liveTemp = Math.round(data.current.temperature_2m);
              const liveWind = Math.round(data.current.wind_speed_10m);
              const liveHumidity = Math.round(data.current.relative_humidity_2m);
              return {
                ...item,
                temp: liveTemp,
                wind: liveWind || item.wind,
                humidity: liveHumidity || item.humidity
              };
            }
            return item;
          } catch {
            return item;
          }
        });

        const updated = await Promise.all(promises);
        if (isMounted) {
          setWeatherData(updated);
          setIsLive(true);
          setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }
      } catch {
        // Keep fallback data seamlessly
      }
    }

    fetchLiveWeather();
    return () => { isMounted = false; };
  }, []);

  const renderIcon = (type) => {
    switch (type) {
      case 'waves':
        return <Waves className="w-5 h-5 text-cyan-500" />;
      case 'cloud-sun':
        return <CloudSun className="w-5 h-5 text-emerald-500" />;
      default:
        return <Sun className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <section className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-['Cairo',sans-serif]">
      <div className="bg-gradient-to-r from-[#071a33] via-[#0a2240] to-[#071a33] rounded-3xl p-4 sm:p-6 shadow-xl border border-[#d4af37]/30 text-white relative overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Header Bar */}
        <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 mb-4 border-b border-white/10 ${isRtl ? 'text-right' : 'text-left'}`}>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shadow-inner">
              <Sun className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-sm sm:text-base text-white flex items-center gap-1.5">
                  <span>{isRtl ? 'حالة الطقس المباشرة لأشهر الوجهات' : 'Live Weather for Top Destinations'}</span>
                </h3>
                <span className="flex items-center gap-1 text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{isRtl ? 'مباشر اليوم' : 'Live Today'}</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5">
                {isRtl 
                  ? 'تعرف على درجات الحرارة والأجواء الآن في شرم الشيخ، دهب، سيوة، والأقصر لاختيار وجهتك المثالية'
                  : 'Check current temperatures and conditions in Sharm, Dahab, Siwa & Luxor to plan your perfect getaway'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            {lastUpdated && (
              <span className="hidden md:inline text-slate-400 font-mono">
                {isRtl ? `آخر تحديث: ${lastUpdated}` : `Updated: ${lastUpdated}`}
              </span>
            )}
            <span className="text-amber-400/80 text-[10px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-xl">
              {isRtl ? 'اضغط على أي مدينة لمشاهدة رحلاتها' : 'Click any city to view its trips'}
            </span>
          </div>
        </div>

        {/* 4 Destination Weather Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {weatherData.map((w) => {
            const cityName = isRtl ? w.cityAr : w.cityEn;
            const condition = isRtl ? w.conditionAr : w.conditionEn;
            const tip = isRtl ? w.tipAr : w.tipEn;

            return (
              <div
                key={w.id}
                onClick={() => onSelectCity && onSelectCity(w.cityAr)}
                className="group relative bg-white/5 hover:bg-white/10 rounded-2xl p-4 border border-white/10 hover:border-[#d4af37] transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1 shadow-md hover:shadow-xl hover:shadow-amber-500/5 select-none"
              >
                {/* City Name & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-black text-sm text-white group-hover:text-amber-400 transition flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{cityName}</span>
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      {renderIcon(w.icon)}
                    </div>
                  </div>

                  {/* Temperature & Condition */}
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-black text-amber-400 tracking-tight font-mono">
                      {w.temp}°
                    </span>
                    <span className="text-xs text-slate-200 font-bold">
                      {condition}
                    </span>
                  </div>

                  {/* Activity Recommendation Tip */}
                  <p className="text-[11px] text-slate-300 leading-snug line-clamp-2 bg-black/20 p-2 rounded-xl border border-white/5 mb-3">
                    {tip}
                  </p>
                </div>

                {/* Bottom Stats & Action link */}
                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      <Wind className="w-3 h-3 text-slate-400" />
                      <span>{w.wind} {isRtl ? 'كم/س' : 'km/h'}</span>
                    </span>
                    <span>•</span>
                    <span>{w.humidity}% {isRtl ? 'رطوبة' : 'Hum'}</span>
                  </div>

                  <span className="text-amber-400 font-bold group-hover:underline flex items-center gap-0.5">
                    <span>{isRtl ? 'عروض الرحلات' : 'View Trips'}</span>
                    {isRtl ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
