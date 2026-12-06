/**
 * Conservative text hygiene for user-generated and admin-authored content.
 * React escapes everything at render time; this layer removes control
 * characters and literal markup before it ever reaches the database.
 */

const CONTROL_CHARS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;
const HTML_TAGS = /<[^>]*>/g;

export function cleanText(
  input: string,
  options: { multiline?: boolean; maxLength?: number } = {},
): string {
  const { multiline = false, maxLength } = options;
  let value = input.normalize("NFKC").replace(CONTROL_CHARS, "");
  value = value.replace(HTML_TAGS, " ");
  value = value.replace(/[<>]/g, "");
  value = multiline
    ? value.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n")
    : value.replace(/\s+/g, " ");
  value = value.trim();
  if (maxLength && value.length > maxLength) value = value.slice(0, maxLength).trim();
  return value;
}

/** UK-style display name: first name plus surname initial, e.g. "Sarah M.". */
export function toDisplayName(fullName: string): string {
  const cleaned = cleanText(fullName, { maxLength: 60 });
  if (!cleaned) return "Verified customer";
  if (/^(mr|mrs|ms|miss|dr)\.?\s/i.test(cleaned) && cleaned.split(/\s+/).length > 2) {
    return cleaned;
  }
  const parts = cleaned.split(/\s+/);
  const first = parts[0];
  if (parts.length === 1) return first;
  const lastInitial = parts[parts.length - 1].charAt(0).toUpperCase();
  return `${first} ${lastInitial}.`;
}

export function normalizeSlug(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 140);
}

/** Mask an email for admin lists: j***@example.com */
export function maskEmail(email: string | null | undefined): string {
  if (!email) return "—";
  const [local, domain] = email.split("@");
  if (!domain) return "—";
  const shown = local.slice(0, 1);
  return `${shown}${"*".repeat(Math.min(4, Math.max(1, local.length - 1)))}@${domain}`;
}

/**
 * Safe JSON serialisation for JSON-LD. Escapes characters that can terminate a
 * script element, so no raw user content can break out of the tag.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
