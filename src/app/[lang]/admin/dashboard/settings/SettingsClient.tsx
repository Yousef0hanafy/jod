"use client";

import { useState } from "react";
import { updateSettingsBatch } from "@/lib/actions/settings";
import { SettingsData } from "@/types";
import { getDictionary, Lang } from "@/lib/i18n";
import ImageUpload from "@/components/ui/ImageUpload";

export default function SettingsClient({
  settings, lang, dict,
}: {
  settings: SettingsData;
  lang: Lang;
  dict: ReturnType<typeof getDictionary>;
}) {
  const [heroImage, setHeroImage] = useState(settings.heroImage);
  const [saved, setSaved] = useState(false);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-charcoal">{dict.admin.settings}</h1>
        <p className="mt-1 text-sm text-charcoal-light/60">
          {lang === "ar" ? "إعدادات المطعم" : "Restaurant settings"}
        </p>
      </div>

      <form
        action={async (fd: FormData) => {
          await updateSettingsBatch({
            heroImage,
            bioAr: fd.get("bioAr") as string,
            bioEn: fd.get("bioEn") as string,
            facebook: fd.get("facebook") as string,
            instagram: fd.get("instagram") as string,
            tiktok: fd.get("tiktok") as string,
            phone: fd.get("phone") as string,
          });
          setSaved(true);
          setTimeout(() => setSaved(false), 2000);
        }}
        className="max-w-2xl space-y-6"
      >
        {/* Hero Image */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-cream-dark">
          <h3 className="mb-3 text-sm font-semibold text-charcoal">{dict.admin.heroImage}</h3>
          <ImageUpload currentUrl={heroImage} lang={lang} dict={dict} onUploaded={setHeroImage} />
        </div>

        {/* Bio */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-cream-dark space-y-4">
          <h3 className="text-sm font-semibold text-charcoal">
            {lang === "ar" ? "وصف المطعم" : "Restaurant Bio"}
          </h3>
          <div>
            <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.bioAr}</label>
            <textarea name="bioAr" defaultValue={settings.bioAr} rows={2}
              className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.bioEn}</label>
            <textarea name="bioEn" defaultValue={settings.bioEn} rows={2}
              className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
          </div>
        </div>

        {/* Social Links */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-cream-dark space-y-4">
          <h3 className="text-sm font-semibold text-charcoal">{dict.admin.socialLinks}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-charcoal-light">Facebook</label>
              <input name="facebook" defaultValue={settings.facebook}
                className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-charcoal-light">Instagram</label>
              <input name="instagram" defaultValue={settings.instagram}
                className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-charcoal-light">TikTok</label>
              <input name="tiktok" defaultValue={settings.tiktok}
                className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-charcoal-light">
                {lang === "ar" ? "رقم الهاتف" : "Phone Number"}
              </label>
              <input name="phone" defaultValue={settings.phone}
                className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="rounded-lg bg-gold px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-gold/20 transition hover:bg-gold-dark">
            {dict.admin.save}
          </button>
          {saved && (
            <span className="text-sm text-green-600 animate-fade-in">
              ✅ {lang === "ar" ? "تم الحفظ" : "Saved!"}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
