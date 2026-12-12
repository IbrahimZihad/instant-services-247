import { cache } from "react";
import { prisma } from "@/lib/db";
import { toServiceCategory } from "@/lib/types";
import { SERVICES, type ServiceSeed } from "@/data/services";
import { APPROVED_REVIEWS, type ReviewSeed } from "@/data/reviews";
import {
  DEFAULT_SITE_SETTINGS,
  displayAddress,
  type SiteSettingsData,
} from "@/config/site";

export type PublicService = {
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
  updatedAt: Date;
};

export type PublicReview = {
  id: number;
  authorName: string;
  rating: number;
  comment: string;
  source: string;
  createdAt: Date;
};

async function attempt<T>(
  operation: () => Promise<T>,
): Promise<{ ok: true; data: T } | { ok: false }> {
  try {
    return { ok: true, data: await operation() };
  } catch {
    return { ok: false };
  }
}

function seedToPublic(service: ServiceSeed, index: number): PublicService {
  return {
    id: index + 1,
    ...service,
    updatedAt: new Date(0),
  };
}

const FALLBACK_SERVICES: PublicService[] = SERVICES.map(seedToPublic);

function seedReviewToPublic(review: ReviewSeed, index: number): PublicReview {
  return {
    id: index + 1,
    authorName: review.authorName,
    rating: review.rating,
    comment: review.comment,
    source: review.source,
    createdAt: new Date(Date.now() - review.daysAgo * 86_400_000),
  };
}

const FALLBACK_REVIEWS: PublicReview[] = APPROVED_REVIEWS.map(
  seedReviewToPublic,
);

export const getActiveServices = cache(async (): Promise<PublicService[]> => {
  const result = await attempt(() =>
    prisma.service.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    }),
  );
  if (!result.ok) return FALLBACK_SERVICES;
  return result.data.map((service) => ({
    ...service,
    category: toServiceCategory(service.category),
  }));
});

export const getServiceBySlug = cache(
  async (slug: string): Promise<PublicService | null> => {
    const result = await attempt(() =>
      prisma.service.findFirst({ where: { slug, isActive: true } }),
    );
    // Only use static data when MySQL is unreachable. If the database answered
    // and this service is hidden or deleted, the page must 404 rather than
    // resurrect content an operator deliberately took offline.
    if (result.ok) {
      return result.data
        ? { ...result.data, category: toServiceCategory(result.data.category) }
        : null;
    }
    return FALLBACK_SERVICES.find((service) => service.slug === slug) ?? null;
  },
);

export async function getAllServicesForAdmin(): Promise<{
  services: PublicService[];
  dbAvailable: boolean;
}> {
  const result = await attempt(() =>
    prisma.service.findMany({
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    }),
  );
  return result.ok
    ? {
        services: result.data.map((service) => ({
          ...service,
          category: toServiceCategory(service.category),
        })),
        dbAvailable: true,
      }
    : { services: [], dbAvailable: false };
}

export const getApprovedReviews = cache(
  async (limit = 50): Promise<PublicReview[]> => {
    const result = await attempt(() =>
      prisma.review.findMany({
        where: { isApproved: true },
        orderBy: { createdAt: "desc" },
        take: limit,
        select: {
          id: true,
          authorName: true,
          rating: true,
          comment: true,
          source: true,
          createdAt: true,
        },
      }),
    );
    if (!result.ok) return FALLBACK_REVIEWS.slice(0, limit);
    return result.data;
  },
);

export const getReviewStats = cache(
  async (): Promise<{ average: number; count: number }> => {
    const result = await attempt(() =>
      prisma.review.aggregate({
        where: { isApproved: true },
        _avg: { rating: true },
        _count: { _all: true },
      }),
    );
    if (!result.ok) {
      const count = FALLBACK_REVIEWS.length;
      const average =
        count === 0
          ? 0
          : FALLBACK_REVIEWS.reduce((sum, review) => sum + review.rating, 0) /
            count;
      return { average: Number(average.toFixed(1)), count };
    }
    return {
      average: Number((result.data._avg.rating ?? 0).toFixed(1)),
      count: result.data._count._all,
    };
  },
);

export async function getAllReviewsForAdmin() {
  const result = await attempt(() =>
    prisma.review.findMany({ orderBy: [{ isApproved: "asc" }, { createdAt: "desc" }] }),
  );
  return result;
}

export const getSiteSettings = cache(async (): Promise<SiteSettingsData> => {
  const result = await attempt(() =>
    prisma.siteSettings.findUnique({ where: { id: 1 } }),
  );
  if (!result.ok || !result.data) return DEFAULT_SITE_SETTINGS;
  const row = result.data;
  let areas = DEFAULT_SITE_SETTINGS.serviceAreas;
  if (Array.isArray(row.serviceAreasJson)) {
    const parsed = row.serviceAreasJson.filter(
      (item): item is string => typeof item === "string" && item.length > 0,
    );
    if (parsed.length > 0) areas = parsed;
  }
  return {
    brandName: row.brandName || DEFAULT_SITE_SETTINGS.brandName,
    legalName: row.legalName || DEFAULT_SITE_SETTINGS.legalName,
    phonePrimary: row.phonePrimary || DEFAULT_SITE_SETTINGS.phonePrimary,
    phoneSecondary:
      row.phoneSecondary || DEFAULT_SITE_SETTINGS.phoneSecondary,
    whatsappNumber: row.whatsappNumber || DEFAULT_SITE_SETTINGS.whatsappNumber,
    email: row.email || DEFAULT_SITE_SETTINGS.email,
    addressLine: row.addressLine || DEFAULT_SITE_SETTINGS.addressLine,
    serviceAreas: areas,
  };
});

export function serviceFeatures(slug: string): string[] {
  return (
    SERVICES.find((service) => service.slug === slug)?.features ?? [
      "Qualified, experienced electricians",
      "Transparent pricing before work starts",
      "Testing and certification where required",
      "24/7 emergency cover across London",
    ]
  );
}

export function formatAddress(settings: SiteSettingsData): string {
  return displayAddress(settings);
}

export function reviewsWord(count: number): string {
  return count === 1 ? "review" : "reviews";
}
