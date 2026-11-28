import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, Send, X, Sparkles, MessageCircle, Phone, 
  ChevronDown, RotateCcw, ThumbsUp, Compass, Calendar, 
  ExternalLink, Check, MapPin, Tag, HeartHandshake, Plane
} from 'lucide-react';
import { chatApi } from '../api';
import { useLanguage } from '../context/LanguageContext';

export default function ChatAiWidget({ onSelectTrip, trips = [], onNavigateTab }) {
  const { isRtl, translateTripTitle } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [hasOpened, setHasOpened] = useState(false);

  const getWelcomeMessage = () => ({
    id: 'welcome-1',
    sender: 'bot',
    text: isRtl 
      ? 'أهلاً بك في جورا ترافيل (Joura Travel)! ✈️💙 أنا مساعدك الذكي لتخطيط وتنسيق عطلتك بأعلى مستوى من الراحة والرفاهية.\n\nكيف يمكنني مساعدتك اليوم؟'
      : 'Welcome to Joura Travel! ✈️💙 I am your AI assistant to help plan and coordinate your journey with comfort and luxury.\n\nHow can I help you today?',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    suggestions: isRtl ? [
      '🏖️ عروض رحلات الشواطئ والسفاري',
      '🕋 برامج وأسعار العمرة والحج',
      '✈️ حجز الطيران والتأشيرات',
      '🏷️ كوبونات الخصم المتاحة',
      '📞 التواصل المباشر وخدمة العملاء'
    ] : [
      '🏖️ Beach & Safari Trip Offers',
      '🕋 Umrah & Hajj Packages',
      '✈️ Flight & Visa Booking',
      '🏷️ Available Discount Coupons',
      '📞 Direct Customer Support'
    ]
  });

  const [messages, setMessages] = useState([getWelcomeMessage()]);

  // Update welcome message when language flips if only welcome message is present
  useEffect(() => {
    setMessages(prev => {
      if (prev.length === 1 && prev[0].id === 'welcome-1') {
        return [getWelcomeMessage()];
      }
      return prev;
    });
  }, [isRtl]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setUnreadCount(0);
      setHasOpened(true);
    }
  }, [isOpen, messages, isTyping]);

  // Client-side Smart Knowledge Base fallback
  const getSmartFallbackReply = (query) => {
    const q = query.toLowerCase().trim();

    // 1. Phone / WhatsApp / Contacts
    if (q.includes('رقم') || q.includes('تواصل') || q.includes('تليفون') || q.includes('واتس') || q.includes('اتصال') || q.includes('contact') || q.includes('phone')) {
      return {
        text: 'يسعدنا دائماً خدمتك والرد على استفساراتك على مدار الساعة! 📞✨\n\n• الهاتف والحجز المباشر: +20 10 25924914 (01025924914)\n• خدمة الواتساب الفورية: متوفرة لحجز المقاعد والاستفسار السريع\n• صفحتنا الرسمية على فيسبوك: Joura Travel\n• حسابنا على إنستجرام: @joura_travel',
        actionUrl: 'https://wa.me/201025924914',
        actionText: 'تحدث مع خدمة العملاء عبر واتساب 💬',
        suggestions: ['رحلات دهب وشرم', 'برامج العمرة', 'كوبونات الخصم']
      };
    }

    // 2. Umrah & Hajj
    if (q.includes('عمر') || q.includes('حج') || q.includes('مكه') || q.includes('مكة') || q.includes('مدين') || q.includes('حرم') || q.includes('ديني') || q.includes('umrah') || q.includes('hajj')) {
      return {
        text: 'تقبل الله منا ومنكم صالح الأعمال! 🕋🕌 تقدم Joura Travel برامج دينية متميزة تشمل:\n\n1. عمرة منتصف رجب (10 أيام / 9 ليالي) - فنادق 4 و 5 نجوم قريبة جداً من الحرم المكي والنبوي.\n2. عمرة رجبية ورأس السنة شعبان (10 أيام).\n3. عمرة شعبان ورمضان المبارك (15 يوم).\n4. رحلات الحج (فاخر واقتصادي) مع مخيمات مكيفة بمنى وعرفات.\n\nجميع البرامج تشمل الطيران المباشر، التأشيرات والباركود، الإشراف الديني، وأحدث الباصات المكيفة.',
        actionUrl: 'https://wa.me/201025924914?text=' + encodeURIComponent('مرحبا جورا ترافيل، أود الاستفسار عن تفاصيل وأسعار برامج العمرة والحج'),
        actionText: 'حجز واستفسار عن العمرة عبر واتساب 🕋',
        suggestions: ['أسعار العمرة', 'فنادق مكة والمدينة', 'رحلات الطيران']
      };
    }

    // 3. Flights & Visas
    if (q.includes('طيران') || q.includes('تأشير') || q.includes('تاشير') || q.includes('فيزا') || q.includes('تذكرة') || q.includes('flight') || q.includes('visa')) {
      return {
        text: 'نوفر لك في جورا ترافيل أفضل أسعار حجز تذاكر الطيران على كافة الخطوط الدولية والداخلية، بالإضافة إلى استخراج وتخليص التأشيرات السياحية والتجارية بسرعة واحترافية! ✈️🌍\n\n• رحلات ذهاب وعودة أو وجهات متعددة\n• تأشيرات السعودية، الإمارات، تركيا، ودول الشينجن\n• أسعار خاصة للمجموعات والعائلات مع تأمين السفر الدولي.',
        actionUrl: 'https://wa.me/201025924914?text=' + encodeURIComponent('مرحبا جورا ترافيل، أود الاستفسار عن حجز طيران أو استخراج تأشيرة'),
        actionText: 'طلب عرض سعر طيران وتأشيرة ✈️',
        suggestions: ['رحلات شرم الشيخ', 'برامج العمرة', 'كوبونات الخصم']
      };
    }

    // 4. Coupons & Discounts
    if (q.includes('خصم') || q.includes('كوبون') || q.includes('كود') || q.includes('عرض') || q.includes('discount') || q.includes('promo')) {
      return {
        text: 'أهلاً بك! 🎉 وفرنا لك حالياً كوبون خصم مميز:\n\n• استخدم الكوبون: JOURA10\n• ستحصل على خصم فوري بقيمة 10% على رحلات الشواطئ والسفاري الداخلية!\n\nيمكنك إدخال هذا الكود في خانة "قسيمة الخصم" أثناء حجز أي رحلة لتطبيق الخصم فوراً.',
        suggestions: ['رحلات دهب', 'رحلات شرم الشيخ', 'رحلة سيوة']
      };
    }

    // 5. Couples & Marriage requirements
    if (q.includes('كابلز') || q.includes('متزوج') || q.includes('قسيمة') || q.includes('زواج') || q.includes('couple')) {
      return {
        text: 'لحجوزات الكابلز والأزواج 💍:\n\n• نشترط وجود قسيمة الزواج أو إثبات الزواج في بطاقة الرقم القومي لضمان حجز الغرف الفندقية المزدوجة (Double Room) بسهولة.\n• يمكنك تفعيل خيار "حجز كابلز / متزوجين" أثناء حجز الرحلة وتدوين أي طلبات خاصة لشهر العسل أو تجهيز الغرفة! 💕',
        suggestions: ['رحلات شرم الشيخ', 'رحلات دهب', 'التواصل عبر واتساب']
      };
    }

    // 6. Sharm / Dahab / Siwa / Hurghada
    if (q.includes('شرم') || q.includes('دهب') || q.includes('سيوة') || q.includes('سيوه') || q.includes('اقصر') || q.includes('اسوان') || q.includes('فيوم')) {
      const matchWord = q.includes('شرم') ? 'شرم' : q.includes('دهب') ? 'دهب' : q.includes('سيوة') || q.includes('سيوه') ? 'سيوة' : 'مصر';
      const found = trips.filter(t => 
        (t.title && t.title.toLowerCase().includes(matchWord)) ||
        (t.destination && t.destination.name && t.destination.name.toLowerCase().includes(matchWord))
      );

      return {
        text: `إليك أفضل العروض والرحلات المتاحة حالياً لوجهة (${matchWord}) مع جورا ترافيل! 🏖️✨\nرحلاتنا تشمل إقامة فندقية فاخرة، وجولات سياحية وترفيهية متكاملة (سفاري، رحلات يخت، سنوركلينج، وسهرات بدوية).`,
        recommendedTrips: found.slice(0, 2),
        suggestions: ['ما هي الفنادق المتاحة؟', 'هل السعر شامل الانتقالات؟', 'طريقة الدفع والحجز']
      };
    }

    // General fallback
    return {
      text: 'يسعدني مساعدتك في كل ما يخص رحلات وسياحة جورا ترافيل! 🌟\n\nيمكنك سؤالي عن:\n• أسعار وتفاصيل أي رحلة (دهب، شرم، سيوة، الأقصر وأسوان)\n• برامج وتأشيرات العمرة والحج\n• حجز تذاكر الطيران\n• شروط الحجز أو كوبونات الخصم',
      recommendedTrips: trips.slice(0, 2),
      suggestions: ['عروض رحلات دهب وشرم', 'برامج العمرة', 'حجز طيران', 'رقم خدمة العملاء']
    };
  };

  const handleSendMessage = async (customText = null) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInputMessage('');
    setIsTyping(true);

    try {
      // Try sending to the backend chat API
      const res = await chatApi.sendMessage(textToSend);
      if (res && res.data && res.data.reply) {
        const botMsg = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: res.data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actionUrl: res.data.actionUrl,
          actionText: res.data.actionText,
          suggestions: res.data.suggestions || [],
          recommendedTrips: res.data.recommendedTrips || []
        };
        setTimeout(() => {
          setIsTyping(false);
          setMessages(prev => [...prev, botMsg]);
        }, 600);
        return;
      }
    } catch {
      // Fallback seamlessly to local intelligent engine
    }

    // Local smart fallback
    setTimeout(() => {
      const fallback = getSmartFallbackReply(textToSend);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: fallback.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionUrl: fallback.actionUrl,
        actionText: fallback.actionText,
        suggestions: fallback.suggestions || [],
        recommendedTrips: fallback.recommendedTrips || []
      };
      setIsTyping(false);
      setMessages(prev => [...prev, botMsg]);
    }, 700);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'bot',
        text: 'تم بدء محادثة جديدة! كيف يمكنني مساعدتك في تخطيط رحلتك القادمة؟ ✈️💙',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: [
          '🏖️ عروض رحلات الشواطئ والسفاري',
          '🕋 برامج وأسعار العمرة والحج',
          '✈️ حجز الطيران والتأشيرات',
          '📞 خدمة العملاء والواتساب'
        ]
      }
    ]);
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom-Right in RTL layout) */}
      <div className="fixed bottom-6 right-6 z-50 font-['Cairo',sans-serif]">
        
        {/* Unread Welcome Tooltip */}
        {!isOpen && !hasOpened && (
          <div 
            onClick={() => setIsOpen(true)}
            className={`absolute bottom-16 right-0 mb-2 w-56 bg-slate-950 text-white ${isRtl ? 'text-right' : 'text-left'} p-3 rounded-2xl shadow-2xl border border-[#d4af37]/40 cursor-pointer animate-bounce select-none`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-bold text-xs text-[#d4af37]">
                {isRtl ? 'مساعد جورا الذكي 🤖' : 'Joura AI Assistant 🤖'}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              {isRtl 
                ? 'هل تبحث عن رحلة معينة أو تستفسر عن العمرة؟ اضغط للتحدث معي فوراً!'
                : 'Looking for a specific trip or inquiring about Umrah? Click to chat with me now!'}
            </p>
            <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-slate-950 border-r border-b border-[#d4af37]/40 rotate-45" />
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#071a33] via-[#0a2240] to-[#1877F2] text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-[#d4af37] cursor-pointer group"
          title={isRtl ? "مساعد جورا الذكي للرحلات" : "Joura AI Travel Assistant"}
        >
          {isOpen ? (
            <X className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          ) : (
            <>
              <Bot className="w-7 h-7 sm:w-8 sm:h-8 text-[#d4af37] group-hover:rotate-12 transition-transform duration-300" />
              <span className="absolute -top-1 -left-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white" />
              </span>
            </>
          )}
        </button>
      </div>

      {/* Floating Chat Window */}
      {isOpen && (
        <div 
          className={`fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-32px)] sm:w-[420px] h-[580px] max-h-[85vh] bg-slate-950 rounded-3xl shadow-2xl border-2 border-[#d4af37]/50 flex flex-col overflow-hidden font-['Cairo',sans-serif] ${isRtl ? 'text-right' : 'text-left'} animate-in fade-in slide-in-from-bottom-5 duration-200`}
          dir={isRtl ? "rtl" : "ltr"}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#071a33] via-[#0a2240] to-[#071a33] p-4 text-white border-b border-[#d4af37]/30 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-2xl bg-[#071a33] border border-[#d4af37]/60 flex items-center justify-center shadow-inner">
                <Bot className="w-6 h-6 text-[#d4af37]" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#0a2240]" />
              </div>
              <div>
                <h3 className="font-black text-sm text-white flex items-center gap-1.5">
                  <span>{isRtl ? 'مساعد جورا الذكي' : 'Joura AI Assistant'}</span>
                  <span className="text-[10px] bg-[#d4af37]/20 text-[#d4af37] px-1.5 py-0.5 rounded-md font-bold">AI</span>
                </h3>
                <span className="text-[10px] text-blue-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{isRtl ? 'Joura Travel • جاهز للرد الفوري' : 'Joura Travel • Online & Ready'}</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-slate-400">
              <button
                type="button"
                onClick={handleResetChat}
                className="p-1.5 hover:text-white hover:bg-white/10 rounded-xl transition cursor-pointer"
                title="بدء محادثة جديدة"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:text-white hover:bg-white/10 rounded-xl transition cursor-pointer"
                title="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 leading-relaxed shadow-md ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-blue-700 to-blue-600 text-white rounded-br-none'
                      : 'bg-slate-800 text-slate-100 border border-slate-700/80 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line text-xs sm:text-[13px] leading-relaxed">
                    {msg.text}
                  </p>

                  {/* Optional Action Button (e.g. WhatsApp / Phone) */}
                  {msg.actionUrl && (
                    <div className="mt-3 pt-2.5 border-t border-white/10">
                      <a
                        href={msg.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#1877F2] hover:bg-blue-600 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl shadow transition"
                      >
                        <span>{msg.actionText || 'اضغط هنا للتحويل'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}

                  {/* Optional Recommended Trips Mini Cards */}
                  {msg.recommendedTrips && msg.recommendedTrips.length > 0 && (
                    <div className="mt-3 space-y-2 pt-2 border-t border-slate-700">
                      <span className="text-[10px] font-bold text-[#d4af37] block">
                        {isRtl ? 'رحلات مقترحة لك:' : 'Recommended Trips:'}
                      </span>
                      {msg.recommendedTrips.map((tripItem) => (
                        <div
                          key={tripItem.id}
                          className={`bg-slate-900/90 border border-slate-700 p-2 rounded-xl flex items-center justify-between gap-2 ${isRtl ? 'text-right' : 'text-left'}`}
                        >
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-[11px] text-white truncate">
                              {translateTripTitle ? translateTripTitle(tripItem.title) : tripItem.title}
                            </h4>
                            <span className="text-[10px] text-amber-400 font-bold block">
                              {tripItem.price?.toLocaleString()} {isRtl ? 'ج.م' : 'EGP'} • {tripItem.durationDays} {isRtl ? 'أيام' : 'Days'}
                            </span>
                          </div>

                          {onSelectTrip && (
                            <button
                              type="button"
                              onClick={() => {
                                onSelectTrip(tripItem);
                                setIsOpen(false);
                              }}
                              className="px-2.5 py-1 bg-[#d4af37] hover:bg-amber-400 text-slate-950 font-black text-[10px] rounded-lg transition shrink-0 cursor-pointer"
                            >
                              {isRtl ? 'عرض واحجز' : 'Book'}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <span className="text-[9px] text-slate-500 mt-1 px-1">
                  {msg.timestamp}
                </span>

                {/* Quick Suggestion Pills */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                    {msg.suggestions.map((sug, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(sug)}
                        className="bg-slate-800/80 hover:bg-[#d4af37] hover:text-slate-950 text-slate-300 border border-slate-700/80 rounded-full px-2.5 py-1 text-[10px] transition cursor-pointer font-bold"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 bg-slate-800 text-slate-300 border border-slate-700 p-2.5 rounded-2xl rounded-bl-none w-28">
                <span className="text-[10px] text-amber-400 font-bold">
                  {isRtl ? 'يكتب الآن' : 'Typing...'}
                </span>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-3 bg-slate-900 border-t border-white/10 shrink-0">
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-700 focus-within:border-[#d4af37] rounded-2xl p-1.5 transition">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={isRtl ? "اكتب استفسارك هنا (مثال: أسعار عمرة رجب)..." : "Type your question here (e.g. Umrah packages)..."}
                className="flex-1 bg-transparent text-white text-xs px-2 focus:outline-none placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim()}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition cursor-pointer shrink-0 ${
                  inputMessage.trim()
                    ? 'bg-[#d4af37] hover:bg-amber-400 text-slate-950 shadow-md font-bold'
                    : 'bg-slate-800 text-slate-600 cursor-not-allowed'
                }`}
                title={isRtl ? "إرسال" : "Send"}
              >
                <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 px-1">
              <span>{isRtl ? 'مدعوم بالذكاء الاصطناعي • جورا ترافيل' : 'AI Powered • Joura Travel'}</span>
              <a 
                href="https://wa.me/201025924914" 
                target="_blank" 
                rel="noreferrer" 
                className="text-[#1877F2] hover:underline flex items-center gap-0.5 font-bold"
              >
                <span>WhatsApp 01025924914</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
