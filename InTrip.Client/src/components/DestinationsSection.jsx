import React from 'react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function DestinationsSection({ destinations, onSelectDestination }) {
  const { isRtl, t, translateDestName } = useLanguage();

  return (
    <section id="destinations-section" className={`py-16 bg-slate-50 ${isRtl ? 'text-right' : 'text-left'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div>
            <span className="text-amber-600 text-xs font-bold uppercase tracking-wider">{t('destBadge')}</span>
            <h2 className="text-3xl font-black text-slate-900 mt-1">{t('destTitle')}</h2>
          </div>
          <p className="text-slate-500 text-sm max-w-md mt-2 sm:mt-0">
            {t('destSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              onClick={() => onSelectDestination(dest.id)}
              className="group relative rounded-2xl overflow-hidden aspect-4/5 cursor-pointer shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <img
                src={dest.imageUrl}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
              
              <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                <div className="flex items-center gap-1 text-amber-400 text-xs font-medium mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t('egypt')}</span>
                </div>
                <h3 className="text-lg font-black">{translateDestName(dest.name)}</h3>
                <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">{dest.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
