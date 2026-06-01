import { prisma } from "@/lib/prisma";
import { parseLang, getDictionary } from "@/lib/i18n";
import CategoriesClient from "./CategoriesClient";

export const dynamic = "force-dynamic";

export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = parseLang(lang);
  const dict = getDictionary(l);

  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return <CategoriesClient categories={categories} lang={l} dict={dict} />;
}
