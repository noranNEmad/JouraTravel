import React, { useState } from 'react';
import { Star, ThumbsUp, ExternalLink, ZoomIn, X, CheckCircle, MessageSquare } from 'lucide-react';

export default function ReviewsSection({ 
  facebookUrl = "https://www.facebook.com/photo?fbid=122125994151374919&set=pcb.122125994229374919",
  title = "آراء عملائنا ومسافرينا",
  subtitle = "لقطات وتقييمات موثقة بالكامل من صفحة Joura Travel الرسمية على فيسبوك"
}) {
  const [activeImageModal, setActiveImageModal] = useState(null);

  const reviewItems = [
    {
      id: 1,
      title: "منشور آراء العملاء على فيسبوك",
      badge: "تقييمات موثقة بالصورة",
      image: "/reviews/review-1.jpg",
      description: "آراء وتجارب حقيقية لمسافرينا (أحمد طارق ومحمود الراوي) كما نُشرت على صفحة فيسبوك",
      highlight: "كل حاجة 10/10 .. باصات مريحة وتنظيم واحترافية عالية"
    },
    {
      id: 2,
      title: "غلاف آراء المسافرين الرسمية",
      badge: "Joura Testimonials",
      image: "/reviews/review-2.jpg",
      description: "سلسلة تقييمات عملاء جورا ترافيل - Travel with Intention",
      highlight: "What Our Customers Say About Us?"
    }
  ];

  const highlightedReviews = [
    {
      id: 'ahmed',
      author: 'Ahmed Tarek',
      relationship: 'recommends Joura Travel',
      rating: 5,
      date: '31 يوليو',
      text: 'I had an amazing experience with Joura Travel! From the very beginning, everything was handled professionally and smoothly. The team was responsive, organized, and genuinely cared about making the trip enjoyable. Their attention to detail, excellent customer service, and commitment to quality truly set them apart. Everything went exactly as promised!',
      lang: 'en'
    },
    {
      id: 'mahmoud',
      author: 'Mahmoud El-Rawy',
      relationship: 'recommends Joura Travel',
      rating: 5,
      date: 'منذ فترة',
      text: 'بجد شكراً جداً على التنظيم الأكثر من رائع، من المرات القليلة اللي طلعت فيها مع شركة بالتنظيم و الإحترافية دي.. بداية من الإستفسار و الحجز لحد ما خلصنا الرحلة كل حاجة 10/10 👌 الباصات كانت نضيفة ومريحة جداً، الفندق جميل جداً، وسهولة تنسيق وحجز الرحلات الداخلية كان أكثر من رائع!',
      lang: 'ar'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-t border-slate-200 text-right font-['Cairo',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0a2240] bg-blue-50 border border-blue-200/60 px-4 py-1.5 rounded-full mb-3 shadow-sm">
            <ThumbsUp className="w-3.5 h-3.5 text-[#1877F2] fill-[#1877F2]" />
            <span>آراء وتجارب حقيقية 100% موثقة</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
            {title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#d4af37] via-amber-400 to-[#d4af37] mx-auto rounded-full mb-3" />
          <p className="text-slate-600 text-xs sm:text-sm">
            {subtitle}
          </p>
        </div>

        {/* Primary Review Images Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Main Screenshot Card ( Ahmed Tarek & Mahmoud El-Rawy reviews ) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-4 sm:p-6 shadow-xl border-2 border-slate-200/80 hover:border-[#1877F2] transition-all duration-300 relative group">
            
            {/* Header info */}
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-md">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-black text-sm text-slate-900 flex items-center gap-1.5">
                    <span>منشور تقييمات العملاء الأصلي</span>
                    <CheckCircle className="w-4 h-4 text-[#1877F2] fill-blue-100" />
                  </h3>
                  <span className="text-[11px] text-slate-500">مأخوذ مباشرة من صفحة Joura Travel الرسمية</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveImageModal('/reviews/review-1.jpg')}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
                  title="تكبير الصورة"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>تكبير</span>
                </button>
              </div>
            </div>

            {/* Clickable Image Container */}
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 group/img shadow-inner cursor-pointer"
              title="اضغط لفتح المنشور الأصلي على فيسبوك"
            >
              <img 
                src="/reviews/review-1.jpg" 
                alt="آراء العملاء على صفحة جورا ترافيل فيسبوك" 
                className="w-full h-auto max-h-[580px] object-contain mx-auto transition-transform duration-500 group-hover/img:scale-[1.02]"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#0a2240]/70 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-white text-center backdrop-blur-xs">
                <div className="w-14 h-14 rounded-full bg-[#1877F2] flex items-center justify-center shadow-lg mb-3 transform -translate-y-2 group-hover/img:translate-y-0 transition duration-300">
                  <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </div>
                <h4 className="font-black text-base sm:text-lg mb-1">فتح البوست الأصلي على فيسبوك</h4>
                <p className="text-xs text-blue-100 mb-4 max-w-sm">
                  اضغط هنا للانتقال مباشرة إلى المنشور على فيسبوك والتفاعل معه وقراءة جميع التعليقات
                </p>
                <span className="inline-flex items-center gap-2 bg-[#d4af37] hover:bg-amber-400 text-[#071a33] font-black text-xs px-5 py-2.5 rounded-xl shadow-md transition">
                  <span>مشاهدة المنشور على فيسبوك</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>

            {/* Bottom info link */}
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs bg-blue-50/60 p-3 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-2 text-slate-700">
                <span className="font-bold text-[#0a2240]">التقييمات الظاهرة:</span>
                <span className="text-[11px] text-slate-600">أحمد طارق (تجربة كاملة ممتازة) • محمود الراوي (تقييم 10/10)</span>
              </div>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#1877F2] hover:text-blue-800 flex items-center gap-1 shrink-0"
              >
                <span>عرض على فيسبوك</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

          {/* Right Column: Cover Image & Testimonial Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Post Cover Card */}
            <div className="bg-[#0a2240] rounded-3xl p-5 text-white shadow-xl relative overflow-hidden group border border-[#d4af37]/30">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold text-[#d4af37] bg-white/10 px-3 py-1 rounded-full">
                  غلاف سلسلة التقييمات
                </span>
                <button
                  type="button"
                  onClick={() => setActiveImageModal('/reviews/review-2.jpg')}
                  className="text-white/70 hover:text-white p-1 transition"
                  title="تكبير"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative rounded-2xl overflow-hidden bg-[#071a33] group/cvr cursor-pointer"
                title="اضغط لفتح المنشور على فيسبوك"
              >
                <img 
                  src="/reviews/review-2.jpg" 
                  alt="غلاف تقييمات Joura Travel" 
                  className="w-full h-48 sm:h-56 object-cover object-center group-hover/cvr:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-[#071a33]/60 opacity-0 group-hover/cvr:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 bg-[#1877F2] text-white text-xs font-bold px-4 py-2 rounded-xl shadow">
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>عرض البوست في فيسبوك</span>
                  </span>
                </div>
              </a>

              <div className="mt-3 text-right">
                <h4 className="font-bold text-sm text-[#d4af37]">Joura Travel - What Our Customers Say</h4>
                <p className="text-[11px] text-blue-200 mt-1">
                  شعار وهوية الشركة المعتمدة في نشر آراء المسافرين وتجاربهم
                </p>
              </div>
            </div>

            {/* Verified Review Quotes matching the image */}
            <div className="bg-white rounded-3xl p-5 shadow-lg border border-slate-200 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="font-black text-xs text-slate-800 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#1877F2]" />
                  <span>نصوص التقييمات الموثقة بالصورة</span>
                </h4>
                <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                  مؤكد 100%
                </span>
              </div>

              {highlightedReviews.map((rev) => (
                <a
                  key={rev.id}
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200/60 hover:border-[#1877F2]/50 transition group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#0a2240] text-white flex items-center justify-center font-bold text-xs">
                        {rev.author.charAt(0)}
                      </div>
                      <div>
                        <span className="font-bold text-xs text-slate-900 group-hover:text-[#1877F2] transition block">
                          {rev.author}
                        </span>
                        <span className="text-[9px] text-slate-400">
                          {rev.relationship} • {rev.date}
                        </span>
                      </div>
                    </div>
                    <div className="flex text-[#d4af37]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#d4af37] text-[#d4af37]" />
                      ))}
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 leading-relaxed mt-2 line-clamp-3">
                    "{rev.text}"
                  </p>

                  <div className="mt-2 text-left">
                    <span className="text-[10px] font-bold text-[#1877F2] group-hover:underline inline-flex items-center gap-1">
                      <span>عرض في البوست الأصلي</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </a>
              ))}

            </div>

          </div>

        </div>

        {/* Big Facebook Link Banner */}
        <div className="bg-gradient-to-r from-[#071a33] via-[#0a2240] to-[#071a33] rounded-3xl p-6 sm:p-8 text-white shadow-xl text-center relative overflow-hidden border border-[#d4af37]/30">
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-[#1877F2] text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-blue-600/30">
              <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </div>

            <h3 className="text-lg sm:text-xl font-black mb-2">
              تابع آراء وتجارب المسافرين الحية على فيسبوك
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 mb-6 leading-relaxed">
              انقر على الزر أدناه للانتقال مباشرة إلى بوست التقييمات على صفحة فيسبوك الرسمية والتفاعل ومشاركة تجربتك
            </p>

            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#1877F2] hover:bg-[#166fe5] text-white font-black text-xs sm:text-sm px-8 py-3.5 rounded-2xl shadow-lg shadow-blue-500/30 transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>فتح البوست على صفحة فيسبوك الآن</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImageModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveImageModal(null)}
        >
          <div 
            className="relative max-w-3xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 bg-slate-950 text-white border-b border-white/10">
              <span className="font-bold text-xs sm:text-sm text-[#d4af37]">معاينة الصورة بالحجم الكامل</span>
              <div className="flex items-center gap-3">
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#1877F2] hover:bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition"
                >
                  <span>عرض المنشور على فيسبوك</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveImageModal(null)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-2 sm:p-4 max-h-[80vh] overflow-y-auto flex items-center justify-center bg-black/60">
              <img 
                src={activeImageModal} 
                alt="معاينة التقييم" 
                className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
