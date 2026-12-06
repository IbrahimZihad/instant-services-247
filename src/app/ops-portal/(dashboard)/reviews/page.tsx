import { prisma } from "@/lib/db";
import { safeAdminQuery } from "@/lib/admin-data";
import { getCsrfToken } from "@/lib/security/session";
import { adminApiPath } from "@/lib/security/admin-path";
import { AdminPageHeader, DbNotice } from "@/components/admin/ui";
import { ReviewManager } from "@/components/admin/review-manager";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const [result, csrfToken] = await Promise.all([
    safeAdminQuery(
      () =>
        prisma.review.findMany({
          orderBy: [{ isApproved: "asc" }, { createdAt: "desc" }],
        }),
      [],
    ),
    getCsrfToken(),
  ]);

  const reviews = result.data.map((review) => ({
    ...review,
    createdAt: review.createdAt.toISOString(),
  }));

  return (
    <div>
      <AdminPageHeader
        title="Reviews"
        description="Approve genuine feedback, unpublish content, or delete spam and abusive reviews. Public pages only show approved reviews."
      />
      <DbNotice show={!result.ok} />
      <ReviewManager
        initialReviews={reviews}
        apiPath={adminApiPath("reviews")}
        csrfToken={csrfToken}
      />
    </div>
  );
}
