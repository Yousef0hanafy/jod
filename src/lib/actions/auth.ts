"use server";

import { verifyLogin, createToken, setAuthCookie, removeAuthCookie } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;
  const lang = formData.get("lang") as string || "ar";

  const valid = await verifyLogin(username, password);
  if (!valid) {
    return { error: "invalid" };
  }

  const token = await createToken(username);
  await setAuthCookie(token);
  redirect(`/${lang}/admin/dashboard`);
}

export async function logoutAction(lang: string = "ar") {
  "use server";
  await removeAuthCookie();
  redirect(`/${lang}/admin/login`);
}
