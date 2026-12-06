"use client";

import Link from "next/link";
import { useState } from "react";
import { TurnstileWidget } from "@/components/forms/turnstile";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

type ServiceOption = {
  slug: string;
  title: string;
  category: "emergency" | "standard";
};

type InquiryFormProps = {
  formToken: string;
  services: ServiceOption[];
  defaultServiceSlug?: string;
  phonePrimary: string;
  phoneHref: string;
  whatsappHref: string;
  heading?: string;
  description?: string;
};

type Status = "idle" | "submitting" | "success" | "error";

export function InquiryForm({
  formToken,
  services,
  defaultServiceSlug = "",
  phonePrimary,
  phoneHref,
  whatsappHref,
  heading = "Request a call back",
  description = "Tell us what you need and a local electrician will get back to you. For emergencies, please call instead — we answer 24/7.",
}: InquiryFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      postcodeOrArea: data.get("postcodeOrArea"),
      serviceSlug: data.get("serviceSlug"),
      message: data.get("message"),
      privacyAccepted: data.get("privacyAccepted") === "on",
      companyWebsite: data.get("companyWebsite"),
      formToken: data.get("formToken"),
      turnstileToken,
    };

    setStatus("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "same-origin",
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; reference?: string; error?: string }
        | null;
      if (!response.ok || !result?.ok) {
        setStatus("error");
        setMessage(
          result?.error ||
            "We could not send your request. Please call us instead.",
        );
        return;
      }
      setStatus("success");
      setReference(result.reference || "");
      form.reset();
      setTurnstileToken("");
    } catch {
      setStatus("error");
      setMessage(
        `Something went wrong. Please call ${phonePrimary} and we will help straight away.`,
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-brand-200 bg-white p-7 text-center shadow-card sm:p-9">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-brand-700">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl font-extrabold">Request received</h3>
        <p className="mt-2 text-sm leading-6 text-ink-muted">
          Thank you. Your inquiry has been logged and our team will contact you
          shortly during working hours. If your electricity is unsafe, call us
          now.
        </p>
        {reference && (
          <p className="mt-3 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-800">
            Reference: {reference}
          </p>
        )}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={phoneHref} className="btn-primary">
            <PhoneIcon className="h-4 w-4" />
            {phonePrimary}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <WhatsAppIcon className="h-4 w-4 text-brand-600" />
            WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-brand-900/10 bg-white p-5 shadow-card sm:p-7"
      noValidate
    >
      <h3 className="text-xl font-extrabold">{heading}</h3>
      <p className="mt-2 text-sm leading-6 text-ink-muted">{description}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className="field-label">
            Your name <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            className="field"
            placeholder="e.g. Sarah Ahmed"
          />
        </div>
        <div>
          <label htmlFor="inquiry-phone" className="field-label">
            Phone number <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={25}
            className="field"
            placeholder="e.g. 07537 858862"
          />
        </div>
        <div>
          <label htmlFor="inquiry-email" className="field-label">
            Email <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={190}
            className="field"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="inquiry-area" className="field-label">
            Postcode or area <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-area"
            name="postcodeOrArea"
            type="text"
            autoComplete="postal-code"
            required
            maxLength={80}
            className="field"
            placeholder="e.g. E1 2PS or East London"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-service" className="field-label">
            Service needed
          </label>
          <select
            id="inquiry-service"
            name="serviceSlug"
            defaultValue={defaultServiceSlug}
            className="field"
          >
            <option value="">Not sure / other electrical work</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-message" className="field-label">
            How can we help? <span className="text-red-600">*</span>
          </label>
          <textarea
            id="inquiry-message"
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={4}
            className="field resize-y"
            placeholder="Please describe the fault, when it started, and any access details."
          />
        </div>
      </div>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="inquiry-company">Company website</label>
        <input
          id="inquiry-company"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <input type="hidden" name="formToken" value={formToken} />

      <div className="mt-4">
        <TurnstileWidget onToken={setTurnstileToken} />
      </div>

      <label className="mt-4 flex items-start gap-3 rounded-2xl bg-brand-50/70 p-4 text-xs leading-5 text-ink-soft">
        <input
          type="checkbox"
          name="privacyAccepted"
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-brand-300 text-brand-600 focus:ring-brand-600"
        />
        <span>
          I agree to Instant Services 247 using my details to respond to this
          inquiry, as described in the{" "}
          <Link href="/privacy-policy" className="link-underline">
            Privacy Policy
          </Link>
          . We never sell your data.
        </span>
      </label>

      {status === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        className="btn-primary mt-5 w-full"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Send my request"}
      </button>

      <p className="mt-3 text-center text-[0.7rem] leading-5 text-ink-muted">
        Need help right now?{" "}
        <a href={phoneHref} className="font-bold text-brand-700">
          Call {phonePrimary}
        </a>{" "}
        — we answer 24 hours a day.
      </p>
    </form>
  );
}
