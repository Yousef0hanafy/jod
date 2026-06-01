import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/settings";
import { getDictionary, parseLang } from "@/lib/i18n";
import Header from "@/components/ui/Header";
import MenuClient from "./MenuClient";
import { CategoryWithProducts } from "@/types";

export const dynamic = "force-dynamic";
export const revalidate = 60; // ISR: revalidate every minute

async function getCategories(): Promise<CategoryWithProducts[]> {
  const raw = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      products: {
        orderBy: { createdAt: "desc" },
        include: {
          variants: {
            orderBy: { price: "asc" },
          },
        },
      },
    },
  });
  // Convert Decimal → string for client components
  return raw.map((cat) => ({
    ...cat,
    products: cat.products.map((p) => ({
      ...p,
      variants: p.variants.map((v) => ({
        ...v,
        price: v.price.toString(),
      })),
    })),
  })) as any;
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = parseLang(lang);
  const dict = getDictionary(l);
  const settings = await getSettings();
  const categories = await getCategories();

  return (
    <>
      <Header lang={l} settings={settings} dict={dict} />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8">
        <MenuClient
          categories={categories}
          lang={l}
          dict={dict}
          settings={settings}
        />
      </main>
    </>
  );
}
