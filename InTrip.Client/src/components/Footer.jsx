import React from 'react';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer({
  facebookUrl = "https://www.facebook.com/profile.php?id=61591247588071&ref=PROFILE_EDIT_xav_ig_profile_page_web#",
  instagramUrl = "https://www.instagram.com/joura_travel/",
  tiktokUrl = "https://www.tiktok.com/@joura_travel",
  whatsappNumber = "201025924914"
}) {
  return (
    <footer className="bg-[#071a33] text-slate-300 text-right pt-14 pb-8 border-t border-[#d4af37]/20 font-['Cairo',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 3-Column Footer Grid matching brand */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10 items-start">
          
          {/* Column 1: Brand & Logo (Right in RTL) */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-13 h-13 rounded-2xl overflow-hidden border-2 border-[#d4af37]/60 shadow-lg bg-[#071a33] shrink-0">
                <img src="/joura-logo.jpg" alt="Joura Travel" className="w-full h-full object-cover" />
              </div>

              <div className="text-right leading-tight">
                <div className="text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
                  <span>Joura</span>
                  <span className="text-[#d4af37] font-bold">Travel</span>
                </div>
                <div className="text-[11px] text-amber-200/90 font-serif tracking-widest italic">
                  Travel with Intention
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              جورا ترافيل (Joura Travel) — شركة متخصصة في تنظيم أرقى الرحلات السياحية، العطلات الفاخرة، برامج العمرة والحج، وحجوزات الطيران واستخراج التأشيرات بأعلى معايير التميز والأمان.
            </p>
          </div>

          {/* Column 2: Contact Us (اتصل بنا) */}
          <div className="space-y-3">
            <h3 className="text-lg font-black text-white mb-4">اتصل بنا</h3>
            
            <div className="space-y-2.5 text-xs text-slate-200">
              <a 
                href="tel:+201025924914" 
                className="flex items-center gap-2.5 hover:text-[#d4af37] transition"
              >
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-[#d4af37]">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span dir="ltr" className="font-bold">+20 10 25924914 (اتصال ومتابعة)</span>
              </a>

              <a 
                href={`https://wa.me/${whatsappNumber}`} 
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-emerald-400 transition"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span dir="ltr" className="font-bold text-emerald-300">+20 10 25924914 (واتساب)</span>
              </a>

              <a 
                href="mailto:info@joura-travel.com" 
                className="flex items-center gap-2.5 hover:text-[#d4af37] transition"
              >
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-[#d4af37]">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span dir="ltr" className="font-bold">info@joura-travel.com</span>
              </a>
            </div>
          </div>

          {/* Column 3: Follow Us & Payment Methods (Left in RTL) */}
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-black text-white mb-3">تابعنا الآن</h3>
              
              {/* Social Media Links */}
              <div className="flex items-center gap-3">
                {/* Facebook */}
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="صفحتنا على فيسبوك"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#1877F2] text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110 cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="صفحتنا على انستغرام"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110 cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* TikTok */}
                <a
                  href={tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="تيك توك"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-black text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110 cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="محادثة واتساب مباشرة"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110 cursor-pointer"
                >
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Payment Methods Row matching in-trip.com screenshot */}
            <div className="pt-2">
              <span className="block text-[11px] font-bold text-slate-300 mb-2.5">
                طرق الدفع المتاحة والمعتمدة:
              </span>
              
              <div className="flex flex-wrap items-center gap-2">
                {/* Visa Badge */}
                <div className="bg-white rounded-md px-2 py-1 shadow-xs border border-slate-200 flex items-center justify-center h-7 w-12">
                  <span className="font-black text-[#1A1F71] text-xs italic tracking-tighter">VISA</span>
                </div>

                {/* Mastercard Badge */}
                <div className="bg-white rounded-md px-2 py-1 shadow-xs border border-slate-200 flex items-center justify-center h-7 w-12">
                  <div className="flex -space-x-1.5 rtl:space-x-reverse">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#EB001B] inline-block" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] inline-block opacity-90" />
                  </div>
                </div>

                {/* Meeza Badge (ميزة) */}
                <div className="bg-[#004A8F] text-white rounded-md px-2 py-1 shadow-xs flex items-center justify-center h-7 font-black text-[10px]">
                  <span>meeza</span>
                </div>

                {/* ValU Badge (ڤاليو) */}
                <div className="bg-[#24135F] text-[#00E5FF] rounded-md px-2 py-1 shadow-xs flex items-center justify-center h-7 font-black text-[10px]">
                  <span>valU</span>
                </div>

                {/* Fawry Badge (فوري) */}
                <div className="bg-[#FFCC00] text-[#003366] rounded-md px-2 py-1 shadow-xs flex items-center justify-center h-7 font-black text-[10px]">
                  <span>fawry</span>
                </div>

                {/* Vodafone Cash / E-Wallets Badge */}
                <div className="bg-[#E60000] text-white rounded-md px-2 py-1 shadow-xs flex items-center justify-center h-7 font-bold text-[9px]">
                  <span>محافظ كاش</span>
                </div>

                {/* InstaPay */}
                <div className="bg-white text-[#522D80] border border-slate-200 rounded-md px-2 py-1 shadow-xs flex items-center justify-center h-7 font-black text-[9px]">
                  <span>InstaPay</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-3">
          <p className="text-center sm:text-right">
            © {new Date().getFullYear()} Joura Travel. جميع الحقوق محفوظة | Travel with Intention
          </p>
          <p className="flex items-center gap-1.5 text-center sm:text-left text-[11px]">
            <span>معتمد من وزارة السياحة المصرية</span>
            <span className="text-amber-400">✦</span>
            <span>دفع آمن 100%</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
