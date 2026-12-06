/** Hidden admin entry points. Never import these into public navigation. */

export function normalizeAdminPath(input: string | undefined, fallback: string) {
  const raw = (input || fallback).trim();
  const withLeading = raw.startsWith("/") ? raw : `/${raw}`;
  const withoutTrailing =
    withLeading.length > 1 ? withLeading.replace(/\/+$/, "") : withLeading;
  return withoutTrailing || fallback;
}

export const ADMIN_LOGIN_PATH = normalizeAdminPath(
  process.env.ADMIN_LOGIN_PATH,
  "/ops-portal/login",
);

export const ADMIN_DASHBOARD_PATH = "/ops-portal";

export const ADMIN_API_PREFIX = (
  process.env.ADMIN_API_PREFIX || "x9-ops"
)
  .toLowerCase()
  .replace(/[^a-z0-9-]/g, "")
  .slice(0, 40) || "x9-ops";

export function adminApiPath(...segments: string[]): string {
  return ["/api", ADMIN_API_PREFIX, ...segments]
    .join("/")
    .replace(/\/{2,}/g, "/");
}

/** Only allow internal, absolute paths as post-login destinations. */
export function safeNextPath(value: unknown): string {
  if (typeof value !== "string") return ADMIN_DASHBOARD_PATH;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return ADMIN_DASHBOARD_PATH;
  }
  return value.startsWith(ADMIN_DASHBOARD_PATH)
    ? value
    : ADMIN_DASHBOARD_PATH;
}
