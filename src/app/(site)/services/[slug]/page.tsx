import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import {
  getActiveServices,
  getReviewStats,
  getServiceBySlug,
  getSiteSettings,
  serviceFeatures,
} from "@/lib/content";
import { QuoteSection } from "@/components/site/quote-section";
import { ReviewsSection } from "@/components/site/reviews-section";
import { ServiceCard } from "@/components/site/service-card";
import { JsonLd } from "@/components/ui/json-ld";
import { StarRating } from "@/components/ui/star-rating";
import {
  breadcrumbSchema,
  serviceSchema,
} from "@/lib/structured-data";
import { telHref, WHATSAPP_MESSAGES, whatsappHref } from "@/config/site";
import {
  AlertIcon,
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return pageMetadata({
      title: "Service not found | Instant Services 247",
      description: "This electrical service could not be found in London.",
      path: `/services/${slug}`,
      noindex: true,
    });
  }
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    image: service.imageUrl,
    imageAlt: `${service.title} in London — Instant Services 247`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const [services, settings, stats] = await Promise.all([
    getActiveServices(),
    getSiteSettings(),
    getReviewStats(),
  ]);

  const related = services
    .filter(
      (item) => item.slug !== service.slug && item.category === service.category,
    )
    .slice(0, 3);
  const features = serviceFeatures(service.slug);
  const paragraphs = service.description
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const emergency = service.category === "emergency";

  return (
    <>
      <JsonLd data={serviceSchema(service, settings, stats)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />

      <section className="bg-hero border-b border-brand-900/10">
        <div className="container-shell py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-ink-muted"
          >
            <Link href="/" className="hover:text-brand-700">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-brand-700">Services</Link>
            <span>/</span>
            <span className="text-brand-700">{service.title}</span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">
                  {emergency ? "24/7 Emergency Service" : "Standard Service"}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted">
                  <StarRating rating={stats.average} size="sm" />
                  {stats.average.toFixed(1)} ({stats.count})
                </span>
              </div>
              <h1 className="display-2 mt-4">{service.title}</h1>
              <p className="lede mt-4 max-w-xl">{service.shortSummary}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={telHref(settings.phonePrimary)} className="btn-primary">
                  <PhoneIcon className="h-4 w-4" />
                  Call {settings.phonePrimary}
                </a>
                <a
                  href={whatsappHref(
                    `Hi Instant Services 247, I need help with: ${service.title}. Please can you call me back?`,
                    settings.whatsappNumber,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-signal"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp about this
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <ClockIcon className="h-4 w-4 text-brand-600" />
                  {emergency ? "24/7 call-outs" : "Flexible appointments"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldIcon className="h-4 w-4 text-brand-600" />
                  Qualified &amp; insured
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-brand-900/10 bg-white p-2 shadow-card">
              <Image
                src={service.imageUrl}
                alt={`${service.title} in London by Instant Services 247`}
                width={900}
                height={675}
                className="aspect-[4/3] h-auto w-full rounded-[1.6rem] object-cover"
                sizes="(max-width: 1024px) 100vw, 44vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <article>
            <span className="eyebrow">About this service</span>
            <h2 className="mt-3 text-3xl font-extrabold">
              {service.title} in London
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-7 text-ink-soft sm:text-base">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-3xl border border-brand-900/10 bg-white p-6 shadow-card">
              <h3 className="text-lg font-extrabold">What&apos;s included</h3>
              <ul className="mt-4 grid gap-2.5 text-sm text-ink-soft sm:grid-cols-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {emergency && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" />
                <p>
                  <strong>Safety first:</strong> if you can smell burning, see
                  smoke or sparks, switch off the affected circuit at the consumer
                  unit only if it is safe to do so, keep everyone clear and call
                  us immediately on{" "}
                  <a href={telHref(settings.phonePrimary)} className="font-bold underline">
                    {settings.phonePrimary}
                  </a>
                  .
                </p>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services" className="btn-outline">
                All electrical services
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/contact-us" className="btn-primary">
                Request this service
              </Link>
            </div>
          </article>

          <aside className="space-y-4">
            <div className="rounded-3xl bg-brand-950 p-6 text-white shadow-card">
              <h2 className="text-lg font-extrabold">Need help now?</h2>
              <p className="mt-2 text-sm leading-6 text-brand-100/80">
                Speak to a local electrician. We answer 24 hours a day, every day
                of the year.
              </p>
              <div className="mt-4 space-y-2.5">
                <a
                  href={telHref(settings.phonePrimary)}
                  className="flex items-center gap-2.5 text-sm font-bold text-white hover:text-signal"
                >
                  <PhoneIcon className="h-4 w-4 text-signal" />
                  {settings.phonePrimary}
                </a>
                {settings.phoneSecondary && (
                  <a
                    href={telHref(settings.phoneSecondary)}
                    className="flex items-center gap-2.5 text-sm font-bold text-white hover:text-signal"
                  >
                    <PhoneIcon className="h-4 w-4 text-signal" />
                    {settings.phoneSecondary}
                  </a>
                )}
                <a
                  href={whatsappHref(
                    WHATSAPP_MESSAGES.emergency,
                    settings.whatsappNumber,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-brand-100/85 hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-brand-300" />
                  WhatsApp click-to-chat
                </a>
              </div>
              <a
                href={telHref(settings.phonePrimary)}
                className="btn-signal mt-5 w-full"
              >
                Call now
              </a>
            </div>

            <div className="rounded-3xl border border-brand-900/10 bg-white p-5 shadow-card">
              <h2 className="text-sm font-bold uppercase tracking-wide text-ink-muted">
                Areas covered
              </h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {settings.serviceAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-800"
                  >
                    {area}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-5 text-ink-muted">
                Not sure if we cover you? Call us and we will confirm before you
                book.
              </p>
            </div>

            <Link
              href="/services#prices"
              className="group block rounded-3xl border border-brand-900/10 bg-brand-50 p-5 shadow-card transition hover:border-brand-300"
            >
              <h2 className="text-sm font-bold uppercase tracking-wide text-brand-800">
                Electrician prices
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                Pre-booked work from{" "}
                <strong className="text-ink">£65 per hour</strong> and emergency
                call-outs from <strong className="text-ink">£95</strong>.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
                View the full price list
                <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section border-y border-brand-900/10 bg-white">
          <div className="container-shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Related services</span>
                <h2 className="mt-3 text-3xl font-extrabold">
                  You might also need
                </h2>
              </div>
              <Link href="/services" className="btn-outline">
                View all
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard key={item.id} service={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ReviewsSection limit={3} showHeading={false} />
      <QuoteSection
        eyebrow="Book this service"
        title={`Request ${service.title.toLowerCase()} in London`}
        defaultServiceSlug={service.slug}
      />
    </>
  );
}
