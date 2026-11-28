import React from 'react';
import { ShieldCheck, Users, Bus, Headphones, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Features() {
  const { isRtl, t } = useLanguage();

  const items = [
    {
      icon: ShieldCheck,
      title: isRtl ? "أفضل سعر وأعلى جودة" : "Best Price & Highest Quality",
      desc: isRtl 
        ? "عروض تنافسية حقيقية بدون مصاريف خفية، مع إقامة في أفضل الفنادق والمنتجعات."
        : "True competitive rates with no hidden fees, featuring top-rated hotels and resorts."
    },
    {
      icon: Users,
      title: isRtl ? "مشرفين ومرشدين معتمدين" : "Certified Tour Leaders",
      desc: isRtl
        ? "فريق إشرافي مدرب ومرافق في كل رحلة لضمان سلامتك وراحتك وتطبيق البرنامج بالكامل."
        : "Trained tour guides accompanying every trip ensuring your safety, comfort, and satisfaction."
    },
    {
      icon: Bus,
      title: isRtl ? "أتوبيسات سياحية VIP حديثة" : "Modern VIP Luxury Coaches",
      desc: isRtl
        ? "انتقالات مكيفة ومجهزة بأحدث وسائل الراحة والأمان من وإلى جميع المحافظات."
        : "Air-conditioned luxury buses equipped with modern safety and entertainment features."
    },
    {
      icon: Headphones,
      title: isRtl ? "دعم فني وحجز سريع 24/7" : "24/7 Booking & Fast Support",
      desc: isRtl
        ? "فريق خدمة عملاء متواجد على مدار الساعة عبر الواتساب والهاتف للرد على كافة استفساراتكم."
        : "Round-the-clock customer support via WhatsApp and phone to assist you anytime."
    }
  ];

  return (
    <section id="why-us" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full mb-3">
            <Award className="w-4 h-4" /> {isRtl ? 'مميزات السفر معنا' : 'Our Travel Advantages'}
          </div>
          <h2 className="text-3xl font-black text-slate-900">{t('whyChooseTitle')}</h2>
          <p className="text-slate-500 mt-2 text-sm">
            {isRtl ? 'أكثر من 15,000 مسافر استمتعوا معنا بأجمل الذكريات في مصر' : 'Over 15,000 travelers have made unforgettable memories with us'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className={`bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-amber-200 hover:shadow-lg hover:shadow-amber-500/5 transition group ${isRtl ? 'text-right' : 'text-left'}`}
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white transition">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
