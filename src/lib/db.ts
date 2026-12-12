import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { bootstrapDatabase } from "@/lib/db-bootstrap";

/**
 * Ephemeral demo database.
 *
 * Each server process gets a throw-away SQLite file in the operating system's
 * temp directory. It is created and seeded on first use, so the site works on
 * free hosting with no database service, account or payment method. Data is
 * intentionally not durable: inquiries, reviews and admin edits reset whenever
 * the process restarts.
 *
 * Set IS247_PERSISTENT_DB=true to use the DATABASE_URL from .env instead (for
 * example when running locally and you want changes to survive a restart).
 */
function configureDatabaseUrl() {
  if (process.env.IS247_PERSISTENT_DB === "true") return;

  // Next.js can load this module more than once per process (separate route
  // bundles). Reuse the first URL so every bundle talks to the same database.
  const existing = process.env.IS247_EPHEMERAL_DB_URL;
  if (existing) {
    process.env.DATABASE_URL = existing;
    return;
  }

  const directory = path.join(os.tmpdir(), "instant-services-247");
  fs.mkdirSync(directory, { recursive: true });

  // Remove stale databases left by earlier processes (not the current one).
  try {
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    for (const entry of fs.readdirSync(directory)) {
      if (!/^demo-.*\.db(-journal)?$/.test(entry)) continue;
      const file = path.join(directory, entry);
      if (fs.statSync(file).mtimeMs < cutoff) fs.rmSync(file, { force: true });
    }
  } catch {
    // Cleanup is best effort; never block startup.
  }

  const file = path.join(
    directory,
    `demo-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.db`,
  );
  const url = `file:${file.replace(/\\/g, "/")}`;
  process.env.IS247_EPHEMERAL_DB_URL = url;
  process.env.DATABASE_URL = url;
}

configureDatabaseUrl();

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  bootstrap?: Promise<void>;
};

const base =
  globalForPrisma.prisma ??
  new PrismaClient({
    // Keep builds and the marketing site quiet when the demo database has not
    // been prepared yet. Set PRISMA_LOG=1 locally for statement-level errors.
    log: process.env.PRISMA_LOG === "1" ? ["warn", "error"] : [],
  });

// Cache the client for the whole process. In production this also prevents
// separate route bundles from opening different ephemeral database files.
globalForPrisma.prisma = base;

function ensureDatabase(): Promise<void> {
  if (!globalForPrisma.bootstrap) {
    globalForPrisma.bootstrap = bootstrapDatabase(base).catch((error) => {
      // Allow a later request to retry after a transient failure.
      globalForPrisma.bootstrap = undefined;
      throw error;
    });
  }
  return globalForPrisma.bootstrap;
}

/**
 * Every query waits for the schema and seed data on first use. The promise is
 * cached per process, so the DDL runs exactly once.
 */
export const prisma = base.$extends({
  query: {
    async $allOperations({ args, query }) {
      await ensureDatabase();
      return query(args);
    },
  },
});

/**
 * Keep the marketing site online if the database is briefly unavailable. We log
 * only a non-identifying message — never query parameters or customer data.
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
