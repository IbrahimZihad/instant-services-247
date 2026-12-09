import { NextResponse, type NextRequest } from "next/server";
import {
  CSRF_COOKIE,
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/security/session-core";
import {
  ADMIN_DASHBOARD_PATH,
  ADMIN_LOGIN_PATH,
  normalizeAdminPath,
} from "@/lib/security/admin-path";

const CANONICAL_LOGIN_PATH = "/ops-portal/login";

function createNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function createCsrfToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function contentSecurityPolicy(nonce: string): string {
  const isDev = process.env.NODE_ENV === "development";
  const script = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    isDev ? "'unsafe-eval'" : "",
    "https://challenges.cloudflare.com",
  ]
    .filter(Boolean)
    .join(" ");

  return [
    `default-src 'self'`,
    `script-src ${script}`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob:`,
    `font-src 'self' data:`,
    `connect-src 'self' https://challenges.cloudflare.com${isDev ? " ws: wss:" : ""}`,
    `frame-src https://challenges.cloudflare.com`,
    `media-src 'self'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
    `manifest-src 'self'`,
    isDev ? "" : "upgrade-insecure-requests",
  ]
    .filter(Boolean)
    .join("; ");
}

function applySecurityHeaders(response: NextResponse, csp: string) {
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  );
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  response.headers.set("Cross-Origin-Resource-Policy", "same-origin");
}

function withCookies(request: NextRequest, headers: Headers) {
  const existingCsrf = request.cookies.get(CSRF_COOKIE)?.value;
  if (existingCsrf) return { newCsrf: null as string | null, headers };

  const token = createCsrfToken();
  const cookieHeader = headers.get("cookie");
  headers.set(
    "cookie",
    `${cookieHeader ? `${cookieHeader}; ` : ""}${CSRF_COOKIE}=${token}`,
  );
  return { newCsrf: token, headers };
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const loginPath = normalizeAdminPath(
    ADMIN_LOGIN_PATH,
    CANONICAL_LOGIN_PATH,
  );
  const session = await verifySessionToken(
    request.cookies.get(SESSION_COOKIE)?.value,
  );

  const isCanonicalLogin = pathname === CANONICAL_LOGIN_PATH;
  const isConfiguredLogin = pathname === loginPath;
  const isDashboard =
    pathname === ADMIN_DASHBOARD_PATH ||
    pathname.startsWith(`${ADMIN_DASHBOARD_PATH}/`);
  const isAdminPage = isDashboard || isCanonicalLogin || isConfiguredLogin;

  // Hide the default login route when a custom path has been configured.
  if (isCanonicalLogin && loginPath !== CANONICAL_LOGIN_PATH) {
    return new NextResponse("Not found", { status: 404 });
  }

  // /admin is intentionally invisible: authenticated operators go to the
  // dashboard, while unauthenticated visitors get a plain 404. Redirecting them
  // to the configured sign-in path would reveal the hidden entry point.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (!session) {
      const response = new NextResponse("Not found", { status: 404 });
      applySecurityHeaders(response, contentSecurityPolicy(createNonce()));
      response.headers.set(
        "X-Robots-Tag",
        "noindex, nofollow, noarchive, nosnippet",
      );
      response.headers.set("Cache-Control", "no-store, max-age=0");
      return response;
    }
    const url = request.nextUrl.clone();
    url.pathname = ADMIN_DASHBOARD_PATH;
    url.search = "";
    const redirect = NextResponse.redirect(url, 307);
    applySecurityHeaders(redirect, contentSecurityPolicy(createNonce()));
    return redirect;
  }

  // Protect all dashboard pages.
  if (isDashboard && !isConfiguredLogin && !session) {
    const url = request.nextUrl.clone();
    url.pathname = loginPath;
    url.search = `?next=${encodeURIComponent(pathname)}`;
    const redirect = NextResponse.redirect(url, 307);
    applySecurityHeaders(redirect, contentSecurityPolicy(createNonce()));
    return redirect;
  }

  // Logged-in operators do not need the sign-in page.
  if ((isConfiguredLogin || isCanonicalLogin) && session) {
    const url = request.nextUrl.clone();
    url.pathname = ADMIN_DASHBOARD_PATH;
    url.search = "";
    const redirect = NextResponse.redirect(url, 307);
    applySecurityHeaders(redirect, contentSecurityPolicy(createNonce()));
    return redirect;
  }

  const nonce = createNonce();
  const csp = contentSecurityPolicy(nonce);
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  // Next.js reads the nonce from this request header and applies it to its
  // own script tags.
  headers.set("Content-Security-Policy", csp);

  let newCsrf: string | null = null;
  if (isAdminPage) {
    const injected = withCookies(request, headers);
    newCsrf = injected.newCsrf;
  }

  const isRewrite =
    isConfiguredLogin &&
    loginPath !== CANONICAL_LOGIN_PATH &&
    pathname !== CANONICAL_LOGIN_PATH;

  let response: NextResponse;
  if (isRewrite) {
    const url = request.nextUrl.clone();
    url.pathname = CANONICAL_LOGIN_PATH;
    response = NextResponse.rewrite(url, { request: { headers } });
  } else {
    response = NextResponse.next({ request: { headers } });
  }

  applySecurityHeaders(response, csp);

  if (isAdminPage) {
    response.headers.set(
      "X-Robots-Tag",
      "noindex, nofollow, noarchive, nosnippet",
    );
    response.headers.set("Cache-Control", "no-store, max-age=0");
    if (newCsrf) {
      response.cookies.set(CSRF_COOKIE, newCsrf, {
        httpOnly: true,
        secure:
          process.env.NODE_ENV === "production" ||
          (process.env.NEXT_PUBLIC_SITE_URL || "").startsWith("https://"),
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 8,
      });
    }
  }

  // Prevent accidental indexing of internal API responses.
  if (pathname.startsWith("/api/")) {
    response.headers.set(
      "X-Robots-Tag",
      "noindex, nofollow, noarchive, nosnippet",
    );
    response.headers.set("Cache-Control", "no-store, max-age=0");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|images/|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico|css|js|map|woff|woff2|ttf|otf|txt|xml)$).*)",
  ],
};
