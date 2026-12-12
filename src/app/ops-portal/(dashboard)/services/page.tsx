import { prisma } from "@/lib/db";
import { safeAdminQuery } from "@/lib/admin-data";
import { toServiceCategory } from "@/lib/types";
import { getCsrfToken } from "@/lib/security/session";
import { adminApiPath } from "@/lib/security/admin-path";
import { AdminPageHeader, DbNotice } from "@/components/admin/ui";
import { ServiceManager } from "@/components/admin/service-manager";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const [result, csrfToken] = await Promise.all([
    safeAdminQuery(
      () =>
        prisma.service.findMany({
          orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
        }),
      [],
    ),
    getCsrfToken(),
  ]);

  const services = result.data.map((service) => ({
    ...service,
    category: toServiceCategory(service.category),
    updatedAt: service.updatedAt.toISOString(),
  }));

  return (
    <div>
      <AdminPageHeader
        title="Services"
        description="Create and edit service pages, tune SEO metadata, and control what is live on the website."
      />
      <DbNotice show={!result.ok} />
      <ServiceManager
        initialServices={services}
        apiPath={adminApiPath("services")}
        csrfToken={csrfToken}
      />
    </div>
  );
}
