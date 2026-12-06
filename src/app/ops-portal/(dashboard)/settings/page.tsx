import { prisma } from "@/lib/db";
import { safeAdminQuery } from "@/lib/admin-data";
import { getSiteSettings } from "@/lib/content";
import { getCsrfToken } from "@/lib/security/session";
import { adminApiPath } from "@/lib/security/admin-path";
import { AdminPageHeader, DbNotice } from "@/components/admin/ui";
import { SettingsManager } from "@/components/admin/settings-manager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const [row, settings, csrfToken] = await Promise.all([
    safeAdminQuery(
      () => prisma.siteSettings.findUnique({ where: { id: 1 } }),
      null,
    ),
    getSiteSettings(),
    getCsrfToken(),
  ]);

  return (
    <div>
      <AdminPageHeader
        title="Business settings"
        description="Control the legal name, phone numbers, WhatsApp number, email, address and coverage areas shown across the site."
      />
      <DbNotice show={!row.ok} />
      <SettingsManager
        initialSettings={settings}
        apiPath={adminApiPath("settings")}
        csrfToken={csrfToken}
      />
    </div>
  );
}
