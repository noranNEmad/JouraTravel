import React, { useState, useEffect } from "react";
import {
  X,
  Mail,
  Lock,
  User,
  Phone,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { authApi } from "../api";

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = "login",
  onAuthSuccess,
}) {
  const [mode, setMode] = useState(initialMode); // 'login' or 'register'
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle ESC key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Keep inputs completely blank when opening modal and defeat browser late autofill
  useEffect(() => {
    if (isOpen) {
      setEmail("");
      setPassword("");
      setFullName("");
      setPhoneNumber("");
      setError("");

      const t1 = setTimeout(() => {
        setEmail("");
        setPassword("");
      }, 50);

      const t2 = setTimeout(() => {
        setEmail("");
        setPassword("");
      }, 200);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let res;
      if (mode === "login") {
        res = await authApi.login({ email, password });
      } else {
        res = await authApi.register({
          fullName,
          email,
          password,
          phoneNumber,
        });
      }

      onAuthSuccess(res.data);
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "حدث خطأ في التسجيل، تأكد من البيانات المدخلة",
      );
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAdmin = () => {
    setMode("login");
    setEmail("admin@intrip.com");
    setPassword("AdminPassword123!");
    setError("");
  };

  const fillDemoUser = () => {
    setMode("login");
    setEmail("user@intrip.com");
    setPassword("UserPassword123!");
    setError("");
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 text-right font-['Cairo',sans-serif]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 mx-auto flex items-center justify-center text-white mb-3 shadow-lg shadow-amber-500/30">
            <User className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            {mode === "login"
              ? "مرحباً بك مجدداً في جورا ترافيل"
              : "إنشاء حساب جديد في جورا ترافيل"}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {mode === "login"
              ? "سجل دخولك لمتابعة رحلاتك وحجوزاتك"
              : "انضم إلينا واستمتع بأفضل العروض والخصومات الحصرية"}
          </p>
        </div>

        {/* Quick 1-Click Login Box */}
        <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-3 mb-5 text-right">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>تجربة سريعة للصلاحيات (1-Click Login):</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={fillDemoAdmin}
              className="bg-purple-600 hover:bg-purple-700 text-white text-[11px] font-bold py-1.5 px-2 rounded-xl transition flex items-center justify-center gap-1 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> تجربة الأدمن
            </button>
            <button
              type="button"
              onClick={fillDemoUser}
              className="bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold py-1.5 px-2 rounded-xl transition flex items-center justify-center gap-1 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" /> تجربة المستخدم
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl font-medium">
            {error}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          autoComplete="off"
          className="space-y-3.5"
        >
          {/* Decoy hidden inputs to prevent Google Chrome/Edge from autofilling saved credentials */}
          <input
            type="text"
            name="fake_email_prevent_autofill"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />
          <input
            type="password"
            name="fake_pass_prevent_autofill"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          {mode === "register" && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  الاسم بالكامل
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="سارة أحمد"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pr-9 pl-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  رقم الهاتف
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="tel"
                    placeholder="01xxxxxxxxx"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full pr-9 pl-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
              <input
                type="text"
                name="joura_user_email_no_autofill"
                required
                readOnly
                onFocus={(e) => e.target.removeAttribute("readonly")}
                autoComplete="off"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pr-9 pl-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              كلمة المرور
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
              <input
                type="password"
                name="joura_user_password_no_autofill"
                required
                readOnly
                onFocus={(e) => e.target.removeAttribute("readonly")}
                autoComplete="new-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pr-9 pl-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black py-3 rounded-xl shadow-lg shadow-amber-500/25 transition cursor-pointer disabled:opacity-50 text-sm mt-2"
          >
            {loading
              ? "جاري التحميل..."
              : mode === "login"
                ? "تسجيل الدخول"
                : "إنشاء الحساب الآن"}
          </button>
        </form>

        {/* Switch Mode Footer */}
        <div className="mt-6 text-center text-xs text-slate-500">
          {mode === "login" ? (
            <p>
              ليس لديك حساب بعد؟{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
                className="text-amber-600 font-bold hover:underline cursor-pointer"
              >
                إنشاء حساب جديد
              </button>
            </p>
          ) : (
            <p>
              لديك حساب بالفعل؟{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className="text-amber-600 font-bold hover:underline cursor-pointer"
              >
                تسجيل الدخول
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
