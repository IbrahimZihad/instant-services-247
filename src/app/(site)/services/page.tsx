import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getActiveServices, getReviewStats, getSiteSettings } from "@/lib/content";
import { PriceList } from "@/components/site/price-list";
import { QuoteSection } from "@/components/site/quote-section";
import { ReviewsSection } from "@/components/site/reviews-section";
import { ServiceCard } from "@/components/site/service-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";
import { telHref, WHATSAPP_MESSAGES, whatsappHref } from "@/config/site";
import {
  ArrowRightIcon,
  CheckIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

const TITLE = "Electrical Services London | Emergency & Standard";
const DESCRIPTION =
  "Emergency and standard electrical services across London: RCD faults, rewiring, consumer units, cooker installations and landlord EICRs. Call 24/7.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/services",
  image: "/images/standard-electrical-services-london.png",
});

const EMERGENCY_LIST = [
  "RCD keeps tripping",
  "Electrical burning smell",
  "Lights are not working",
  "Fuse keeps blowing",
  "Broken or damaged sockets",
  "Electric shower problems",
  "Burglar alarm does not go off",
  "Water and flood damaged electrics",
  "Any other urgent electrical problem",
];

const STANDARD_LIST = [
  "Fuse box / consumer unit testing and replacement",
  "House rewiring (full or partial)",
  "Electrical Cooker Installations",
  "Electric underfloor heating repairs",
  "Emergency repair of faulty or tripping circuits",
  "Security light fitting",
  "Socket and switch inspections and testing",
  "Electric water heater repairs",
  "Storage heater repairs",
  "Light switches and dimmer switches repair and installation",
  "Landlords electrical safety certificates (EICR / fixed wire testing)",
];

export default async function ServicesPage() {
  const [services, settings, stats] = await Promise.all([
    getActiveServices(),
    getSiteSettings(),
    getReviewStats(),
  ]);
  const emergency = services.filter((service) => service.category === "emergency");
  const standard = services.filter((service) => service.category === "standard");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="bg-hero border-b border-brand-900/10">
        <div className="container-shell py-12 sm:py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-muted">
            <Link href="/" className="hover:text-brand-700">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-brand-700">Services</span>
          </nav>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="eyebrow">24/7 Instant Service</span>
              <h1 className="display-1 mt-4">
                Electrical <span className="text-brand-700">services</span> in London
              </h1>
              <p className="lede mt-5 max-w-xl">
                Our team offers a variety of emergency and non-emergency services
                for domestic and commercial electrical needs — from replacing a
                fuse board to a full emergency rewire.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={telHref(settings.phonePrimary)} className="btn-primary">
                  <PhoneIcon className="h-4 w-4" />
                  Call {settings.phonePrimary}
                </a>
                <a
                  href={whatsappHref(
                    WHATSAPP_MESSAGES.quote,
                    settings.whatsappNumber,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <WhatsAppIcon className="h-4 w-4 text-brand-600" />
                  Get a WhatsApp quote
                </a>
              </div>
              <p className="mt-4 text-xs text-ink-muted">
                {stats.count} verified reviews · {stats.average.toFixed(1)} average
                rating · Covering all London boroughs
              </p>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-brand-900/10 bg-white p-2 shadow-card">
              <Image
                src="/images/standard-electrical-services-london.png"
                alt="Electrical services and testing equipment used by Instant Services 247"
                width={900}
                height={650}
                className="h-auto w-full rounded-[1.6rem] object-cover"
                sizes="(max-width: 1024px) 100vw, 44vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-brand-900/10 bg-brand-950 p-6 text-white sm:p-8">
            <span className="chip bg-white/10 text-brand-100 ring-white/15">
              24/7 Emergency
            </span>
            <h2 className="mt-4 text-2xl font-extrabold">Instant Services</h2>
            <p className="mt-2 text-sm leading-6 text-brand-100/80">
              In an electrical emergency we send the nearest colleague. Above 95%
              of the time customers meet our electrician within 30 minutes. Urgent
              electrical support is available 24/7.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-brand-100/85">
              {EMERGENCY_LIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={telHref(settings.phonePrimary)}
              className="btn-signal mt-6"
            >
              <PhoneIcon className="h-4 w-4" />
              Emergency line
            </a>
          </div>

          <div className="rounded-3xl border border-brand-900/10 bg-white p-6 shadow-card sm:p-8">
            <span className="chip">Planned work</span>
            <h2 className="mt-4 text-2xl font-extrabold">Standard Services</h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              We also offer a wide range of electrical services for domestic and
              commercial needs, booked at a time that suits you.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-ink-soft">
              {STANDARD_LIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/contact-us" className="btn-outline mt-6">
              Request a quote
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="All services"
            title="24/7 emergency electrical services"
            description="Fast, safe repairs for urgent faults across London. Every job is tested before we leave."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {emergency.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-brand-900/10 bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="All services"
            title="Standard electrical services"
            description="Installation, testing, repairs and certification for homeowners, landlords and commercial clients."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {standard.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="overflow-hidden rounded-[2rem] border border-brand-900/10 bg-white p-2 shadow-card">
            <Image
              src="/images/eicr-landlord-safety-certificate-london.jpg"
              alt="Electrical installation condition report and fixed wire testing in London"
              width={900}
              height={600}
              className="h-auto w-full rounded-[1.6rem] object-cover"
              sizes="(max-width: 1024px) 100vw, 44vw"
            />
          </div>
          <div>
            <span className="eyebrow">EICR explained</span>
            <h2 className="mt-3 text-3xl font-extrabold">
              Landlord electrical safety certificates
            </h2>
            <p className="mt-3 text-sm leading-7 text-ink-soft">
              An Electrical Installation Condition Report (EICR) identifies
              damage, deterioration, defects and conditions that may give rise to
              danger, together with observations and recommendations. Homeowners
              often ask for a report as part of a house sale or rent, and landlords
              in England must have the relevant installations inspected at least
              every five years.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {[
                "Clear, plain-English observations",
                "Fast certificate delivery",
                "Remedial work quoted separately with no obligation",
                "Domestic, landlord and commercial properties",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/services/eicr-landlord-safety-certificate-london"
              className="btn-primary mt-6"
            >
              EICR service details
            </Link>
          </div>
        </div>
      </section>

      <section className="section border-y border-brand-900/10 bg-white" id="prices">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Pricing"
              title="Electrician rates in London"
              description="Pre-booked, emergency, weekend and out-of-hours rates for domestic and commercial electrical work. We confirm the price for your job before starting."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={telHref(settings.phonePrimary)} className="btn-primary">
                <PhoneIcon className="h-4 w-4" />
                Call {settings.phonePrimary}
              </a>
              <a
                href={whatsappHref(
                  WHATSAPP_MESSAGES.quote,
                  settings.whatsappNumber,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <WhatsAppIcon className="h-4 w-4 text-brand-600" />
                Get a WhatsApp quote
              </a>
            </div>
          </div>
          <PriceList />
        </div>
      </section>

      <ReviewsSection limit={3} showHeading={false} />
      <QuoteSection
        eyebrow="Get a quote"
        title="Tell us what you need"
        description="Whether it is an emergency or a planned installation, we will give you a clear next step and a fair price."
      />
    </>
  );
}
