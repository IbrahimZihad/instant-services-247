import type { PublicReview } from "@/lib/content";
import { StarRating } from "@/components/ui/star-rating";

function formatReviewDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
  }).format(date);
}

export function ReviewCard({ review }: { review: PublicReview }) {
  const initial = review.authorName.trim().charAt(0).toUpperCase() || "C";
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-brand-900/10 bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <StarRating rating={review.rating} size="sm" />
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-brand-700">
          {review.source === "google" ? "Google" : "Verified"}
        </span>
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-6 text-ink-soft">
        <p>“{review.comment}”</p>
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-brand-900/10 pt-4">
        <span
          aria-hidden
          className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 text-sm font-extrabold text-brand-800"
        >
          {initial}
        </span>
        <span>
          <span className="block text-sm font-bold text-ink">
            {review.authorName}
          </span>
          <span className="block text-xs text-ink-muted">
            {formatReviewDate(review.createdAt)}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
