import { NextResponse, type NextRequest } from "next/server";
import { randomBytes } from "node:crypto";
import { prisma } from "@/lib/db";
import { inquirySchema } from "@/lib/validation/schemas";
import { cleanText } from "@/lib/validation/sanitize";
import { hashIp, verifyFormToken } from "@/lib/security/form-token";
import { consume } from "@/lib/security/rate-limit";
import { getClientIp } from "@/lib/security/request";
import { verifyOrigin } from "@/lib/security/csrf";
import { verifyTurnstile } from "@/lib/security/turnstile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function reference(): string {
  return `IS-${Date.now().toString(36).toUpperCase()}-${randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;
}

function noStore(body: unknown, init?: number | ResponseInit) {
  const response =
    typeof init === "number"
      ? NextResponse.json(body, { status: init })
      : NextResponse.json(body, init);
  response.headers.set("Cache-Control", "no-store, max-age=0");
  return response;
}

export async function POST(request: NextRequest) {
  if (!verifyOrigin(request)) {
    return noStore({ ok: false, error: "Invalid request origin." }, 403);
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return noStore({ ok: false, error: "Unsupported content type." }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return noStore({ ok: false, error: "Request is too large." }, 413);
  }

  const ipHash = hashIp(getClientIp(request));
  const limit = consume(`inquiry:${ipHash}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!limit.ok) {
    return noStore(
      {
        ok: false,
        error: "Too many requests. Please call us instead — we can help now.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (Buffer.byteLength(text, "utf8") > MAX_BODY_BYTES) {
      return noStore({ ok: false, error: "Request is too large." }, 413);
    }
    raw = JSON.parse(text);
  } catch {
    return noStore({ ok: false, error: "Invalid request body." }, 400);
  }

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    return noStore(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Please check the form and try again.",
      },
      400,
    );
  }
  const input = parsed.data;

  // Honeypot: pretend success so automated bots do not learn the trap.
  if (input.companyWebsite && input.companyWebsite.trim().length > 0) {
    return noStore({ ok: true, reference: reference() }, 201);
  }

  const token = verifyFormToken(input.formToken, { minMs: 3000 });
  if (!token.ok) {
    return noStore(
      {
        ok: false,
        error:
          token.reason === "expired"
            ? "This form has expired. Please refresh the page and try again."
            : "Please take a moment to complete the form and try again.",
      },
      400,
    );
  }

  const turnstile = await verifyTurnstile(input.turnstileToken);
  if (!turnstile.ok) {
    return noStore(
      { ok: false, error: "Please complete the verification check." },
      400,
    );
  }

  const name = cleanText(input.name, { maxLength: 100 });
  const phone = cleanText(input.phone, { maxLength: 25 });
  const email = input.email
    ? cleanText(input.email, { maxLength: 190 }).toLowerCase()
    : null;
  const area = cleanText(input.postcodeOrArea, { maxLength: 80 });
  const message = cleanText(input.message, {
    multiline: true,
    maxLength: 2000,
  });

  if (!name || !phone || !area || message.length < 10) {
    return noStore(
      { ok: false, error: "Please complete the required fields." },
      400,
    );
  }

  try {
    await prisma.inquiry.create({
      data: {
        name,
        phone,
        email,
        postcodeOrArea: area,
        serviceSlug: input.serviceSlug ?? null,
        message,
        privacyAcceptedAt: new Date(),
        status: "new",
      },
    });
  } catch {
    // No customer data or database error details are logged.
    return noStore(
      {
        ok: false,
        error:
          "Our inquiry system is temporarily unavailable. Please call us and we will help immediately.",
      },
      503,
    );
  }

  return noStore({ ok: true, reference: reference() }, 201);
}

export async function GET() {
  return noStore({ ok: false, error: "Not found." }, 404);
}
