import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { reviewSchema } from "@/lib/validation/schemas";
import { cleanText, toDisplayName } from "@/lib/validation/sanitize";
import { hashIp, verifyFormToken } from "@/lib/security/form-token";
import { consume } from "@/lib/security/rate-limit";
import { getClientIp } from "@/lib/security/request";
import { verifyOrigin } from "@/lib/security/csrf";
import { verifyTurnstile } from "@/lib/security/turnstile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 12 * 1024;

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

  if (Number(request.headers.get("content-length") || 0) > MAX_BODY_BYTES) {
    return noStore({ ok: false, error: "Request is too large." }, 413);
  }

  const ipHash = hashIp(getClientIp(request));
  const limit = consume(`review:${ipHash}`, 3, 60 * 60 * 1000);
  if (!limit.ok) {
    return noStore(
      { ok: false, error: "Too many review submissions. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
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

  const parsed = reviewSchema.safeParse(raw);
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

  if (input.companyWebsite && input.companyWebsite.trim().length > 0) {
    return noStore({ ok: true }, 201);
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

  const displayName = toDisplayName(input.authorName);
  const comment = cleanText(input.comment, {
    multiline: true,
    maxLength: 1200,
  });
  if (comment.length < 15) {
    return noStore(
      { ok: false, error: "Please write a little more detail." },
      400,
    );
  }

  try {
    await prisma.review.create({
      data: {
        authorName: displayName,
        rating: input.rating,
        comment,
        source: "website",
        isApproved: false,
      },
    });
  } catch {
    return noStore(
      {
        ok: false,
        error: "We could not save your review right now. Please try again later.",
      },
      503,
    );
  }

  return noStore({ ok: true }, 201);
}

export async function GET() {
  return noStore({ ok: false, error: "Not found." }, 404);
}
