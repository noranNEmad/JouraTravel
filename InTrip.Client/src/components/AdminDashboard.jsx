import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Plus, Trash2, Edit3, CheckCircle2, XCircle, Clock3, 
  DollarSign, Users, Calendar, MapPin, Tag, RefreshCw, X, Building2, 
  ListChecks, Image as ImageIcon, Sparkles, ChevronDown, ChevronUp, Star,
  Eye, FileText, Check, AlertCircle, ArrowRight, Plane, Moon, Download, FileSpreadsheet,
  Megaphone, Copy, Send, Search
} from 'lucide-react';
import { tripsApi, bookingsApi, statsApi } from '../api';
import { getUmrahPackages, saveUmrahPackages, getHajjPackages, saveHajjPackages } from '../utils/umrahData';
import { useLanguage } from '../context/LanguageContext';

function WhatsAppIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}

const formatBookingRef = (b) => {
  if (!b) return '#JR-1000';
  if (b.bookingReference) {
    return String(b.bookingReference).startsWith('#') ? b.bookingReference : `#${b.bookingReference}`;
  }
  const num = b.id ? (1000 + Number(b.id)) : 1001;
  return `#JR-${num}`;
};

export default function AdminDashboard({ destinations, categories, onBackToSite }) {
  const { isRtl, translateDestName, translateTripTitle } = useLanguage();
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' | 'trips' | 'umrah'
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [trips, setTrips] = useState([]);
  const [umrahPackages, setUmrahPackages] = useState(getUmrahPackages());
  const [hajjPackages, setHajjPackages] = useState(getHajjPackages());
  const [religiousAdminTab, setReligiousAdminTab] = useState('umrah'); // 'umrah' | 'hajj'
  const [loading, setLoading] = useState(true);

  // Trips Modal
  const [showTripModal, setShowTripModal] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);
  const [modalSubTab, setModalSubTab] = useState('basic');

  // Umrah Modal
  const [showUmrahModal, setShowUmrahModal] = useState(false);
  const [editingUmrahPackage, setEditingUmrahPackage] = useState(null);
  const [umrahForm, setUmrahForm] = useState({
    title: '',
    season: 'شهر رجب المبارك',
    durationText: '10 أيام و 11 يوم',
    makkahHotel: 'فندق 5 نجوم ساحة الحرم المكي',
    makkahDistance: 'مباشر على ساحة الحرم',
    madinahHotel: 'فندق 4 نجوم المنطقة المركزية الشمالية',
    madinahDistance: 'خطوات من المسجد النبوي الشريف',
    airline: 'مصر للطيران (طيران مباشر)',
    priceDouble: 42500,
    priceTriple: 37000,
    priceQuad: 33500,
    posterUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80',
    badge: 'الأكثر طلباً',
    featuresText: "تأشيرة العمرة والباركود وتأمين طبي شامل\nتذاكر الطيران المباشر ذهاب وعودة\nانتقالات داخلية بأحدث الأتوبيسات VIP\nمزارات مكة المكرمة والمدينة المنورة كاملة\nمشرف ديني وإداري مرافق طوال الرحلة\nشنطة هدايا وكتيب الأدعية ومظلة المعتمر"
  });

  // WhatsApp Offers / Broadcast Campaign State
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [broadcastFilter, setBroadcastFilter] = useState('all'); // 'all' | 'confirmed' | 'pending'
  const [broadcastTemplate, setBroadcastTemplate] = useState('discount'); // 'discount' | 'seasonal' | 'umrah' | 'custom'
  const [broadcastCouponCode, setBroadcastCouponCode] = useState('JOURA2026');
  const [broadcastDiscountValue, setBroadcastDiscountValue] = useState('250 ج.م');
  const [broadcastCustomMessage, setBroadcastCustomMessage] = useState(
    'أهلاً بحضرتك أ/ {اسم_العميل} 🌸\nيسعدنا في جورا ترافيل تقديم عرض خاص لحضرتك على رحلاتنا القادمة!\n🏷️ كود الخصم: {كود_الخصم}\n💰 قيمة الخصم: {قيمة_الخصم}\nاحجز الآن عبر موقعنا: {رابط_الموقع}'
  );
  const [sentBroadcastPhones, setSentBroadcastPhones] = useState(new Set());
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [broadcastSearch, setBroadcastSearch] = useState('');

  // Trip form state
  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    description: '',
    price: 2000,
    originalPrice: 2500,
    durationDays: 3,
    durationNights: 2,
    destinationId: destinations[0]?.id || 1,
    categoryId: categories[0]?.id || 1,
    mainImageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    maxSeats: 30,
    availableSeats: 30,
    isFeatured: true,
    meetingPoint: 'ميدان عبد المنعم رياض / القاهرة'
  });

  // Dynamic builders state
  const [hotelsList, setHotelsList] = useState([]);
  const [itineraryList, setItineraryList] = useState([]);
  const [includedText, setIncludedText] = useState('');
  const [excludedText, setExcludedText] = useState('');

  useEffect(() => {
    loadData();
    const onUmrahUpdate = (e) => setUmrahPackages(e.detail || getUmrahPackages());
    const onHajjUpdate = (e) => setHajjPackages(e.detail || getHajjPackages());
    window.addEventListener('umrahPackagesUpdated', onUmrahUpdate);
    window.addEventListener('hajjPackagesUpdated', onHajjUpdate);
    return () => {
      window.removeEventListener('umrahPackagesUpdated', onUmrahUpdate);
      window.removeEventListener('hajjPackagesUpdated', onHajjUpdate);
    };
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsRes, bookingsRes, tripsRes] = await Promise.all([
        statsApi.getStats(),
        bookingsApi.getAllBookings(),
        tripsApi.getAll({})
      ]);
      setStats(statsRes.data);
      setBookings(bookingsRes.data);
      setTrips(tripsRes.data);
      setUmrahPackages(getUmrahPackages());
      setHajjPackages(getHajjPackages());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await bookingsApi.updateStatus(id, status);
      await loadData();
    } catch (err) {
      alert('حدث خطأ أثناء تحديث حالة الحجز');
    }
  };

  const handleExportBookingsToExcel = () => {
    if (!bookings || bookings.length === 0) {
      alert(isRtl ? 'لا توجد حجوزات مسجلة حالياً لتصديرها!' : 'No bookings available to export!');
      return;
    }

    const headers = isRtl
      ? [
          'رقم الحجز',
          'اسم العميل',
          'رقم الهاتف للتواصل',
          'الرحلة المحجوزة',
          'الفندق / الغرفة المختارة',
          'تاريخ السفر',
          'عدد الأفراد',
          'حالة الكابلز (متزوجين)',
          'كود الخصم',
          'قيمة الخصم (ج.م)',
          'إجمالي المبلغ المستحق (ج.م)',
          'حالة الحجز'
        ]
      : [
          'Booking Reference',
          'Customer Name',
          'Contact Phone',
          'Booked Trip',
          'Selected Hotel / Room',
          'Travel Date',
          'Guests Count',
          'Couples Status',
          'Coupon Code',
          'Discount (EGP)',
          'Total Due (EGP)',
          'Booking Status'
        ];

    const rows = bookings.map((b) => {
      const tripTitle = b.trip ? (translateTripTitle ? translateTripTitle(b.trip.title) : b.trip.title) : '—';
      const hotel = b.selectedHotel || (isRtl ? 'الفندق الأساسي' : 'Standard Hotel');
      const travelDateStr = b.travelDate
        ? new Date(b.travelDate).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US')
        : (isRtl ? 'غير محدد' : 'Not specified');
      const isCouplesStr = b.isCouples ? (isRtl ? 'نعم (كابلز)' : 'Yes (Couples)') : (isRtl ? 'لا' : 'No');
      const coupon = b.couponCode || '—';
      const discount = b.discountAmount || 0;
      const statusStr =
        b.status === 'Confirmed'
          ? (isRtl ? 'مؤكد' : 'Confirmed')
          : b.status === 'Cancelled'
          ? (isRtl ? 'ملغي' : 'Cancelled')
          : (isRtl ? 'قيد المراجعة' : 'Pending Review');

      return [
        formatBookingRef(b),
        b.customerName || '',
        `\t${b.customerPhone || ''}`, // Prepending \t keeps leading zeros intact in Microsoft Excel
        tripTitle,
        hotel,
        travelDateStr,
        b.numberOfPeople || b.peopleCount || 1,
        isCouplesStr,
        coupon,
        discount,
        b.totalPrice || 0,
        statusStr
      ];
    });

    const escapeCsv = (val) => {
      if (val === null || val === undefined) return '""';
      const str = String(val).replace(/"/g, '""');
      return `"${str}"`;
    };

    const csvContent = [
      headers.map(escapeCsv).join(','),
      ...rows.map((row) => row.map(escapeCsv).join(','))
    ].join('\r\n');

    // UTF-8 BOM (\uFEFF) ensures Arabic letters show correctly in Excel on Windows
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStr = new Date().toISOString().split('T')[0];
    link.href = url;
    link.setAttribute('download', `joura-travel-bookings-${dateStr}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleContactCustomerWhatsApp = (booking) => {
    if (!booking.customerPhone) {
      alert(isRtl ? 'لا يوجد رقم هاتف مسجل لهذا العميل!' : 'No phone number available for this customer!');
      return;
    }

    let cleanPhone = String(booking.customerPhone).replace(/\D/g, '');
    if (cleanPhone.startsWith('0') && cleanPhone.length === 11) {
      cleanPhone = '20' + cleanPhone.substring(1);
    } else if (cleanPhone.length === 10 && cleanPhone.startsWith('1')) {
      cleanPhone = '20' + cleanPhone;
    }

    const tripTitle = booking.trip
      ? (translateTripTitle ? translateTripTitle(booking.trip.title) : booking.trip.title)
      : (isRtl ? 'الرحلة المطلوبة' : 'the requested trip');
    const bookingRef = formatBookingRef(booking);
    const hotel = booking.selectedHotel || (isRtl ? 'الفندق الأساسي' : 'Standard Hotel');
    const people = booking.numberOfPeople || booking.peopleCount || 1;
    const travelDate = booking.travelDate
      ? new Date(booking.travelDate).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US')
      : (isRtl ? 'غير محدد' : 'Not set');

    const message = isRtl
      ? `أهلاً بحضرتك أ/ ${booking.customerName} 🌸\nمعاك خدمة عملاء جورا ترافيل (Joura Travel).\n\nبخصوص طلب حجز رحلة: *${tripTitle}* ${bookingRef ? `(${bookingRef})` : ''}\n• الفندق: ${hotel}\n• عدد الأفراد: ${people}\n• تاريخ السفر: ${travelDate}\n\nحابين نتواصل مع حضرتك لتأكيد تفاصيل الحجز والإجابة على أي استفسارات لحضرتك. هل الوقت مناسب؟ 😊`
      : `Hello ${booking.customerName} 🌸\nThis is Joura Travel customer service regarding your booking for *${tripTitle}* ${bookingRef ? `(${bookingRef})` : ''}.\n• Hotel: ${hotel}\n• Guests: ${people}\n• Date: ${travelDate}\n\nWe would love to assist you with confirming your reservation. Are you available to chat? 😊`;

    const waUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  // WhatsApp Broadcast & Offers Campaign Handlers
  const getUniqueBroadcastRecipients = () => {
    const map = new Map();
    bookings.forEach((b) => {
      if (!b.customerPhone) return;
      let clean = String(b.customerPhone).replace(/\D/g, '');
      if (clean.startsWith('0') && clean.length === 11) {
        clean = '20' + clean.substring(1);
      } else if (clean.length === 10 && clean.startsWith('1')) {
        clean = '20' + clean;
      }
      if (clean.length < 9) return;

      if (broadcastFilter === 'confirmed' && b.status !== 'Confirmed') return;
      if (broadcastFilter === 'pending' && b.status !== 'Pending') return;

      if (broadcastSearch.trim()) {
        const query = broadcastSearch.toLowerCase().trim();
        const nameMatch = (b.customerName || '').toLowerCase().includes(query);
        const phoneMatch = (b.customerPhone || '').includes(query);
        if (!nameMatch && !phoneMatch) return;
      }

      if (!map.has(clean)) {
        map.set(clean, {
          name: b.customerName || (isRtl ? 'عميلنا العزيز' : 'Valued Customer'),
          phone: b.customerPhone,
          cleanPhone: clean,
          tripTitle: b.trip ? (translateTripTitle ? translateTripTitle(b.trip.title) : b.trip.title) : '',
          status: b.status,
          totalBookings: 1
        });
      } else {
        const existing = map.get(clean);
        existing.totalBookings += 1;
      }
    });
    return Array.from(map.values());
  };

  const getBroadcastMessageForCustomer = (customer) => {
    const siteUrl = 'https://joura-travel-zeta.vercel.app';
    const name = customer.name || (isRtl ? 'عميلنا العزيز' : 'Valued Customer');
    const coupon = broadcastCouponCode || 'JOURA2026';
    const discountVal = broadcastDiscountValue || (isRtl ? '250 ج.م' : '250 EGP');

    if (broadcastTemplate === 'discount') {
      return isRtl
        ? `أهلاً بحضرتك أ/ ${name} 🌸\nتحية طيبة من شركة جورا ترافيل (Joura Travel).\n\nتقديراً لثقتك واختيارك لنا، يسعدنا أن نهديك كود خصم حصري خاص بك:\n🏷️ كود الخصم: *${coupon}*\n💰 قيمة الخصم: *${discountVal}* على أي رحلة قادمة تختارها معنا!\n\nاستكشف عروض رحلاتنا المتاحة حالياً واحجز مباشرة:\n🌐 ${siteUrl}\n\nنتمنى لك دائماً أجمل الأوقات، ويسعدنا دائماً خدمتك! 😊`
        : `Hello ${name} 🌸\nWarm greetings from Joura Travel.\n\nAs a token of appreciation for your loyalty, we are pleased to offer you an exclusive discount:\n🏷️ Coupon Code: *${coupon}*\n💰 Discount: *${discountVal}* off any upcoming trip!\n\nExplore all available trips and book online:\n🌐 ${siteUrl}\n\nWe look forward to welcoming you on your next trip! 😊`;
    }

    if (broadcastTemplate === 'seasonal') {
      return isRtl
        ? `أهلاً بحضرتك أ/ ${name} 🌊\nعروض وتخفيضات الإجازة وصلت من جورا ترافيل!\n\nجهزنالك أقوى رحلات الاستجمام والمغامرة:\n🏖️ شرم الشيخ ودهب (فنادق 5 نجوم ورحلات يخت فاخرة)\n🏜️ واحة سيوة وبحيرات الملح\n🏛️ الأقصر وأسوان وسحر بلاد النوبة\n\nخصومات خاصة جداً لمجموعات العائلات والأصدقاء!\nاحجز مكانك وتعرف على مواعيد الأفواج:\n🌐 ${siteUrl}\n\nأو تواصل معنا مباشرة لمعرفة كافة التفاصيل ✨`
        : `Hello ${name} 🌊\nExciting vacation offers have arrived from Joura Travel!\n\nExplore Sharm El Sheikh, Dahab, Siwa Oasis, and Luxor & Aswan at special promotional rates!\n🌐 ${siteUrl}\n\nContact us directly for instant details and bookings ✨`;
    }

    if (broadcastTemplate === 'umrah') {
      return isRtl
        ? `أهلاً بحضرتك أ/ ${name} 🕋\nتقبل الله منا ومنكم صالح الأعمال، من جورا ترافيل للسياحة الدينية.\n\nيسرنا الإعلان عن فتح باب الحجز لرحلات *العمرة المباركة*:\n✨ فنادق 4 و 5 نجوم مباشرة على ساحة الحرم المكي والنبوي الشريف\n✈️ طيران مباشر بأفضل المواعيد\n📋 إشراف ديني وإداري متكامل طوال الرحلة\n\nتعرف على تفاصيل الباقات والأسعار:\n🌐 ${siteUrl}/religious\n\nيسعدنا تواصلك معنا لحجز موعد رحلتك المباركة 🤍`
        : `Hello ${name} 🕋\nJoura Travel is pleased to announce the opening of registrations for *Umrah & Religious Tourism* packages.\n✨ 4 & 5-star hotels on the Holy Haram plaza\n✈️ Direct flights and comprehensive guidance\n\nView package details:\n🌐 ${siteUrl}/religious`;
    }

    // Custom template
    let msg = broadcastCustomMessage || '';
    msg = msg.replace(/{اسم_العميل}/g, name);
    msg = msg.replace(/{كود_الخصم}/g, coupon);
    msg = msg.replace(/{قيمة_الخصم}/g, discountVal);
    msg = msg.replace(/{رابط_الموقع}/g, siteUrl);
    return msg;
  };

  const handleSendSingleBroadcast = (customer) => {
    const message = getBroadcastMessageForCustomer(customer);
    const waUrl = `https://api.whatsapp.com/send?phone=${customer.cleanPhone}&text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    setSentBroadcastPhones(prev => new Set(prev).add(customer.cleanPhone));
  };

  const handleSendNextInQueue = () => {
    const recipients = getUniqueBroadcastRecipients();
    const nextUnsent = recipients.find(r => !sentBroadcastPhones.has(r.cleanPhone));
    if (!nextUnsent) {
      alert(isRtl ? 'تم إرسال العرض لجميع العملاء في القائمة الحالية بنجاح! 🎉' : 'All customers in this list have been messaged! 🎉');
      return;
    }
    handleSendSingleBroadcast(nextUnsent);
  };

  const handleCopyAllPhones = () => {
    const recipients = getUniqueBroadcastRecipients();
    if (recipients.length === 0) {
      alert(isRtl ? 'لا توجد أرقام هواتف لنسخها!' : 'No phone numbers to copy!');
      return;
    }
    const numbersList = recipients.map(r => `+${r.cleanPhone}`).join('\n');
    navigator.clipboard.writeText(numbersList);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2500);
  };

  const handleExportVCard = () => {
    const recipients = getUniqueBroadcastRecipients();
    if (recipients.length === 0) {
      alert(isRtl ? 'لا توجد أرقام هواتف لتصديرها!' : 'No phone numbers to export!');
      return;
    }

    let vcardContent = '';
    recipients.forEach((r) => {
      vcardContent += `BEGIN:VCARD\r\nVERSION:3.0\r\nFN:Joura - ${r.name}\r\nTEL;TYPE=CELL:+${r.cleanPhone}\r\nNOTE:عميل سابق لدى جورا ترافيل\r\nEND:VCARD\r\n`;
    });

    const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `joura-clients-contacts-${new Date().toISOString().split('T')[0]}.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDeleteTrip = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذه الرحلة نهائياً؟')) return;
    try {
      await tripsApi.delete(id);
      await loadData();
    } catch (err) {
      alert('تعذر حذف الرحلة لوجود حجوزات مرتبطة بها أو لخطأ في السيرفر');
    }
  };

  // Umrah & Hajj Handlers
  const handleOpenNewUmrah = () => {
    setEditingUmrahPackage(null);
    const isHajj = religiousAdminTab === 'hajj';
    if (isHajj) {
      setUmrahForm({
        title: '',
        season: 'موسم الحج المبارك 1447هـ',
        durationText: '14 يوم / 13 ليلة',
        makkahHotel: 'فندق 5 نجوم وقف الملك عبد العزيز (سويس أوتيل / فيرمونت)',
        makkahDistance: 'مباشر على ساحة الحرم المكي الشريف',
        madinahHotel: 'فندق 5 نجوم دار التقوى / روف المدينة',
        madinahDistance: 'المنطقة المركزية الشمالية أمام الحرم',
        airline: 'طيران مباشر صالات الحجاج (مصر للطيران أو الخطوط السعودية)',
        priceDouble: 175000,
        priceTriple: 155000,
        priceQuad: 135000,
        posterUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80',
        badge: 'حج سياحي فاخر VIP',
        featuresText: "تأشيرة الحج الرسمية والباركود وتأمين طبي شامل\nتذاكر الطيران المباشر صالات الحجاج ذهاب وعودة\nإقامة مخيمات منى وعرفات VIP مكيفة ومطورة مع بوفيه مفتوح\nانتقالات المشاعر عبر قطار الحرمين السريع وأتوبيسات مرسيدس VIP\nمرشدين دينيين ومشرفين خبراء من وزارة السياحة المصرية\nشنطة هدايا، إحرام، مظلة، وكتيب مناسك الحج خطوة بخطوة"
      });
    } else {
      setUmrahForm({
        title: '',
        season: 'شهر رجب وشعبان',
        durationText: '10 أيام و 11 يوم',
        makkahHotel: 'فندق 5 نجوم ساحة الحرم المكي',
        makkahDistance: 'مباشر على ساحة الحرم',
        madinahHotel: 'فندق 4 نجوم المنطقة المركزية الشمالية',
        madinahDistance: 'خطوات من المسجد النبوي الشريف',
        airline: 'مصر للطيران (طيران مباشر)',
        priceDouble: 42500,
        priceTriple: 37000,
        priceQuad: 33500,
        posterUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80',
        badge: 'عمرة معتمدة',
        featuresText: "تأشيرة العمرة والباركود وتأمين طبي شامل\nتذاكر الطيران المباشر ذهاب وعودة\nانتقالات داخلية بأحدث الأتوبيسات VIP\nمزارات مكة المكرمة والمدينة المنورة كاملة\nمشرف ديني وإداري مرافق طوال الرحلة\nشنطة هدايا وكتيب الأدعية ومظلة المعتمر"
      });
    }
    setShowUmrahModal(true);
  };

  const handleOpenEditUmrah = (pkg) => {
    setEditingUmrahPackage(pkg);
    setUmrahForm({
      title: pkg.title,
      season: pkg.season,
      durationText: pkg.durationText,
      makkahHotel: pkg.makkahHotel,
      makkahDistance: pkg.makkahDistance || 'مباشر على الحرم',
      madinahHotel: pkg.madinahHotel,
      madinahDistance: pkg.madinahDistance || 'المنطقة المركزية',
      airline: pkg.airline,
      priceDouble: pkg.prices?.double || 40000,
      priceTriple: pkg.prices?.triple || 35000,
      priceQuad: pkg.prices?.quad || 30000,
      posterUrl: pkg.posterUrl,
      badge: pkg.badge || (religiousAdminTab === 'hajj' ? 'حج معتمد' : 'عمرة معتمدة'),
      featuresText: Array.isArray(pkg.features) ? pkg.features.join('\n') : (pkg.features || '')
    });
    setShowUmrahModal(true);
  };

  const handleSaveUmrah = (e) => {
    e.preventDefault();
    const featuresList = umrahForm.featuresText
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const isHajj = religiousAdminTab === 'hajj';
    const packageData = {
      id: editingUmrahPackage ? editingUmrahPackage.id : `${isHajj ? 'hajj' : 'umrah'}_${Date.now()}`,
      title: umrahForm.title,
      season: umrahForm.season,
      durationText: umrahForm.durationText,
      durationDays: isHajj ? 14 : 10,
      durationNights: isHajj ? 13 : 9,
      makkahHotel: umrahForm.makkahHotel,
      makkahDistance: umrahForm.makkahDistance,
      madinahHotel: umrahForm.madinahHotel,
      madinahDistance: umrahForm.madinahDistance,
      airline: umrahForm.airline,
      prices: {
        double: Number(umrahForm.priceDouble),
        triple: Number(umrahForm.priceTriple),
        quad: Number(umrahForm.priceQuad)
      },
      features: featuresList,
      posterUrl: umrahForm.posterUrl || 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80',
      badge: umrahForm.badge || (isHajj ? 'حج معتمد' : 'عمرة معتمدة')
    };

    if (isHajj) {
      let updated = [];
      if (editingUmrahPackage) {
        updated = hajjPackages.map(p => p.id === editingUmrahPackage.id ? packageData : p);
      } else {
        updated = [packageData, ...hajjPackages];
      }
      setHajjPackages(updated);
      saveHajjPackages(updated);
    } else {
      let updated = [];
      if (editingUmrahPackage) {
        updated = umrahPackages.map(p => p.id === editingUmrahPackage.id ? packageData : p);
      } else {
        updated = [packageData, ...umrahPackages];
      }
      setUmrahPackages(updated);
      saveUmrahPackages(updated);
    }

    setShowUmrahModal(false);
    alert(`تم حفظ وتحديث باقة ${isHajj ? 'الحج' : 'العمرة'} بنجاح!`);
  };

  const handleDeleteUmrah = (id) => {
    const isHajj = religiousAdminTab === 'hajj';
    if (!window.confirm(`هل أنت متأكد من حذف باقة ${isHajj ? 'الحج' : 'العمرة'} هذه؟`)) return;
    if (isHajj) {
      const updated = hajjPackages.filter(p => p.id !== id);
      setHajjPackages(updated);
      saveHajjPackages(updated);
    } else {
      const updated = umrahPackages.filter(p => p.id !== id);
      setUmrahPackages(updated);
      saveUmrahPackages(updated);
    }
  };

  const handleOpenNewTrip = () => {
    setEditingTrip(null);
    setModalSubTab('basic');
    setFormData({
      title: '',
      shortDescription: '',
      description: '',
      price: 3200,
      originalPrice: 3800,
      durationDays: 4,
      durationNights: 3,
      destinationId: destinations[0]?.id || 1,
      categoryId: categories[0]?.id || 1,
      mainImageUrl: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80',
      maxSeats: 30,
      availableSeats: 30,
      isFeatured: true,
      meetingPoint: 'ميدان عبد المنعم رياض / القاهرة'
    });

    // Default Hotels
    setHotelsList([
      {
        id: 'h1',
        name: 'فندق 4 نجوم ديلوكس (شامل الإفطار)',
        stars: 4,
        tag: 'الأكثر طلباً',
        priceDiff: 0,
        imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'h2',
        name: 'منتجع 5 نجوم شاطئي فاخر All-Inclusive',
        stars: 5,
        tag: 'فاخر VIP',
        priceDiff: 650,
        imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'h3',
        name: 'فندق اقتصادي / كامب بوتيك تقليدي مميز',
        stars: 3,
        tag: 'اقتصادي هادئ',
        priceDiff: -200,
        imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80'
      }
    ]);

    // Default Itinerary
    setItineraryList([
      {
        day: 1,
        title: 'الوصول والتسكين بالمنتجع وجولة مسائية',
        details: 'الوصول بالسلامة واستلام الغرف بالفندق\nالاستمتاع بشاطئ الفندق والمسابح الخاصة\nجولة مسائية حرة في الممشى السياحي\nسهرة بدوية وعشاء تحت النجوم (اختياري)',
        activities: 'شاطئ الفندق والممشى السياحي',
        imageUrl: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80'
      },
      {
        day: 2,
        title: 'رحلة اليخت ومحمية رأس محمد والسنوركلينج',
        details: 'التحرك صباحاً إلى المارينا لركوب اليخت\nالإبحار وقضاء يوم كامل مع وجبة غداء بحرية وسنوركلينج\nمشاهدة عروض الدلافين الساحرة\nالاستمتاع بالبحر الخاص والشعاب المرجانية',
        activities: 'يخت بحري وسنوركلينج برأس محمد',
        imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'
      },
      {
        day: 3,
        title: 'سفاري البيتش باجي في الصحراء وسوهو سكوير',
        details: 'صباح حر على شاطئ البحر وحمام السباحة\nمغامرة بيتش باجي اختيارية عند الغروب بين الجبال\nزيارة ميدان سوهو سكوير والنافورة الراقصة\nتسوق تذكارات وهدايا تراثية',
        activities: 'بيتش باجي وسوهو سكوير',
        imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80'
      },
      {
        day: 4,
        title: 'الاستمتاع بالشاطئ والاستعداد للمغادرة',
        details: 'تناول وجبة الإفطار بالفندق\nوقت حر أخير على المسبح والشاطئ\nتسجيل الخروج والتحرك للعودة بسلامة الله',
        activities: 'إفطار وتسجيل خروج',
        imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
      }
    ]);

    setIncludedText("انتقالات سياحية حديثة مكيفة ذهاب وعودة\nإقامة فندقية شاملة الإفطار\nمشرف ومرافق طوال الرحلة\nالأنشطة والزيارات المذكورة بالبرنامج");
    setExcludedText("الأنشطة الاختيارية (بيتش باجي، عروض الدولفين)\nالمصروفات والمشتريات الشخصية");
    setShowTripModal(true);
  };

  const handleOpenEditTrip = (trip) => {
    setEditingTrip(trip);
    setModalSubTab('basic');
    setFormData({
      title: trip.title,
      shortDescription: trip.shortDescription || '',
      description: trip.description || '',
      price: trip.price,
      originalPrice: trip.originalPrice || '',
      durationDays: trip.durationDays,
      durationNights: trip.durationNights,
      destinationId: trip.destinationId,
      categoryId: trip.categoryId,
      mainImageUrl: trip.mainImageUrl,
      maxSeats: trip.maxSeats,
      availableSeats: trip.availableSeats,
      isFeatured: trip.isFeatured,
      meetingPoint: trip.meetingPoint || ''
    });

    // Parse Hotels
    try {
      const parsed = typeof trip.hotels === 'string' ? JSON.parse(trip.hotels) : trip.hotels;
      if (Array.isArray(parsed) && parsed.length > 0) {
        setHotelsList(parsed);
      } else {
        setHotelsList([
          {
            id: 'h1',
            name: `${trip.destination?.name || 'الفندق'} - ديلوكس 4 نجوم (شامل الإفطار)`,
            stars: 4,
            tag: 'الأكثر طلباً',
            priceDiff: 0,
            imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80'
          }
        ]);
      }
    } catch (e) {
      setHotelsList([]);
    }

    // Parse Itinerary
    try {
      const parsedItin = typeof trip.itinerary === 'string' ? JSON.parse(trip.itinerary) : trip.itinerary;
      if (Array.isArray(parsedItin) && parsedItin.length > 0) {
        setItineraryList(parsedItin);
      } else {
        setItineraryList([
          {
            day: 1,
            title: 'اليوم الأول: الوصول والتسكين',
            details: 'الوصول بالسلامة واستلام الغرف\nوقت حر للاسترخاء',
            activities: 'الاستقبال والتسكين',
            imageUrl: trip.mainImageUrl
          }
        ]);
      }
    } catch (e) {
      setItineraryList([]);
    }

    // Parse Included / Excluded
    try {
      const parsedInc = typeof trip.included === 'string' ? JSON.parse(trip.included) : trip.included;
      setIncludedText(Array.isArray(parsedInc) ? parsedInc.join('\n') : (trip.included || ''));
    } catch (e) {
      setIncludedText('');
    }

    try {
      const parsedExc = typeof trip.excluded === 'string' ? JSON.parse(trip.excluded) : trip.excluded;
      setExcludedText(Array.isArray(parsedExc) ? parsedExc.join('\n') : (trip.excluded || ''));
    } catch (e) {
      setExcludedText('');
    }

    setShowTripModal(true);
  };

  // Hotels management handlers
  const handleAddHotel = () => {
    setHotelsList([
      ...hotelsList,
      {
        id: `h_${Date.now()}`,
        name: 'اسم الفندق الجديد أو المنتجع',
        stars: 4,
        tag: 'مميز',
        priceDiff: 0,
        imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80'
      }
    ]);
  };

  const handleUpdateHotel = (index, field, value) => {
    const updated = [...hotelsList];
    updated[index] = { ...updated[index], [field]: value };
    setHotelsList(updated);
  };

  const handleRemoveHotel = (index) => {
    if (hotelsList.length <= 1) {
      alert('يجب أن تحتوي الرحلة على فندق أو مستوى إقامة واحد على الأقل');
      return;
    }
    setHotelsList(hotelsList.filter((_, i) => i !== index));
  };

  // Itinerary management handlers
  const handleAddDay = () => {
    const nextDayNum = itineraryList.length + 1;
    setItineraryList([
      ...itineraryList,
      {
        day: nextDayNum,
        title: `اليوم ${nextDayNum}: أنشطة ومزارات جديدة`,
        details: 'النشاط الأول أو زيارة المزار السياحي\nالنشاط الثاني وجولة حرة\nوجبة الغداء أو العشاء',
        activities: 'مزارات وأنشطة اليوم',
        imageUrl: formData.mainImageUrl || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'
      }
    ]);
  };

  const handleUpdateDay = (index, field, value) => {
    const updated = [...itineraryList];
    updated[index] = { ...updated[index], [field]: value };
    setItineraryList(updated);
  };

  const handleRemoveDay = (index) => {
    if (itineraryList.length <= 1) {
      alert('يجب أن يحتوي البرنامج على يوم واحد على الأقل');
      return;
    }
    const updated = itineraryList.filter((_, i) => i !== index).map((day, idx) => ({
      ...day,
      day: idx + 1
    }));
    setItineraryList(updated);
  };

  const handleSaveTrip = async (e) => {
    e.preventDefault();
    try {
      const incArray = includedText
        .split('\n')
        .map(s => s.trim())
        .filter(s => s.length > 0);

      const excArray = excludedText
        .split('\n')
        .map(s => s.trim())
        .filter(s => s.length > 0);

      const payload = {
        ...formData,
        price: Number(formData.price),
        originalPrice: formData.originalPrice ? Number(formData.originalPrice) : null,
        durationDays: Number(formData.durationDays),
        durationNights: Number(formData.durationNights),
        destinationId: Number(formData.destinationId),
        categoryId: Number(formData.categoryId),
        maxSeats: Number(formData.maxSeats),
        availableSeats: Number(formData.availableSeats),
        hotels: JSON.stringify(hotelsList),
        itinerary: JSON.stringify(itineraryList),
        included: JSON.stringify(incArray),
        excluded: JSON.stringify(excArray)
      };

      if (editingTrip) {
        await tripsApi.update(editingTrip.id, payload);
      } else {
        await tripsApi.create(payload);
      }

      setShowTripModal(false);
      await loadData();
      alert('تم حفظ بيانات الرحلة بنجاح!');
    } catch (err) {
      alert('حدث خطأ أثناء حفظ الرحلة: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className={`min-h-screen bg-slate-100 p-4 sm:p-8 ${isRtl ? 'text-right' : 'text-left'} font-['Cairo',sans-serif]`} dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Header */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#0a3871] to-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900">
                  {isRtl ? 'لوحة تحكم الإدارة (Admin Panel)' : 'Admin Dashboard (Control Panel)'}
                </h1>
                <span className="bg-blue-100 text-[#0a3871] text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {isRtl ? 'صلاحيات مدير النظام' : 'System Admin'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {isRtl 
                  ? 'إدارة كاملة للرحلات، باقات العمرة، الفنادق وصور الغرف، والبرامج اليومية وطلبات الحجز'
                  : 'Full management of trips, Umrah packages, hotels, rooms, itineraries, and booking requests'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={loadData}
              className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl transition cursor-pointer border border-slate-200"
              title={isRtl ? "تحديث البيانات" : "Refresh Data"}
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onBackToSite}
              className="bg-[#0a3871] hover:bg-[#072852] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer shadow-md shadow-blue-900/20"
            >
              {isRtl ? 'العودة للموقع الرئيسي' : 'Back to Main Site'}
            </button>
          </div>
        </div>

        {/* Stats Row */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
              <span className="text-[11px] font-bold text-slate-400">
                {isRtl ? 'إجمالي الرحلات' : 'Total Trips'}
              </span>
              <div className="text-2xl font-black text-slate-900 mt-1">{stats.totalTrips}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
              <span className="text-[11px] font-bold text-slate-400">
                {isRtl ? 'إجمالي الحجوزات' : 'Total Bookings'}
              </span>
              <div className="text-2xl font-black text-slate-900 mt-1">{stats.totalBookings}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-xs bg-amber-50/30">
              <span className="text-[11px] font-bold text-amber-600">
                {isRtl ? 'حجوزات قيد المراجعة' : 'Pending Bookings'}
              </span>
              <div className="text-2xl font-black text-amber-700 mt-1">{stats.pendingBookings}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-emerald-200/80 shadow-xs bg-emerald-50/30">
              <span className="text-[11px] font-bold text-emerald-600">
                {isRtl ? 'باقات العمرة النشطة' : 'Active Umrah Packages'}
              </span>
              <div className="text-2xl font-black text-emerald-700 mt-1">{umrahPackages.length}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs col-span-2 lg:col-span-1">
              <span className="text-[11px] font-bold text-slate-400">
                {isRtl ? 'إجمالي المبيعات المؤكدة' : 'Confirmed Revenue'}
              </span>
              <div className="text-2xl font-black text-slate-900 mt-1">
                {stats.totalRevenue.toLocaleString()} {isRtl ? 'ج.م' : 'EGP'}
              </div>
            </div>
          </div>
        )}

        {/* Main Content Tabs */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-5 mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveTab('bookings')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  activeTab === 'bookings' 
                    ? 'bg-[#0a3871] text-white shadow-md shadow-blue-900/20' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {isRtl ? 'إدارة طلبات الحجز' : 'Booking Inquiries'} ({bookings.length})
              </button>
              <button
                onClick={() => setActiveTab('trips')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  activeTab === 'trips' 
                    ? 'bg-[#0a3871] text-white shadow-md shadow-blue-900/20' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {isRtl ? 'إدارة برامج وفنادق الرحلات' : 'Trips & Hotels'} ({trips.length})
              </button>
              <button
                onClick={() => setActiveTab('umrah')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'umrah' 
                    ? 'bg-[#0a3871] text-white shadow-md shadow-blue-900/20' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Moon className="w-4 h-4 text-amber-400" />
                <span>{isRtl ? 'السياحة الدينية' : 'Religious Tourism'} ({umrahPackages.length + hajjPackages.length})</span>
              </button>
            </div>

            {activeTab === 'bookings' && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setShowBroadcastModal(true)}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 hover:from-blue-800 hover:to-purple-800 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-indigo-700/20 hover:shadow-lg transition cursor-pointer"
                  title={isRtl ? 'إرسال عروض وتخفيضات وكوبونات لجميع العملاء السابقين عبر واتساب' : 'Broadcast promotional offers to all previous customers via WhatsApp'}
                >
                  <Megaphone className="w-4 h-4 text-amber-300 animate-pulse" />
                  <span>{isRtl ? '📢 حملات رسائل العروض (WhatsApp)' : '📢 Offers Campaign (WhatsApp)'}</span>
                </button>

                <button
                  onClick={handleExportBookingsToExcel}
                  className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 hover:shadow-lg transition cursor-pointer"
                  title={isRtl ? 'تصدير كشف كامل بجميع الحجوزات وبيانات المسافرين إلى ملف Excel' : 'Export all bookings to Excel'}
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-100" />
                  <span>{isRtl ? 'تصدير الحجوزات (Excel)' : 'Export to Excel'}</span>
                </button>
              </div>
            )}

            {activeTab === 'trips' && (
              <button
                onClick={handleOpenNewTrip}
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-emerald-600/20 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{isRtl ? 'إضافة رحلة جديدة' : '+ Add New Trip'}</span>
              </button>
            )}

            {activeTab === 'umrah' && (
              <button
                onClick={handleOpenNewUmrah}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-amber-500/20 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {religiousAdminTab === 'hajj'
                    ? (isRtl ? 'إضافة باقة حج جديدة' : '+ Add Hajj Package')
                    : (isRtl ? 'إضافة برنامج عمرة جديد' : '+ Add Umrah Package')}
                </span>
              </button>
            )}
          </div>

          {/* TAB 1: Bookings Table */}
          {activeTab === 'bookings' && (
            <div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 bg-emerald-50/60 border border-emerald-200/80 p-3.5 rounded-2xl">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>
                    {isRtl
                      ? `كشف الحجوزات المباشر (${bookings.length} حجز) - جاهز للتحميل لشيت Excel لتنظيم رحلات الباص وتسكين الفنادق`
                      : `Live Bookings List (${bookings.length} bookings) - Ready to download to Excel for buses and room assignment`}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setShowBroadcastModal(true)}
                    className="flex items-center gap-1.5 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-xs cursor-pointer"
                  >
                    <Megaphone className="w-3.5 h-3.5 text-amber-300" />
                    <span>{isRtl ? 'حملات العروض والخصومات' : 'Broadcast Offers'}</span>
                  </button>
                  <button
                    onClick={handleExportBookingsToExcel}
                    className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-xs cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isRtl ? 'تحميل شيت Excel' : 'Download Excel Sheet'}</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
              <table className={`w-full ${isRtl ? 'text-right' : 'text-left'} text-xs`}>
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-bold">
                    <th className="pb-3 px-3">{isRtl ? 'رقم الحجز' : 'Booking #'}</th>
                    <th className="pb-3 px-3">{isRtl ? 'العميل والتواصل' : 'Customer & Contact'}</th>
                    <th className="pb-3 px-3">{isRtl ? 'الرحلة المحجوزة' : 'Booked Trip'}</th>
                    <th className="pb-3 px-3">{isRtl ? 'الفندق / الباقة' : 'Hotel / Package'}</th>
                    <th className="pb-3 px-3">{isRtl ? 'التاريخ & الأفراد' : 'Date & Guests'}</th>
                    <th className="pb-3 px-3">{isRtl ? 'كابلز / كوبون' : 'Couples / Coupon'}</th>
                    <th className="pb-3 px-3">{isRtl ? 'الإجمالي' : 'Total'}</th>
                    <th className="pb-3 px-3">{isRtl ? 'الحالة' : 'Status'}</th>
                    <th className="pb-3 px-3 text-center">{isRtl ? 'إجراءات' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 px-3 font-mono font-bold text-slate-900">
                        <span className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-2.5 py-1 rounded-lg text-xs font-mono font-bold border border-slate-200 inline-block shadow-2xs">
                          {formatBookingRef(b)}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-bold text-slate-900">{b.customerName}</div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-slate-500 font-mono text-[11px]">{b.customerPhone}</span>
                          {b.customerPhone && (
                            <button
                              type="button"
                              onClick={() => handleContactCustomerWhatsApp(b)}
                              className="inline-flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded text-[10px] font-bold transition border border-emerald-200/90 cursor-pointer"
                              title={isRtl ? `فتح محادثة واتساب مع ${b.customerName}` : `Open WhatsApp with ${b.customerName}`}
                            >
                              <WhatsAppIcon className="w-3 h-3 fill-emerald-600" />
                              <span>{isRtl ? 'محادثة' : 'Chat'}</span>
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3 font-semibold text-slate-800 max-w-xs truncate">
                        {b.trip ? (translateTripTitle ? translateTripTitle(b.trip.title) : b.trip.title) : '—'}
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-semibold text-blue-900 bg-blue-50 px-2 py-0.5 rounded text-[11px] block truncate max-w-xs">
                          {b.selectedHotel || (isRtl ? 'الفندق الأساسي' : 'Standard Hotel')}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-bold text-slate-800">
                          {b.numberOfPeople || b.peopleCount || 1} {isRtl ? 'أفراد' : 'Guests'}
                        </div>
                        <div className="text-slate-400 text-[11px]">
                          {b.travelDate ? new Date(b.travelDate).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US') : (isRtl ? 'غير محدد' : 'Not set')}
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        {b.isCouples && (
                          <span className="bg-rose-50 text-rose-600 font-bold px-1.5 py-0.5 rounded text-[10px] block mb-1">
                            {isRtl ? '❤️ كابلز (متزوجين)' : '❤️ Married Couples'}
                          </span>
                        )}
                        {b.couponCode && (
                          <span className="bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded text-[10px] block">
                            🏷️ {b.couponCode} (-{b.discountAmount}{isRtl ? 'ج' : 'EGP'})
                          </span>
                        )}
                        {!b.isCouples && !b.couponCode && <span className="text-slate-400 text-[11px]">—</span>}
                      </td>
                      <td className="py-3 px-3 font-black text-slate-900">
                        {b.totalPrice.toLocaleString()} {isRtl ? 'ج.م' : 'EGP'}
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`px-2 py-1 rounded-full text-[10px] font-bold inline-block ${
                            b.status === 'Confirmed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : b.status === 'Cancelled'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {b.status === 'Confirmed' ? (isRtl ? 'مؤكد' : 'Confirmed') : b.status === 'Cancelled' ? (isRtl ? 'ملغي' : 'Cancelled') : (isRtl ? 'قيد المراجعة' : 'Pending Review')}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {b.customerPhone && (
                            <button
                              type="button"
                              onClick={() => handleContactCustomerWhatsApp(b)}
                              className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition shadow-xs cursor-pointer flex items-center justify-center group"
                              title={isRtl ? `محادثة ${b.customerName} على واتساب` : `Chat with ${b.customerName} on WhatsApp`}
                            >
                              <WhatsAppIcon className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" />
                            </button>
                          )}

                          {b.status === 'Pending' && (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(b.id, 'Confirmed')}
                                className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg transition cursor-pointer"
                                title={isRtl ? "تأكيد الحجز" : "Confirm"}
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(b.id, 'Cancelled')}
                                className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg transition cursor-pointer"
                                title={isRtl ? "إلغاء الحجز" : "Cancel"}
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          {b.status === 'Confirmed' && (
                            <span className="text-emerald-600 text-[11px] font-bold">
                              {isRtl ? 'تم التأكيد' : 'Confirmed'}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {bookings.length === 0 && (
                    <tr>
                      <td colSpan={9} className="text-center py-8 text-slate-400">
                        {isRtl ? 'لا توجد طلبات حجز مسجلة حتى الآن' : 'No booking requests recorded yet'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

          {/* TAB 2: Trips Grid */}
          {activeTab === 'trips' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trips.map((trip) => {
                let hotelsCount = 0;
                try {
                  const h = typeof trip.hotels === 'string' ? JSON.parse(trip.hotels) : trip.hotels;
                  hotelsCount = Array.isArray(h) ? h.length : 0;
                } catch (e) {
                  hotelsCount = 0;
                }

                return (
                  <div
                    key={trip.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden bg-slate-900">
                        <img
                          src={trip.mainImageUrl}
                          alt={trip.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className={`absolute top-3 ${isRtl ? 'right-3' : 'left-3'} bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold text-slate-800 shadow`}>
                          {trip.destination ? translateDestName(trip.destination.name) : (isRtl ? 'وجهة' : 'Destination')}
                        </div>
                        <div className={`absolute bottom-3 ${isRtl ? 'left-3' : 'right-3'} bg-[#0a3871] text-white px-2.5 py-1 rounded-lg text-xs font-black shadow`}>
                          {trip.price.toLocaleString()} {isRtl ? 'ج.م' : 'EGP'}
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                          <Clock3 className="w-3.5 h-3.5 text-amber-500" />
                          <span>{trip.durationDays} {isRtl ? 'أيام' : 'Days'} / {trip.durationNights} {isRtl ? 'ليالي' : 'Nights'}</span>
                          <span>•</span>
                          <span className="text-emerald-700 font-bold">{hotelsCount} {isRtl ? 'فنادق متاحة' : 'Hotels Available'}</span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                          {translateTripTitle ? translateTripTitle(trip.title) : trip.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                          {trip.shortDescription || trip.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 pt-0 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
                      <button
                        onClick={() => handleOpenEditTrip(trip)}
                        className="flex-1 flex items-center justify-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-[#0a3871] py-2 rounded-xl text-xs font-bold transition cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>{isRtl ? 'تعديل الفنادق والبرنامج' : 'Edit Hotels & Program'}</span>
                      </button>
                      <button
                        onClick={() => handleDeleteTrip(trip.id)}
                        className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition cursor-pointer"
                        title={isRtl ? "حذف الرحلة" : "Delete Trip"}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: Religious (Umrah & Hajj) Packages Management */}
          {activeTab === 'umrah' && (
            <div className="space-y-6">
              {/* Sub-tab pills: Umrah vs Hajj */}
              <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit">
                <button
                  type="button"
                  onClick={() => setReligiousAdminTab('umrah')}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer ${
                    religiousAdminTab === 'umrah'
                      ? 'bg-white text-[#0a3871] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{isRtl ? '🕋 برامج رحلات العمرة' : '🕋 Umrah Programs'}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                    religiousAdminTab === 'umrah' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {umrahPackages.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setReligiousAdminTab('hajj')}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer ${
                    religiousAdminTab === 'hajj'
                      ? 'bg-white text-[#0a3871] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{isRtl ? '🕌 باقات رحلات الحج 1447هـ' : '🕌 Hajj 1447H Packages'}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                    religiousAdminTab === 'hajj' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {hajjPackages.length}
                  </span>
                </button>
              </div>

              {/* Banner summary */}
              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="font-black text-amber-900 text-sm flex items-center gap-2">
                    <Moon className="w-4 h-4 text-amber-600" />
                    <span>{religiousAdminTab === 'hajj' ? (isRtl ? 'إدارة باقات وعروض الحج لموسم 1447هـ' : 'Manage Hajj Packages 1447H') : (isRtl ? 'إدارة برامج وباقات رحلات العمرة' : 'Manage Umrah Programs & Packages')}</span>
                  </h3>
                  <p className="text-slate-600 text-[11px] mt-0.5">
                    {religiousAdminTab === 'hajj'
                      ? (isRtl ? 'يمكنك هنا تعديل أسعار باقات الحج (ثنائي، ثلاثي، رباعي)، فنادق مكة والمدينة، مخيمات منى وعرفات، وطيران الحجاج.' : 'Edit Hajj packages rates, hotels in Makkah & Madinah, Mena & Arafat camps, and flights.')
                      : (isRtl ? 'يمكنك هنا تحديد أسعار الغرف (ثنائية، ثلاثية، رباعية)، فنادق مكة المكرمة والمدينة المنورة، خطوط الطيران، وبوسترات العروض.' : 'Set room prices (double, triple, quad), Makkah & Madinah hotels, airlines, and promotional posters.')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenNewUmrah}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{religiousAdminTab === 'hajj' ? (isRtl ? 'إضافة باقة حج' : '+ Add Hajj Package') : (isRtl ? 'إضافة برنامج عمرة' : '+ Add Umrah Program')}</span>
                </button>
              </div>

              {/* Packages Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(religiousAdminTab === 'hajj' ? hajjPackages : umrahPackages).map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-48 bg-slate-900 overflow-hidden">
                        <img
                          src={pkg.posterUrl}
                          alt={pkg.title}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute top-3 ${isRtl ? 'right-3' : 'left-3'} bg-amber-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold shadow`}>
                          {pkg.badge || (religiousAdminTab === 'hajj' ? (isRtl ? 'حج معتمد' : 'Verified Hajj') : (isRtl ? 'عمرة معتمدة' : 'Verified Umrah'))}
                        </div>
                        <div className={`absolute bottom-3 ${isRtl ? 'left-3' : 'right-3'} bg-[#0a3871] text-white px-2.5 py-1 rounded-lg text-xs font-black shadow`}>
                          {pkg.durationText}
                        </div>
                      </div>

                      <div className="p-5 space-y-3">
                        <span className="text-[11px] font-bold text-amber-600 block">
                          {pkg.season}
                        </span>
                        <h4 className="font-black text-slate-900 text-sm leading-snug">
                          {pkg.title}
                        </h4>

                        {/* Room rates summary */}
                        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 grid grid-cols-3 gap-1.5 text-center text-[10px]">
                          <div>
                            <span className="text-slate-400 block font-semibold">{isRtl ? 'ثنائي' : 'Double'}</span>
                            <span className="font-black text-slate-800">{pkg.prices.double.toLocaleString()} {isRtl ? 'ج' : 'EGP'}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block font-semibold">{isRtl ? 'ثلاثي' : 'Triple'}</span>
                            <span className="font-black text-slate-800">{pkg.prices.triple.toLocaleString()} {isRtl ? 'ج' : 'EGP'}</span>
                          </div>
                          <div className="bg-blue-50 rounded p-0.5">
                            <span className="text-blue-600 block font-bold">{isRtl ? 'رباعي' : 'Quad'}</span>
                            <span className="font-black text-blue-900">{pkg.prices.quad.toLocaleString()} {isRtl ? 'ج' : 'EGP'}</span>
                          </div>
                        </div>

                        {/* Hotels & Info */}
                        <div className="text-[11px] space-y-1 text-slate-600">
                          <div><strong>{isRtl ? 'مكة:' : 'Makkah:'}</strong> {pkg.makkahHotel}</div>
                          <div><strong>{isRtl ? 'المدينة:' : 'Madinah:'}</strong> {pkg.madinahHotel}</div>
                          <div className="text-slate-500 text-[10px]">✈️ {pkg.airline}</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 pt-0 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
                      <button
                        onClick={() => handleOpenEditUmrah(pkg)}
                        className="flex-1 flex items-center justify-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 py-2 rounded-xl text-xs font-bold transition cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>{isRtl ? 'تعديل الأسعار والفنادق' : 'Edit Prices & Hotels'}</span>
                      </button>
                      <button
                        onClick={() => handleDeleteUmrah(pkg.id)}
                        className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition cursor-pointer"
                        title={isRtl ? "حذف هذه الباقة" : "Delete Package"}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* RELIGIOUS (UMRAH / HAJJ) PACKAGE MODAL (Add / Edit) */}
      {showUmrahModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex justify-center items-start p-3 sm:p-6 text-right">
          <div className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative my-6 sm:my-10 animate-in fade-in zoom-in-95 duration-200">
            
            <div className="p-5 sm:p-6 bg-[#0a3871] text-white flex justify-between items-center">
              <div>
                <h2 className="text-lg sm:text-xl font-black">
                  {editingUmrahPackage 
                    ? `تعديل باقة: ${editingUmrahPackage.title}` 
                    : (religiousAdminTab === 'hajj' ? 'إضافة باقة حج جديدة 1447هـ' : 'إضافة برنامج عمرة جديد')}
                </h2>
                <p className="text-xs text-blue-200 mt-0.5">
                  {religiousAdminTab === 'hajj'
                    ? 'أدخل تفاصيل باقة الحج، أسعار الغرف، فنادق مكة والمدينة، مخيمات المشاعر، والبوستر'
                    : 'أدخل أسعار الغرف (ثنائي، ثلاثي، رباعي)، فنادق مكة والمدينة، وصورة العرض'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowUmrahModal(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <form onSubmit={handleSaveUmrah} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
              
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {religiousAdminTab === 'hajj' ? 'اسم باقة الحج *' : 'اسم برنامج العمرة *'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={religiousAdminTab === 'hajj' 
                    ? 'مثال: الحج السياحي 5 نجوم VIP (طيران مباشر صالات الحجاج)' 
                    : 'مثال: عمرة منتصف رجب - رحلة إلى مكة والمدينة (10 أيام و 11 يوم)'}
                  value={umrahForm.title}
                  onChange={(e) => setUmrahForm({ ...umrahForm, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">الموسم المبارك</label>
                  <input
                    type="text"
                    placeholder="مثال: شهر رجب أو شعبان أو رمضان"
                    value={umrahForm.season}
                    onChange={(e) => setUmrahForm({ ...umrahForm, season: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">المدة (نص)</label>
                  <input
                    type="text"
                    placeholder="مثال: 10 أيام و 11 يوم"
                    value={umrahForm.durationText}
                    onChange={(e) => setUmrahForm({ ...umrahForm, durationText: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">الشارة (Badge)</label>
                  <input
                    type="text"
                    placeholder="مثال: الأكثر طلباً أو فاخر VIP"
                    value={umrahForm.badge}
                    onChange={(e) => setUmrahForm({ ...umrahForm, badge: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>
              </div>

              {/* Pricing for Double, Triple, Quad */}
              <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-100 space-y-2">
                <span className="font-black text-[#0a3871] block">توزيع الأسعار للفرد (ج.م) *</span>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">غرفة ثنائية (Double)</label>
                    <input
                      type="number"
                      required
                      value={umrahForm.priceDouble}
                      onChange={(e) => setUmrahForm({ ...umrahForm, priceDouble: e.target.value })}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">غرفة ثلاثية (Triple)</label>
                    <input
                      type="number"
                      required
                      value={umrahForm.priceTriple}
                      onChange={(e) => setUmrahForm({ ...umrahForm, priceTriple: e.target.value })}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">غرفة رباعية (Quad)</label>
                    <input
                      type="number"
                      required
                      value={umrahForm.priceQuad}
                      onChange={(e) => setUmrahForm({ ...umrahForm, priceQuad: e.target.value })}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl font-bold text-blue-900"
                    />
                  </div>
                </div>
              </div>

              {/* Hotels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block font-bold text-slate-700">فندق مكة المكرمة *</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: فندق أبراج الصفوة / سويس أوتيل"
                    value={umrahForm.makkahHotel}
                    onChange={(e) => setUmrahForm({ ...umrahForm, makkahHotel: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                  <input
                    type="text"
                    placeholder="بُعد الفندق عن الحرم (مثال: مباشر على ساحة الحرم)"
                    value={umrahForm.makkahDistance}
                    onChange={(e) => setUmrahForm({ ...umrahForm, makkahDistance: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-[11px]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block font-bold text-slate-700">فندق المدينة المنورة *</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: فندق دار التقوى / روف المدينة"
                    value={umrahForm.madinahHotel}
                    onChange={(e) => setUmrahForm({ ...umrahForm, madinahHotel: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                  <input
                    type="text"
                    placeholder="بُعد الفندق عن المسجد النبوي (مثال: خطوات من الحرم)"
                    value={umrahForm.madinahDistance}
                    onChange={(e) => setUmrahForm({ ...umrahForm, madinahDistance: e.target.value })}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-[11px]"
                  />
                </div>
              </div>

              {/* Airline */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">خطوط الطيران ومسار الرحلة</label>
                <input
                  type="text"
                  placeholder="مثال: مصر للطيران (طيران مباشر القاهرة / جدة - المدينة / القاهرة)"
                  value={umrahForm.airline}
                  onChange={(e) => setUmrahForm({ ...umrahForm, airline: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                />
              </div>

              {/* Poster Image URL */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">رابط صورة الفلاير / البوستر (Poster URL)</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={umrahForm.posterUrl}
                    onChange={(e) => setUmrahForm({ ...umrahForm, posterUrl: e.target.value })}
                    className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                  {umrahForm.posterUrl && (
                    <div className="w-16 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                      <img src={umrahForm.posterUrl} alt="معاينة" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              {/* Features List */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">مميزات وخدمات البرنامج (اكتب كل خدمة في سطر)</label>
                <textarea
                  rows={4}
                  placeholder="تأشيرة العمرة وتأمين طبي شامل&#10;تذاكر طيران مباشر&#10;انتقالات بأتوبيسات VIP مكيفة&#10;مزارات مكة المكرمة والمدينة المنورة"
                  value={umrahForm.featuresText}
                  onChange={(e) => setUmrahForm({ ...umrahForm, featuresText: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold leading-relaxed"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowUmrahModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#0a3871] hover:bg-[#072852] text-white rounded-xl font-black shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingUmrahPackage ? 'حفظ التعديلات' : 'إضافة الباقة الآن'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* TRIP MODAL (Regular Trips) */}
      {showTripModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex justify-center items-start p-3 sm:p-6 text-right">
          <div className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl relative my-6 sm:my-10 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-[#0a3871] text-white flex justify-between items-center">
              <div>
                <h2 className="text-lg sm:text-xl font-black">
                  {editingTrip ? `تعديل رحلة: ${editingTrip.title}` : 'إضافة رحلة سياحية جديدة'}
                </h2>
                <p className="text-xs text-blue-200 mt-0.5">
                  أدخل البيانات الأساسية، الفنادق وصور الغرف، والبرنامج اليومي والمزارات
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTripModal(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Sub Tabs Inside Modal */}
            <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2 overflow-x-auto text-xs font-bold">
              <button
                type="button"
                onClick={() => setModalSubTab('basic')}
                className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition cursor-pointer whitespace-nowrap ${
                  modalSubTab === 'basic'
                    ? 'border-[#0a3871] text-[#0a3871] font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>البيانات الأساسية</span>
              </button>

              <button
                type="button"
                onClick={() => setModalSubTab('hotels')}
                className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition cursor-pointer whitespace-nowrap ${
                  modalSubTab === 'hotels'
                    ? 'border-[#0a3871] text-[#0a3871] font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>الفنادق وصور الغرف ({hotelsList.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setModalSubTab('itinerary')}
                className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition cursor-pointer whitespace-nowrap ${
                  modalSubTab === 'itinerary'
                    ? 'border-[#0a3871] text-[#0a3871] font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <ListChecks className="w-4 h-4" />
                <span>برنامج الرحلة والمزارات ({itineraryList.length} أيام)</span>
              </button>

              <button
                type="button"
                onClick={() => setModalSubTab('includes')}
                className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition cursor-pointer whitespace-nowrap ${
                  modalSubTab === 'includes'
                    ? 'border-[#0a3871] text-[#0a3871] font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Tag className="w-4 h-4" />
                <span>المشتملات والشروط</span>
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveTrip} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs">
              
              {/* TAB 1: BASIC INFO */}
              {modalSubTab === 'basic' && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">عنوان الرحلة *</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: سحر واحة الغروب وبحيرات الملح في سيوة"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">الوجهة السياحية</label>
                      <select
                        value={formData.destinationId}
                        onChange={(e) => setFormData({ ...formData, destinationId: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]"
                      >
                        {destinations.map((d) => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">التصنيف / الموسم</label>
                      <select
                        value={formData.categoryId}
                        onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">السعر الأساسي للفرد (ج.م) *</label>
                      <input
                        type="number"
                        required
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">السعر قبل الخصم (اختياري)</label>
                      <input
                        type="number"
                        placeholder="مثال: 3800"
                        value={formData.originalPrice}
                        onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">عدد الأيام</label>
                      <input
                        type="number"
                        value={formData.durationDays}
                        onChange={(e) => setFormData({ ...formData, durationDays: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">عدد الليالي</label>
                      <input
                        type="number"
                        value={formData.durationNights}
                        onChange={(e) => setFormData({ ...formData, durationNights: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">المقاعد الكلية</label>
                      <input
                        type="number"
                        value={formData.maxSeats}
                        onChange={(e) => setFormData({ ...formData, maxSeats: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">المقاعد المتاحة</label>
                      <input
                        type="number"
                        value={formData.availableSeats}
                        onChange={(e) => setFormData({ ...formData, availableSeats: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">رابط الصورة الرئيسية للرحلة (URL) *</label>
                    <input
                      type="url"
                      required
                      placeholder="https://..."
                      value={formData.mainImageUrl}
                      onChange={(e) => setFormData({ ...formData, mainImageUrl: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-[#0a3871]"
                    />
                    {formData.mainImageUrl && (
                      <div className="mt-2 h-28 w-44 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                        <img src={formData.mainImageUrl} alt="معاينة" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">مكان ونقطة التجمع وموعد التحرك</label>
                    <input
                      type="text"
                      placeholder="مثال: ميدان عبد المنعم رياض / رمسيس - الساعة 11 مساءً"
                      value={formData.meetingPoint}
                      onChange={(e) => setFormData({ ...formData, meetingPoint: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">وصف مختصر</label>
                    <input
                      type="text"
                      value={formData.shortDescription}
                      onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">الوصف التفصيلي للرحلة</label>
                    <textarea
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="isFeatured"
                      checked={formData.isFeatured}
                      onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                      className="w-4 h-4 text-[#0a3871] rounded"
                    />
                    <label htmlFor="isFeatured" className="font-bold text-slate-700 cursor-pointer">
                      تثبيت الرحلة كرحلة مميزة في الصفحة الرئيسية
                    </label>
                  </div>
                </div>
              )}

              {/* TAB 2: HOTELS & ROOMS BUILDER */}
              {modalSubTab === 'hotels' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-blue-50/70 p-4 rounded-2xl border border-blue-100">
                    <div>
                      <h3 className="font-black text-[#0a3871] text-sm">الفنادق ومستويات الإقامة وصور الغرف</h3>
                      <p className="text-slate-600 text-[11px] mt-0.5">
                        أدخل أسماء الفنادق المتاحة للرحلة، تصنيف النجوم، صور الغرف، وفارق السعر عن الباقة الأساسية.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddHotel}
                      className="flex items-center gap-1.5 bg-[#0a3871] text-white px-3.5 py-2 rounded-xl font-bold text-xs hover:bg-[#072852] transition cursor-pointer shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة فندق جديد</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {hotelsList.map((hotel, index) => (
                      <div 
                        key={hotel.id || index}
                        className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3 relative group"
                      >
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                          <div className="flex items-center gap-2 font-black text-slate-800 text-sm">
                            <span className="w-6 h-6 rounded-full bg-blue-100 text-[#0a3871] flex items-center justify-center text-xs">
                              {index + 1}
                            </span>
                            <span>فندق {index + 1}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveHotel(index)}
                            className="text-rose-500 hover:text-rose-700 p-1.5 rounded-lg hover:bg-rose-50 transition cursor-pointer"
                            title="حذف هذا الفندق"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">اسم الفندق أو المنتجع *</label>
                            <input
                              type="text"
                              required
                              placeholder="مثال: فندق 4 نجوم ديلوكس (شامل الإفطار)"
                              value={hotel.name}
                              onChange={(e) => handleUpdateHotel(index, 'name', e.target.value)}
                              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-slate-700 mb-1">الشارة / التصنيف (Tag)</label>
                            <input
                              type="text"
                              placeholder="مثال: الأكثر طلباً أو فاخر VIP أو اقتصادي"
                              value={hotel.tag || ''}
                              onChange={(e) => handleUpdateHotel(index, 'tag', e.target.value)}
                              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">عدد النجوم</label>
                            <select
                              value={hotel.stars || 4}
                              onChange={(e) => handleUpdateHotel(index, 'stars', Number(e.target.value))}
                              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                            >
                              <option value={3}>⭐⭐⭐ 3 نجوم</option>
                              <option value={4}>⭐⭐⭐⭐ 4 نجوم</option>
                              <option value={5}>⭐⭐⭐⭐⭐ 5 نجوم فاخر</option>
                            </select>
                          </div>

                          <div>
                            <label className="block font-bold text-slate-700 mb-1">فارق السعر عن الأساسي (ج.م)</label>
                            <input
                              type="number"
                              placeholder="0 للسعر الأساسي، أو +650، أو -200"
                              value={hotel.priceDiff}
                              onChange={(e) => handleUpdateHotel(index, 'priceDiff', Number(e.target.value))}
                              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">رابط صورة الغرفة / الفندق (Room Image URL)</label>
                          <div className="flex gap-3 items-center">
                            <input
                              type="url"
                              placeholder="https://images.unsplash.com/photo-..."
                              value={hotel.imageUrl || ''}
                              onChange={(e) => handleUpdateHotel(index, 'imageUrl', e.target.value)}
                              className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                            />
                            {hotel.imageUrl && (
                              <div className="w-16 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                                <img src={hotel.imageUrl} alt="معاينة الغرفة" className="w-full h-full object-cover" />
                              </div>
                            )}
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: ITINERARY & PLACES BUILDER */}
              {modalSubTab === 'itinerary' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-amber-50/70 p-4 rounded-2xl border border-amber-100">
                    <div>
                      <h3 className="font-black text-amber-900 text-sm">برنامج الرحلة اليومي والمزارات والصور</h3>
                      <p className="text-slate-600 text-[11px] mt-0.5">
                        أدخل تفاصيل كل يوم: العنوان، قائمة المزارات والأنشطة (كل سطر نشاط مستقل)، وصورة المعلم المراد زيارته.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddDay}
                      className="flex items-center gap-1.5 bg-amber-600 text-white px-3.5 py-2 rounded-xl font-bold text-xs hover:bg-amber-700 transition cursor-pointer shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة يوم للبرنامج</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {itineraryList.map((dayItem, index) => (
                      <div 
                        key={index}
                        className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3 relative"
                      >
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                          <div className="flex items-center gap-2 font-black text-[#0a3871] text-sm">
                            <span className="w-6 h-6 rounded-full bg-[#0a3871] text-white flex items-center justify-center text-xs">
                              {dayItem.day || index + 1}
                            </span>
                            <span>اليوم {dayItem.day || index + 1}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveDay(index)}
                            className="text-rose-500 hover:text-rose-700 p-1.5 rounded-lg hover:bg-rose-50 transition cursor-pointer"
                            title="حذف هذا اليوم"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">عنوان اليوم *</label>
                          <input
                            type="text"
                            required
                            placeholder="مثال: رحلة اليخت ومحمية رأس محمد والسنوركلينج"
                            value={dayItem.title}
                            onChange={(e) => handleUpdateDay(index, 'title', e.target.value)}
                            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">
                            الأنشطة والمزارات اليومية (اكتب كل نشاط في سطر منفصل ليظهر كنقاط) *
                          </label>
                          <textarea
                            rows={4}
                            required
                            placeholder="مثال:&#10;الوصول بالسلامة إلى مدينة شرم الشيخ&#10;التسكين بالفندق واستلام الغرف&#10;الاستمتاع بالبحر الخاص وحمامات السباحة&#10;جولة حرة مسائية في سوهو سكوير"
                            value={dayItem.details}
                            onChange={(e) => handleUpdateDay(index, 'details', e.target.value)}
                            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold leading-relaxed"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">أنشطة اختيارية أو ملاحظات</label>
                            <input
                              type="text"
                              placeholder="مثال: سهرة بدوية وعشاء تحت النجوم (اختياري 600ج)"
                              value={dayItem.activities || ''}
                              onChange={(e) => handleUpdateDay(index, 'activities', e.target.value)}
                              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-slate-700 mb-1">رابط صورة أو فيديو المعلم (Places Visual URL)</label>
                            <div className="flex gap-2 items-center">
                              <input
                                type="url"
                                placeholder="https://images.unsplash.com/..."
                                value={dayItem.imageUrl || ''}
                                onChange={(e) => handleUpdateDay(index, 'imageUrl', e.target.value)}
                                className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                              />
                              {dayItem.imageUrl && (
                                <div className="w-14 h-10 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                                  <img src={dayItem.imageUrl} alt="معاينة المزار" className="w-full h-full object-cover" />
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: INCLUDES & EXCLUDES */}
              {modalSubTab === 'includes' && (
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <h3 className="font-black text-slate-800 text-sm mb-1">ما تشمله وما لا تشمله الرحلة</h3>
                    <p className="text-slate-500 text-[11px]">
                      اكتب كل بند في سطر مستقل ليظهر للمسافرين بوضوح في صفحة الحجز.
                    </p>
                  </div>

                  <div>
                    <label className="block font-bold text-emerald-800 mb-1 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>تشمل الرحلة (اكتب كل بند في سطر مستقل)</span>
                    </label>
                    <textarea
                      rows={5}
                      placeholder="انتقالات بأتوبيسات VIP حديثة مكيفة&#10;إقامة فندقية شاملة الإفطار&#10;إشراف ومرافق طوال الرحلة&#10;جميع المزارات وتذاكر الدخول المذكورة"
                      value={includedText}
                      onChange={(e) => setIncludedText(e.target.value)}
                      className="w-full p-2.5 bg-emerald-50/30 border border-emerald-200 rounded-xl font-semibold leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-rose-800 mb-1 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-rose-600" />
                      <span>لا تشمل الرحلة (اكتب كل بند في سطر مستقل)</span>
                    </label>
                    <textarea
                      rows={4}
                      placeholder="الأنشطة الاختيارية المذكورة في البرنامج&#10;أدوات الغطس والسنوركلينج&#10;المصروفات والمشتريات الشخصية"
                      value={excludedText}
                      onChange={(e) => setExcludedText(e.target.value)}
                      className="w-full p-2.5 bg-rose-50/30 border border-rose-200 rounded-xl font-semibold leading-relaxed"
                    />
                  </div>
                </div>
              )}

              {/* Bottom Actions */}
              <div className="pt-4 flex justify-between items-center border-t border-slate-100">
                <div className="text-[11px] text-slate-400 font-semibold">
                  {modalSubTab === 'basic' && 'خطوة 1 من 4: البيانات الأساسية'}
                  {modalSubTab === 'hotels' && 'خطوة 2 من 4: الفنادق وصور الغرف'}
                  {modalSubTab === 'itinerary' && 'خطوة 3 من 4: برنامج الرحلة اليومي'}
                  {modalSubTab === 'includes' && 'خطوة 4 من 4: المشتملات والشروط'}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTripModal(false)}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold cursor-pointer"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#0a3871] hover:bg-[#072852] text-white rounded-xl font-black shadow-md shadow-blue-900/20 cursor-pointer flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>{editingTrip ? 'حفظ التعديلات الآن' : 'إضافة الرحلة الآن'}</span>
                  </button>
                </div>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* WHATSAPP OFFERS & BROADCAST CAMPAIGN MODAL */}
      {showBroadcastModal && (
        <div 
          onClick={() => setShowBroadcastModal(false)}
          className={`fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex justify-center items-start p-3 sm:p-6 ${isRtl ? 'text-right' : 'text-left'} font-['Cairo',sans-serif]`}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl relative my-6 sm:my-10 animate-in fade-in zoom-in-95 duration-200"
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-gradient-to-r from-[#0a3871] via-[#104b91] to-indigo-950 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shadow-inner">
                  <Megaphone className="w-6 h-6 text-amber-300 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black flex items-center gap-2">
                    <span>{isRtl ? 'حملات رسائل العروض والخصومات' : 'Offers & Discounts Campaign'}</span>
                    <span className="bg-emerald-500/30 text-emerald-300 text-xs px-2.5 py-0.5 rounded-full font-bold border border-emerald-400/30">
                      WhatsApp Broadcast
                    </span>
                  </h3>
                  <p className="text-blue-100 text-xs mt-0.5">
                    {isRtl 
                      ? 'إرسال عروض وتخفيضات وكوبونات لجميع العملاء الذين حجزوا معكِ مسبقاً'
                      : 'Send promotional offers, discounts, and coupons to past customers on WhatsApp'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              {/* Quick Actions & Stats Bar */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">{isRtl ? 'تصفية العملاء:' : 'Filter:'}</span>
                  <button
                    onClick={() => setBroadcastFilter('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      broadcastFilter === 'all'
                        ? 'bg-[#0a3871] text-white shadow-xs'
                        : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {isRtl ? 'كل العملاء' : 'All'} ({bookings.length})
                  </button>
                  <button
                    onClick={() => setBroadcastFilter('confirmed')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      broadcastFilter === 'confirmed'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {isRtl ? 'المؤكدين فقط' : 'Confirmed'} ({bookings.filter(b => b.status === 'Confirmed').length})
                  </button>
                  <button
                    onClick={() => setBroadcastFilter('pending')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      broadcastFilter === 'pending'
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {isRtl ? 'قيد المراجعة' : 'Pending'} ({bookings.filter(b => b.status === 'Pending').length})
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleCopyAllPhones}
                    className="flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-700 px-3.5 py-1.5 rounded-xl text-xs font-bold border border-slate-300 transition cursor-pointer"
                    title={isRtl ? 'نسخ قائمة أرقام الهواتف لعمل قائمة رسائل جماعية في واتساب' : 'Copy phone list for WhatsApp broadcast'}
                  >
                    <Copy className="w-3.5 h-3.5 text-blue-600" />
                    <span>{copyFeedback ? (isRtl ? '✅ تم النسخ!' : '✅ Copied!') : (isRtl ? 'نسخ كل الأرقام' : 'Copy All Numbers')}</span>
                  </button>

                  <button
                    onClick={handleExportVCard}
                    className="flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-700 px-3.5 py-1.5 rounded-xl text-xs font-bold border border-slate-300 transition cursor-pointer"
                    title={isRtl ? 'تنزيل ملف جهات اتصال VCF لاستيراده على الموبايل في ثانية' : 'Export VCF contacts file for mobile'}
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isRtl ? 'تصدير جهات اتصال (VCF)' : 'Export Contacts (VCF)'}</span>
                  </button>
                </div>
              </div>

              {/* Grid: Message Customizer & Live Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left (or Right in RTL): Form & Templates */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isRtl ? '1. اختر نوع قالب العرض الترويجي:' : '1. Select Offer Template:'}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <button
                        type="button"
                        onClick={() => setBroadcastTemplate('discount')}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center transition cursor-pointer ${
                          broadcastTemplate === 'discount'
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        🏷️ {isRtl ? 'كود خصم حصري' : 'Discount Voucher'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBroadcastTemplate('seasonal')}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center transition cursor-pointer ${
                          broadcastTemplate === 'seasonal'
                            ? 'border-blue-500 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        🌊 {isRtl ? 'عروض الإجازة' : 'Vacation Offers'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBroadcastTemplate('umrah')}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center transition cursor-pointer ${
                          broadcastTemplate === 'umrah'
                            ? 'border-amber-500 bg-amber-50 text-amber-900 ring-2 ring-amber-500/20'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        🕋 {isRtl ? 'عمرة وحج' : 'Umrah & Hajj'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBroadcastTemplate('custom')}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center transition cursor-pointer ${
                          broadcastTemplate === 'custom'
                            ? 'border-purple-500 bg-purple-50 text-purple-900 ring-2 ring-purple-500/20'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        ✍️ {isRtl ? 'رسالة مخصصة' : 'Custom'}
                      </button>
                    </div>
                  </div>

                  {/* Template specifics */}
                  {broadcastTemplate === 'discount' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100">
                      <div>
                        <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                          {isRtl ? 'كود الخصم (Coupon Code):' : 'Coupon Code:'}
                        </label>
                        <input
                          type="text"
                          value={broadcastCouponCode}
                          onChange={(e) => setBroadcastCouponCode(e.target.value.toUpperCase())}
                          placeholder="JOURA2026"
                          className="w-full px-3 py-2 bg-white border border-emerald-300 rounded-xl text-xs font-mono font-bold text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                          {isRtl ? 'قيمة الخصم:' : 'Discount Value:'}
                        </label>
                        <input
                          type="text"
                          value={broadcastDiscountValue}
                          onChange={(e) => setBroadcastDiscountValue(e.target.value)}
                          placeholder="250 ج.م"
                          className="w-full px-3 py-2 bg-white border border-emerald-300 rounded-xl text-xs font-bold text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                  )}

                  {broadcastTemplate === 'custom' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {isRtl ? 'نص الرسالة المخصصة:' : 'Custom Message Text:'}
                      </label>
                      <textarea
                        rows={5}
                        value={broadcastCustomMessage}
                        onChange={(e) => setBroadcastCustomMessage(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-sans"
                        placeholder={isRtl ? 'اكتب رسالتك هنا...' : 'Type your message here...'}
                      />
                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5 text-[11px] text-slate-500">
                        <span>{isRtl ? 'إدراج متغيرات تلقائية:' : 'Insert variables:'}</span>
                        <button
                          type="button"
                          onClick={() => setBroadcastCustomMessage(prev => prev + ' {اسم_العميل}')}
                          className="bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded text-[10px] font-mono text-slate-700 cursor-pointer"
                        >
                          {'{اسم_العميل}'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setBroadcastCustomMessage(prev => prev + ' {كود_الخصم}')}
                          className="bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded text-[10px] font-mono text-slate-700 cursor-pointer"
                        >
                          {'{كود_الخصم}'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setBroadcastCustomMessage(prev => prev + ' {رابط_الموقع}')}
                          className="bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded text-[10px] font-mono text-slate-700 cursor-pointer"
                        >
                          {'{رابط_الموقع}'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: WhatsApp Phone Preview */}
                <div className="lg:col-span-5 bg-gradient-to-b from-[#e5ddd5] to-[#ece5dd] p-4 rounded-3xl border border-slate-300/80 shadow-inner flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3 bg-[#075e54] text-white p-2.5 rounded-2xl shadow-xs">
                      <WhatsAppIcon className="w-5 h-5 fill-white" />
                      <div>
                        <div className="text-xs font-bold leading-tight">Joura Travel - العروض والخصومات</div>
                        <div className="text-[10px] text-emerald-200 leading-tight">معاينة الرسالة كما ستصل للعميل على واتساب</div>
                      </div>
                    </div>

                    <div className="bg-white p-3.5 rounded-2xl shadow-xs rounded-tr-none text-xs text-slate-800 whitespace-pre-line leading-relaxed border border-emerald-100">
                      {getBroadcastMessageForCustomer({ name: 'أحمد محمود' })}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between text-[11px] text-slate-600 font-semibold">
                    <span>📱 إرسال مباشر برابط واتساب الرسمي</span>
                    <span className="text-emerald-700 font-bold">100% مجاني بدون حظر</span>
                  </div>
                </div>
              </div>

              {/* Bottom: Recipients Queue & Fast Dispatcher */}
              <div className="border-t border-slate-200 pt-5 space-y-3">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                      <span>{isRtl ? 'قائمة العملاء المستهدفين' : 'Target Customer List'}</span>
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold">
                        {getUniqueBroadcastRecipients().length} {isRtl ? 'عميل' : 'clients'}
                      </span>
                      {sentBroadcastPhones.size > 0 && (
                        <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full text-xs font-bold">
                          {isRtl ? `تم مراسلة ${sentBroadcastPhones.size}` : `${sentBroadcastPhones.size} messaged`}
                        </span>
                      )}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {isRtl 
                        ? 'يمكنك الضغط على زر "إرسال للعميل التالي" للمراسلة المتتابعة أو الضغط مباشرة أمام أي عميل'
                        : 'Click "Send Next" or message any customer directly'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <input
                        type="text"
                        value={broadcastSearch}
                        onChange={(e) => setBroadcastSearch(e.target.value)}
                        placeholder={isRtl ? 'بحث بالاسم أو الهاتف...' : 'Search name/phone...'}
                        className="px-3 py-1.5 pl-8 bg-slate-100 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 w-44"
                      />
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    </div>

                    <button
                      type="button"
                      onClick={handleSendNextInQueue}
                      className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-emerald-600/20 transition cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isRtl ? '🚀 إرسال للعميل التالي في الطابور' : 'Send Next in Queue'}</span>
                    </button>
                  </div>
                </div>

                {/* Table of customers */}
                <div className="max-h-64 overflow-y-auto border border-slate-200 rounded-2xl">
                  <table className={`w-full ${isRtl ? 'text-right' : 'text-left'} text-xs`}>
                    <thead className="bg-slate-50 sticky top-0 text-slate-500 font-bold border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-3">{isRtl ? 'العميل' : 'Customer'}</th>
                        <th className="py-2.5 px-3">{isRtl ? 'رقم الهاتف' : 'Phone'}</th>
                        <th className="py-2.5 px-3">{isRtl ? 'الرحلة السابقة' : 'Previous Trip'}</th>
                        <th className="py-2.5 px-3">{isRtl ? 'حالة الإرسال' : 'Status'}</th>
                        <th className="py-2.5 px-3 text-center">{isRtl ? 'إرسال العرض' : 'Action'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {getUniqueBroadcastRecipients().map((customer, idx) => {
                        const isSent = sentBroadcastPhones.has(customer.cleanPhone);
                        return (
                          <tr key={customer.cleanPhone} className={`hover:bg-slate-50 transition ${isSent ? 'bg-emerald-50/30' : ''}`}>
                            <td className="py-2 px-3 font-mono text-slate-400">{idx + 1}</td>
                            <td className="py-2 px-3 font-bold text-slate-800">{customer.name}</td>
                            <td className="py-2 px-3 font-mono text-slate-600">{customer.phone}</td>
                            <td className="py-2 px-3 text-slate-500 truncate max-w-xs">{customer.tripTitle || '—'}</td>
                            <td className="py-2 px-3">
                              {isSent ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                                  <Check className="w-3 h-3" />
                                  <span>{isRtl ? 'تم الإرسال' : 'Sent'}</span>
                                </span>
                              ) : (
                                <span className="inline-block text-[11px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                                  {isRtl ? 'في الانتظار' : 'Pending'}
                                </span>
                              )}
                            </td>
                            <td className="py-2 px-3 text-center">
                              <button
                                type="button"
                                onClick={() => handleSendSingleBroadcast(customer)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold transition shadow-2xs cursor-pointer ${
                                  isSent
                                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20'
                                }`}
                                title={isRtl ? `إرسال العرض لـ ${customer.name} على واتساب` : `Send offer to ${customer.name}`}
                              >
                                <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                                <span>{isSent ? (isRtl ? 'إعادة إرسال' : 'Resend') : (isRtl ? 'إرسال العرض' : 'Send Offer')}</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                      {getUniqueBroadcastRecipients().length === 0 && (
                        <tr>
                          <td colSpan={6} className="text-center py-8 text-slate-400">
                            {isRtl ? 'لا توجد أرقام هواتف مسجلة تطابق التصفية الحالية' : 'No phone numbers found for this filter'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-2">
              <div className="text-xs text-slate-500 font-medium">
                💡 {isRtl ? 'نصيحة: يمكنك أيضاً تحميل ملف VCF لتظهر جهات الاتصال في هاتفك دفعة واحدة لإنشاء قائمة Broadcast مباشرة من واتساب' : 'Tip: You can also export the VCF file to create a native WhatsApp Broadcast list directly'}
              </div>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl font-bold text-xs cursor-pointer transition"
              >
                {isRtl ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
