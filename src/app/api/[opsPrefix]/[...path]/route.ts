import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { ADMIN_API_PREFIX } from "@/lib/security/admin-path";
import { verifyOrigin, verifyCsrf } from "@/lib/security/csrf";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/security/session-core";
import {
  idSchema,
  inquiryListQuerySchema,
  inquiryUpdateSchema,
  reviewUpdateSchema,
  serviceInputSchema,
  serviceUpdateSchema,
  settingsSchema,
} from "@/lib/validation/schemas";
import { cleanText, normalizeSlug } from "@/lib/validation/sanitize";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ opsPrefix: string; path?: string[] }>;
};

function json(body: unknown, status = 200) {
  const response = NextResponse.json(body, { status });
  response.headers.set("Cache-Control", "no-store, max-age=0");
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return response;
}

function notFound() {
  // Same response shape as a route that does not exist, so probing cannot
  // distinguish a wrong prefix from a missing record.
  return json({ ok: false, error: "Not found." }, 404);
}

function firstIssue(error: { issues: Array<{ message: string }> }) {
  return error.issues[0]?.message || "Please check the submitted values.";
}

function isUniqueError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: string }).code === "P2002"
  );
}

async function guard(request: NextRequest, context: RouteContext) {
  const { opsPrefix, path } = await context.params;
  if (opsPrefix !== ADMIN_API_PREFIX) return { response: notFound() };

  const session = await verifySessionToken(
    request.cookies.get(SESSION_COOKIE)?.value,
  );
  if (!session) {
    return { response: json({ ok: false, error: "Unauthorised." }, 401) };
  }
  // Browsers normally omit Origin on same-origin GET requests. Only require it
  // for state-changing methods, where CSRF protection matters.
  if (request.method !== "GET" && !verifyOrigin(request)) {
    return { response: json({ ok: false, error: "Invalid origin." }, 403) };
  }
  if (request.method !== "GET" && !verifyCsrf(request)) {
    return { response: json({ ok: false, error: "Invalid CSRF token." }, 403) };
  }
  return { session, segments: path ?? [] };
}

async function readJson(request: NextRequest): Promise<unknown> {
  const declared = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(declared) && declared > 256 * 1024) {
    throw new Error("too_large");
  }
  // A chunked request can omit Content-Length, so enforce the limit on the
  // bytes we actually received rather than trusting the header alone.
  const text = await request.text();
  if (Buffer.byteLength(text, "utf8") > 256 * 1024) {
    throw new Error("too_large");
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("invalid_json");
  }
}

/* ------------------------------- inquiries ------------------------------- */

async function listInquiries(request: NextRequest) {
  const query = inquiryListQuerySchema.safeParse({
    status: request.nextUrl.searchParams.get("status") || undefined,
    q: request.nextUrl.searchParams.get("q") || undefined,
  });
  if (!query.success) return json({ ok: false, error: firstIssue(query.error) }, 400);

  const where: Prisma.InquiryWhereInput = {};
  if (query.data.status) where.status = query.data.status;
  if (query.data.q) {
    const q = query.data.q;
    where.OR = [
      { name: { contains: q } },
      { phone: { contains: q } },
      { postcodeOrArea: { contains: q } },
      { email: { contains: q } },
    ];
  }

  const inquiries = await prisma.inquiry.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 250,
    select: {
      id: true,
      name: true,
      phone: true,
      email: true,
      postcodeOrArea: true,
      serviceSlug: true,
      message: true,
      status: true,
      adminNotes: true,
      privacyAcceptedAt: true,
      createdAt: true,
    },
  });
  return json({ ok: true, inquiries });
}

async function updateInquiry(request: NextRequest) {
  const parsed = inquiryUpdateSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ ok: false, error: firstIssue(parsed.error) }, 400);
  const input = parsed.data;

  if (input.action === "anonymize") {
    await prisma.inquiry.update({
      where: { id: input.id },
      data: {
        name: "Anonymised customer",
        phone: "Removed",
        email: null,
        postcodeOrArea: "Removed",
        serviceSlug: null,
        message: "This inquiry was anonymised at the customer's request.",
        adminNotes: null,
      },
    });
    revalidatePath("/", "layout");
    return json({ ok: true });
  }

  if (input.action === "status") {
    const inquiry = await prisma.inquiry.update({
      where: { id: input.id },
      data: { status: input.status },
      select: { id: true, status: true },
    });
    return json({ ok: true, inquiry });
  }

  const notes = input.adminNotes
    ? cleanText(input.adminNotes, { multiline: true, maxLength: 4000 })
    : null;
  const inquiry = await prisma.inquiry.update({
    where: { id: input.id },
    data: { adminNotes: notes },
    select: { id: true, adminNotes: true },
  });
  return json({ ok: true, inquiry });
}

async function deleteInquiry(request: NextRequest) {
  const parsed = idSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ ok: false, error: firstIssue(parsed.error) }, 400);
  await prisma.inquiry.delete({ where: { id: parsed.data.id } });
  revalidatePath("/", "layout");
  return json({ ok: true });
}

/* -------------------------------- services ------------------------------- */

async function listServices() {
  const services = await prisma.service.findMany({
    orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
  });
  return json({ ok: true, services });
}

function serviceData(input: ReturnType<typeof serviceInputSchema.parse>) {
  return {
    title: cleanText(input.title, { maxLength: 160 }),
    slug: normalizeSlug(input.slug),
    category: input.category,
    shortSummary: cleanText(input.shortSummary, { maxLength: 400 }),
    description: cleanText(input.description, {
      multiline: true,
      maxLength: 20000,
    }),
    metaTitle: cleanText(input.metaTitle, { maxLength: 120 }),
    metaDescription: cleanText(input.metaDescription, { maxLength: 200 }),
    imageUrl: input.imageUrl.trim(),
    isActive: input.isActive,
    sortOrder: input.sortOrder,
  };
}

async function createService(request: NextRequest) {
  const parsed = serviceInputSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ ok: false, error: firstIssue(parsed.error) }, 400);
  const data = serviceData(parsed.data);
  if (!data.slug) return json({ ok: false, error: "Invalid slug." }, 400);
  try {
    const service = await prisma.service.create({ data });
    revalidatePath("/", "layout");
    return json({ ok: true, service }, 201);
  } catch (error) {
    if (isUniqueError(error)) {
      return json({ ok: false, error: "That slug is already in use." }, 409);
    }
    return json({ ok: false, error: "Could not create the service." }, 500);
  }
}

async function updateService(request: NextRequest) {
  const parsed = serviceUpdateSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ ok: false, error: firstIssue(parsed.error) }, 400);
  const { id, ...rest } = parsed.data;

  const data: Prisma.ServiceUpdateInput = {};
  if (rest.title !== undefined) data.title = cleanText(rest.title, { maxLength: 160 });
  if (rest.slug !== undefined) data.slug = normalizeSlug(rest.slug);
  if (rest.category !== undefined) data.category = rest.category;
  if (rest.shortSummary !== undefined)
    data.shortSummary = cleanText(rest.shortSummary, { maxLength: 400 });
  if (rest.description !== undefined)
    data.description = cleanText(rest.description, {
      multiline: true,
      maxLength: 20000,
    });
  if (rest.metaTitle !== undefined)
    data.metaTitle = cleanText(rest.metaTitle, { maxLength: 120 });
  if (rest.metaDescription !== undefined)
    data.metaDescription = cleanText(rest.metaDescription, { maxLength: 200 });
  if (rest.imageUrl !== undefined) data.imageUrl = rest.imageUrl.trim();
  if (rest.isActive !== undefined) data.isActive = rest.isActive;
  if (rest.sortOrder !== undefined) data.sortOrder = rest.sortOrder;

  try {
    const service = await prisma.service.update({ where: { id }, data });
    revalidatePath("/", "layout");
    return json({ ok: true, service });
  } catch (error) {
    if (isUniqueError(error)) {
      return json({ ok: false, error: "That slug is already in use." }, 409);
    }
    return json({ ok: false, error: "Could not update the service." }, 500);
  }
}

/* --------------------------------- reviews -------------------------------- */

async function listReviews() {
  const reviews = await prisma.review.findMany({
    orderBy: [{ isApproved: "asc" }, { createdAt: "desc" }],
  });
  return json({ ok: true, reviews });
}

async function updateReview(request: NextRequest) {
  const parsed = reviewUpdateSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ ok: false, error: firstIssue(parsed.error) }, 400);
  const review = await prisma.review.update({
    where: { id: parsed.data.id },
    data: { isApproved: parsed.data.isApproved },
    select: { id: true, isApproved: true },
  });
  revalidatePath("/", "layout");
  return json({ ok: true, review });
}

async function deleteReview(request: NextRequest) {
  const parsed = idSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ ok: false, error: firstIssue(parsed.error) }, 400);
  await prisma.review.delete({ where: { id: parsed.data.id } });
  revalidatePath("/", "layout");
  return json({ ok: true });
}

/* -------------------------------- settings -------------------------------- */

async function listSettings() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  return json({ ok: true, settings });
}

async function updateSettings(request: NextRequest) {
  const parsed = settingsSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ ok: false, error: firstIssue(parsed.error) }, 400);
  const input = parsed.data;

  const data = {
    brandName: cleanText(input.brandName, { maxLength: 120 }),
    legalName: cleanText(input.legalName, { maxLength: 160 }),
    phonePrimary: cleanText(input.phonePrimary, { maxLength: 40 }),
    phoneSecondary: input.phoneSecondary
      ? cleanText(input.phoneSecondary, { maxLength: 40 })
      : null,
    whatsappNumber: cleanText(input.whatsappNumber, { maxLength: 40 }),
    email: cleanText(input.email, { maxLength: 190 }).toLowerCase(),
    addressLine: cleanText(input.addressLine, { maxLength: 255 }),
    serviceAreasJson: input.serviceAreas.map((area) =>
      cleanText(area, { maxLength: 80 }),
    ),
  };

  const settings = await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...data },
  });
  revalidatePath("/", "layout");
  return json({ ok: true, settings });
}

/* --------------------------------- router --------------------------------- */

async function handle(request: NextRequest, context: RouteContext) {
  const result = await guard(request, context);
  if ("response" in result) return result.response;

  const route = (result.segments[0] || "").toLowerCase();
  const method = request.method;

  try {
    if (route === "inquiries") {
      if (method === "GET") return await listInquiries(request);
      if (method === "PATCH") return await updateInquiry(request);
      if (method === "DELETE") return await deleteInquiry(request);
    }
    if (route === "services") {
      if (method === "GET") return await listServices();
      if (method === "POST") return await createService(request);
      if (method === "PATCH") return await updateService(request);
    }
    if (route === "reviews") {
      if (method === "GET") return await listReviews();
      if (method === "PATCH") return await updateReview(request);
      if (method === "DELETE") return await deleteReview(request);
    }
    if (route === "settings") {
      if (method === "GET") return await listSettings();
      if (method === "PATCH") return await updateSettings(request);
    }
    return notFound();
  } catch (error) {
    if (error instanceof Error && error.message === "too_large") {
      return json({ ok: false, error: "Request is too large." }, 413);
    }
    if (error instanceof Error && error.message === "invalid_json") {
      return json({ ok: false, error: "Invalid request body." }, 400);
    }
    return json({ ok: false, error: "The request could not be completed." }, 500);
  }
}

export const GET = handle;
export const POST = handle;
export const PATCH = handle;
export const DELETE = handle;
