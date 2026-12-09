import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/security/password";
import { SERVICES } from "../src/data/services";
import { REVIEWS } from "../src/data/reviews";
import { DEFAULT_SITE_SETTINGS } from "../src/config/site";

const prisma = new PrismaClient();

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Operations";

  if (!email || !password) {
    throw new Error(
      "ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env before seeding.",
    );
  }
  if (password.length < 12) {
    throw new Error("ADMIN_PASSWORD must be at least 12 characters long.");
  }

  const passwordHash = hashPassword(password);
  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: { name, passwordHash, role: "owner" },
    create: {
      email,
      name,
      passwordHash,
      role: "owner",
      failedAttempts: 0,
    },
  });
  console.log(`Admin account ready: ${admin.email}`);
}

async function seedServices() {
  for (const service of SERVICES) {
    const data = {
      title: service.title,
      category: service.category,
      shortSummary: service.shortSummary,
      description: service.description,
      metaTitle: service.metaTitle,
      metaDescription: service.metaDescription,
      imageUrl: service.imageUrl,
      isActive: service.isActive,
      sortOrder: service.sortOrder,
    };
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: data,
      create: { slug: service.slug, ...data },
    });
  }
  console.log(`Services seeded: ${SERVICES.length}`);
}

async function seedReviews() {
  const existing = await prisma.review.count();
  if (existing > 0) {
    console.log(`Reviews already present (${existing}); skipping review seed.`);
    return;
  }
  await prisma.review.createMany({
    data: REVIEWS.map((review) => ({
      authorName: review.authorName,
      rating: review.rating,
      comment: review.comment,
      source: review.source,
      isApproved: review.isApproved,
      createdAt: new Date(Date.now() - review.daysAgo * 86_400_000),
    })),
  });
  console.log(`Reviews seeded: ${REVIEWS.length}`);
}

async function seedSettings() {
  const data = {
    brandName: DEFAULT_SITE_SETTINGS.brandName,
    legalName: DEFAULT_SITE_SETTINGS.legalName,
    phonePrimary: DEFAULT_SITE_SETTINGS.phonePrimary,
    phoneSecondary: DEFAULT_SITE_SETTINGS.phoneSecondary,
    whatsappNumber: DEFAULT_SITE_SETTINGS.whatsappNumber,
    email: DEFAULT_SITE_SETTINGS.email,
    addressLine: DEFAULT_SITE_SETTINGS.addressLine,
    serviceAreasJson: DEFAULT_SITE_SETTINGS.serviceAreas,
  };
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, ...data },
  });
  console.log("Business settings seeded.");
}

async function main() {
  await seedAdmin();
  await seedServices();
  await seedReviews();
  await seedSettings();
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed failed:", error instanceof Error ? error.message : error);
    await prisma.$disconnect();
    process.exit(1);
  });
