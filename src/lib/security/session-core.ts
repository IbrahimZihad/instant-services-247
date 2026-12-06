import type { JWTPayload } from "jose";
import { SignJWT } from "jose/jwt/sign";
import { jwtVerify } from "jose/jwt/verify";

export const SESSION_COOKIE = "is247_session";
export const CSRF_COOKIE = "is247_csrf";
export const SESSION_ISSUER = "instant-services-247";
export const SESSION_AUDIENCE = "is247-admin";

export type AdminSession = {
  userId: number;
  email: string;
  name: string;
  role: "owner" | "admin";
};

type SessionJwt = JWTPayload & AdminSession;

function getSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be at least 32 characters");
  }
  return new TextEncoder().encode(secret);
}

export function sessionTtlSeconds(): number {
  const hours = Number(process.env.SESSION_TTL_HOURS || 8);
  const safe = Number.isFinite(hours) && hours > 0 && hours <= 24 ? hours : 8;
  return Math.floor(safe * 60 * 60);
}

export async function createSessionToken(session: AdminSession): Promise<string> {
  return new SignJWT({ ...session })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setIssuer(SESSION_ISSUER)
    .setAudience(SESSION_AUDIENCE)
    .setSubject(String(session.userId))
    .setExpirationTime(`${sessionTtlSeconds()}s`)
    .sign(getSecret());
}

export async function verifySessionToken(
  token: string | undefined | null,
): Promise<AdminSession | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: ["HS256"],
      issuer: SESSION_ISSUER,
      audience: SESSION_AUDIENCE,
    });
    const typed = payload as SessionJwt;
    if (
      typeof typed.userId !== "number" ||
      typeof typed.email !== "string" ||
      typeof typed.name !== "string" ||
      (typed.role !== "owner" && typed.role !== "admin")
    ) {
      return null;
    }
    return {
      userId: typed.userId,
      email: typed.email,
      name: typed.name,
      role: typed.role,
    };
  } catch {
    return null;
  }
}
