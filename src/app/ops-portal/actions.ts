"use server";

import { redirect } from "next/navigation";
import { clearAdminSession } from "@/lib/security/session";
import { ADMIN_LOGIN_PATH } from "@/lib/security/admin-path";

export async function logoutAction() {
  await clearAdminSession();
  redirect(ADMIN_LOGIN_PATH);
}
