import ar from "@/i18n/ar";
import en from "@/i18n/en";

export type Lang = "ar" | "en";
export type Translations = typeof ar;

const dictionaries: Record<Lang, Translations> = { ar, en };

export function getDictionary(lang: Lang): Translations {
  return dictionaries[lang] || dictionaries.en;
}

export function getText(
  obj: { ar: string; en: string } | string | null | undefined,
  lang: Lang
): string {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return lang === "ar" ? obj.ar : obj.en;
}

export const defaultLang: Lang = "ar";

export function parseLang(lang: string | undefined): Lang {
  if (lang === "en" || lang === "ar") return lang;
  return defaultLang;
}
