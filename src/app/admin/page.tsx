import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ADMIN_DASHBOARD_PATH } from "@/lib/security/admin-path";
import { getAdminSession } from "@/lib/security/session";
import { ADMIN_ROBOTS } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Not found",
  robots: ADMIN_ROBOTS,
};

export const dynamic = "force-dynamic";

export default async function AdminEntryPage() {
  // Middleware sends signed-in operators to the dashboard. This fallback keeps
  // the /admin path harmless if middleware is ever bypassed, and never reveals
  // the configured sign-in path to an unauthenticated visitor.
  const session = await getAdminSession();
  if (session) redirect(ADMIN_DASHBOARD_PATH);
  notFound();
}
