import Link from "next/link";
import { getActiveServices, getSiteSettings } from "@/lib/content";
import {
  SITE,
  WHATSAPP_MESSAGES,
  displayAddress,
  telHref,
  whatsappHref,
} from "@/config/site";
import {
  ExternalIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";

export async function SiteFooter() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getActiveServices(),
  ]);
  const emergency = services
    .filter((service) => service.category === "emergency")
    .slice(0, 6);
  const standard = services
    .filter((service) => service.category === "standard")
    .slice(0, 6);
  const fullAddress = displayAddress(settings);

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-700/20 blur-3xl"
      />
      <div className="container-shell relative py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-6 text-brand-100/75">
              Fast, local and fully qualified electricians serving homes and
              businesses across London. Emergency support 24 hours a day, 365
              days a year.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a
                href={telHref(settings.phonePrimary)}
                className="flex items-center gap-3 font-semibold text-white hover:text-signal"
              >
                <PhoneIcon className="h-4 w-4 text-signal" />
                {settings.phonePrimary}
              </a>
              {settings.phoneSecondary && (
                <a
                  href={telHref(settings.phoneSecondary)}
                  className="flex items-center gap-3 font-semibold text-white hover:text-signal"
                >
                  <PhoneIcon className="h-4 w-4 text-signal" />
                  {settings.phoneSecondary}
                </a>
              )}
              <a
                href={whatsappHref(WHATSAPP_MESSAGES.emergency, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-brand-100/85 hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-brand-300" />
                WhatsApp click-to-chat
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-3 text-brand-100/85 hover:text-white"
              >
                <MailIcon className="h-4 w-4 text-brand-300" />
                {settings.email}
              </a>
              <p className="flex items-start gap-3 text-brand-100/85">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span>{fullAddress}</span>
              </p>
            </div>
          </div>

          <nav aria-label="Emergency services">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              24/7 Emergency
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {emergency.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-brand-100/75 transition hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Standard services">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Standard Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {standard.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-brand-100/75 transition hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Areas We Cover
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-100/75">
              {settings.serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <h2 className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-brand-100/75 hover:text-white">
                  About Instant Services 247
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-brand-100/75 hover:text-white">
                  Customer reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-brand-100/75 hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a
                  href={SITE.social.googleReviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-brand-100/75 hover:text-white"
                >
                  Google reviews
                  <ExternalIcon className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-brand-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.legalName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Registered office: {fullAddress}</span>
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
