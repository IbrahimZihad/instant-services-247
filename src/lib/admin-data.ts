export async function safeAdminQuery<T>(
  operation: () => Promise<T>,
  fallback: T,
): Promise<{ ok: boolean; data: T }> {
  try {
    return { ok: true, data: await operation() };
  } catch {
    return { ok: false, data: fallback };
  }
}

export function formatDateTime(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatDate(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}
