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
import { PriceList } from "@/components/site/price-list";
import { QuoteSection } from "@/components/site/quote-section";
import { ReviewsSection } from "@/components/site/reviews-section";
import { ServiceCard } from "@/components/site/service-card";
import { TrustBar } from "@/components/site/trust-bar";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";
import { JsonLd } from "@/components/ui/json-ld";
import {
  faqSchema,
  localBusinessSchema,
} from "@/lib/structured-data";
import {
  SITE,
  WHATSAPP_MESSAGES,
  telHref,
  whatsappHref,
} from "@/config/site";
import {
  ArrowRightIcon,
  BoltIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  StarIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

const HOME_TITLE = "24/7 Emergency Electrician London | Instant Services 247";
const HOME_DESCRIPTION =
  "24/7 emergency electricians in London for power loss, tripping RCDs and faulty wiring. Fast one-hour response, clear pricing and qualified engineers.";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  image: "/images/london-emergency-electricians-hero.png",
});

const FAQS = [
  {
    question: "How quickly can an electrician reach me in London?",
    answer:
      "We dispatch the nearest available electrician and aim to be with you within one hour. Our attendance rate is above 95%, and we cover Central, North, West, East and South London 24 hours a day.",
  },
  {
    question: "Do you charge more at night or at weekends?",
    answer:
      "Yes. Weekend, night and emergency rates are higher than pre-booked daytime work, and our current prices are listed on this page. We confirm the exact rate before any work begins, with no hidden extras added afterwards. If a repair needs parts, we confirm the cost with you first.",
  },
  {
    question: "Which areas of London do you cover?",
    answer:
      "We cover all London boroughs, including Central London, North London, West London, East London and South London. If you are unsure whether we reach you, call +44 7537 858862.",
  },
  {
    question: "What should I do if I smell burning from electrics?",
    answer:
      "Switch off the affected circuit at the consumer unit if it is safe to do so, keep everyone away from the area, and call us immediately. A burning smell can be an early sign of an electrical fire.",
  },
  {
    question: "Do you provide EICR certificates for landlords?",
    answer:
      "Yes. We carry out Electrical Installation Condition Reports (EICRs) and fixed wire testing for landlords, homeowners and businesses, with clear observations and fast certification.",
  },
];

const COMMON_EMERGENCIES = [
  "Sockets not working",
  "RCD keeps tripping",
  "Electrical burning smell",
  "Burglar alarm does not go off",
  "Lights not working",
  "Fuse keeps blowing",
  "Broken or damaged sockets",
  "Water and flood damaged electrics",
  "Electric shower problems",
  "Other urgent electrical faults",
];

export default async function HomePage() {
  const [services, settings, stats] = await Promise.all([
    getActiveServices(),
    getSiteSettings(),
    getReviewStats(),
  ]);

  const emergency = services.filter((service) => service.category === "emergency");
  const standard = services.filter((service) => service.category === "standard");
  const phoneHref = telHref(settings.phonePrimary);
  const emergencyWhatsApp = whatsappHref(
    WHATSAPP_MESSAGES.emergency,
    settings.whatsappNumber,
  );

  return (
    <>
      <JsonLd
        data={localBusinessSchema(settings, services, stats, [])}
      />
      <JsonLd data={faqSchema(FAQS)} />

      {/* Hero */}
      <section className="bg-hero relative overflow-hidden">
        <div className="container-shell grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip bg-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" />
                24/7 Instant Service
              </span>
              <span className="chip bg-white">
                <MapPinIcon className="h-3.5 w-3.5" />
                Covering all of London
              </span>
            </div>

            <h1 className="display-1 mt-5 text-ink">
              Emergency electricians in London,{" "}
              <span className="relative inline-block text-brand-700">
                ready in one hour
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-signal/70"
                />
              </span>
            </h1>

            <p className="lede mt-5 max-w-xl">
              Power loss, tripping RCDs, burning smells or faulty sockets — our
              qualified local electricians diagnose and fix the problem safely,
              day or night, for homes and businesses across London.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={phoneHref} className="btn-primary">
                <PhoneIcon className="h-4 w-4" />
                Call {settings.phonePrimary}
              </a>
              <a
                href={emergencyWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-signal"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp an electrician
              </a>
              <Link href="/contact-us" className="btn-outline">
                Request a quote
              </Link>
            </div>

            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-brand-900/10 pt-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  Rating
                </dt>
                <dd className="mt-1 text-2xl font-extrabold">
                  {stats.average.toFixed(1)}
                  <span className="text-sm font-semibold text-ink-muted">/5</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  Attendance
                </dt>
                <dd className="mt-1 text-2xl font-extrabold">95%+</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  Availability
                </dt>
                <dd className="mt-1 text-2xl font-extrabold">24/7</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-brand-900/10 bg-white p-3 shadow-lift">
              <Image
                src="/images/london-emergency-electricians-hero.png"
                alt="Instant Services 247 electricians repairing electrics in London"
                width={1172}
                height={499}
                priority
                className="h-auto w-full rounded-[1.5rem] object-cover"
                sizes="(max-width: 1024px) 100vw, 44vw"
              />
            </div>

            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-brand-900/10 bg-white px-4 py-3 shadow-card sm:left-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 text-brand-700">
                <ClockIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-extrabold">One-hour target</span>
                <span className="block text-xs text-ink-muted">
                  Nearest engineer dispatched
                </span>
              </span>
            </div>

            <div className="absolute -top-4 right-3 hidden items-center gap-2 rounded-2xl border border-brand-900/10 bg-white px-4 py-3 shadow-card sm:flex">
              <StarRating rating={stats.average} size="sm" />
              <span className="text-xs font-bold">
                {stats.count} {reviewsWord(stats.count)}
              </span>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Emergency services */}
      <section className="section" id="emergency-services">
        <div className="container-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="24/7 Emergency Services"
              title="Urgent electrical help, any hour"
              description="Electrical emergencies can escalate quickly. We make the installation safe, find the fault and repair it properly — not just reset the breaker and leave."
            />
            <Link href="/services" className="btn-outline shrink-0">
              View all services
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {emergency.slice(0, 6).map((service, index) => (
              <ServiceCard key={service.id} service={service} priority={index < 2} />
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-brand-900/10 bg-white p-5 sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-md">
                <h3 className="text-lg font-extrabold">
                  Common emergencies we attend
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                  If you are unsure what is wrong, call us. We will ask a few
                  safety questions and send the right engineer.
                </p>
              </div>
              <ul className="grid flex-1 gap-2 text-sm text-ink-soft sm:grid-cols-2">
                {COMMON_EMERGENCIES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <BoltIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="border-y border-brand-900/10 bg-white">
        <div className="container-shell grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
          <div className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-[2rem] border border-brand-900/10 bg-cream p-2 shadow-card">
              <Image
                src="/images/instant-electrical-installation.png"
                alt="Electrician installing and testing electrical equipment"
                width={900}
                height={700}
                className="h-auto w-full rounded-[1.6rem] object-cover"
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
            </div>
            <div className="absolute -bottom-4 right-4 rounded-2xl bg-brand-950 px-4 py-3 text-white shadow-lift">
              <p className="text-2xl font-extrabold">95%+</p>
              <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-brand-200">
                Attendance rate
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="What we do"
              title="Installation, inspection and emergency repairs"
              description="From a single socket to a full rewire, we provide domestic and commercial electrical services at reasonable prices — with the same care on every job."
            />
            <ul className="mt-6 space-y-3 text-sm leading-6 text-ink-soft">
              {[
                "Installation of sockets, switches, lights, extractor fans, smoke alarms and security lights.",
                "Inspection and testing, including landlord EICRs and fixed wire testing.",
                "24/7 emergency electrical repairs across London.",
                "Non-emergency work such as full or partial rewiring and new circuits.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/services" className="btn-primary">
                Explore our services
              </Link>
              <a
                href={emergencyWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <WhatsAppIcon className="h-4 w-4 text-brand-600" />
                Ask a question
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Standard services */}
      <section className="section">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Standard Services"
            title="Planned electrical work, done properly"
            description="Book a convenient appointment for installation, testing and repair work — for homeowners, landlords and commercial premises."
          />

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {standard.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group flex items-start justify-between gap-3 rounded-2xl border border-brand-900/10 bg-white px-4 py-3.5 text-sm font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card"
              >
                <span>{service.title}</span>
                <ArrowRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-400 transition group-hover:translate-x-0.5 group-hover:text-brand-700" />
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl bg-brand-50 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-extrabold">
                Need an EICR or landlord certificate?
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Fixed wire testing with plain-English observations and fast
                certification.
              </p>
            </div>
            <Link
              href="/services/eicr-landlord-safety-certificate-london"
              className="btn-primary shrink-0"
            >
              Landlord EICR details
            </Link>
          </div>
        </div>
      </section>

      {/* About / why us */}
      <section className="bg-brand-950 py-16 text-white sm:py-20">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <span className="eyebrow eyebrow-light">Who we are</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Local electricians who care about the details
            </h2>
            <p className="mt-4 text-sm leading-7 text-brand-100/80 sm:text-base">
              Instant Services 247 LTD is a team of qualified, experienced
              electricians serving London homes and businesses. Serving
              customers with high-quality electrical work is our target on every
              emergency call and every planned job.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-brand-100/85 sm:grid-cols-2">
              {[
                "Qualified, experienced and professional engineers",
                "Keen to help with any electrical issue",
                "Attendance rate above 95%",
                "Your satisfaction matters more than the size of the job",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn-signal">
                More about us
              </Link>
              <a href={phoneHref} className="btn-ghost-light">
                <PhoneIcon className="h-4 w-4" />
                {settings.phonePrimary}
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: ShieldIcon,
                value: "Safe",
                label: "Testing and certification where required",
              },
              {
                icon: ClockIcon,
                value: "Fast",
                label: "One-hour emergency response target",
              },
              {
                icon: MapPinIcon,
                value: "Local",
                label: "Covering every London borough",
              },
              {
                icon: StarIcon,
                value: `${stats.average.toFixed(1)}/5`,
                label: `${stats.count} ${reviewsWord(stats.count)} from customers`,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <Icon className="h-5 w-5 text-signal" />
                  <p className="mt-3 text-2xl font-extrabold">{item.value}</p>
                  <p className="mt-1 text-xs leading-5 text-brand-100/70">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container-shell">
          <SectionHeading
            eyebrow="How it works"
            title="From phone call to fixed in three steps"
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Call or message",
                text: "Tell us what has happened. We ask safety questions and give initial advice while an engineer is assigned.",
              },
              {
                step: "02",
                title: "We attend and diagnose",
                text: "The nearest qualified electrician arrives with test equipment, makes the area safe and finds the cause.",
              },
              {
                step: "03",
                title: "Repair and test",
                text: "We agree the price, complete the repair and test the circuit before leaving. Certification is provided where required.",
              },
            ].map((item) => (
              <div key={item.step} className="card p-6">
                <span className="text-4xl font-extrabold text-brand-200">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section border-y border-brand-900/10 bg-white" id="prices">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Our prices"
              title="Clear rates before we start"
              description="No call-out surprises. These are our current electrician rates, including emergency, weekend and out-of-hours work. We confirm the total for your job before any repair begins."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={phoneHref} className="btn-primary">
                <PhoneIcon className="h-4 w-4" />
                Call for a price
              </a>
              <a
                href={emergencyWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <WhatsAppIcon className="h-4 w-4 text-brand-600" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
          <PriceList />
        </div>
      </section>

      <ReviewsSection limit={3} />

      {/* FAQ */}
      <section className="section pt-0">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Questions answered"
            title="What London customers ask us"
            description="Still unsure? Call us — we are happy to talk through the problem before you book."
          />
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-brand-900/10 bg-white px-5 py-4 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-ink marker:hidden">
                  {faq.question}
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection />
    </>
  );
}
