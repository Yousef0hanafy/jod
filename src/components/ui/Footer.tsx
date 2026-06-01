import { SettingsData } from "@/types";
import { Lang, getText } from "@/lib/i18n";
import SocialBar from "./SocialBar";
import { getDictionary } from "@/lib/i18n";

export default function Footer({
  settings,
  categories,
  lang,
}: {
  settings: SettingsData;
  categories: { nameAr: string; nameEn: string }[];
  lang: Lang;
}) {
  const dict = getDictionary(lang);
  const isRtl = lang === "ar";

  return (
    <footer className="bg-charcoal text-cream/60" dir={isRtl ? "rtl" : "ltr"}>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-white">{dict.site.name}</h3>
            <p className="mt-2 text-sm leading-relaxed">
              {lang === "ar" ? settings.bioAr : settings.bioEn}
            </p>
          </div>

          {/* Social - PROMINENT */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cream/80">
              {dict.social.followUs}
            </h4>
            <SocialBar
              facebook={settings.facebook}
              instagram={settings.instagram}
              tiktok={settings.tiktok}
              phone={settings.phone}
              dict={dict}
            />
            {settings.phone && (
              <a
                href={`tel:${settings.phone}`}
                className="mt-2 block text-gold-light hover:text-gold"
              >
                {settings.phone}
              </a>
            )}
          </div>

          {/* Categories quick */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cream/80">
              {dict.nav.categories}
            </h4>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat, i) => (
                <span
                  key={i}
                  className="rounded-full border border-cream/10 px-3 py-1 text-xs text-cream/50"
                >
                  {getText({ ar: cat.nameAr, en: cat.nameEn }, lang)}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-cream/10 pt-6 text-center text-xs text-cream/30">
          &copy; {new Date().getFullYear()} {dict.site.name}. {lang === "ar" ? "جميع الحقوق محفوظة" : "All rights reserved."}
        </div>
      </div>
    </footer>
  );
}