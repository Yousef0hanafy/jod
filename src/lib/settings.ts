import { prisma } from "./prisma";
import { SettingsData } from "@/types";

export async function getSettings(): Promise<SettingsData> {
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((r) => [r.key, r.value]));

  return {
    heroImage: map.get("heroImage") || "/images/default-hero.svg",
    bioAr: map.get("bioAr") || "مطعم جود - طيب وجود",
    bioEn: map.get("bioEn") || "Jod Restaurant - Goodness & Generosity",
    facebook: map.get("facebook") || "",
    instagram: map.get("instagram") || "",
    tiktok: map.get("tiktok") || "",
    phone: map.get("phone") || "",
    logoUrl: map.get("logoUrl") || "",
  };
}
