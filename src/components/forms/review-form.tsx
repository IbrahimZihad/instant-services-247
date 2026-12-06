"use client";

import Link from "next/link";
import { useState } from "react";
import { TurnstileWidget } from "@/components/forms/turnstile";
import { CheckIcon, StarIcon } from "@/components/ui/icons";

type ReviewFormProps = {
  formToken: string;
};

type Status = "idle" | "submitting" | "success" | "error";

export function ReviewForm({ formToken }: ReviewFormProps) {
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      authorName: data.get("authorName"),
      rating,
      comment: data.get("comment"),
      privacyAccepted: data.get("privacyAccepted") === "on",
      companyWebsite: data.get("companyWebsite"),
      formToken: data.get("formToken"),
      turnstileToken,
    };

    setStatus("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "same-origin",
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;
      if (!response.ok || !result?.ok) {
        setStatus("error");
        setMessage(
          result?.error || "We could not submit your review. Please try again.",
        );
        return;
      }
      setStatus("success");
      form.reset();
      setRating(5);
      setTurnstileToken("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again in a moment.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-brand-200 bg-white p-7 text-center shadow-card">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-brand-700">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-xl font-extrabold">Thank you for your review</h3>
        <p className="mt-2 text-sm leading-6 text-ink-muted">
          Your feedback has been received. To protect customer privacy, every
          review is checked by our team before it appears on the site. We only
          publish your first name and surname initial.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-brand-900/10 bg-white p-5 shadow-card sm:p-7"
      noValidate
    >
      <h3 className="text-xl font-extrabold">Leave a review</h3>
      <p className="mt-2 text-sm leading-6 text-ink-muted">
        Had work carried out by our team? Share your experience. Reviews are
        moderated before publication.
      </p>

      <div className="mt-5">
        <span className="field-label">Your rating</span>
        <div className="flex items-center gap-1" role="group" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              aria-label={`${value} star${value === 1 ? "" : "s"}`}
              aria-pressed={rating === value}
              className="rounded-md p-1"
            >
              <StarIcon
                className={`h-7 w-7 transition ${
                  value <= rating ? "text-signal" : "text-brand-900/15"
                }`}
              />
            </button>
          ))}
          <span className="ml-2 text-sm font-semibold text-ink-muted">
            {rating} / 5
          </span>
        </div>
      </div>

      <div className="mt-4 grid gap-4">
        <div>
          <label htmlFor="review-name" className="field-label">
            Display name <span className="text-red-600">*</span>
          </label>
          <input
            id="review-name"
            name="authorName"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={60}
            className="field"
            placeholder="e.g. Sarah M."
          />
          <p className="mt-1 text-[0.7rem] text-ink-muted">
            Only your first name and surname initial will be published.
          </p>
        </div>
        <div>
          <label htmlFor="review-comment" className="field-label">
            Your review <span className="text-red-600">*</span>
          </label>
          <textarea
            id="review-comment"
            name="comment"
            required
            minLength={15}
            maxLength={1200}
            rows={4}
            className="field resize-y"
            placeholder="Tell us about the work, the electrician and the service you received."
          />
        </div>
      </div>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="review-company">Company website</label>
        <input
          id="review-company"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <input type="hidden" name="formToken" value={formToken} />
      <input type="hidden" name="rating" value={rating} />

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
          I agree to my review and display name being processed as described in
          the{" "}
          <Link href="/privacy-policy" className="link-underline">
            Privacy Policy
          </Link>
          . I understand reviews are moderated.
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
        {status === "submitting" ? "Sending…" : "Submit review"}
      </button>
    </form>
  );
}
