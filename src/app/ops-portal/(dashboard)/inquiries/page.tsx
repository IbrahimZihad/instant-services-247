import { prisma } from "@/lib/db";
import { safeAdminQuery } from "@/lib/admin-data";
import { toInquiryStatus } from "@/lib/types";
import { getCsrfToken } from "@/lib/security/session";
import { adminApiPath } from "@/lib/security/admin-path";
import { AdminPageHeader, DbNotice } from "@/components/admin/ui";
import { InquiryManager } from "@/components/admin/inquiry-manager";

export const dynamic = "force-dynamic";

const VALID_FILTERS = ["all", "new", "contacted", "scheduled", "closed"] as const;
type Filter = (typeof VALID_FILTERS)[number];

export default async function InquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const initialFilter: Filter = VALID_FILTERS.includes(
    params.status as Filter,
  )
    ? (params.status as Filter)
    : "all";

  const [result, services, csrfToken] = await Promise.all([
    safeAdminQuery(
      () =>
        prisma.inquiry.findMany({
          orderBy: { createdAt: "desc" },
          take: 250,
        }),
      [],
    ),
    safeAdminQuery(
      () =>
        prisma.service.findMany({ select: { slug: true, title: true } }),
      [],
    ),
    getCsrfToken(),
  ]);

  const inquiries = result.data.map((inquiry) => ({
    ...inquiry,
    status: toInquiryStatus(inquiry.status),
    privacyAcceptedAt: inquiry.privacyAcceptedAt.toISOString(),
    createdAt: inquiry.createdAt.toISOString(),
  }));
  const serviceTitles = Object.fromEntries(
    services.data.map((service) => [service.slug, service.title]),
  );

  return (
    <div>
      <AdminPageHeader
        title="Inquiries"
        description="Filter and search quote requests, update their status, add internal notes, and contact customers directly."
      />
      <DbNotice show={!result.ok} />
      <InquiryManager
        initialInquiries={inquiries}
        serviceTitles={serviceTitles}
        apiPath={adminApiPath("inquiries")}
        csrfToken={csrfToken}
        initialFilter={initialFilter}
      />
    </div>
  );
}
