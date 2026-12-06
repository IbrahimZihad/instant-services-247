/**
 * Single source of truth for business information.
 *
 * The public site always merges these defaults with the `site_settings` row in
 * MySQL (see `src/lib/content.ts`) so header, footer, contact page and JSON-LD
 * can never drift apart.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://instantservices247.co.uk"
).replace(/\/$/, "");

export const SITE = {
  brandName: "Instant Services 247",
  legalName: "Instant Services 247 LTD",
  domain: "instantservices247.co.uk",
  url: SITE_URL,
  email: "info@instantservices247.co.uk",
  phonePrimary: "+44 7537 858862",
  phoneSecondary: "+44 7862 796275",
  phonePrimaryE164: "+447537858862",
  phoneSecondaryE164: "+447862796275",
  whatsappNumber: "447537858862",
  address:
    "Flat 4, Gallery Apartment, 331 Commercial Road, London E1 2PS",
  addressLine: "Flat 4, Gallery Apartment, 331 Commercial Road",
  city: "London",
  postcode: "E1 2PS",
  country: "GB",
  serviceAreas: [
    "Central London",
    "North London",
    "West London",
    "East London",
    "South London",
  ],
  social: {
    twitter: "https://twitter.com/247_instant",
    googleReviews:
      "https://search.google.com/local/reviews?placeid=ChIJl-ZwAJQDdkgRNKMrMSnssng",
    googleWriteReview:
      "https://search.google.com/local/writereview?placeid=ChIJl-ZwAJQDdkgRNKMrMSnssng",
    googleMaps: "https://maps.google.com/?cid=8697273492068606772",
  },
  openingHours: "Open 24 hours, 7 days a week",
} as const;

export type SiteSettingsData = {
  brandName: string;
  legalName: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  email: string;
  addressLine: string;
  serviceAreas: string[];
};

export const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
  brandName: SITE.brandName,
  legalName: SITE.legalName,
  phonePrimary: SITE.phonePrimary,
  phoneSecondary: SITE.phoneSecondary,
  whatsappNumber: SITE.whatsappNumber,
  email: SITE.email,
  addressLine: SITE.address,
  serviceAreas: [...SITE.serviceAreas],
};

/** Convert a display phone number into a `tel:` href. */
export function telHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

/** Convert a number (local or international) into WhatsApp's digits-only form. */
export function whatsappNumberFor(phone: string): string {
  return phone.replace(/\D/g, "").replace(/^00/, "");
}

/** Build a click-to-chat link with a pre-filled message. */
export function whatsappHref(
  message: string,
  number: string = SITE.whatsappNumber,
): string {
  return `https://wa.me/${whatsappNumberFor(number)}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  emergency:
    "Hi Instant Services 247, I have an electrical emergency in London. Please call me back as soon as possible.",
  quote:
    "Hi Instant Services 247, I would like a quote for some electrical work in London. Here are my details:",
};

export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean === "/" ? "" : clean}`;
}

const UK_POSTCODE = /\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/i;

/** Read the postcode from a one-line address, falling back to the known NAP. */
export function postcodeFromAddress(addressLine: string): string {
  return addressLine.match(UK_POSTCODE)?.[0].toUpperCase() ?? SITE.postcode;
}

/** Always render a complete postal address, without appending a duplicate. */
export function displayAddress(
  settings: Pick<SiteSettingsData, "addressLine">,
): string {
  if (UK_POSTCODE.test(settings.addressLine)) return settings.addressLine;
  return `${settings.addressLine}, ${SITE.city} ${postcodeFromAddress(settings.addressLine)}`;
}

/** Street-only line for schema.org PostalAddress (postcode is separate). */
export function streetAddress(
  settings: Pick<SiteSettingsData, "addressLine">,
): string {
  return settings.addressLine
    .replace(UK_POSTCODE, "")
    .replace(/,\s*London\s*$/i, "")
    .replace(/\s{2,}/g, " ")
    .replace(/,\s*$/, "")
    .trim();
}
