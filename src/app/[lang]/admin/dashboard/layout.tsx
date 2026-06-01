import { getAuthFromCookie } from "@/lib/auth";
import { redirect } from "next/navigation";
import { parseLang, getDictionary } from "@/lib/i18n";
import DashboardSidebar from "./Sidebar";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = parseLang(lang);
  const dict = getDictionary(l);
  const username = await getAuthFromCookie();

  if (!username) {
    redirect(`/${l}/admin/login`);
  }

  return (
    <div className="flex min-h-screen bg-cream">
      <DashboardSidebar lang={l} dict={dict} />
      <main className="flex-1 p-6 lg:p-8 overflow-x-auto">
        {children}
      </main>
    </div>
  );
}
