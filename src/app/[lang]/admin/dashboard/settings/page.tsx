import { getSettings } from "@/lib/settings";
import { parseLang, getDictionary } from "@/lib/i18n";
import SettingsClient from "./SettingsClient";

export const dynamic = "force-dynamic";

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = parseLang(lang);
  const dict = getDictionary(l);
  const settings = await getSettings();

  return <SettingsClient settings={settings} lang={l} dict={dict} />;
}
