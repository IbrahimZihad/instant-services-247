import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/app/ops-portal/login/login-form";
import { getAdminSession, getCsrfToken } from "@/lib/security/session";
import { ADMIN_ROBOTS } from "@/lib/seo";
import { ShieldIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Operations sign-in",
  robots: ADMIN_ROBOTS,
};

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const session = await getAdminSession();
  if (session) redirect("/ops-portal");

  const csrfToken = await getCsrfToken();
  const params = await searchParams;
  const nextPath =
    typeof params.next === "string" && params.next.startsWith("/")
      ? params.next
      : "/ops-portal";

  return (
    <main className="grid min-h-screen bg-slate-100 lg:grid-cols-[1.05fr_1fr]">
      <section className="relative hidden overflow-hidden bg-brand-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">
            <ShieldIcon className="h-3.5 w-3.5" />
            Secure operations
          </span>
          <h1 className="mt-8 max-w-md text-4xl font-extrabold leading-tight">
            Instant Services 247 operations portal
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-brand-100/75">
            Manage customer inquiries, publish services, moderate reviews and
            keep business details consistent across the website.
          </p>
        </div>
        <div className="relative space-y-2 text-xs text-brand-100/60">
          <p>Authorised personnel only.</p>
          <p>
            Sessions expire automatically. All actions are rate limited and
            validated server-side.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <div className="text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">
              Instant Services 247
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              Sign in to continue
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Use your operations account credentials.
            </p>
          </div>

          <div className="admin-card mt-6 p-6 sm:p-7">
            <LoginForm csrfToken={csrfToken} nextPath={nextPath} />
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs font-semibold text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-slate-800"
            >
              Return to the public website
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
