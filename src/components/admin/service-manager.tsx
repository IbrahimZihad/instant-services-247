"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { normalizeSlug } from "@/lib/validation/sanitize";

type Service = {
  id: number;
  slug: string;
  title: string;
  category: "emergency" | "standard";
  shortSummary: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  imageUrl: string;
  isActive: boolean;
  sortOrder: number;
  updatedAt: string;
};

type FormState = {
  title: string;
  slug: string;
  category: "emergency" | "standard";
  shortSummary: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  imageUrl: string;
  isActive: boolean;
  sortOrder: number;
};

const EMPTY_FORM: FormState = {
  title: "",
  slug: "",
  category: "emergency",
  shortSummary: "",
  description: "",
  metaTitle: "",
  metaDescription: "",
  imageUrl: "/images/emergency-electrician-london.png",
  isActive: true,
  sortOrder: 0,
};

function toForm(service: Service): FormState {
  return {
    title: service.title,
    slug: service.slug,
    category: service.category,
    shortSummary: service.shortSummary,
    description: service.description,
    metaTitle: service.metaTitle,
    metaDescription: service.metaDescription,
    imageUrl: service.imageUrl,
    isActive: service.isActive,
    sortOrder: service.sortOrder,
  };
}

export function ServiceManager({
  initialServices,
  apiPath,
  csrfToken,
}: {
  initialServices: Service[];
  apiPath: string;
  csrfToken: string;
}) {
  const [services, setServices] = useState(initialServices);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services;
    return services.filter(
      (service) =>
        service.title.toLowerCase().includes(q) ||
        service.slug.toLowerCase().includes(q),
    );
  }, [services, query]);

  function startNew() {
    setEditingId("new");
    setForm(EMPTY_FORM);
    setSlugTouched(false);
    setError("");
    setNotice("");
  }

  function startEdit(service: Service) {
    setEditingId(service.id);
    setForm(toForm(service));
    setSlugTouched(true);
    setError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onTitle(value: string) {
    setForm((current) => ({
      ...current,
      title: value,
      slug: slugTouched ? current.slug : normalizeSlug(value),
    }));
  }

  async function request(method: "POST" | "PATCH", body: unknown) {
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
      | { ok?: boolean; error?: string; service?: Service }
      | null;
    if (!response.ok || !result?.ok) {
      throw new Error(result?.error || "The service could not be saved.");
    }
    return result;
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const payload = { ...form, slug: normalizeSlug(form.slug) };
      if (editingId === "new") {
        const result = await request("POST", payload);
        if (result.service) {
          setServices((current) =>
            [...current, result.service as Service].sort(
              (a, b) => a.sortOrder - b.sortOrder,
            ),
          );
        }
        setNotice("Service created.");
        setEditingId(null);
        setForm(EMPTY_FORM);
      } else if (typeof editingId === "number") {
        const result = await request("PATCH", { id: editingId, ...payload });
        if (result.service) {
          setServices((current) =>
            current
              .map((service) =>
                service.id === editingId ? (result.service as Service) : service,
              )
              .sort((a, b) => a.sortOrder - b.sortOrder),
          );
        }
        setNotice("Service updated.");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(service: Service) {
    setBusyId(service.id);
    setError("");
    setNotice("");
    try {
      const result = await request("PATCH", {
        id: service.id,
        isActive: !service.isActive,
      });
      if (result.service) {
        setServices((current) =>
          current.map((item) =>
            item.id === service.id ? (result.service as Service) : item,
          ),
        );
      }
      setNotice(
        result.service?.isActive
          ? "Service is now live on the public site."
          : "Service hidden from the public site.",
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="admin-card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
              Services ({services.length})
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Active services appear on the public site and sitemap.
            </p>
          </div>
          <button type="button" onClick={startNew} className="admin-btn-primary">
            New service
          </button>
        </div>
        <div className="border-b border-slate-200 p-4">
          <label className="relative block">
            <span className="sr-only">Search services</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title or slug…"
              className="admin-input"
            />
          </label>
        </div>
        <ul className="max-h-[42rem] divide-y divide-slate-100 overflow-y-auto">
          {filtered.map((service) => (
            <li key={service.id} className="flex gap-3 p-4">
              <span className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                <Image
                  src={service.imageUrl}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {service.title}
                    </p>
                    <p className="truncate text-[0.7rem] text-slate-400">
                      /{service.slug}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide ${
                      service.isActive
                        ? "bg-brand-50 text-brand-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {service.isActive ? "Live" : "Hidden"}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(service)}
                    className="rounded-md bg-slate-100 px-2 py-1 text-[0.7rem] font-bold text-slate-700 hover:bg-slate-200"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleActive(service)}
                    disabled={busyId === service.id}
                    className="rounded-md bg-slate-100 px-2 py-1 text-[0.7rem] font-bold text-slate-700 hover:bg-slate-200 disabled:opacity-50"
                  >
                    {service.isActive ? "Hide" : "Publish"}
                  </button>
                  <span className="text-[0.65rem] uppercase tracking-wide text-slate-400">
                    {service.category}
                  </span>
                </div>
              </div>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="p-8 text-center text-sm text-slate-500">
              No services match that search.
            </li>
          )}
        </ul>
      </section>

      <section className="admin-card p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
            {editingId === "new"
              ? "Create service"
              : typeof editingId === "number"
                ? "Edit service"
                : "Service editor"}
          </h2>
          {editingId !== null && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
              }}
              className="text-xs font-bold text-slate-500 hover:text-slate-800"
            >
              Close
            </button>
          )}
        </div>

        {(error || notice) && (
          <div
            role="status"
            className={`mt-3 rounded-lg border px-3 py-2 text-sm ${
              error
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-brand-200 bg-brand-50 text-brand-800"
            }`}
          >
            {error || notice}
          </div>
        )}

        {editingId === null ? (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-sm font-semibold text-slate-700">
              Select a service to edit
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Or create a new service with a keyword-rich slug and SEO fields.
            </p>
            <button
              type="button"
              onClick={startNew}
              className="admin-btn-primary mt-4"
            >
              New service
            </button>
          </div>
        ) : (
          <form onSubmit={save} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="admin-label" htmlFor="service-title">
                  Title
                </label>
                <input
                  id="service-title"
                  className="admin-input"
                  value={form.title}
                  onChange={(event) => onTitle(event.target.value)}
                  required
                  maxLength={160}
                />
              </div>
              <div>
                <label className="admin-label" htmlFor="service-slug">
                  Slug
                </label>
                <input
                  id="service-slug"
                  className="admin-input font-mono text-xs"
                  value={form.slug}
                  onChange={(event) => {
                    setSlugTouched(true);
                    update("slug", normalizeSlug(event.target.value));
                  }}
                  required
                  maxLength={140}
                />
              </div>
              <div>
                <label className="admin-label" htmlFor="service-category">
                  Category
                </label>
                <select
                  id="service-category"
                  className="admin-input"
                  value={form.category}
                  onChange={(event) =>
                    update(
                      "category",
                      event.target.value as "emergency" | "standard",
                    )
                  }
                >
                  <option value="emergency">Emergency</option>
                  <option value="standard">Standard</option>
                </select>
              </div>
            </div>

            <div>
              <label className="admin-label" htmlFor="service-summary">
                Short summary
              </label>
              <textarea
                id="service-summary"
                className="admin-input"
                rows={2}
                maxLength={400}
                value={form.shortSummary}
                onChange={(event) => update("shortSummary", event.target.value)}
                required
              />
              <p className="mt-1 text-right text-[0.65rem] text-slate-400">
                {form.shortSummary.length}/400
              </p>
            </div>

            <div>
              <label className="admin-label" htmlFor="service-description">
                Description (plain text, blank line between paragraphs)
              </label>
              <textarea
                id="service-description"
                className="admin-input font-mono text-xs leading-5"
                rows={9}
                maxLength={20000}
                value={form.description}
                onChange={(event) => update("description", event.target.value)}
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="admin-label" htmlFor="service-meta-title">
                  SEO title
                </label>
                <input
                  id="service-meta-title"
                  className="admin-input"
                  value={form.metaTitle}
                  onChange={(event) => update("metaTitle", event.target.value)}
                  required
                  maxLength={120}
                />
                <p
                  className={`mt-1 text-right text-[0.65rem] ${
                    form.metaTitle.length > 60
                      ? "font-semibold text-amber-600"
                      : "text-slate-400"
                  }`}
                >
                  {form.metaTitle.length}/60 recommended
                </p>
              </div>
              <div className="sm:col-span-2">
                <label className="admin-label" htmlFor="service-meta-description">
                  Meta description
                </label>
                <textarea
                  id="service-meta-description"
                  className="admin-input"
                  rows={3}
                  maxLength={200}
                  value={form.metaDescription}
                  onChange={(event) =>
                    update("metaDescription", event.target.value)
                  }
                  required
                />
                <p
                  className={`mt-1 text-right text-[0.65rem] ${
                    form.metaDescription.length >= 145 &&
                    form.metaDescription.length <= 155
                      ? "font-semibold text-brand-600"
                      : "text-slate-400"
                  }`}
                >
                  {form.metaDescription.length} characters (target 145–155)
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1fr_7rem]">
              <div>
                <label className="admin-label" htmlFor="service-image">
                  Image path
                </label>
                <input
                  id="service-image"
                  className="admin-input font-mono text-xs"
                  value={form.imageUrl}
                  onChange={(event) => update("imageUrl", event.target.value)}
                  required
                  maxLength={255}
                />
              </div>
              <div>
                <label className="admin-label" htmlFor="service-order">
                  Sort order
                </label>
                <input
                  id="service-order"
                  type="number"
                  min={0}
                  max={999}
                  className="admin-input"
                  value={form.sortOrder}
                  onChange={(event) =>
                    update("sortOrder", Number(event.target.value))
                  }
                />
              </div>
            </div>

            {form.imageUrl.startsWith("/") && (
              <div className="relative h-40 overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src={form.imageUrl}
                  alt="Service image preview"
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>
            )}

            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(event) => update("isActive", event.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
              />
              Active on the public site
            </label>

            <div className="flex gap-2 border-t border-slate-200 pt-4">
              <button
                type="submit"
                disabled={saving}
                className="admin-btn-primary"
              >
                {saving
                  ? "Saving…"
                  : editingId === "new"
                    ? "Create service"
                    : "Save changes"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_FORM);
                }}
                className="admin-btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
