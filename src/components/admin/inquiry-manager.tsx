"use client";

import { useMemo, useState } from "react";
import type { InquiryStatus } from "@prisma/client";
import {
  PhoneIcon,
  TrashIcon,
  WhatsAppIcon,
  ClockIcon,
} from "@/components/ui/icons";
import { StatusBadge } from "@/components/admin/ui";

type Inquiry = {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  postcodeOrArea: string;
  serviceSlug: string | null;
  message: string;
  status: InquiryStatus;
  adminNotes: string | null;
  privacyAcceptedAt: string;
  createdAt: string;
};

const STATUS_TABS: Array<{ value: "all" | InquiryStatus; label: string }> = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "scheduled", label: "Scheduled" },
  { value: "closed", label: "Closed" },
];

function toWhatsAppNumber(phone: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = `44${digits.slice(1)}`;
  return digits;
}

function displayDate(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function InquiryManager({
  initialInquiries,
  serviceTitles,
  apiPath,
  csrfToken,
  initialFilter = "all",
}: {
  initialInquiries: Inquiry[];
  serviceTitles: Record<string, string>;
  apiPath: string;
  csrfToken: string;
  initialFilter?: "all" | InquiryStatus;
}) {
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [filter, setFilter] = useState<"all" | InquiryStatus>(initialFilter);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inquiries.filter((inquiry) => {
      if (filter !== "all" && inquiry.status !== filter) return false;
      if (!q) return true;
      return (
        inquiry.name.toLowerCase().includes(q) ||
        inquiry.phone.toLowerCase().includes(q) ||
        inquiry.postcodeOrArea.toLowerCase().includes(q)
      );
    });
  }, [inquiries, filter, query]);

  const counts = useMemo(() => {
    const base: Record<string, number> = { all: inquiries.length };
    for (const inquiry of inquiries) {
      base[inquiry.status] = (base[inquiry.status] || 0) + 1;
    }
    return base;
  }, [inquiries]);

  async function callApi(method: "PATCH" | "DELETE", body: unknown) {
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
      throw new Error(result?.error || "The change could not be saved.");
    }
    return result;
  }

  async function updateStatus(inquiry: Inquiry, status: InquiryStatus) {
    setBusyId(inquiry.id);
    setError("");
    try {
      await callApi("PATCH", { id: inquiry.id, action: "status", status });
      setInquiries((current) =>
        current.map((item) => (item.id === inquiry.id ? { ...item, status } : item)),
      );
      setNotice("Status updated.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function saveNotes(inquiry: Inquiry) {
    const value = notes[inquiry.id] ?? inquiry.adminNotes ?? "";
    setBusyId(inquiry.id);
    setError("");
    try {
      await callApi("PATCH", {
        id: inquiry.id,
        action: "notes",
        adminNotes: value,
      });
      setInquiries((current) =>
        current.map((item) =>
          item.id === inquiry.id ? { ...item, adminNotes: value } : item,
        ),
      );
      setNotice("Internal note saved.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function anonymise(inquiry: Inquiry) {
    const confirmed = window.confirm(
      "Anonymise this inquiry? Customer name, phone, email, area and message will be removed. This cannot be undone.",
    );
    if (!confirmed) return;
    setBusyId(inquiry.id);
    setError("");
    try {
      await callApi("PATCH", { id: inquiry.id, action: "anonymize" });
      setInquiries((current) =>
        current.map((item) =>
          item.id === inquiry.id
            ? {
                ...item,
                name: "Anonymised customer",
                phone: "Removed",
                email: null,
                postcodeOrArea: "Removed",
                message:
                  "This inquiry was anonymised at the customer's request.",
                adminNotes: null,
              }
            : item,
        ),
      );
      setNotice("Inquiry anonymised.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function remove(inquiry: Inquiry) {
    const confirmed = window.confirm(
      "Permanently delete this inquiry? This supports a customer erasure request and cannot be undone.",
    );
    if (!confirmed) return;
    setBusyId(inquiry.id);
    setError("");
    try {
      await callApi("DELETE", { id: inquiry.id });
      setInquiries((current) => current.filter((item) => item.id !== inquiry.id));
      setNotice("Inquiry deleted.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Delete failed.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <div className="admin-card p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setFilter(tab.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  filter === tab.value
                    ? "bg-brand-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab.label}
                <span className="ml-1.5 opacity-70">{counts[tab.value] || 0}</span>
              </button>
            ))}
          </div>
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search inquiries</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, phone or postcode…"
              className="admin-input pl-9"
            />
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="absolute left-3 top-2.5 h-4 w-4 text-slate-400"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </label>
        </div>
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

      <div className="mt-4 space-y-3">
        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 py-12 text-center">
            <p className="text-sm font-bold text-slate-700">No inquiries found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try a different status filter or search term.
            </p>
          </div>
        )}

        {filtered.map((inquiry) => {
          const isOpen = expanded === inquiry.id;
          const waNumber = toWhatsAppNumber(inquiry.phone);
          const waText = encodeURIComponent(
            `Hi ${inquiry.name}, this is Instant Services 247 following up on your electrical inquiry. When would be a good time to talk?`,
          );
          return (
            <article key={inquiry.id} className="admin-card overflow-hidden">
              <div className="flex flex-col gap-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">
                        {inquiry.name}
                      </h3>
                      <StatusBadge status={inquiry.status} />
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {serviceTitles[inquiry.serviceSlug || ""] ||
                        "General electrical inquiry"}{" "}
                      · {inquiry.postcodeOrArea}
                    </p>
                  </div>
                  <p className="inline-flex items-center gap-1 text-[0.7rem] text-slate-400">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {displayDate(inquiry.createdAt)}
                  </p>
                </div>

                <p className="whitespace-pre-line rounded-xl bg-slate-50 px-3 py-2.5 text-sm leading-6 text-slate-700">
                  {inquiry.message}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`tel:${inquiry.phone.replace(/[^\d+]/g, "")}`}
                    className="admin-btn-secondary"
                  >
                    <PhoneIcon className="h-3.5 w-3.5" />
                    {inquiry.phone}
                  </a>
                  {waNumber && (
                    <a
                      href={`https://wa.me/${waNumber}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="admin-btn-secondary text-brand-700"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  )}
                  <select
                    value={inquiry.status}
                    onChange={(event) =>
                      updateStatus(inquiry, event.target.value as InquiryStatus)
                    }
                    disabled={busyId === inquiry.id}
                    className="admin-input w-auto py-1.5 text-xs font-semibold"
                    aria-label={`Status for ${inquiry.name}`}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : inquiry.id)}
                    className="admin-btn-secondary"
                  >
                    {isOpen ? "Hide details" : "Open details"}
                  </button>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[0.7rem] text-slate-500">
                  {inquiry.email && <span>Email: {inquiry.email}</span>}
                  <span>
                    Privacy accepted {displayDate(inquiry.privacyAcceptedAt)}
                  </span>
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                  <label
                    htmlFor={`notes-${inquiry.id}`}
                    className="admin-label"
                  >
                    Internal notes (not visible to customers)
                  </label>
                  <textarea
                    id={`notes-${inquiry.id}`}
                    rows={3}
                    maxLength={4000}
                    value={notes[inquiry.id] ?? inquiry.adminNotes ?? ""}
                    onChange={(event) =>
                      setNotes((current) => ({
                        ...current,
                        [inquiry.id]: event.target.value,
                      }))
                    }
                    className="admin-input resize-y"
                    placeholder="Engineer assigned, quote sent, access details…"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => saveNotes(inquiry)}
                      disabled={busyId === inquiry.id}
                      className="admin-btn-primary"
                    >
                      {busyId === inquiry.id ? "Saving…" : "Save note"}
                    </button>
                    <button
                      type="button"
                      onClick={() => anonymise(inquiry)}
                      disabled={busyId === inquiry.id}
                      className="admin-btn-secondary"
                    >
                      Anonymise (erasure request)
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(inquiry)}
                      disabled={busyId === inquiry.id}
                      className="admin-btn-danger"
                    >
                      <TrashIcon className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
