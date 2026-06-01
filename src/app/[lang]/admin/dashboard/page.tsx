import { prisma } from "@/lib/prisma";
import { parseLang, getDictionary } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = parseLang(lang);
  const dict = getDictionary(l);

  const [catCount, prodCount, variantCount] = await Promise.all([
    prisma.category.count(),
    prisma.product.count(),
    prisma.productVariant.count(),
  ]);

  const stats = [
    { label: dict.admin.categories, value: catCount, color: "gold" },
    { label: dict.admin.products, value: prodCount, color: "burnt" },
    { label: (l === "ar" ? "المتغيرات" : "Variants"), value: variantCount, color: "charcoal" },
  ];

  const colorMap: Record<string, string> = {
    gold: "border-gold/20 bg-gold/5",
    burnt: "border-burnt/20 bg-burnt/5",
    charcoal: "border-charcoal/10 bg-charcoal/5",
  };

  const textColorMap: Record<string, string> = {
    gold: "text-gold-dark",
    burnt: "text-burnt",
    charcoal: "text-charcoal",
  };

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-charcoal">{dict.admin.dashboard}</h1>
      <p className="mb-8 text-sm text-charcoal-light/60">
        {l === "ar" ? "مرحباً بك في لوحة تحكم جود" : "Welcome to the Jod dashboard"}
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`rounded-xl border p-6 ${colorMap[stat.color]}`}
          >
            <p className={`text-3xl font-bold ${textColorMap[stat.color]}`}>{stat.value}</p>
            <p className="mt-1 text-sm font-medium text-charcoal-light">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={`/${l}/admin/dashboard/categories`}
          className="rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-charcoal shadow-sm ring-1 ring-cream-dark hover:ring-gold/30 transition"
        >
          → {dict.admin.categories}
        </a>
        <a
          href={`/${l}/admin/dashboard/products`}
          className="rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-charcoal shadow-sm ring-1 ring-cream-dark hover:ring-gold/30 transition"
        >
          → {dict.admin.products}
        </a>
        <a
          href={`/${l}/admin/dashboard/settings`}
          className="rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-charcoal shadow-sm ring-1 ring-cream-dark hover:ring-gold/30 transition"
        >
          → {dict.admin.settings}
        </a>
      </div>
    </div>
  );
}
