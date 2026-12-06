"use client";

import { useState } from "react";

type Settings = {
  brandName: string;
  legalName: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  email: string;
  addressLine: string;
  serviceAreas: string[];
};

export function SettingsManager({
  initialSettings,
  apiPath,
  csrfToken,
}: {
  initialSettings: Settings;
  apiPath: string;
  csrfToken: string;
}) {
  const [form, setForm] = useState({
    ...initialSettings,
    serviceAreasText: initialSettings.serviceAreas.join("\n"),
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const serviceAreas = form.serviceAreasText
        .split(/[\n,]/)
        .map((area) => area.trim())
        .filter(Boolean);
      const payload = {
        brandName: form.brandName,
        legalName: form.legalName,
        phonePrimary: form.phonePrimary,
        phoneSecondary: form.phoneSecondary,
        whatsappNumber: form.whatsappNumber,
        email: form.email,
        addressLine: form.addressLine,
        serviceAreas,
      };
      const response = await fetch(apiPath, {
        method: "PATCH",
        headers: {
          "content-type": "application/json",
          "x-csrf-token": csrfToken,
        },
        body: JSON.stringify(payload),
        credentials: "same-origin",
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || "Settings could not be saved.");
      }
      setNotice(
        "Business settings saved. Header, footer, contact page and structured data now use these details.",
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
      <section className="admin-card p-4 sm:p-6">
        <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
          Business identity &amp; NAP
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          These values are merged with the defaults in{" "}
          <code>src/config/site.ts</code> and used everywhere on the public
          site.
        </p>

        {(error || notice) && (
          <div
            role="status"
            className={`mt-4 rounded-lg border px-3 py-2 text-sm ${
              error
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-brand-200 bg-brand-50 text-brand-800"
            }`}
          >
            {error || notice}
          </div>
        )}

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="admin-label" htmlFor="settings-brand">
              Brand name
            </label>
            <input
              id="settings-brand"
              className="admin-input"
              value={form.brandName}
              onChange={(event) => update("brandName", event.target.value)}
              required
              maxLength={120}
            />
          </div>
          <div>
            <label className="admin-label" htmlFor="settings-legal">
              Legal entity
            </label>
            <input
              id="settings-legal"
              className="admin-input"
              value={form.legalName}
              onChange={(event) => update("legalName", event.target.value)}
              required
              maxLength={160}
            />
          </div>
          <div>
            <label className="admin-label" htmlFor="settings-phone-primary">
              Primary phone
            </label>
            <input
              id="settings-phone-primary"
              className="admin-input"
              value={form.phonePrimary}
              onChange={(event) => update("phonePrimary", event.target.value)}
              required
              maxLength={40}
            />
          </div>
          <div>
            <label className="admin-label" htmlFor="settings-phone-secondary">
              Secondary phone
            </label>
            <input
              id="settings-phone-secondary"
              className="admin-input"
              value={form.phoneSecondary}
              onChange={(event) => update("phoneSecondary", event.target.value)}
              maxLength={40}
            />
          </div>
          <div>
            <label className="admin-label" htmlFor="settings-whatsapp">
              WhatsApp number (international digits)
            </label>
            <input
              id="settings-whatsapp"
              className="admin-input"
              value={form.whatsappNumber}
              onChange={(event) => update("whatsappNumber", event.target.value)}
              required
              maxLength={40}
              placeholder="447537858862"
            />
          </div>
          <div>
            <label className="admin-label" htmlFor="settings-email">
              Contact email
            </label>
            <input
              id="settings-email"
              type="email"
              className="admin-input"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              required
              maxLength={190}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="admin-label" htmlFor="settings-address">
              Address (one line)
            </label>
            <input
              id="settings-address"
              className="admin-input"
              value={form.addressLine}
              onChange={(event) => update("addressLine", event.target.value)}
              required
              maxLength={255}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="admin-label" htmlFor="settings-areas">
              Service areas (one per line or comma separated)
            </label>
            <textarea
              id="settings-areas"
              className="admin-input"
              rows={5}
              value={form.serviceAreasText}
              onChange={(event) =>
                update("serviceAreasText", event.target.value)
              }
              required
            />
          </div>
        </div>

        <button type="submit" disabled={saving} className="admin-btn-primary mt-5">
          {saving ? "Saving…" : "Save business settings"}
        </button>
      </section>

      <aside className="space-y-4">
        <div className="admin-card p-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
            Why this matters
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
            <li>• Keeps your name, address and phone (NAP) identical for SEO.</li>
            <li>• Updates the header, footer, contact page and JSON-LD schema.</li>
            <li>• Prevents old domains or personal email addresses appearing.</li>
            <li>• Service areas feed the LocalBusiness structured data.</li>
          </ul>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-800">
          <p className="font-bold">UK GDPR reminder</p>
          <p className="mt-1">
            Use a monitored role-based email address. Avoid personal Gmail or
            other free-mail addresses for customer data.
          </p>
        </div>
      </aside>
    </form>
  );
}
