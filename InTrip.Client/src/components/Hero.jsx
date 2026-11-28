import React from 'react';
import { Search, MapPin, Tag, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero({ destinations, categories, filters, setFilters, onSearch }) {
  const { isRtl, t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#071a33] py-20 lg:py-32 text-white">
      {/* Background Image: Joura Travel Fjord & Mountain Landscape */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-45 mix-blend-luminosity scale-105 transform duration-1000"
        style={{ backgroundImage: `url('/joura-hero.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071a33] via-[#0a2240]/80 to-[#071a33]/90" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 bg-[#d4af37]/15 backdrop-blur-md border border-[#d4af37]/40 px-5 py-2 rounded-full text-xs font-bold text-[#f3e5ab] mb-6 shadow-lg shadow-black/20">
          <Sparkles className="w-4 h-4 text-[#d4af37]" />
          <span>Joura Travel • Travel with Intention | {t('heroBadge')}</span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto drop-shadow-md">
          {t('heroTitle1')}{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f5e6b3] to-[#c5a059]">
            Joura Travel
          </span>{' '}
          {t('heroTitle2')}
        </h1>

        <p className="mt-5 text-lg sm:text-xl text-slate-200 max-w-2xl mx-auto font-normal leading-relaxed drop-shadow-sm">
          {t('heroDesc')}
        </p>

        {/* Search & Filter Bar */}
        <div className="mt-10 max-w-4xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-2xl shadow-black/50 text-slate-800 border-2 border-[#d4af37]/30">
          <form 
            onSubmit={(e) => { e.preventDefault(); onSearch(); }}
            className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 items-center"
          >
            {/* Search Keyword */}
            <div className="relative">
              <label className={`block text-[11px] font-bold text-slate-500 mb-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                {isRtl ? 'ابحث بالاسم' : 'Search keyword'}
              </label>
              <div className="relative flex items-center">
                <Search className={`w-4 h-4 text-slate-400 absolute ${isRtl ? 'right-3' : 'left-3'} pointer-events-none`} />
                <input
                  type="text"
                  placeholder={t('searchPlaceholder')}
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#d4af37] focus:bg-white transition`}
                />
              </div>
            </div>

            {/* Destination Dropdown */}
            <div>
              <label className={`block text-[11px] font-bold text-slate-500 mb-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                {isRtl ? 'الوجهة' : 'Destination'}
              </label>
              <div className="relative flex items-center">
                <MapPin className={`w-4 h-4 text-slate-400 absolute ${isRtl ? 'right-3' : 'left-3'} pointer-events-none`} />
                <select
                  value={filters.destinationId || ''}
                  onChange={(e) => setFilters({ ...filters, destinationId: e.target.value ? Number(e.target.value) : null })}
                  className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#d4af37] focus:bg-white transition appearance-none cursor-pointer`}
                >
                  <option value="">{t('allDestinations')}</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category Dropdown */}
            <div>
              <label className={`block text-[11px] font-bold text-slate-500 mb-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                {isRtl ? 'نوع الرحلة' : 'Category'}
              </label>
              <div className="relative flex items-center">
                <Tag className={`w-4 h-4 text-slate-400 absolute ${isRtl ? 'right-3' : 'left-3'} pointer-events-none`} />
                <select
                  value={filters.categoryId || ''}
                  onChange={(e) => setFilters({ ...filters, categoryId: e.target.value ? Number(e.target.value) : null })}
                  className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#d4af37] focus:bg-white transition appearance-none cursor-pointer`}
                >
                  <option value="">{t('allCategories')}</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search Button */}
            <div className="sm:col-span-3 lg:col-span-1 pt-4 sm:pt-0">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#c5a059] to-[#e5b85a] hover:from-[#b89047] hover:to-[#d4af37] text-[#071a33] font-black py-3 px-6 rounded-xl shadow-lg shadow-[#c5a059]/30 transition transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#071a33]" />
                <span>{t('searchButton')}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
