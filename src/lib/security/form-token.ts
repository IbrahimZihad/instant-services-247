import { createHmac, randomBytes } from "node:crypto";

function secret(): string {
  return process.env.FORM_TOKEN_SECRET || process.env.SESSION_SECRET || "";
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

/**
 * Signed, timestamped anti-spam token. No raw IP or personal data is embedded.
 * The token lets the server reject instant submissions and stale forms.
 */
export function createFormToken(): string {
  const payload = Buffer.from(
    JSON.stringify({ t: Date.now(), n: randomBytes(9).toString("base64url") }),
    "utf8",
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export type FormTokenResult =
  | { ok: true }
  | { ok: false; reason: "missing" | "invalid" | "too_fast" | "expired" };

export function verifyFormToken(
  token: string | undefined | null,
  options: { minMs?: number; maxMs?: number } = {},
): FormTokenResult {
  if (!token) return { ok: false, reason: "missing" };
  const { minMs = 3000, maxMs = 2 * 60 * 60 * 1000 } = options;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || token.length > 512) {
    return { ok: false, reason: "invalid" };
  }
  const expected = sign(payload);
  if (expected.length !== signature.length) {
    return { ok: false, reason: "invalid" };
  }
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  if (!a.equals(b)) return { ok: false, reason: "invalid" };

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    const issued = Number(parsed?.t);
    if (!Number.isFinite(issued)) return { ok: false, reason: "invalid" };
    const age = Date.now() - issued;
    if (age < minMs) return { ok: false, reason: "too_fast" };
    if (age > maxMs || age < 0) return { ok: false, reason: "expired" };
    return { ok: true };
  } catch {
    return { ok: false, reason: "invalid" };
  }
}

/**
 * Hash an IP address with a rotating daily salt. We never persist or log the
 * raw address; the short hash is only used for abuse prevention.
 */
export function hashIp(ip: string, date = new Date()): string {
  const bucket = date.toISOString().slice(0, 10);
  return createHmac("sha256", secret())
    .update(`${bucket}:${ip}`)
    .digest("hex")
    .slice(0, 32);
}
