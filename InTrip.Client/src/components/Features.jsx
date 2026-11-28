import React from 'react';
import { ShieldCheck, Users, Bus, Headphones, Award } from 'lucide-react';

export default function Features() {
  const items = [
    {
      icon: ShieldCheck,
      title: "أفضل سعر وأعلى جودة",
      desc: "عروض تنافسية حقيقية بدون مصاريف خفية، مع إقامة في أفضل الفنادق والمنتجعات."
    },
    {
      icon: Users,
      title: "مشرفين ومرشدين معتمدين",
      desc: "فريق إشرافي مدرب ومرافق في كل رحلة لضمان سلامتك وراحتك وتطبيق البرنامج بالكامل."
    },
    {
      icon: Bus,
      title: "أتوبيسات سياحية VIP حديثة",
      desc: "انتقالات مكيفة ومجهزة بأحدث وسائل الراحة والأمان من وإلى جميع المحافظات."
    },
    {
      icon: Headphones,
      title: "دعم فني وحجز سريع 24/7",
      desc: "فريق خدمة عملاء متواجد على مدار الساعة عبر الواتساب والهاتف للرد على كافة استفساراتكم."
    }
  ];

  return (
    <section id="why-us" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full mb-3">
            <Award className="w-4 h-4" /> مميزات السفر معنا
          </div>
          <h2 className="text-3xl font-black text-slate-900">لماذا تختار الحجز مع جورا ترافيل؟</h2>
          <p className="text-slate-500 mt-2 text-sm">أكثر من 15,000 مسافر استمتعوا معنا بأجمل الذكريات في مصر</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-amber-200 hover:shadow-lg hover:shadow-amber-500/5 transition group text-right"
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
