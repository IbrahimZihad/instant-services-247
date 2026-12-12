"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-900/15 bg-white text-brand-900"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
      </button>

      {open &&
        mounted &&
        createPortal(
          <div
            id="mobile-navigation"
            className="fixed inset-0 z-[100] flex flex-col bg-cream lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="border-b border-brand-900/10 bg-white">
              <div className="container-shell flex h-[4.6rem] items-center justify-between gap-4 sm:h-20">
                <Logo />
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-900/15 bg-white text-brand-900"
                  onClick={close}
                  aria-label="Close menu"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-10 pt-6">
              <nav aria-label="Mobile navigation">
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
                          onClick={close}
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
                <a href={phoneHref} className="btn-primary w-full" onClick={close}>
                  <PhoneIcon className="h-4 w-4" />
                  Call {phoneLabel}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full"
                  onClick={close}
                >
                  <WhatsAppIcon className="h-4 w-4 text-brand-600" />
                  WhatsApp us
                </a>
              </div>

              <p className="mt-6 text-center text-xs text-ink-muted">
                Open 24 hours a day, 7 days a week across London
              </p>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
