import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronDown, ChevronLeft, MapPin, User, LogOut, ShieldCheck, 
  Calendar, Phone, Compass 
} from 'lucide-react';

export default function Navbar({ 
  user, 
  onOpenAuth, 
  onLogout, 
  onOpenMyBookings, 
  onOpenAdmin, 
  activeTab, 
  setActiveTab,
  onSelectSeason,
  onSelectReligiousTab
}) {
  const [domesticOpen, setDomesticOpen] = useState(false);
  const [religiousOpen, setReligiousOpen] = useState(false);
  const domesticRef = useRef(null);
  const religiousRef = useRef(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (domesticRef.current && !domesticRef.current.contains(e.target)) {
        setDomesticOpen(false);
      }
      if (religiousRef.current && !religiousRef.current.contains(e.target)) {
        setReligiousOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#0a2240] shadow-xl text-white font-['Cairo',sans-serif]">
      {/* Top micro announcement bar */}
      <div className="bg-[#071a33] text-slate-300 text-[11px] py-1.5 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[#d4af37] font-semibold">
              <Compass className="w-3.5 h-3.5" /> أفضل عروض الرحلات والسياحة مع جورا ترافيل
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <a href="tel:+201025924914" className="hidden md:inline-flex items-center gap-1.5 hover:text-[#d4af37] transition font-bold">
              <span>خدمة العملاء والحجز:</span>
              <span dir="ltr" className="font-mono text-[#d4af37] tracking-wider font-extrabold">+20 10 25924914</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a 
              href="https://wa.me/201025924914" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-bold transition"
            >
              <Phone className="w-3 h-3" />
              <span>تواصل عبر الواتساب:</span>
              <span dir="ltr" className="font-mono tracking-wider font-extrabold">01025924914</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Right side: Brand Logo & Navigation Links (RTL layout) */}
        <div className="flex items-center gap-4 lg:gap-6 xl:gap-8">
          
          {/* Joura Travel Logo matching uploaded image */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group select-none py-1 shrink-0"
          >
            <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-[#d4af37]/60 shadow-lg group-hover:scale-105 transition duration-200 bg-[#071a33]">
              <img src="/joura-logo.jpg" alt="Joura Travel" className="w-full h-full object-cover" />
            </div>

            <div className="text-right leading-tight whitespace-nowrap">
              <div className="text-xl font-black tracking-tight text-white flex items-center gap-1.5">
                <span className="text-white drop-shadow-sm">Joura</span>
                <span className="text-[#d4af37] font-bold drop-shadow-sm">Travel</span>
              </div>
              <div className="text-[10px] text-amber-200/90 font-serif tracking-widest italic">
                Travel with Intention
              </div>
            </div>
          </div>

          {/* Navigation Links with Dropdowns matching the screenshot */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[13px] xl:text-sm font-bold whitespace-nowrap">
            
            {/* 1. الرئيسية */}
            <button
              onClick={() => { 
                setActiveTab('home'); 
                setDomesticOpen(false);
                setReligiousOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' }); 
              }}
              className={`hover:text-amber-400 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'home' ? 'text-amber-400 font-extrabold' : 'text-white'
              }`}
            >
              الرئيسية
            </button>

            {/* 2. السياحة الداخلية with click toggle */}
            <div ref={domesticRef} className="relative whitespace-nowrap shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDomesticOpen(prev => !prev);
                  setReligiousOpen(false);
                }}
                className={`flex items-center gap-1 transition cursor-pointer py-2 select-none whitespace-nowrap ${
                  activeTab === 'domestic' ? 'text-amber-400 font-extrabold' : 'text-white hover:text-amber-400'
                }`}
              >
                <span className="whitespace-nowrap">السياحة الداخلية</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 shrink-0 ${domesticOpen ? 'rotate-180 text-amber-400' : ''}`} />
              </button>

              {/* Dropdown Menu - exact style from screenshot */}
              {domesticOpen && (
                <div 
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-full right-0 w-48 bg-white text-slate-800 rounded-xl shadow-2xl py-2 border border-slate-100 animate-in fade-in zoom-in-95 duration-150 z-50"
                >
                  <button
                    onClick={() => { setActiveTab('domestic'); setDomesticOpen(false); }}
                    className="w-full text-right px-4 py-2 text-[11px] font-bold text-amber-600 hover:bg-amber-50 flex items-center justify-between transition cursor-pointer border-b border-slate-100"
                  >
                    <span>عرض كافة رحلات مصر</span>
                    <ChevronLeft className="w-3.5 h-3.5 text-amber-500" />
                  </button>
                  <button
                    onClick={() => { onSelectSeason ? onSelectSeason('summer') : setActiveTab('domestic'); setDomesticOpen(false); }}
                    className="w-full text-right px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-600 flex items-center justify-between transition cursor-pointer border-b border-slate-100"
                  >
                    <span>رحلات الصيف</span>
                    <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => { onSelectSeason ? onSelectSeason('winter') : setActiveTab('domestic'); setDomesticOpen(false); }}
                    className="w-full text-right px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-600 flex items-center justify-between transition cursor-pointer border-b border-slate-100"
                  >
                    <span>رحلات الشتاء</span>
                    <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => { onSelectSeason ? onSelectSeason('eid') : setActiveTab('domestic'); setDomesticOpen(false); }}
                    className="w-full text-right px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-600 flex items-center justify-between transition cursor-pointer"
                  >
                    <span>رحلات العيد</span>
                    <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>
              )}
            </div>

            {/* 3. السياحة الدينية with click toggle */}
            <div ref={religiousRef} className="relative whitespace-nowrap shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setReligiousOpen(prev => !prev);
                  setDomesticOpen(false);
                }}
                className={`flex items-center gap-1 transition cursor-pointer py-2 select-none whitespace-nowrap ${
                  activeTab === 'religious' ? 'text-amber-400 font-extrabold' : 'text-white hover:text-amber-400'
                }`}
              >
                <span className="whitespace-nowrap">السياحة الدينية</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 shrink-0 ${religiousOpen ? 'rotate-180 text-amber-400' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {religiousOpen && (
                <div 
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-full right-0 w-48 bg-white text-slate-800 rounded-xl shadow-2xl py-2 border border-slate-100 animate-in fade-in zoom-in-95 duration-150 z-50"
                >
                  <button
                    onClick={() => { 
                      onSelectReligiousTab ? onSelectReligiousTab('umrah') : setActiveTab('religious'); 
                      setReligiousOpen(false); 
                    }}
                    className="w-full text-right px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-600 flex items-center justify-between transition cursor-pointer border-b border-slate-100"
                  >
                    <span>برامج رحلات العمرة</span>
                    <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => { 
                      onSelectReligiousTab ? onSelectReligiousTab('hajj') : setActiveTab('religious'); 
                      setReligiousOpen(false); 
                    }}
                    className="w-full text-right px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-600 flex items-center justify-between transition cursor-pointer"
                  >
                    <span>رحلات الحج</span>
                    <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>
              )}
            </div>

            {/* 4. السياحة الخارجية */}
            <button
              onClick={() => {
                setActiveTab('outbound');
                setDomesticOpen(false);
                setReligiousOpen(false);
              }}
              className={`hover:text-amber-400 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'outbound' ? 'text-amber-400 font-extrabold' : 'text-white'
              }`}
            >
              السياحة الخارجية
            </button>

            {/* 5. الطيران والتأشيرات */}
            <button
              onClick={() => {
                setActiveTab('flights');
                setDomesticOpen(false);
                setReligiousOpen(false);
              }}
              className={`hover:text-amber-400 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'flights' ? 'text-amber-400 font-extrabold' : 'text-white'
              }`}
            >
              الطيران و التأشيرات
            </button>

            {/* 6. فيديوهات ترفيهية */}
            <button
              onClick={() => {
                setActiveTab('home');
                setDomesticOpen(false);
                setReligiousOpen(false);
                setTimeout(() => {
                  const el = document.getElementById('entertainment');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="flex items-center gap-1.5 hover:text-amber-400 transition cursor-pointer text-white whitespace-nowrap shrink-0"
            >
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
              <span className="whitespace-nowrap">فيديوهات ترفيهية</span>
            </button>

          </nav>
        </div>

        {/* Left side: Auth / Admin Controls */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2">
              {user.role === 'Admin' ? (
                <button
                  onClick={onOpenAdmin}
                  className="flex items-center gap-1.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-md transition cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>لوحة الأدمن</span>
                </button>
              ) : (
                <button
                  onClick={onOpenMyBookings}
                  className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>حجوزاتي</span>
                </button>
              )}

              <div className="flex items-center gap-2 bg-white/10 py-1.5 px-3 rounded-xl border border-white/10 shrink-0">
                <div className="w-7 h-7 rounded-lg bg-amber-500 text-slate-900 flex items-center justify-center text-xs font-black">
                  {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-xs font-bold text-white leading-tight whitespace-nowrap">
                    {user.fullName ? user.fullName.replace(/intrip/gi, 'Joura') : 'مستخدم'}
                  </p>
                  <span className={`text-[10px] font-semibold whitespace-nowrap ${user.role === 'Admin' ? 'text-purple-300' : 'text-amber-300'}`}>
                    {user.role === 'Admin' ? 'مدير النظام' : 'مسافر'}
                  </span>
                </div>
              </div>

              <button
                onClick={onLogout}
                title="تسجيل الخروج"
                className="p-2 text-white/70 hover:text-rose-400 hover:bg-white/10 rounded-xl transition cursor-pointer"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="text-white hover:text-amber-400 font-bold text-xs px-3 py-2 rounded-xl transition cursor-pointer"
              >
                تسجيل الدخول
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-slate-900 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition cursor-pointer"
              >
                إنشاء حساب
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="lg:hidden flex overflow-x-auto gap-4 px-4 py-2.5 bg-[#072a56] text-xs font-bold whitespace-nowrap scrollbar-none border-t border-white/10">
        <button
          onClick={() => setActiveTab('home')}
          className={`${activeTab === 'home' ? 'text-amber-400' : 'text-slate-300'}`}
        >
          الرئيسية
        </button>
        <button
          onClick={() => setActiveTab('domestic')}
          className={`${activeTab === 'domestic' ? 'text-amber-400' : 'text-slate-300'}`}
        >
          السياحة الداخلية
        </button>
        <div className="flex flex-col gap-1.5 py-1">
          <button
            onClick={() => {
              if (onSelectReligiousTab) onSelectReligiousTab('umrah');
              else setActiveTab('religious');
            }}
            className={`text-right text-xs font-bold transition flex items-center justify-between ${activeTab === 'religious' ? 'text-amber-400' : 'text-slate-300'}`}
          >
            <span>السياحة الدينية (العمرة والحج)</span>
            <span className="text-[10px] text-amber-300 bg-amber-400/20 px-1.5 py-0.5 rounded">🕋 🕌</span>
          </button>
          <div className="flex items-center gap-3 pr-2 text-[11px]">
            <button
              onClick={() => onSelectReligiousTab ? onSelectReligiousTab('umrah') : setActiveTab('religious')}
              className="text-slate-300 hover:text-amber-400 font-semibold"
            >
              • برامج العمرة
            </button>
            <button
              onClick={() => onSelectReligiousTab ? onSelectReligiousTab('hajj') : setActiveTab('religious')}
              className="text-slate-300 hover:text-amber-400 font-semibold"
            >
              • رحلات الحج
            </button>
          </div>
        </div>
        <button
          onClick={() => setActiveTab('outbound')}
          className={`${activeTab === 'outbound' ? 'text-amber-400' : 'text-slate-300'}`}
        >
          السياحة الخارجية
        </button>
        <button
          onClick={() => setActiveTab('flights')}
          className={`${activeTab === 'flights' ? 'text-amber-400' : 'text-slate-300'}`}
        >
          الطيران والتأشيرات
        </button>
        <button
          onClick={() => {
            setActiveTab('home');
            setTimeout(() => {
              const el = document.getElementById('entertainment');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
          className="text-slate-300 hover:text-amber-400 flex items-center gap-1 shrink-0"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          <span>فيديوهات ترفيهية</span>
        </button>
      </div>
    </header>
  );
}
