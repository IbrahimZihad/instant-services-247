import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ADMIN_LOGIN_PATH } from "@/lib/security/admin-path";
import { ADMIN_ROBOTS } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Not found",
  robots: ADMIN_ROBOTS,
};

export const dynamic = "force-dynamic";

export default function AdminEntryPage() {
  // Middleware sends signed-in operators to the dashboard. This fallback keeps
  // the /admin path harmless if middleware is ever bypassed.
  redirect(ADMIN_LOGIN_PATH);
}
