import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDateTime, safeAdminQuery } from "@/lib/admin-data";
import { toInquiryStatus } from "@/lib/types";
import {
  AdminPageHeader,
  DbNotice,
  EmptyState,
  StatusBadge,
} from "@/components/admin/ui";
import {
  InboxIcon,
  SparkIcon,
  StarIcon,
  ArrowRightIcon,
} from "@/components/ui/icons";

export const dynamic = "force-dynamic";

function StatCard({
  label,
  value,
  hint,
  href,
  icon,
}: {
  label: string;
  value: string;
  hint: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="admin-card group p-5 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
          {icon}
        </span>
        <ArrowRightIcon className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
      </div>
      <p className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-0.5 text-sm font-semibold text-slate-700">{label}</p>
      <p className="mt-1 text-xs text-slate-500">{hint}</p>
    </Link>
  );
}

export default async function OverviewPage() {
  const [newInquiries, pendingReviews, activeServices, rating, recent] =
    await Promise.all([
      safeAdminQuery(() => prisma.inquiry.count({ where: { status: "new" } }), 0),
      safeAdminQuery(() => prisma.review.count({ where: { isApproved: false } }), 0),
      safeAdminQuery(() => prisma.service.count({ where: { isActive: true } }), 0),
      safeAdminQuery(
        () =>
          prisma.review.aggregate({
            where: { isApproved: true },
            _avg: { rating: true },
            _count: { _all: true },
          }),
        { _avg: { rating: null }, _count: { _all: 0 } },
      ),
      safeAdminQuery(
        () =>
          prisma.inquiry.findMany({
            orderBy: { createdAt: "desc" },
            take: 6,
            select: {
              id: true,
              name: true,
              phone: true,
              postcodeOrArea: true,
              serviceSlug: true,
              status: true,
              createdAt: true,
            },
          }),
        [],
      ),
    ]);

  const dbDown =
    !newInquiries.ok ||
    !pendingReviews.ok ||
    !activeServices.ok ||
    !rating.ok ||
    !recent.ok;

  const average = rating.data._avg.rating
    ? rating.data._avg.rating.toFixed(1)
    : "0.0";

  return (
    <div>
      <AdminPageHeader
        title="Overview"
        description="A live snapshot of inquiries, reviews, services and customer satisfaction."
        actions={
          <Link href="/ops-portal/inquiries" className="admin-btn-primary">
            Review inquiries
          </Link>
        }
      />

      <DbNotice show={dbDown} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="New inquiries"
          value={String(newInquiries.data)}
          hint="Awaiting first contact"
          href="/ops-portal/inquiries?status=new"
          icon={<InboxIcon className="h-5 w-5" />}
        />
        <StatCard
          label="Pending reviews"
          value={String(pendingReviews.data)}
          hint="Need moderation"
          href="/ops-portal/reviews"
          icon={<StarIcon className="h-5 w-5" />}
        />
        <StatCard
          label="Active services"
          value={String(activeServices.data)}
          hint="Visible on the public site"
          href="/ops-portal/services"
          icon={<SparkIcon className="h-5 w-5" />}
        />
        <StatCard
          label="Average rating"
          value={`${average} / 5`}
          hint={`${rating.data._count._all} approved reviews`}
          href="/ops-portal/reviews"
          icon={<StarIcon className="h-5 w-5" />}
        />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="admin-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
              Recent inquiries
            </h2>
            <Link
              href="/ops-portal/inquiries"
              className="text-xs font-bold text-brand-700 hover:text-brand-800"
            >
              View all
            </Link>
          </div>
          {recent.data.length === 0 ? (
            <div className="p-5">
              <EmptyState
                title="No inquiries yet"
                description="New quote and emergency requests will appear here."
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-[0.65rem] uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-2.5 font-semibold">Customer</th>
                    <th className="px-3 py-2.5 font-semibold">Area</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                    <th className="px-5 py-2.5 font-semibold">Received</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.data.map((inquiry) => (
                    <tr key={inquiry.id} className="border-b border-slate-100 last:border-0">
                      <td className="px-5 py-3">
                        <p className="font-semibold text-slate-900">{inquiry.name}</p>
                        <p className="text-xs text-slate-500">{inquiry.phone}</p>
                      </td>
                      <td className="px-3 py-3 text-slate-600">
                        {inquiry.postcodeOrArea}
                      </td>
                      <td className="px-3 py-3">
                        <StatusBadge status={toInquiryStatus(inquiry.status)} />
                      </td>
                      <td className="px-5 py-3 text-xs text-slate-500">
                        {formatDateTime(inquiry.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="admin-card p-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
            Quick actions
          </h2>
          <div className="mt-4 space-y-2.5">
            <Link
              href="/ops-portal/services"
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:border-brand-300 hover:bg-brand-50/50"
            >
              Add or edit a service
              <ArrowRightIcon className="h-4 w-4 text-brand-600" />
            </Link>
            <Link
              href="/ops-portal/reviews"
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:border-brand-300 hover:bg-brand-50/50"
            >
              Moderate customer reviews
              <ArrowRightIcon className="h-4 w-4 text-brand-600" />
            </Link>
            <Link
              href="/ops-portal/settings"
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:border-brand-300 hover:bg-brand-50/50"
            >
              Update NAP and coverage
              <ArrowRightIcon className="h-4 w-4 text-brand-600" />
            </Link>
          </div>
          <div className="mt-5 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-500">
            <p className="font-bold text-slate-700">Privacy reminder</p>
            <p className="mt-1">
              Only access customer details to respond to their inquiry. Delete or
              anonymise records when they are no longer needed.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
