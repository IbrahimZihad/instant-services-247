"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { logoutAction } from "@/app/ops-portal/actions";
import {
  CloseIcon,
  HomeIcon,
  InboxIcon,
  LogoutIcon,
  MenuIcon,
  SettingsIcon,
  SparkIcon,
  StarIcon,
} from "@/components/ui/icons";

const NAV = [
  { href: "/ops-portal", label: "Overview", icon: HomeIcon },
  { href: "/ops-portal/inquiries", label: "Inquiries", icon: InboxIcon },
  { href: "/ops-portal/services", label: "Services", icon: SparkIcon },
  { href: "/ops-portal/reviews", label: "Reviews", icon: StarIcon },
  { href: "/ops-portal/settings", label: "Business settings", icon: SettingsIcon },
];

export function AdminShell({
  children,
  user,
}: {
  children: ReactNode;
  user: { name: string; email: string; role: string };
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="flex flex-1 flex-col gap-1" aria-label="Operations navigation">
      {NAV.map((item) => {
        const active =
          item.href === "/ops-portal"
            ? pathname === item.href
            : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
              active
                ? "bg-brand-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-[100rem]">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-6 lg:flex">
          <div className="flex items-center gap-2.5 px-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-sm font-extrabold text-white">
              IS
            </span>
            <div>
              <p className="text-sm font-extrabold leading-none text-slate-900">
                Instant Services 247
              </p>
              <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-wider text-slate-400">
                Operations portal
              </p>
            </div>
          </div>

          <div className="mt-8">{nav}</div>

          <div className="mt-auto space-y-3 border-t border-slate-200 pt-4">
            <div className="rounded-xl bg-slate-50 px-3 py-2.5">
              <p className="truncate text-xs font-bold text-slate-800">
                {user.name}
              </p>
              <p className="truncate text-[0.68rem] text-slate-500">
                {user.email}
              </p>
              <p className="mt-1 inline-flex rounded-full bg-brand-100 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-brand-800">
                {user.role}
              </p>
            </div>
            <form action={logoutAction}>
              <button
                type="submit"
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700"
              >
                <LogoutIcon className="h-4 w-4" />
                Sign out
              </button>
            </form>
            <Link
              href="/"
              target="_blank"
              className="block px-3 text-xs font-medium text-slate-400 hover:text-slate-700"
            >
              View public website ↗
            </Link>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-xs font-extrabold text-white">
                IS
              </span>
              <span className="text-sm font-extrabold text-slate-900">
                Operations
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-700"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </header>

          {open && (
            <div className="border-b border-slate-200 bg-white px-4 py-4 lg:hidden">
              {nav}
              <form action={logoutAction} className="mt-3 border-t border-slate-200 pt-3">
                <button
                  type="submit"
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700"
                >
                  <LogoutIcon className="h-4 w-4" />
                  Sign out
                </button>
              </form>
            </div>
          )}

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
