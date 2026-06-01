import type { Metadata } from "next";
import { parseLang, Lang } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { prisma } from "@/lib/prisma";
import Footer from "@/components/ui/Footer";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const l = parseLang(lang);
  const settings = await getSettings();
  const title = l === "ar" ? "جود - طيب وجود" : "Jod - Goodness & Generosity";
  const desc = l === "ar" ? settings.bioAr : settings.bioEn;

  return {
    title,
    description: desc,
    openGraph: {
      title,
      description: desc,
      images: [settings.heroImage],
    },
  };
}

export default async function PublicLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = parseLang(lang);
  const settings = await getSettings();
  const isRtl = l === "ar";

  // Get categories for footer
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    select: { nameAr: true, nameEn: true },
  });

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`min-h-screen bg-cream ${isRtl ? "font-arabic" : "font-sans"}`}
    >
      {children}
      <Footer settings={settings} categories={categories} lang={l} />
    </div>
  );
}