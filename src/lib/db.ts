import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    // Keep builds and the marketing site quiet when MySQL is unreachable.
    // Set PRISMA_LOG=1 locally when you need Prisma's statement-level errors.
    log: process.env.PRISMA_LOG === "1" ? ["warn", "error"] : [],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/**
 * Keep the marketing site online if MySQL is briefly unavailable. We log only a
 * non-identifying message — never query parameters or customer data.
 */
export async function safeQuery<T>(
  operation: () => Promise<T>,
  fallback: T,
  label = "query",
): Promise<T> {
  try {
    return await operation();
  } catch {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[database] ${label} unavailable; using fallback data.`);
    }
    return fallback;
  }
}
