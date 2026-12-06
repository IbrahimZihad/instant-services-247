import { getActiveServices, getSiteSettings } from "@/lib/content";
import {
  WHATSAPP_MESSAGES,
  telHref,
  whatsappHref,
} from "@/config/site";
import { createFormToken } from "@/lib/security/form-token";
import { InquiryForm } from "@/components/forms/inquiry-form";
import {
  ClockIcon,
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

type QuoteSectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  defaultServiceSlug?: string;
};

export async function QuoteSection({
  eyebrow = "Request a service",
  title = "Need an electrician in London?",
  description = "Tell us about the job and we will call you back with clear advice. For an emergency, phone us — we answer 24 hours a day, every day.",
  defaultServiceSlug,
}: QuoteSectionProps) {
  const [settings, services, formToken] = await Promise.all([
    getSiteSettings(),
    getActiveServices(),
    Promise.resolve(createFormToken()),
  ]);

  const options = services.map((service) => ({
    slug: service.slug,
    title: service.title,
    category: service.category,
  }));

  return (
    <section className="relative overflow-hidden bg-brand-950 py-16 text-white sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand-600/20 blur-3xl"
      />
      <div className="container-shell relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="eyebrow eyebrow-light">{eyebrow}</span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-brand-100/80 sm:text-base">
            {description}
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <a href={telHref(settings.phonePrimary)} className="btn-signal">
              <PhoneIcon className="h-4 w-4" />
              {settings.phonePrimary}
            </a>
            <a
              href={whatsappHref(
                WHATSAPP_MESSAGES.quote,
                settings.whatsappNumber,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp us
            </a>
          </div>

          {settings.phoneSecondary && (
            <p className="mt-4 text-sm text-brand-100/75">
              Second line:{" "}
              <a
                href={telHref(settings.phoneSecondary)}
                className="font-bold text-white hover:text-signal"
              >
                {settings.phoneSecondary}
              </a>
            </p>
          )}

          <ul className="mt-8 space-y-3 text-sm text-brand-100/80">
            <li className="flex items-center gap-3">
              <ClockIcon className="h-4 w-4 shrink-0 text-signal" />
              One-hour emergency response target across London
            </li>
            <li className="flex items-center gap-3">
              <ShieldIcon className="h-4 w-4 shrink-0 text-signal" />
              Qualified, experienced and insured electricians
            </li>
            <li className="flex items-center gap-3">
              <PhoneIcon className="h-4 w-4 shrink-0 text-signal" />
              Clear pricing agreed before work starts
            </li>
          </ul>
        </div>

        <InquiryForm
          formToken={formToken}
          services={options}
          defaultServiceSlug={defaultServiceSlug}
          phonePrimary={settings.phonePrimary}
          phoneHref={telHref(settings.phonePrimary)}
          whatsappHref={whatsappHref(
            WHATSAPP_MESSAGES.quote,
            settings.whatsappNumber,
          )}
        />
      </div>
    </section>
  );
}
