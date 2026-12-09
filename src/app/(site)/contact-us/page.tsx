import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import {
  getActiveServices,
  getReviewStats,
  getSiteSettings,
} from "@/lib/content";
import { createFormToken } from "@/lib/security/form-token";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { JsonLd } from "@/components/ui/json-ld";
import {
  breadcrumbSchema,
  localBusinessSchema,
} from "@/lib/structured-data";
import {
  SITE,
  WHATSAPP_MESSAGES,
  displayAddress,
  telHref,
  whatsappHref,
} from "@/config/site";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

const TITLE = "Contact Instant Services 247 | 24/7 London";
const DESCRIPTION =
  "Contact Instant Services 247 for emergency electrical help or a quote in London. Call 24/7, WhatsApp us or send an inquiry. Covering all London boroughs.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/contact-us",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const [settings, services, stats, formToken] = await Promise.all([
    getSiteSettings(),
    getActiveServices(),
    getReviewStats(),
    Promise.resolve(createFormToken()),
  ]);

  const defaultServiceSlug = services.some(
    (service) => service.slug === params.service,
  )
    ? params.service
    : "";

  const address = displayAddress(settings);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact-us" },
        ])}
      />
      <JsonLd data={localBusinessSchema(settings, services, stats)} />

      <section className="bg-hero border-b border-brand-900/10">
        <div className="container-shell py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-muted">
            <Link href="/" className="hover:text-brand-700">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-brand-700">Contact Us</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <span className="eyebrow">Get in touch</span>
            <h1 className="display-1 mt-4">
              Connect <span className="text-brand-700">with us</span>
            </h1>
            <p className="lede mt-4">
              We love to help our customers. Call for an emergency, send a
              WhatsApp message, or use the form to request a quote — we respond
              quickly and explain the next step clearly.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <div className="rounded-3xl border border-brand-900/10 bg-white p-5 shadow-card sm:p-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-ink-muted">
                Phone
              </h2>
              <div className="mt-3 space-y-2">
                <a
                  href={telHref(settings.phonePrimary)}
                  className="flex items-center gap-3 text-lg font-extrabold text-ink hover:text-brand-700"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  {settings.phonePrimary}
                </a>
                {settings.phoneSecondary && (
                  <a
                    href={telHref(settings.phoneSecondary)}
                    className="flex items-center gap-3 text-lg font-extrabold text-ink hover:text-brand-700"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                      <PhoneIcon className="h-5 w-5" />
                    </span>
                    {settings.phoneSecondary}
                  </a>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={whatsappHref(
                    WHATSAPP_MESSAGES.quote,
                    settings.whatsappNumber,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-xs"
                >
                  <WhatsAppIcon className="h-4 w-4 text-brand-600" />
                  WhatsApp us
                </a>
                <a
                  href={telHref(settings.phonePrimary)}
                  className="btn-primary text-xs"
                >
                  Call now
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-brand-900/10 bg-white p-5 shadow-card sm:p-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-ink-muted">
                Email
              </h2>
              <a
                href={`mailto:${settings.email}`}
                className="mt-3 flex items-center gap-3 text-base font-bold text-ink hover:text-brand-700"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <MailIcon className="h-5 w-5" />
                </span>
                {settings.email}
              </a>
              <p className="mt-3 text-xs leading-5 text-ink-muted">
                Email is monitored during working hours. For urgent electrical
                faults, please call or use WhatsApp.
              </p>
            </div>

            <div className="rounded-3xl border border-brand-900/10 bg-white p-5 shadow-card sm:p-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-ink-muted">
                Address
              </h2>
              <p className="mt-3 flex items-start gap-3 text-sm font-semibold leading-6 text-ink">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                {address}
              </p>
              <a
                href={SITE.social.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline mt-3 inline-flex text-xs"
              >
                View location on Google Maps
              </a>
            </div>

            <div className="rounded-3xl border border-brand-900/10 bg-brand-950 p-5 text-white shadow-card sm:p-6">
              <div className="flex items-center gap-2.5">
                <ClockIcon className="h-5 w-5 text-signal" />
                <h2 className="text-sm font-bold uppercase tracking-wide text-brand-200">
                  Opening hours
                </h2>
              </div>
              <p className="mt-2 text-lg font-extrabold">24 hours, 7 days a week</p>
              <p className="mt-1 text-xs leading-5 text-brand-100/70">
                Including evenings, weekends and bank holidays. Emergency
                attendance across London.
              </p>
            </div>

            <div className="rounded-3xl border border-brand-900/10 bg-brand-50 p-5 shadow-card sm:p-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-brand-800">
                Electrician prices
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                Pre-booked electrician from{" "}
                <strong className="text-ink">£65 per hour</strong> and emergency
                call-outs from <strong className="text-ink">£95</strong>. Weekend
                and night rates are shown in our full price list.
              </p>
              <Link
                href="/services#prices"
                className="link-underline mt-3 inline-flex text-xs font-bold text-brand-700"
              >
                View the full price list
              </Link>
            </div>
          </div>

          <InquiryForm
            formToken={formToken}
            services={services.map((service) => ({
              slug: service.slug,
              title: service.title,
              category: service.category,
            }))}
            defaultServiceSlug={defaultServiceSlug}
            phonePrimary={settings.phonePrimary}
            phoneHref={telHref(settings.phonePrimary)}
            whatsappHref={whatsappHref(
              WHATSAPP_MESSAGES.quote,
              settings.whatsappNumber,
            )}
            heading="Get in touch"
            description="Please get in touch to request a quote or ask about a service. We will respond as soon as possible."
          />
        </div>
      </section>

      <section className="border-y border-brand-900/10 bg-white py-14">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <span className="eyebrow">Coverage</span>
              <h2 className="mt-3 text-3xl font-extrabold">
                The areas we cover in London
              </h2>
              <p className="mt-3 text-sm leading-6 text-ink-muted">
                We cover Central, North, West, East and South London. If you are
                near the edge of a borough, call us and we will confirm whether we
                can reach you.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {settings.serviceAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2.5 rounded-2xl border border-brand-900/10 bg-cream px-4 py-3 text-sm font-semibold text-ink"
                >
                  <MapPinIcon className="h-4 w-4 text-brand-600" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-brand-50 p-5 text-sm leading-6 text-brand-900">
            <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              <strong>Privacy note:</strong> the details you send are used only to
              respond to your inquiry and are handled in line with our{" "}
              <Link href="/privacy-policy" className="font-bold underline">
                Privacy Policy
              </Link>
              . We do not use them for marketing without your consent.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
