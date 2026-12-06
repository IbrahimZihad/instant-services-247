import Link from "next/link";
import {
  getApprovedReviews,
  getReviewStats,
  reviewsWord,
} from "@/lib/content";
import { SITE } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";
import { ReviewCard } from "@/components/site/review-card";
import { ArrowRightIcon, ExternalIcon } from "@/components/ui/icons";

export async function ReviewsSection({
  limit = 3,
  showHeading = true,
}: {
  limit?: number;
  showHeading?: boolean;
}) {
  const [reviews, stats] = await Promise.all([
    getApprovedReviews(limit),
    getReviewStats(),
  ]);

  return (
    <section className="section" id="reviews">
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          {showHeading ? (
            <SectionHeading
              eyebrow="Customer satisfaction"
              title="Trusted by London homes and businesses"
              description="Genuine feedback from customers who called us for emergency repairs, installations and certification."
            />
          ) : (
            <div />
          )}

          <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-brand-900/10 bg-white px-5 py-4 shadow-card">
            <span className="text-4xl font-extrabold text-brand-800">
              {stats.average.toFixed(1)}
            </span>
            <span>
              <StarRating rating={stats.average} size="sm" />
              <span className="mt-1 block text-xs font-semibold text-ink-muted">
                {stats.count} {reviewsWord(stats.count)} on Google
              </span>
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Link href="/reviews" className="btn-outline">
            Read all reviews
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <a
            href={SITE.social.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800"
          >
            View us on Google
            <ExternalIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
