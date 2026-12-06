import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/**
 * Password hashing uses scrypt with a per-user random salt.
 * Stored format: scrypt$N$r$p$saltBase64url$hashBase64url
 *
 * scrypt is memory-hard, available in Node core and explicitly permitted by the
 * project security requirements (argon2id or scrypt with a per-user salt).
 */
const N = 16_384;
const R = 8;
const P = 1;
const KEY_LENGTH = 64;
const MAX_MEMORY = 64 * 1024 * 1024;

export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const derived = scryptSync(password.normalize("NFKC"), salt, KEY_LENGTH, {
    N,
    r: R,
    p: P,
    maxmem: MAX_MEMORY,
  });
  return [
    "scrypt",
    N,
    R,
    P,
    salt.toString("base64url"),
    derived.toString("base64url"),
  ].join("$");
}

export function verifyPassword(password: string, stored: string): boolean {
  try {
    const parts = stored.split("$");
    if (parts.length !== 6 || parts[0] !== "scrypt") return false;
    const n = Number(parts[1]);
    const r = Number(parts[2]);
    const p = Number(parts[3]);
    if (!Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(p)) {
      return false;
    }
    if (n > 1_048_576 || r > 32 || p > 16) return false;
    const salt = Buffer.from(parts[4], "base64url");
    const expected = Buffer.from(parts[5], "base64url");
    const derived = scryptSync(password.normalize("NFKC"), salt, expected.length, {
      N: n,
      r,
      p,
      maxmem: MAX_MEMORY,
    });
    return (
      derived.length === expected.length && timingSafeEqual(derived, expected)
    );
  } catch {
    return false;
  }
}

/**
 * A real scrypt hash used to equalise response times when an email address does
 * not exist. Generated at module load for the development-only password; no
 * production secret is involved.
 */
export const DUMMY_PASSWORD_HASH = hashPassword(
  "instant-services-247-timing-equaliser",
);
