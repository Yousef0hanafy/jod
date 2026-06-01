"use client";

import { useParams, usePathname } from "next/navigation";
import JodLogo from "@/components/ui/Logo";
import { getDictionary, Lang } from "@/lib/i18n";
import { logoutAction } from "@/lib/actions/auth";

export default function DashboardSidebar({
  lang,
  dict,
}: {
  lang: Lang;
  dict: ReturnType<typeof getDictionary>;
}) {
  const pathname = usePathname();
  const isRtl = lang === "ar";

  const links = [
    {
      href: `/${lang}/admin/dashboard`,
      label: dict.admin.dashboard,
      icon: (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      href: `/${lang}/admin/dashboard/categories`,
      label: dict.admin.categories,
      icon: (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      ),
    },
    {
      href: `/${lang}/admin/dashboard/products`,
      label: dict.admin.products,
      icon: (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
          <rect x="8" y="3" width="8" height="4" rx="1" />
        </svg>
      ),
    },
    {
      href: `/${lang}/admin/dashboard/settings`,
      label: dict.admin.settings,
      icon: (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
        </svg>
      ),
    },
  ];

  return (
    <aside className={`flex w-64 shrink-0 flex-col border-cream-dark bg-white ${isRtl ? "border-l" : "border-r"}`}>
      <div className="flex items-center gap-3 px-6 py-5">
        <JodLogo size={32} />
        <span className="text-sm font-medium text-charcoal-light">{dict.admin.dashboard}</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-gold/10 text-gold"
                  : "text-charcoal-light hover:bg-cream-dark hover:text-charcoal"
              }`}
            >
              {link.icon}
              {link.label}
            </a>
          );
        })}
      </nav>

      <div className="border-t border-cream-dark p-3">
        <form action={logoutAction.bind(null, lang)}>
          <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-charcoal-light/60 hover:bg-red-50 hover:text-red-500 transition">
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            {dict.admin.logout}
          </button>
        </form>
        <a
          href={`/${lang}`}
          className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gold hover:bg-gold/5 transition"
        >
          ← {dict.nav.menu}
        </a>
      </div>
    </aside>
  );
}
