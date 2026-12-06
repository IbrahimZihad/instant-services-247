import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import {
  getActiveServices,
  getReviewStats,
  getSiteSettings,
  reviewsWord,
} from "@/lib/content";
import { QuoteSection } from "@/components/site/quote-section";
import { ReviewsSection } from "@/components/site/reviews-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";
import { JsonLd } from "@/components/ui/json-ld";
import {
  breadcrumbSchema,
  localBusinessSchema,
} from "@/lib/structured-data";
import { telHref, WHATSAPP_MESSAGES, whatsappHref } from "@/config/site";
import {
  ArrowRightIcon,
  CheckIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

const TITLE = "About Instant Services 247 | London Electricians";
const DESCRIPTION =
  "Meet the qualified London electricians behind Instant Services 247. Serving homes and businesses 24/7 with fast response, fair pricing and certified work.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/about",
  image: "/images/about-instant-services-247.png",
});

const WHAT_WE_DO = [
  "Sockets do not work",
  "RCD keeps tripping",
  "Electrical burning smell",
  "Burglar alarm does not go off",
  "Lights are not working",
  "Fuse keeps blowing",
  "Broken or damaged sockets",
  "Water and flood damaged electrics",
  "Electric shower problems",
  "Other urgent electrical faults",
];

const VALUES = [
  {
    title: "Qualified people",
    text: "Every engineer is experienced, professional and works to current UK electrical standards.",
  },
  {
    title: "Genuine availability",
    text: "We answer the phone 24 hours a day, 365 days a year, including evenings and bank holidays.",
  },
  {
    title: "Clear communication",
    text: "We explain the fault, the options and the price before any repair work begins.",
  },
  {
    title: "Respect for your home",
    text: "Dust sheets, tidy cable routes and a clean finish are part of the job, not an extra.",
  },
];

export default async function AboutPage() {
  const [services, settings, stats] = await Promise.all([
    getActiveServices(),
    getSiteSettings(),
    getReviewStats(),
  ]);
  const phoneHref = telHref(settings.phonePrimary);

  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ])} />
      <JsonLd data={localBusinessSchema(settings, services, stats)} />

      <section className="bg-hero border-b border-brand-900/10">
        <div className="container-shell py-12 sm:py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-muted">
            <Link href="/" className="hover:text-brand-700">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-brand-700">About</span>
          </nav>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="eyebrow">About company</span>
              <h1 className="display-1 mt-4">
                About <span className="text-brand-700">Instant Services 247</span>
              </h1>
              <p className="lede mt-5 max-w-xl">
                A friendly, local team of emergency electricians serving London
                homes and businesses. We aim to diagnose and solve commercial and
                domestic electrical problems within the first hour — 24 hours a
                day, 7 days a week.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={phoneHref} className="btn-primary">
                  <PhoneIcon className="h-4 w-4" />
                  Call {settings.phonePrimary}
                </a>
                <Link href="/contact-us" className="btn-outline">
                  Contact the team
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-brand-900/10 bg-white p-2 shadow-card">
              <Image
                src="/images/about-instant-services-247.png"
                alt="Electrician testing a consumer unit in London"
                width={720}
                height={480}
                className="h-auto w-full rounded-[1.6rem] object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="What we do"
              title="Calm, competent help in an emergency"
              description="We provide a full electrician service with a 24-hour call-out, 365 days a year across London and the wider Greater London area."
            />
            <ul className="mt-6 grid gap-2.5 text-sm text-ink-soft sm:grid-cols-2">
              {WHAT_WE_DO.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-6 text-ink-muted">
              We also install a variety of electrical devices, including smoke
              alarms, sockets, switches, doorbells, lights, extractor fans, fuse
              boxes, outdoor sockets and security lights.{" "}
              <Link href="/services" className="link-underline">
                See all services
              </Link>
              .
            </p>
          </div>

          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A team you can trust in your home"
              description="All our engineers are employed, which means we can guarantee their professionalism, knowledge and experience."
            />
            <p className="mt-4 text-sm leading-7 text-ink-soft">
              We are a group of qualified and professional electricians providing
              commercial and domestic electrical services at reasonable prices.
              Serving customers with high-quality work is our target on every
              emergency call and every planned appointment.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink-soft">
              <li className="flex items-start gap-2.5">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                Team members are qualified, experienced and professional.
              </li>
              <li className="flex items-start gap-2.5">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                We are keen to help with any electrical issue, large or small.
              </li>
              <li className="flex items-start gap-2.5">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                Our attendance rate is above 95%.
              </li>
              <li className="flex items-start gap-2.5">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                To us, no electrical issue matters more than your satisfaction.
              </li>
            </ul>
            <a
              href={whatsappHref(WHATSAPP_MESSAGES.quote, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-6"
            >
              <WhatsAppIcon className="h-4 w-4 text-brand-600" />
              Ask us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-brand-950 py-14 text-white sm:py-16">
        <div className="container-shell grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-3xl font-extrabold">24/7</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-brand-200">
              Emergency cover
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-3xl font-extrabold">1 hour</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-brand-200">
              Response target
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-3xl font-extrabold">95%+</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-brand-200">
              Attendance rate
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-3xl font-extrabold">{stats.average.toFixed(1)}/5</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-brand-200">
              {stats.count} {reviewsWord(stats.count)}
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Our values"
            title="What you can expect on every visit"
            align="center"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <div key={value.title} className="card p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <ShieldIcon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-base font-extrabold">{value.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-brand-900/10 bg-white py-14">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <span className="eyebrow">Areas we cover</span>
            <h2 className="mt-3 text-3xl font-extrabold">
              Local engineers across London
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-muted">
              We dispatch the nearest available electrician, which helps us reach
              you quickly and keep travel costs sensible.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {settings.serviceAreas.map((area) => (
                <span key={area} className="chip">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {area}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 rounded-3xl bg-cream p-6">
            <StarRating rating={stats.average} size="lg" showValue />
            <p className="text-sm text-ink-muted">
              Rated {stats.average.toFixed(1)} out of 5 from {stats.count}{" "}
              {reviewsWord(stats.count)}. Read what customers say about our
              emergency repairs, installations and certificates.
            </p>
            <Link href="/reviews" className="btn-outline">
              Read reviews
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <ReviewsSection limit={3} showHeading={false} />
      <QuoteSection
        eyebrow="Work with us"
        title="Book a London electrician you can rely on"
      />
    </>
  );
}
