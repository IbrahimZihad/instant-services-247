"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { randomBytes } from "node:crypto";
import { prisma } from "@/lib/db";
import { safeEqual } from "@/lib/security/csrf";
import { hashIp } from "@/lib/security/form-token";
import {
  DUMMY_PASSWORD_HASH,
  verifyPassword,
} from "@/lib/security/password";
import { consume, reset } from "@/lib/security/rate-limit";
import { getClientIpFromHeaders } from "@/lib/security/request";
import { safeNextPath } from "@/lib/security/admin-path";
import {
  CSRF_COOKIE,
  SESSION_COOKIE,
  createSessionToken,
  sessionTtlSeconds,
} from "@/lib/security/session-core";
import { loginSchema } from "@/lib/validation/schemas";

export type LoginState = { error?: string };

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

function cookieIsSecure() {
  return (
    process.env.NODE_ENV === "production" ||
    (process.env.NEXT_PUBLIC_SITE_URL || "").startsWith("https://")
  );
}

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    csrfToken: formData.get("csrfToken"),
    nextPath: formData.get("nextPath") || undefined,
  });

  if (!parsed.success) {
    return { error: "Enter a valid email address and password." };
  }

  const store = await cookies();
  const cookieToken = store.get(CSRF_COOKIE)?.value || "";
  if (!cookieToken || !safeEqual(cookieToken, parsed.data.csrfToken)) {
    return { error: "Your session expired. Please refresh and try again." };
  }

  const requestHeaders = await headers();
  const ipHash = hashIp(getClientIpFromHeaders(requestHeaders));
  const ipLimit = consume(`login-ip:${ipHash}`, 10, 15 * 60 * 1000);
  if (!ipLimit.ok) {
    return { error: "Too many sign-in attempts. Please wait 15 minutes." };
  }

  const email = parsed.data.email.toLowerCase();
  const emailLimit = consume(`login-email:${hashIp(email)}`, 5, 15 * 60 * 1000);
  if (!emailLimit.ok) {
    return { error: "Too many sign-in attempts. Please wait 15 minutes." };
  }

  let destination = safeNextPath(parsed.data.nextPath);

  try {
    const user = await prisma.adminUser.findUnique({ where: { email } });

    if (user?.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      return {
        error:
          "This account is temporarily locked after too many attempts. Try again later.",
      };
    }

    const passwordValid = verifyPassword(
      parsed.data.password,
      user?.passwordHash || DUMMY_PASSWORD_HASH,
    );

    if (!user || !passwordValid) {
      if (user) {
        // An expired lock starts a fresh failure window rather than locking the
        // account again on the very next mistake.
        const lockExpired =
          user.lockedUntil !== null && user.lockedUntil.getTime() <= Date.now();
        const failedAttempts = (lockExpired ? 0 : user.failedAttempts) + 1;
        await prisma.adminUser.update({
          where: { id: user.id },
          data: {
            failedAttempts,
            lockedUntil:
              failedAttempts >= MAX_FAILED_ATTEMPTS
                ? new Date(Date.now() + LOCK_MINUTES * 60 * 1000)
                : null,
          },
        });
      }
      return { error: "Email or password is incorrect." };
    }

    await prisma.adminUser.update({
      where: { id: user.id },
      data: { failedAttempts: 0, lockedUntil: null },
    });

    reset(`login-email:${hashIp(email)}`);

    const sessionToken = await createSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role === "owner" ? "owner" : "admin",
    });

    const secure = cookieIsSecure();
    store.set(SESSION_COOKIE, sessionToken, {
      httpOnly: true,
      secure,
      sameSite: "strict",
      path: "/",
      maxAge: sessionTtlSeconds(),
    });

    // Rotate the CSRF token on authentication.
    store.set(CSRF_COOKIE, randomBytes(32).toString("base64url"), {
      httpOnly: true,
      secure,
      sameSite: "strict",
      path: "/",
      maxAge: sessionTtlSeconds(),
    });

    destination = safeNextPath(parsed.data.nextPath);
  } catch {
    return { error: "Sign-in is temporarily unavailable. Please try again." };
  }

  redirect(destination);
}
