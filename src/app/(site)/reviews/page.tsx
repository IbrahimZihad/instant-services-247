import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import {
  getActiveServices,
  getApprovedReviews,
  getReviewStats,
  getSiteSettings,
  reviewsWord,
} from "@/lib/content";
import { createFormToken } from "@/lib/security/form-token";
import { ReviewForm } from "@/components/forms/review-form";
import { ReviewCard } from "@/components/site/review-card";
import { StarRating } from "@/components/ui/star-rating";
import { JsonLd } from "@/components/ui/json-ld";
import {
  breadcrumbSchema,
  localBusinessSchema,
} from "@/lib/structured-data";
import { SITE } from "@/config/site";
import {
  ExternalIcon,
  ShieldIcon,
  StarIcon,
} from "@/components/ui/icons";

const TITLE = "Customer Reviews | Instant Services 247 London";
const DESCRIPTION =
  "Read genuine reviews from London customers who used Instant Services 247 for emergency repairs, installations and EICR certificates. Leave your own review.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/reviews",
});

export default async function ReviewsPage() {
  const [reviews, stats, settings, services, formToken] = await Promise.all([
    getApprovedReviews(60),
    getReviewStats(),
    getSiteSettings(),
    getActiveServices(),
    Promise.resolve(createFormToken()),
  ]);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />
      <JsonLd data={localBusinessSchema(settings, services, stats, reviews.slice(0, 10))} />

      <section className="bg-hero border-b border-brand-900/10">
        <div className="container-shell py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-muted">
            <Link href="/" className="hover:text-brand-700">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-brand-700">Reviews</span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="eyebrow">Customer satisfaction</span>
              <h1 className="display-1 mt-4">
                Reviews from <span className="text-brand-700">London customers</span>
              </h1>
              <p className="lede mt-4 max-w-xl">
                Real feedback from homeowners, landlords and businesses who called
                us for emergency electrical repairs, installations and safety
                certificates.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <StarRating rating={stats.average} size="lg" showValue />
                <span className="text-sm font-semibold text-ink-muted">
                  {stats.average.toFixed(1)} out of 5 from {stats.count}{" "}
                  {reviewsWord(stats.count)}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={SITE.social.googleReviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  View Google reviews
                  <ExternalIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE.social.googleWriteReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Leave a Google review
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-brand-900/10 bg-white p-6 text-center shadow-card">
              <p className="text-5xl font-extrabold text-brand-800">
                {stats.average.toFixed(1)}
              </p>
              <div className="mt-2 flex justify-center">
                <StarRating rating={stats.average} size="lg" />
              </div>
              <p className="mt-2 text-sm font-semibold text-ink-muted">
                Based on {stats.count} approved {reviewsWord(stats.count)}
              </p>
              <div className="mt-4 flex items-start gap-2 rounded-xl bg-brand-50 p-3 text-left text-xs leading-5 text-brand-900">
                <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  Reviews are moderated. Only a first name and surname initial are
                  published, never contact details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="flex items-center gap-2">
              <StarIcon className="h-5 w-5 text-signal" />
              <h2 className="text-2xl font-extrabold">All customer reviews</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
            {reviews.length === 0 && (
              <p className="mt-5 rounded-2xl border border-brand-900/10 bg-white p-6 text-sm text-ink-muted">
                No reviews have been published yet. Please check back soon or
                leave the first review.
              </p>
            )}

            <div className="mt-8 rounded-3xl border border-brand-900/10 bg-white p-6 shadow-card">
              <h3 className="text-lg font-extrabold">
                Had work done by Instant Services 247?
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                We would love to hear how we did. Your review helps other London
                customers choose an electrician with confidence.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={SITE.social.googleWriteReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Review us on Google
                  <ExternalIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE.social.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Find us on Google Maps
                </a>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <ReviewForm formToken={formToken} />
            <p className="mt-3 px-2 text-center text-[0.7rem] leading-5 text-ink-muted">
              Reviews are checked for spam and abusive content. We may remove
              reviews that contain personal data about third parties or are not
              related to work we carried out.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
