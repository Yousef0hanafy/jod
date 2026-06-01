import { prisma } from "@/lib/prisma";
import { parseLang, getDictionary } from "@/lib/i18n";
import ProductsClient from "./ProductsClient";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = parseLang(lang);
  const dict = getDictionary(l);

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        category: { select: { id: true, nameAr: true, nameEn: true } },
        variants: { orderBy: { price: "asc" } },
      },
    }),
    prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
      select: { id: true, nameAr: true, nameEn: true },
    }),
  ]);

  return (
    <ProductsClient
      products={products}
      categories={categories}
      lang={l}
      dict={dict}
    />
  );
}
