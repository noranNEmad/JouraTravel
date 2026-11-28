import React, { useState } from 'react';
import { 
  X, Send, Phone, MessageSquare, CheckCheck, 
  ExternalLink, Plane, Compass, HeartHandshake, Sparkles 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function WhatsAppIcon({ className = "w-6 h-6" }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="currentColor"
    >
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}

export default function WhatsAppPopupWidget() {
  const { isRtl } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [hasDismissedTooltip, setHasDismissedTooltip] = useState(false);

  const phoneNumber = '201025924914'; // +20 10 25924914 (01025924914)
  const displayPhone = '01025924914';

  const quickOptions = [
    {
      title: isRtl ? '✈️ استفسار عن رحلات الطيران والتأشيرات' : '✈️ Flight & Visa Inquiries',
      desc: isRtl ? 'حجز تذاكر واستخراج تأشيرات سياحية وتجارية' : 'Flight bookings & tourist or commercial visas',
      message: isRtl 
        ? 'مرحباً جورا ترافيل، أود الاستفسار عن حجز تذاكر طيران واستخراج تأشيرة سفر.'
        : 'Hello Joura Travel, I would like to inquire about flight bookings and travel visas.'
    },
    {
      title: isRtl ? '🕋 تفاصيل برامج العمرة والحج' : '🕋 Umrah & Hajj Packages',
      desc: isRtl ? 'باقات 4 و 5 نجوم مع الطيران المباشر والإشراف الديني' : '4 & 5-Star packages with direct flights and religious guides',
      message: isRtl
        ? 'السلام عليكم جورا ترافيل، أود الاستفسار عن مواعيد وأسعار برامج العمرة والحج المتاحة.'
        : 'Peace be upon you Joura Travel, I would like to inquire about available Umrah & Hajj packages and dates.'
    },
    {
      title: isRtl ? '🏖️ حجز رحلات الشواطئ والسياحة الداخلية' : '🏖️ Beach & Domestic Trips',
      desc: isRtl ? 'شرم الشيخ، دهب، سيوة، الغردقة، والأقصر وأسوان' : 'Sharm, Dahab, Siwa, Hurghada, Luxor & Aswan',
      message: isRtl
        ? 'أهلاً جورا ترافيل، أود معرفة عروض رحلات الشواطئ والسياحة الداخلية المتاحة حالياً.'
        : 'Hello Joura Travel, I would like to check current offers for domestic and beach trips.'
    },
    {
      title: isRtl ? '💬 التحدث مباشرة مع مسؤول الحجوزات' : '💬 Speak Directly with Reservation Agent',
      desc: isRtl ? 'رد فوري على كافة الاستفسارات وتفاصيل الدفع' : 'Instant response for all booking and payment questions',
      message: isRtl
        ? 'مرحباً، أود التواصل المباشر مع مسؤول خدمة العملاء بخصوص حجز رحلة.'
        : 'Hello, I would like to chat directly with customer support regarding a trip reservation.'
    }
  ];

  const handleOpenWhatsApp = (text) => {
    const defaultMsg = isRtl 
      ? 'مرحباً جورا ترافيل، أود الاستفسار عن تفاصيل عروض الرحلات'
      : 'Hello Joura Travel, I would like to inquire about your trip offers';
    const messageToSend = text || customMessage || defaultMsg;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageToSend)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSendCustom = (e) => {
    e.preventDefault();
    if (!customMessage.trim()) return;
    handleOpenWhatsApp(customMessage);
    setCustomMessage('');
  };

  return (
    <>
      {/* Floating Button in the Corner (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-50 font-['Cairo',sans-serif]">
        
        {/* Floating Tooltip Bubble */}
        {!isOpen && !hasDismissedTooltip && (
          <div 
            onClick={() => {
              setIsOpen(true);
              setHasDismissedTooltip(true);
            }}
            className={`absolute bottom-16 left-0 mb-2 w-56 bg-white text-slate-900 ${isRtl ? 'text-right' : 'text-left'} p-3 rounded-2xl shadow-2xl border border-emerald-500/30 cursor-pointer animate-bounce select-none transition group`}
          >
            <div className="flex items-center justify-between gap-1 mb-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-bold text-xs text-emerald-700">
                  {isRtl ? 'واتساب جورا ترافيل 💬' : 'Joura Travel WhatsApp 💬'}
                </span>
              </div>
              <button 
                type="button" 
                onClick={(e) => {
                  e.stopPropagation();
                  setHasDismissedTooltip(true);
                }}
                className="text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
                title={isRtl ? "إغلاق" : "Close"}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              {isRtl ? 'تواصل معنا مباشرة عبر واتساب لحجز رحلتك أو الاستفسار السريع!' : 'Chat directly with us on WhatsApp to book your trip or inquire instantly!'}
            </p>
            <div className="absolute -bottom-1.5 left-6 w-3 h-3 bg-white border-l border-b border-emerald-500/30 rotate-[-45deg]" />
          </div>
        )}

        {/* WhatsApp Round Floating Toggle Button */}
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setHasDismissedTooltip(true);
          }}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white cursor-pointer group"
          title={isRtl ? "تواصل معنا عبر واتساب" : "Contact us on WhatsApp"}
          aria-label={isRtl ? "تواصل معنا عبر واتساب" : "Contact us on WhatsApp"}
        >
          {isOpen ? (
            <X className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          ) : (
            <>
              <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-700 border-2 border-white" />
              </span>
            </>
          )}
        </button>
      </div>

      {/* WhatsApp Popup Card */}
      {isOpen && (
        <div 
          className={`fixed bottom-24 left-4 sm:left-6 z-50 w-[calc(100vw-32px)] sm:w-[380px] max-h-[85vh] bg-slate-900 rounded-3xl shadow-2xl border border-emerald-500/40 flex flex-col overflow-hidden font-['Cairo',sans-serif] ${isRtl ? 'text-right' : 'text-left'} animate-in fade-in slide-in-from-bottom-5 duration-200`}
          dir={isRtl ? "rtl" : "ltr"}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#075E54] via-[#128C7E] to-[#25D366] p-4 text-white flex items-center justify-between shrink-0 shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-inner">
                <WhatsAppIcon className="w-6 h-6 text-white" />
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#075E54]" />
              </div>
              <div>
                <h3 className="font-black text-sm text-white flex items-center gap-1.5">
                  <span>Joura Travel - {isRtl ? 'خدمة العملاء' : 'Customer Support'}</span>
                </h3>
                <div className="flex items-center gap-1 text-[11px] text-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                  <span>{isRtl ? 'متواجدون الآن للرد الفوري' : 'Online now for instant reply'} • {displayPhone}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/30 text-white flex items-center justify-center transition cursor-pointer"
              title={isRtl ? "إغلاق" : "Close"}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Popup Chat Body */}
          <div className="p-4 overflow-y-auto max-h-[50vh] space-y-3 bg-[#0b141a] bg-opacity-95 text-white">
            {/* Timestamp Badge */}
            <div className="flex justify-center">
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2.5 py-0.5 rounded-full border border-slate-700">
                {isRtl ? 'محادثة واتساب مباشرة' : 'Direct WhatsApp Chat'}
              </span>
            </div>

            {/* Official Greeting Bubble */}
            <div className="bg-[#1f2c34] text-slate-100 p-3.5 rounded-2xl rounded-tr-none border border-white/5 text-xs shadow leading-relaxed">
              <div className="flex items-center justify-between mb-1.5 text-emerald-400 font-bold text-[11px]">
                <span>{isRtl ? 'فريق جورا ترافيل Joura Travel' : 'Joura Travel Support Team'}</span>
                <span className="text-[10px] text-slate-400">{isRtl ? 'الآن' : 'Now'}</span>
              </div>
              <p className="text-slate-200">
                {isRtl 
                  ? 'أهلاً بك! 👋 يسعدنا تواصلك معنا مباشرة عبر واتساب. اختر موضوع استفسارك من الخيارات السريعة أدناه أو اكتب رسالتك مباشرة لبدء المحادثة:' 
                  : 'Welcome! 👋 We are delighted to assist you on WhatsApp. Choose a quick option below or type your inquiry to start chatting:'}
              </p>
              <div className="mt-2 flex items-center justify-end text-emerald-400">
                <CheckCheck className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Fast Quick Select Options */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] text-slate-400 font-bold block px-1">
                {isRtl ? 'استفسارات سريعة ومباشرة:' : 'Quick Inquiries:'}
              </span>
              {quickOptions.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleOpenWhatsApp(opt.message)}
                  className={`w-full ${isRtl ? 'text-right' : 'text-left'} p-2.5 rounded-xl bg-slate-800/80 hover:bg-[#128C7E]/30 border border-slate-700 hover:border-emerald-500/50 transition cursor-pointer group flex items-start gap-2.5`}
                >
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-500 group-hover:text-white transition">
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-200 group-hover:text-emerald-300 transition">
                      {opt.title}
                    </h4>
                    <p className="text-[10px] text-slate-400 truncate mt-0.5">
                      {opt.desc}
                    </p>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 shrink-0 mt-1" />
                </button>
              ))}
            </div>
          </div>

          {/* Direct Input & Send Button */}
          <div className="p-3 bg-[#1f2c34] border-t border-slate-800 shrink-0">
            <form onSubmit={handleSendCustom} className="flex items-center gap-2">
              <input
                type="text"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder={isRtl ? "اكتب استفسارك هنا لبدء المحادثة..." : "Type your inquiry here to start..."}
                className="flex-1 bg-[#111b21] text-white text-xs px-3 py-2.5 rounded-xl border border-slate-700 focus:border-emerald-500 focus:outline-none placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold p-2.5 rounded-xl flex items-center justify-center transition cursor-pointer shadow hover:scale-105 active:scale-95 shrink-0"
                title={isRtl ? "إرسال إلى واتساب" : "Send to WhatsApp"}
              >
                <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </form>

            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400 px-1">
              <a 
                href={`tel:+${phoneNumber}`} 
                className="hover:text-emerald-400 flex items-center gap-1 transition"
              >
                <Phone className="w-3 h-3 text-emerald-400" />
                <span>{isRtl ? 'اتصال:' : 'Call:'} {displayPhone}</span>
              </a>
              <button
                type="button"
                onClick={() => handleOpenWhatsApp()}
                className="text-emerald-400 hover:underline font-bold flex items-center gap-1"
              >
                <span>{isRtl ? 'فتح واتساب الآن' : 'Open WhatsApp Now'}</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
