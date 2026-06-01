"use client";

import { useState } from "react";
import { loginAction } from "@/lib/actions/auth";
import { useParams } from "next/navigation";
import JodLogo from "@/components/ui/Logo";

export default function AdminLoginPage() {
  const params = useParams();
  const lang = (params?.lang as string) || "ar";
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isAr = lang === "ar";

  const t = {
    title: isAr ? "تسجيل دخول المشرف" : "Admin Login",
    subtitle: isAr ? "لوحة تحكم جود" : "Jod Dashboard",
    username: isAr ? "اسم المستخدم" : "Username",
    password: isAr ? "كلمة المرور" : "Password",
    login: isAr ? "دخول" : "Sign In",
    error: isAr ? "بيانات الدخول غير صحيحة" : "Invalid credentials",
    backToMenu: isAr ? "العودة إلى القائمة" : "Back to Menu",
  };

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError("");

    // Add lang to formData
    formData.append("lang", lang);

    const result = await loginAction(formData);
    if (result?.error) {
      setError(t.error);
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <JodLogo size={56} className="mx-auto" />
          <h1 className="mt-4 text-xl font-semibold text-charcoal">{t.title}</h1>
          <p className="mt-1 text-sm text-charcoal-light/60">{t.subtitle}</p>
        </div>

        <form action={handleSubmit} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-cream-dark">
          {error && (
            <div className="mb-4 rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="mb-1.5 block text-sm font-medium text-charcoal">{t.username}</label>
            <input
              name="username"
              type="text"
              required
              autoComplete="username"
              className="w-full rounded-lg border border-cream-dark bg-cream px-4 py-2.5 text-charcoal placeholder:text-charcoal-light/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
          </div>

          <div className="mb-6">
            <label className="mb-1.5 block text-sm font-medium text-charcoal">{t.password}</label>
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-cream-dark bg-cream px-4 py-2.5 text-charcoal placeholder:text-charcoal-light/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-charcoal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-charcoal-light disabled:opacity-50"
          >
            {loading ? (isAr ? "جاري..." : "Loading...") : t.login}
          </button>
        </form>

        <div className="mt-6 text-center">
          <a href={`/${lang}`} className="text-sm text-gold hover:text-gold-dark">
            ← {t.backToMenu}
          </a>
        </div>
      </div>
    </div>
  );
}
