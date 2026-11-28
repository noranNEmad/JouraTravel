import React from 'react';
import { Clock, MapPin, Users, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function TripCard({ trip, onSelectTrip }) {
  const { isRtl, t, translateDestName, translateTripTitle } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const discountPercent = trip.originalPrice && trip.originalPrice > trip.price 
    ? Math.round(((trip.originalPrice - trip.price) / trip.originalPrice) * 100) 
    : null;

  return (
    <div className={`bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl hover:border-amber-200 transition-all duration-300 flex flex-col group ${isRtl ? 'text-right' : 'text-left'}`}>
      {/* Card Image */}
      <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
        <img
          src={trip.mainImageUrl || "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"}
          alt={trip.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

        {/* Badges */}
        <div className={`absolute top-3 ${isRtl ? 'right-3' : 'left-3'} flex flex-wrap gap-1.5`}>
          {trip.isFeatured && (
            <span className="bg-amber-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-sm">
              {isRtl ? 'مميزة ⭐' : 'Featured ⭐'}
            </span>
          )}
          {discountPercent && (
            <span className="bg-rose-500 text-white text-[11px] font-bold px-2 py-1 rounded-lg shadow-sm">
              {isRtl ? `خصم ${discountPercent}%` : `${discountPercent}% OFF`}
            </span>
          )}
        </div>

        {/* Destination & Category pills */}
        <div className="absolute bottom-3 right-3 left-3 flex justify-between items-center text-white text-xs">
          <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-semibold">{trip.destination ? translateDestName(trip.destination.name) : (isRtl ? 'مصر' : 'Egypt')}</span>
          </div>

          <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg text-slate-200">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{trip.durationDays} {t('days')} / {trip.durationNights} {t('nights')}</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition line-clamp-1 mb-2">
            {translateTripTitle ? translateTripTitle(trip.title) : trip.title}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
            {trip.shortDescription || trip.description}
          </p>
        </div>

        {/* Seats & Price */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-slate-900">{trip.price.toLocaleString()}</span>
              <span className="text-xs text-slate-500 font-bold">{t('egp')} / {t('perPerson')}</span>
            </div>
            {trip.originalPrice && trip.originalPrice > trip.price && (
              <span className="text-xs text-slate-400 line-through">
                {trip.originalPrice.toLocaleString()} {t('egp')}
              </span>
            )}
          </div>

          <button
            onClick={() => onSelectTrip(trip)}
            className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-500 text-amber-700 hover:text-white px-4 py-2.5 rounded-xl text-xs font-bold transition group/btn cursor-pointer"
          >
            <span>{t('bookNow')}</span>
            <ArrowIcon className="w-3.5 h-3.5 transform group-hover/btn:-translate-x-0.5 transition" />
          </button>
        </div>

        {/* Available seats */}
        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-400">
          <Users className="w-3.5 h-3.5" />
          <span>
            {isRtl ? 'متبقي ' : 'Remaining '}
            <strong className="text-amber-600">{trip.availableSeats}</strong> 
            {isRtl ? ' مقاعد فقط' : ' seats only'}
          </span>
        </div>
      </div>
    </div>
  );
}
