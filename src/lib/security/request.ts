import type { NextRequest } from "next/server";

/**
 * Determine the caller's IP without trusting spoofable headers by default.
 * Set TRUST_PROXY=true only when the app sits behind a proxy that overwrites
 * X-Forwarded-For (Vercel, Cloudflare, nginx).
 */
export function getClientIpFromHeaders(headers: Headers): string {
  const trustProxy =
    process.env.TRUST_PROXY === "true" || process.env.VERCEL === "1";
  if (trustProxy) {
    const forwarded = headers.get("x-forwarded-for");
    if (forwarded) {
      const first = forwarded.split(",")[0]?.trim();
      if (first) return first;
    }
    const realIp = headers.get("x-real-ip");
    if (realIp) return realIp.trim();
  }
  return "unknown";
}

export function getClientIp(request: NextRequest): string {
  return getClientIpFromHeaders(request.headers);
}

export function isJsonRequest(request: NextRequest): boolean {
  const contentType = request.headers.get("content-type") || "";
  return contentType.toLowerCase().includes("application/json");
}

export function contentLengthWithin(request: NextRequest, maxBytes: number) {
  const header = request.headers.get("content-length");
  if (!header) return true;
  const length = Number(header);
  return Number.isFinite(length) && length <= maxBytes;
}
