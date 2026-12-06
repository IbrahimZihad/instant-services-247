"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";

type NavLink = { href: string; label: string };

type MobileNavProps = {
  links: NavLink[];
  phoneHref: string;
  phoneLabel: string;
  whatsappHref: string;
};

export function MobileNav({
  links,
  phoneHref,
  phoneLabel,
  whatsappHref,
}: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-900/15 bg-white text-brand-900"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
      </button>

      {open && (
        <div className="fixed inset-x-0 top-[4.6rem] bottom-0 z-50 overflow-y-auto border-t border-brand-900/10 bg-cream px-5 pb-10 pt-6">
          <div className="mb-6 flex items-center justify-between">
            <Logo />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-900/15 bg-white"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <nav id="mobile-navigation" aria-label="Mobile navigation">
            <ul className="divide-y divide-brand-900/10 rounded-2xl border border-brand-900/10 bg-white">
              {links.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`flex items-center justify-between px-5 py-4 text-base font-semibold ${
                        active ? "text-brand-700" : "text-ink"
                      }`}
                    >
                      {link.label}
                      <span aria-hidden className="text-brand-400">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-6 grid gap-3">
            <a href={phoneHref} className="btn-primary w-full">
              <PhoneIcon className="h-4 w-4" />
              Call {phoneLabel}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full"
            >
              <WhatsAppIcon className="h-4 w-4 text-brand-600" />
              WhatsApp us
            </a>
          </div>
          <p className="mt-6 text-center text-xs text-ink-muted">
            Open 24 hours a day, 7 days a week across London
          </p>
        </div>
      )}
    </div>
  );
}
