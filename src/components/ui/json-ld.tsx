import { safeJsonLd } from "@/lib/validation/sanitize";

/**
 * JSON-LD is serialised with all script-breaking characters escaped. React
 * renders the value as text content; no dangerouslySetInnerHTML is used.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      suppressHydrationWarning
    >
      {safeJsonLd(data)}
    </script>
  );
}
