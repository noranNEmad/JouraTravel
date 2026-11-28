import React, { useState, useEffect } from "react";
import {
  X,
  Mail,
  Lock,
  User,
  Phone,
} from "lucide-react";
import { authApi } from "../api";
import { useLanguage } from "../context/LanguageContext";

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = "login",
  onAuthSuccess,
}) {
  const { isRtl, t } = useLanguage();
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

  // Reset inputs when modal opens
  useEffect(() => {
    if (isOpen) {
      setEmail("");
      setPassword("");
      setFullName("");
      setPhoneNumber("");
      setError("");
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
        err.response?.data?.message || t('authError')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className={`fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 font-['Cairo',sans-serif] ${isRtl ? 'text-right' : 'text-left'}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200"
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

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 mx-auto flex items-center justify-center text-white mb-3 shadow-lg shadow-amber-500/30">
            <User className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            {mode === "login" ? t('loginTitle') : t('registerTitle')}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {mode === "login" ? t('loginSubtitle') : t('registerSubtitle')}
          </p>
        </div>

        {error && (
          <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl font-medium">
            {error}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-3.5"
        >
          {mode === "register" && (
            <>
              <div>
                <label className={`block text-xs font-bold text-slate-700 mb-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('fullNameLabel')}
                </label>
                <div className="relative">
                  <User className={`w-4 h-4 text-slate-400 absolute ${isRtl ? 'right-3' : 'left-3'} top-3`} />
                  <input
                    type="text"
                    required
                    placeholder={isRtl ? 'سارة أحمد' : 'John Doe'}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold text-slate-700 mb-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('phoneLabel')}
                </label>
                <div className="relative">
                  <Phone className={`w-4 h-4 text-slate-400 absolute ${isRtl ? 'right-3' : 'left-3'} top-3`} />
                  <input
                    type="tel"
                    required
                    placeholder="01012345678"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white`}
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className={`block text-xs font-bold text-slate-700 mb-1 ${isRtl ? 'text-right' : 'text-left'}`}>
              {t('emailLabel')}
            </label>
            <div className="relative">
              <Mail className={`w-4 h-4 text-slate-400 absolute ${isRtl ? 'right-3' : 'left-3'} top-3`} />
              <input
                type="email"
                required
                autoComplete="off"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white`}
              />
            </div>
          </div>

          <div>
            <label className={`block text-xs font-bold text-slate-700 mb-1 ${isRtl ? 'text-right' : 'text-left'}`}>
              {t('passwordLabel')}
            </label>
            <div className="relative">
              <Lock className={`w-4 h-4 text-slate-400 absolute ${isRtl ? 'right-3' : 'left-3'} top-3`} />
              <input
                type="password"
                required
                autoComplete="new-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white`}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black py-3 rounded-xl shadow-lg shadow-amber-500/25 transition disabled:opacity-50 cursor-pointer"
          >
            {loading ? "..." : mode === "login" ? t('loginBtn') : t('registerBtn')}
          </button>
        </form>

        {/* Footer switch mode */}
        <div className="mt-6 pt-5 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500">
            {mode === "login" ? t('noAccount') : t('haveAccount')}{" "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
              className="text-amber-600 font-bold hover:underline cursor-pointer"
            >
              {mode === "login" ? t('createAccountLink') : t('loginLink')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
