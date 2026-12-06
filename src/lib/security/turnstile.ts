/**
 * Optional Cloudflare Turnstile verification. If no secret is configured the
 * check is skipped so local development works without third-party calls.
 * The visitor IP is not forwarded to Cloudflare, minimising data sharing.
 */
export async function verifyTurnstile(
  token: string | undefined,
): Promise<{ ok: boolean; skipped: boolean }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, skipped: true };
  if (!token) return { ok: false, skipped: false };
  try {
    const body = new URLSearchParams({ secret, response: token });
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body,
        headers: { "content-type": "application/x-www-form-urlencoded" },
        signal: AbortSignal.timeout(5000),
        cache: "no-store",
      },
    );
    if (!response.ok) return { ok: false, skipped: false };
    const data: unknown = await response.json();
    return {
      ok:
        typeof data === "object" &&
        data !== null &&
        (data as { success?: unknown }).success === true,
      skipped: false,
    };
  } catch {
    return { ok: false, skipped: false };
  }
}
