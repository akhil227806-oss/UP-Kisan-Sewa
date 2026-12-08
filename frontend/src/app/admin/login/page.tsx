"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Lock, User, ArrowRight, AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";

export default function AdminLoginPage() {
  const { lang } = useI18n();
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState("akhil78026@gmail.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const apiBase = "/api/v1";
      const res = await fetch(`${apiBase}/auth/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username_or_email: identifier.trim(),
          password: password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "व्यवस्थापक लॉगिन विफल (Authentication failed)");
      }

      setSuccess(true);
      login(data.access_token, data.user);
      if (typeof window !== "undefined") {
        localStorage.setItem("admin_token", data.access_token);
        localStorage.setItem("admin_user", JSON.stringify(data.user));
        localStorage.setItem("uks_token", data.access_token);
        localStorage.setItem("uks_user", JSON.stringify(data.user));
        setTimeout(() => {
          window.location.href = "/admin";
        }, 600);
      }
    } catch (err: any) {
      setError(err.message || "अमान्य व्यवस्थापक क्रेडेंशियल (Invalid admin credentials)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-3 sm:px-4 py-8 sm:py-12 bg-[#f8faf5]">
      <div className="max-w-md w-full bg-white border-2 border-[#15803d]/30 rounded-2xl p-5 sm:p-8 shadow-lg">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="size-16 sm:size-20 bg-white border-2 border-[#15803d] rounded-full flex items-center justify-center p-1 shadow-sm overflow-hidden">
              <img
                src="/logo/narendra-krishi-logo.png"
                alt="NDUAT Ayodhya Official Crest"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="size-12 bg-[#14532d] text-[#eab308] rounded-xl flex items-center justify-center shadow-md">
              <ShieldCheck className="size-7" />
            </div>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#15803d] bg-[#dcfce7] px-2.5 py-0.5 rounded-full border border-[#86efac]">
            {lang === "hi" ? "NDUAT अयोध्या • सुरक्षित प्रशासनिक पोर्टल" : "NDUAT Ayodhya • Authorized Administrators"}
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-[#14532d] mt-2">
            {lang === "hi" ? "नरेंद्र कृषि एडमिन लॉगिन" : "Narendra Krishi Admin Login"}
          </h1>
          <p className="text-xs text-[#6b7280] mt-1">
            {lang === "hi" ? "केवल अधिकृत सुपर एडमिन एवं पोर्टल प्रबंधकों के लिए" : "Restricted portal for super admins and officers"}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="size-4 shrink-0" />
            <span>
              {lang === "hi"
                ? "सफलतापूर्वक सत्यापित! एडमिन डैशबोर्ड लोड हो रहा है..."
                : "Authenticated successfully! Loading admin dashboard..."}
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#14532d] mb-1">
              {lang === "hi" ? "व्यवस्थापक ईमेल, यूज़रनेम या आईडी *" : "Admin Email, Username or ID *"}
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 size-4 text-[#9ca3af]" />
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="akhil78026@gmail.com / akhilyadav"
                required
                className="w-full pl-9 pr-3 py-2.5 border border-[#d1d5db] rounded-lg text-sm outline-none focus:border-[#15803d]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-[#14532d]">
                {lang === "hi" ? "सुरक्षित पासवर्ड *" : "Password *"}
              </label>
              <Link href="/forgot-password" className="text-xs text-[#0284c7] hover:underline font-semibold">
                {lang === "hi" ? "पासवर्ड भूल गए?" : "Forgot password?"}
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 size-4 text-[#9ca3af]" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-9 pr-10 py-2.5 border border-[#d1d5db] rounded-lg text-sm outline-none focus:border-[#15803d]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-[#9ca3af] hover:text-[#374151]"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              disabled={loading || success}
            >
              <span>
                {loading
                  ? (lang === "hi" ? "सत्यापित किया जा रहा है..." : "Authenticating...")
                  : (lang === "hi" ? "सुरक्षित प्रवेश करें" : "Sign In Securely")}
              </span>
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-[#f3f4f6] text-center text-xs text-[#6b7280]">
          <Link href="/" className="text-[#15803d] hover:underline font-semibold">
            {lang === "hi" ? "← मुख्य किसान पोर्टल पर वापस जाएँ" : "← Back to Public Farmer Portal"}
          </Link>
        </div>
      </div>
    </div>
  );
}
