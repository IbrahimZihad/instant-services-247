import type { PrismaClient } from "@prisma/client";
import { DEFAULT_SITE_SETTINGS } from "@/config/site";
import { REVIEWS } from "@/data/reviews";
import { SERVICES } from "@/data/services";
import { hashPassword } from "@/lib/security/password";

/**
 * Schema for the ephemeral SQLite demo database. It mirrors prisma/schema.prisma
 * so a fresh server process can create its tables at runtime, without a CLI or
 * a managed database service.
 */
const DDL = [
  `CREATE TABLE IF NOT EXISTS "admin_users" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'admin',
    "failedAttempts" INTEGER NOT NULL DEFAULT 0,
    "lockedUntil" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "admin_users_email_key" ON "admin_users"("email")`,
  `CREATE TABLE IF NOT EXISTS "services" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "shortSummary" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "metaTitle" TEXT NOT NULL,
    "metaDescription" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" DATETIME NOT NULL
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "services_slug_key" ON "services"("slug")`,
  `CREATE INDEX IF NOT EXISTS "services_category_isActive_idx" ON "services"("category", "isActive")`,
  `CREATE TABLE IF NOT EXISTS "reviews" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "authorName" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "comment" TEXT NOT NULL,
    "source" TEXT NOT NULL DEFAULT 'website',
    "isApproved" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE INDEX IF NOT EXISTS "reviews_isApproved_createdAt_idx" ON "reviews"("isApproved", "createdAt")`,
  `CREATE TABLE IF NOT EXISTS "inquiries" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "postcodeOrArea" TEXT NOT NULL,
    "serviceSlug" TEXT,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'new',
    "adminNotes" TEXT,
    "privacyAcceptedAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE INDEX IF NOT EXISTS "inquiries_status_createdAt_idx" ON "inquiries"("status", "createdAt")`,
  `CREATE INDEX IF NOT EXISTS "inquiries_createdAt_idx" ON "inquiries"("createdAt")`,
  `CREATE TABLE IF NOT EXISTS "site_settings" (
    "id" INTEGER NOT NULL PRIMARY KEY DEFAULT 1,
    "brandName" TEXT NOT NULL,
    "legalName" TEXT NOT NULL,
    "phonePrimary" TEXT NOT NULL,
    "phoneSecondary" TEXT,
    "whatsappNumber" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "addressLine" TEXT NOT NULL,
    "serviceAreasJson" JSONB NOT NULL,
    "updatedAt" DATETIME NOT NULL
  )`,
];

async function seedAdmin(db: PrismaClient) {
  if ((await db.adminUser.count()) > 0) return;

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Operations";

  if (!email || !password || password.length < 12) {
    console.warn(
      "[db] ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters) are not configured; " +
        "the operations portal is unavailable on this instance.",
    );
    return;
  }

  await db.adminUser.create({
    data: {
      email,
      name,
      passwordHash: hashPassword(password),
      role: "owner",
      failedAttempts: 0,
    },
  });
}

async function seedServices(db: PrismaClient) {
  if ((await db.service.count()) > 0) return;

  for (const service of SERVICES) {
    await db.service.create({
      data: {
        slug: service.slug,
        title: service.title,
        category: service.category,
        shortSummary: service.shortSummary,
        description: service.description,
        metaTitle: service.metaTitle,
        metaDescription: service.metaDescription,
        imageUrl: service.imageUrl,
        isActive: service.isActive,
        sortOrder: service.sortOrder,
      },
    });
  }
}

async function seedReviews(db: PrismaClient) {
  if ((await db.review.count()) > 0) return;

  for (const review of REVIEWS) {
    await db.review.create({
      data: {
        authorName: review.authorName,
        rating: review.rating,
        comment: review.comment,
        source: review.source,
        isApproved: review.isApproved,
        createdAt: new Date(Date.now() - review.daysAgo * 86_400_000),
      },
    });
  }
}

async function seedSettings(db: PrismaClient) {
  if ((await db.siteSettings.count()) > 0) return;

  await db.siteSettings.create({
    data: {
      id: 1,
      brandName: DEFAULT_SITE_SETTINGS.brandName,
      legalName: DEFAULT_SITE_SETTINGS.legalName,
      phonePrimary: DEFAULT_SITE_SETTINGS.phonePrimary,
      phoneSecondary: DEFAULT_SITE_SETTINGS.phoneSecondary,
      whatsappNumber: DEFAULT_SITE_SETTINGS.whatsappNumber,
      email: DEFAULT_SITE_SETTINGS.email,
      addressLine: DEFAULT_SITE_SETTINGS.addressLine,
      serviceAreasJson: DEFAULT_SITE_SETTINGS.serviceAreas,
    },
  });
}

/**
 * Create and seed the demo database once per server process. Safe to call on
 * every query: the caller caches the promise, and each seed step is guarded by
 * a row count. No customer data is stored anywhere else.
 */
export async function bootstrapDatabase(db: PrismaClient): Promise<void> {
  for (const statement of DDL) {
    await db.$executeRawUnsafe(statement);
  }

  await seedAdmin(db);
  await seedServices(db);
  await seedReviews(db);
  await seedSettings(db);
}
