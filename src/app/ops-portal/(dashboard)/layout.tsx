import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { getAdminSession } from "@/lib/security/session";
import { ADMIN_LOGIN_PATH } from "@/lib/security/admin-path";
import { ADMIN_ROBOTS } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "Operations",
    template: "%s | Instant Services 247 Operations",
  },
  robots: ADMIN_ROBOTS,
};

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) redirect(ADMIN_LOGIN_PATH);

  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
    >
      {children}
    </AdminShell>
  );
}
