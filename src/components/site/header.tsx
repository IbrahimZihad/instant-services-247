import Link from "next/link";
import { getSiteSettings } from "@/lib/content";
import {
  SITE,
  WHATSAPP_MESSAGES,
  telHref,
  whatsappHref,
} from "@/config/site";
import {
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { MobileNav } from "@/components/site/mobile-nav";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact-us", label: "Contact Us" },
];

export async function SiteHeader() {
  const settings = await getSiteSettings();
  const phoneHref = telHref(settings.phonePrimary);

  return (
    <>
      <div className="bg-brand-950 text-white">
        <div className="container-shell flex min-h-9 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5 text-[0.7rem] font-medium sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-3.5 w-3.5 text-brand-300" />
              Covering all of London
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <ClockIcon className="h-3.5 w-3.5 text-brand-300" />
              Instant Support 24/7
            </span>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <ShieldIcon className="h-3.5 w-3.5 text-brand-300" />
              Qualified &amp; insured electricians
            </span>
          </div>
          <a
            href={phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-signal"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-signal" />
            {settings.phonePrimary}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-brand-900/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="container-shell flex h-[4.6rem] items-center justify-between gap-4 sm:h-20">
          <Logo priority />

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition hover:bg-brand-50 hover:text-brand-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <a
              href={whatsappHref(WHATSAPP_MESSAGES.emergency, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-700/20 bg-white text-brand-600 transition hover:border-brand-700 hover:text-brand-800"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href={phoneHref} className="btn-primary text-xs sm:text-sm">
              <PhoneIcon className="h-4 w-4" />
              <span className="hidden xl:inline">Call 24/7:</span>
              {settings.phonePrimary}
            </a>
          </div>

          <MobileNav
            links={NAV_LINKS}
            phoneHref={phoneHref}
            phoneLabel={settings.phonePrimary}
            whatsappHref={whatsappHref(
              WHATSAPP_MESSAGES.emergency,
              settings.whatsappNumber,
            )}
          />
        </div>
      </header>

      {/* Screen-reader shortcut for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-brand-800"
      >
        Skip to main content
      </a>
    </>
  );
}
