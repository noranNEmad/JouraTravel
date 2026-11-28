import React, { useState, useEffect, useRef } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  User,
  LogOut,
  ShieldCheck,
  Calendar,
  Phone,
  Compass,
  Globe,
  Mail,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar({
  user,
  onOpenAuth,
  onLogout,
  onOpenMyBookings,
  onOpenAdmin,
  activeTab,
  setActiveTab,
  onSelectSeason,
  onSelectReligiousTab,
}) {
  const { lang, toggleLanguage, t, isRtl } = useLanguage();
  const [domesticOpen, setDomesticOpen] = useState(false);
  const [religiousOpen, setReligiousOpen] = useState(false);
  const domesticRef = useRef(null);
  const religiousRef = useRef(null);

  const ArrowIcon = isRtl ? ChevronLeft : ChevronRight;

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
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#0a2240] shadow-xl text-white font-['Cairo',sans-serif]">
      {/* Top micro announcement bar */}
      <div className="bg-[#071a33] text-slate-300 text-[11px] py-1.5 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[#d4af37] font-semibold">
              <Compass className="w-3.5 h-3.5" /> {t("topAnnouncement")}
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <a
              href="tel:+201025924914"
              className="hidden md:inline-flex items-center gap-1.5 hover:text-[#d4af37] transition font-bold"
            >
              <span>{t("customerSupport")}</span>
              <span
                dir="ltr"
                className="font-mono text-[#d4af37] tracking-wider font-extrabold"
              >
                +20 10 25924914
              </span>
            </a>
            <span className="hidden lg:inline text-white/30">|</span>
            <a
              href="mailto:jouratours@gmail.com"
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-[#d4af37] transition font-bold text-slate-300"
            >
              <Mail className="w-3 h-3 text-[#d4af37]" />
              <span dir="ltr">jouratours@gmail.com</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/201025924914"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-bold transition"
            >
              <Phone className="w-3 h-3" />
              <span>{t("whatsappSupport")}</span>
              <span
                dir="ltr"
                className="font-mono tracking-wider font-extrabold"
              >
                01025924914
              </span>
            </a>

            <span className="text-white/20">|</span>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-[11px] text-amber-300 hover:text-amber-200 font-bold transition cursor-pointer bg-white/10 hover:bg-white/20 px-2.5 py-0.5 rounded-full border border-amber-300/30"
              title={lang === "ar" ? "Switch to English" : "التحويل للعربية"}
            >
              <Globe className="w-3 h-3" />
              <span>{lang === "ar" ? "English (EN)" : "العربية (AR)"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Brand Logo & Navigation Links */}
        <div className="flex items-center gap-4 lg:gap-6 xl:gap-8">
          {/* Joura Travel Logo matching uploaded image */}
          <div
            onClick={() => setActiveTab("home")}
            className="flex items-center gap-3 cursor-pointer group select-none py-1 shrink-0"
          >
            <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-[#d4af37]/60 shadow-lg group-hover:scale-105 transition duration-200 bg-[#071a33]">
              <img
                src="/joura-logo.jpg"
                alt="Joura Travel"
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className={`leading-tight whitespace-nowrap ${isRtl ? "text-right" : "text-left"}`}
            >
              <div className="text-xl font-black tracking-tight text-white flex items-center gap-1.5">
                <span className="text-white drop-shadow-sm">Joura</span>
                <span className="text-[#d4af37] font-bold drop-shadow-sm">
                  Travel
                </span>
              </div>
              <div className="text-[10px] text-amber-200/90 font-serif tracking-widest italic">
                Travel with Intention
              </div>
            </div>
          </div>

          {/* Navigation Links with Dropdowns */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-5 text-[13px] xl:text-sm font-bold whitespace-nowrap">
            {/* 1. الرئيسية */}
            <button
              onClick={() => {
                setActiveTab("home");
                setDomesticOpen(false);
                setReligiousOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`hover:text-amber-400 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "home"
                  ? "text-amber-400 font-extrabold"
                  : "text-white"
              }`}
            >
              {t("home")}
            </button>

            {/* 2. السياحة الداخلية with click toggle */}
            <div
              ref={domesticRef}
              className="relative whitespace-nowrap shrink-0"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDomesticOpen((prev) => !prev);
                  setReligiousOpen(false);
                }}
                className={`flex items-center gap-1 transition cursor-pointer py-2 select-none whitespace-nowrap ${
                  activeTab === "domestic"
                    ? "text-amber-400 font-extrabold"
                    : "text-white hover:text-amber-400"
                }`}
              >
                <span className="whitespace-nowrap">{t("domestic")}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 shrink-0 ${domesticOpen ? "rotate-180 text-amber-400" : ""}`}
                />
              </button>

              {/* Dropdown Menu */}
              {domesticOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute top-full ${isRtl ? "right-0" : "left-0"} w-52 bg-white text-slate-800 rounded-xl shadow-2xl py-2 border border-slate-100 animate-in fade-in zoom-in-95 duration-150 z-50`}
                >
                  <button
                    onClick={() => {
                      setActiveTab("domestic");
                      setDomesticOpen(false);
                    }}
                    className={`w-full ${isRtl ? "text-right" : "text-left"} px-4 py-2 text-[11px] font-bold text-amber-600 hover:bg-amber-50 flex items-center justify-between transition cursor-pointer border-b border-slate-100`}
                  >
                    <span>
                      {isRtl ? "عرض كافة رحلات مصر" : "All Egypt Trips"}
                    </span>
                    <ArrowIcon className="w-3.5 h-3.5 text-amber-500" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectSeason
                        ? onSelectSeason("summer")
                        : setActiveTab("domestic");
                      setDomesticOpen(false);
                    }}
                    className={`w-full ${isRtl ? "text-right" : "text-left"} px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-600 flex items-center justify-between transition cursor-pointer border-b border-slate-100`}
                  >
                    <span>
                      {isRtl ? "رحلات الصيف والشواطئ" : "Summer & Beach Trips"}
                    </span>
                    <ArrowIcon className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectSeason
                        ? onSelectSeason("winter")
                        : setActiveTab("domestic");
                      setDomesticOpen(false);
                    }}
                    className={`w-full ${isRtl ? "text-right" : "text-left"} px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-600 flex items-center justify-between transition cursor-pointer border-b border-slate-100`}
                  >
                    <span>
                      {isRtl
                        ? "رحلات الشتاء والنايل كروز"
                        : "Winter & Nile Cruise"}
                    </span>
                    <ArrowIcon className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectSeason
                        ? onSelectSeason("eid")
                        : setActiveTab("domestic");
                      setDomesticOpen(false);
                    }}
                    className={`w-full ${isRtl ? "text-right" : "text-left"} px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-600 flex items-center justify-between transition cursor-pointer`}
                  >
                    <span>
                      {isRtl ? "رحلات إجازات الأعياد" : "Holiday & Eid Trips"}
                    </span>
                    <ArrowIcon className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>
              )}
            </div>

            {/* 3. السياحة الدينية with click toggle */}
            <div
              ref={religiousRef}
              className="relative whitespace-nowrap shrink-0"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setReligiousOpen((prev) => !prev);
                  setDomesticOpen(false);
                }}
                className={`flex items-center gap-1 transition cursor-pointer py-2 select-none whitespace-nowrap ${
                  activeTab === "religious"
                    ? "text-amber-400 font-extrabold"
                    : "text-white hover:text-amber-400"
                }`}
              >
                <span className="whitespace-nowrap">{t("religious")}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 shrink-0 ${religiousOpen ? "rotate-180 text-amber-400" : ""}`}
                />
              </button>

              {/* Dropdown Menu */}
              {religiousOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute top-full ${isRtl ? "right-0" : "left-0"} w-52 bg-white text-slate-800 rounded-xl shadow-2xl py-2 border border-slate-100 animate-in fade-in zoom-in-95 duration-150 z-50`}
                >
                  <button
                    onClick={() => {
                      onSelectReligiousTab
                        ? onSelectReligiousTab("umrah")
                        : setActiveTab("religious");
                      setReligiousOpen(false);
                    }}
                    className={`w-full ${isRtl ? "text-right" : "text-left"} px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-600 flex items-center justify-between transition cursor-pointer border-b border-slate-100`}
                  >
                    <span>{t("umrah")}</span>
                    <ArrowIcon className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectReligiousTab
                        ? onSelectReligiousTab("hajj")
                        : setActiveTab("religious");
                      setReligiousOpen(false);
                    }}
                    className={`w-full ${isRtl ? "text-right" : "text-left"} px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-600 flex items-center justify-between transition cursor-pointer`}
                  >
                    <span>{t("hajj")}</span>
                    <ArrowIcon className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>
              )}
            </div>

            {/* 4. السياحة الخارجية */}
            <button
              onClick={() => {
                setActiveTab("outbound");
                setDomesticOpen(false);
                setReligiousOpen(false);
              }}
              className={`hover:text-amber-400 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "outbound"
                  ? "text-amber-400 font-extrabold"
                  : "text-white"
              }`}
            >
              {t("outbound")}
            </button>

            {/* 5. الطيران و التأشيرات */}
            <button
              onClick={() => {
                setActiveTab("flights");
                setDomesticOpen(false);
                setReligiousOpen(false);
              }}
              className={`hover:text-amber-400 transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "flights"
                  ? "text-amber-400 font-extrabold"
                  : "text-white"
              }`}
            >
              {t("flights")}
            </button>
          </nav>
        </div>

        {/* Left side: User Controls & Language Toggle */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {user ? (
            <div className="flex items-center gap-2.5 sm:gap-3">
              {user.role === "Admin" ? (
                <button
                  onClick={onOpenAdmin}
                  className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-md transition cursor-pointer shrink-0"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t("adminPanel")}</span>
                </button>
              ) : (
                <button
                  onClick={onOpenMyBookings}
                  className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0"
                >
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>{t("myBookings")}</span>
                </button>
              )}

              <div className="flex items-center gap-2 bg-white/10 py-1.5 px-3 rounded-xl border border-white/10 shrink-0">
                <div className="w-7 h-7 rounded-lg bg-amber-500 text-slate-900 flex items-center justify-center text-xs font-black">
                  {user.fullName ? user.fullName[0].toUpperCase() : "U"}
                </div>
                <div
                  className={`hidden sm:block ${isRtl ? "text-right" : "text-left"}`}
                >
                  <p className="text-xs font-bold text-white leading-tight whitespace-nowrap">
                    {user.fullName
                      ? user.fullName.replace(/intrip/gi, "Joura")
                      : isRtl
                        ? "مستخدم"
                        : "User"}
                  </p>
                  <span
                    className={`text-[10px] font-semibold whitespace-nowrap ${user.role === "Admin" ? "text-purple-300" : "text-amber-300"}`}
                  >
                    {user.role === "Admin" ? t("systemAdmin") : t("traveler")}
                  </span>
                </div>
              </div>

              <button
                onClick={onLogout}
                title={t("logout")}
                className="p-2 text-white/70 hover:text-rose-400 hover:bg-white/10 rounded-xl transition cursor-pointer"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth("login")}
                className="text-white hover:text-amber-400 font-bold text-xs px-3 py-2 rounded-xl transition cursor-pointer"
              >
                {t("login")}
              </button>
              <button
                onClick={() => onOpenAuth("register")}
                className="bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-slate-900 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition cursor-pointer"
              >
                {t("register")}
              </button>
            </div>
          )}

          {/* Clean Vertical Divider */}
          <div className="h-6 w-px bg-white/20 mx-0.5 hidden sm:block" />

          {/* Language Toggle Button at outermost edge */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition cursor-pointer shrink-0 shadow-sm"
            title={lang === "ar" ? "Switch to English" : "التحويل للعربية"}
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-extrabold">
              {lang === "ar" ? "EN" : "عربي"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="lg:hidden flex overflow-x-auto gap-4 px-4 py-2.5 bg-[#072a56] text-xs font-bold whitespace-nowrap scrollbar-none border-t border-white/10">
        <button
          onClick={() => setActiveTab("home")}
          className={`${activeTab === "home" ? "text-amber-400" : "text-slate-300"}`}
        >
          {t("home")}
        </button>
        <button
          onClick={() => setActiveTab("domestic")}
          className={`${activeTab === "domestic" ? "text-amber-400" : "text-slate-300"}`}
        >
          {t("domestic")}
        </button>
        <button
          onClick={() => {
            if (onSelectReligiousTab) onSelectReligiousTab("umrah");
            else setActiveTab("religious");
          }}
          className={`${activeTab === "religious" ? "text-amber-400" : "text-slate-300"}`}
        >
          {t("religious")}
        </button>
        <button
          onClick={() => setActiveTab("outbound")}
          className={`${activeTab === "outbound" ? "text-amber-400" : "text-slate-300"}`}
        >
          {t("outbound")}
        </button>
        <button
          onClick={() => setActiveTab("flights")}
          className={`${activeTab === "flights" ? "text-amber-400" : "text-slate-300"}`}
        >
          {t("flights")}
        </button>
      </div>
    </header>
  );
}
