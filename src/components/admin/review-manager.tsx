"use client";

import { useMemo, useState } from "react";
import { StarRating } from "@/components/ui/star-rating";
import { TrashIcon } from "@/components/ui/icons";

type Review = {
  id: number;
  authorName: string;
  rating: number;
  comment: string;
  source: string;
  isApproved: boolean;
  createdAt: string;
};

type Tab = "pending" | "approved" | "all";

export function ReviewManager({
  initialReviews,
  apiPath,
  csrfToken,
}: {
  initialReviews: Review[];
  apiPath: string;
  csrfToken: string;
}) {
  const [reviews, setReviews] = useState(initialReviews);
  const [tab, setTab] = useState<Tab>("pending");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const counts = useMemo(
    () => ({
      pending: reviews.filter((review) => !review.isApproved).length,
      approved: reviews.filter((review) => review.isApproved).length,
      all: reviews.length,
    }),
    [reviews],
  );

  const filtered = useMemo(
    () =>
      reviews.filter((review) => {
        if (tab === "pending") return !review.isApproved;
        if (tab === "approved") return review.isApproved;
        return true;
      }),
    [reviews, tab],
  );

  async function request(method: "PATCH" | "DELETE", body: unknown) {
    const response = await fetch(apiPath, {
      method,
      headers: {
        "content-type": "application/json",
        "x-csrf-token": csrfToken,
      },
      body: JSON.stringify(body),
      credentials: "same-origin",
    });
    const result = (await response.json().catch(() => null)) as
      | { ok?: boolean; error?: string }
      | null;
    if (!response.ok || !result?.ok) {
      throw new Error(result?.error || "The review could not be updated.");
    }
  }

  async function moderate(review: Review, isApproved: boolean) {
    setBusyId(review.id);
    setError("");
    setNotice("");
    try {
      await request("PATCH", { id: review.id, isApproved });
      setReviews((current) =>
        current.map((item) =>
          item.id === review.id ? { ...item, isApproved } : item,
        ),
      );
      setNotice(
        isApproved
          ? "Review approved and published. Only the display name is shown."
          : "Review unpublished and hidden from the public site.",
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function remove(review: Review) {
    const confirmed = window.confirm(
      "Delete this review permanently? Use this for spam, abusive content or a customer erasure request.",
    );
    if (!confirmed) return;
    setBusyId(review.id);
    setError("");
    setNotice("");
    try {
      await request("DELETE", { id: review.id });
      setReviews((current) => current.filter((item) => item.id !== review.id));
      setNotice("Review deleted.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Delete failed.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <div className="admin-card flex flex-wrap items-center gap-1.5 p-4">
        {(
          [
            ["pending", "Pending"],
            ["approved", "Approved"],
            ["all", "All"],
          ] as Array<[Tab, string]>
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setTab(value)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              tab === value
                ? "bg-brand-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {label}
            <span className="ml-1.5 opacity-70">{counts[value]}</span>
          </button>
        ))}
      </div>

      {(error || notice) && (
        <div
          role="status"
          className={`mt-3 rounded-xl border px-4 py-3 text-sm ${
            error
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-brand-200 bg-brand-50 text-brand-800"
          }`}
        >
          {error || notice}
        </div>
      )}

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 py-12 text-center lg:col-span-2">
            <p className="text-sm font-bold text-slate-700">
              {tab === "pending" ? "No reviews awaiting moderation" : "No reviews here"}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              New website submissions arrive with a pending status.
            </p>
          </div>
        )}

        {filtered.map((review) => (
          <article key={review.id} className="admin-card flex flex-col p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-slate-900">
                    {review.authorName}
                  </p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide ${
                      review.isApproved
                        ? "bg-brand-50 text-brand-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {review.isApproved ? "Published" : "Pending"}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-slate-500">
                    {review.source}
                  </span>
                </div>
                <p className="mt-1 text-[0.7rem] text-slate-400">
                  {new Intl.DateTimeFormat("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }).format(new Date(review.createdAt))}
                </p>
              </div>
              <StarRating rating={review.rating} size="sm" />
            </div>

            <p className="mt-3 flex-1 whitespace-pre-line rounded-xl bg-slate-50 px-3 py-2.5 text-sm leading-6 text-slate-700">
              {review.comment}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {review.isApproved ? (
                <button
                  type="button"
                  onClick={() => moderate(review, false)}
                  disabled={busyId === review.id}
                  className="admin-btn-secondary"
                >
                  Unpublish
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => moderate(review, true)}
                  disabled={busyId === review.id}
                  className="admin-btn-primary"
                >
                  Approve
                </button>
              )}
              <button
                type="button"
                onClick={() => remove(review)}
                disabled={busyId === review.id}
                className="admin-btn-danger"
              >
                <TrashIcon className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
