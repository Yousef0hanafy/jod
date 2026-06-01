"use client";

import { usePathname, useRouter } from "next/navigation";
import JodLogo from "./Logo";
import SocialBar from "./SocialBar";
import { getDictionary, Lang } from "@/lib/i18n";
import { SettingsData } from "@/types";

export default function Header({
  lang,
  settings,
  dict,
}: {
  lang: Lang;
  settings: SettingsData;
  dict: ReturnType<typeof getDictionary>;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const switchLang = () => {
    const newLang = lang === "ar" ? "en" : "ar";
    const newPath = pathname.replace(`/${lang}`, `/${newLang}`);
    router.push(newPath);
  };

  const isRtl = lang === "ar";

  return (
    <header className="relative w-full overflow-hidden bg-charcoal">
      {/* Hero Background */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={settings.heroImage}
          alt="Jod Restaurant"
          className="h-full w-full object-cover opacity-60"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 pb-12 pt-6">
        {/* Top Bar: Logo + Lang Switch + Social */}
        <div className="mb-8 flex w-full items-center justify-between">
          <div className="flex items-center gap-4">
            <JodLogo size={48} className="text-white" />
          </div>
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <button
              onClick={switchLang}
              className="rounded-full border border-gold/40 px-4 py-1.5 text-sm font-medium text-gold-light transition hover:border-gold hover:text-gold"
            >
              {lang === "ar" ? "EN" : "عربي"}
            </button>
            {/* Social Icons in Header — VISIBLE */}
            <SocialBar
              facebook={settings.facebook}
              instagram={settings.instagram}
              tiktok={settings.tiktok}
              phone={settings.phone}
              dict={dict}
            />
          </div>
        </div>

        {/* Hero Content */}
        <div className={`text-center ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
          <h1 className="font-serif text-6xl font-bold tracking-tight text-white sm:text-7xl">
            {dict.site.name}
          </h1>
          <p className="mt-4 text-xl text-cream/90 sm:text-2xl font-light">
            {dict.site.tagline}
          </p>
          <div className="mx-auto mt-3 h-0.5 w-16 rounded-full bg-gold" />
          <p className="mx-auto mt-4 max-w-lg text-base text-cream/75 leading-relaxed">
            {lang === "ar" ? settings.bioAr : settings.bioEn}
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8C97A" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>
    </header>
  );
}
