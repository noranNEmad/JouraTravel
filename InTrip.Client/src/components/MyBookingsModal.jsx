import React, { useEffect, useState } from 'react';
import { X, Calendar, Clock, MapPin, Users, AlertCircle, CheckCircle2, Clock3 } from 'lucide-react';
import { bookingsApi } from '../api';
import { useLanguage } from '../context/LanguageContext';

export default function MyBookingsModal({ isOpen, onClose }) {
  const { isRtl, t } = useLanguage();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Handle ESC key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      loadBookings();
    }
  }, [isOpen]);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const res = await bookingsApi.getMyBookings();
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Confirmed':
        return (
          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-lg">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {t('bookingConfirmed')}
          </span>
        );
      case 'Cancelled':
        return (
          <span className="inline-flex items-center gap-1 bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-1 rounded-lg">
            <AlertCircle className="w-3.5 h-3.5 text-rose-600" /> {t('bookingCancelled')}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-lg">
            <Clock3 className="w-3.5 h-3.5 text-amber-600" /> {t('bookingPending')}
          </span>
        );
    }
  };

  return (
    <div 
      onClick={onClose}
      className={`fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 ${isRtl ? 'text-right' : 'text-left'}`}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={isRtl ? 'إغلاق' : 'Close'}
          className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition cursor-pointer`}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">{t('myBookingsTitle')}</h2>
            <p className="text-xs text-slate-500">
              {isRtl ? 'تابع حالة طلبات حجز الرحلات الخاصة بك' : 'Track the live status of your travel bookings'}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-400 text-sm">
            {isRtl ? 'جاري تحميل حجوزاتك...' : 'Loading your bookings...'}
          </div>
        ) : bookings.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <p className="text-base font-semibold text-slate-600">{t('myBookingsEmpty')}</p>
            <p className="text-xs mt-1">{t('myBookingsEmptyDesc')}</p>
          </div>
        ) : (
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-amber-200 transition"
              >
                <div className="flex items-center gap-4">
                  {booking.trip && (
                    <img
                      src={booking.trip.mainImageUrl}
                      alt={booking.trip.title}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0"
                    />
                  )}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                        {booking.trip ? booking.trip.title : `${isRtl ? 'رحلة رقم' : 'Trip #'} #${booking.tripId}`}
                      </h3>
                      {getStatusBadge(booking.status)}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" /> {booking.numberOfPeople} {isRtl ? 'أفراد' : 'guests'}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />{' '}
                        {booking.travelDate ? new Date(booking.travelDate).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US') : (isRtl ? 'موعد مرن' : 'Flexible Date')}
                      </span>
                    </div>
                    {booking.notes && (
                      <p className="text-[11px] text-slate-400 mt-1.5 italic">
                        {isRtl ? 'ملاحظات:' : 'Notes:'} {booking.notes}
                      </p>
                    )}
                  </div>
                </div>

                <div className={`${isRtl ? 'text-left' : 'text-right'} w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-200 flex sm:flex-col justify-between items-center sm:items-end`}>
                  <span className="text-[11px] text-slate-400">{isRtl ? 'الإجمالي:' : 'Total:'}</span>
                  <span className="text-lg font-black text-amber-600">{booking.totalPrice.toLocaleString()} {t('egp')}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
