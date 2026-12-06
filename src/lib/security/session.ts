import { cookies } from "next/headers";
import { SITE_URL } from "@/config/site";
import {
  CSRF_COOKIE,
  SESSION_COOKIE,
  createSessionToken,
  sessionTtlSeconds,
  verifySessionToken,
  type AdminSession,
} from "./session-core";

function useSecureCookies(): boolean {
  return (
    process.env.NODE_ENV === "production" || SITE_URL.startsWith("https://")
  );
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export async function setAdminSession(session: AdminSession): Promise<void> {
  const store = await cookies();
  const token = await createSessionToken(session);
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: useSecureCookies(),
    sameSite: "strict",
    path: "/",
    maxAge: sessionTtlSeconds(),
  });
}

export async function clearAdminSession(): Promise<void> {
  const store = await cookies();
  const options = {
    httpOnly: true,
    secure: useSecureCookies(),
    sameSite: "strict" as const,
    path: "/",
    maxAge: 0,
  };
  store.set(SESSION_COOKIE, "", options);
  store.set(CSRF_COOKIE, "", options);
}

export async function getCsrfToken(): Promise<string> {
  const store = await cookies();
  return store.get(CSRF_COOKIE)?.value ?? "";
}
