import { timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
import { CSRF_COOKIE } from "./session-core";

/** Constant-time string comparison that tolerates different lengths. */
export function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a, "utf8");
  const right = Buffer.from(b, "utf8");
  if (left.length !== right.length) {
    // Still perform a comparison to avoid an early-return timing signal.
    timingSafeEqual(left, left);
    return false;
  }
  return timingSafeEqual(left, right);
}

/**
 * Double-submit CSRF check: the value in the `x-csrf-token` header must match
 * the HttpOnly `is247_csrf` cookie issued when the admin session started.
 */
export function verifyCsrf(request: NextRequest): boolean {
  const header = request.headers.get("x-csrf-token") || "";
  const cookie = request.cookies.get(CSRF_COOKIE)?.value || "";
  if (!header || !cookie || header.length > 256 || cookie.length > 256) {
    return false;
  }
  return safeEqual(header, cookie);
}

/**
 * Reject cross-site state changes. Browser fetch requests always include
 * Origin; requests without one are treated as untrusted.
 */
export function verifyOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("host");
  let originHost: string;
  try {
    const url = new URL(origin);
    originHost = url.host;
    const isLocal =
      url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (url.protocol !== "https:" && !isLocal) return false;
  } catch {
    return false;
  }

  const allowed = new Set<string>();
  if (host) allowed.add(host.toLowerCase());
  try {
    allowed.add(new URL(process.env.NEXT_PUBLIC_SITE_URL || "").host.toLowerCase());
  } catch {
    /* configured URL is optional for this check */
  }
  return allowed.has(originHost.toLowerCase());
}
