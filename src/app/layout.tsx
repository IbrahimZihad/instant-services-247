import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { SITE, SITE_URL, absoluteUrl } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "24/7 Emergency Electrician London | Instant Services 247",
    template: "%s | Instant Services 247",
  },
  description:
    "24/7 emergency electricians in London for power loss, tripping RCDs and faulty wiring. Fast one-hour response and clear pricing from Instant Services 247.",
  applicationName: SITE.brandName,
  generator: "Next.js",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { telephone: true, address: true, email: true },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/images/instant-services-247-icon.png", type: "image/png" }],
    apple: [{ url: "/images/instant-services-247-icon.png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: SITE.brandName,
    title: "24/7 Emergency Electrician London | Instant Services 247",
    description:
      "Fast, local emergency electricians across London. 24/7 call-outs, clear pricing and qualified engineers.",
    images: [
      {
        url: absoluteUrl("/images/london-emergency-electricians-hero.png"),
        alt: "Instant Services 247 emergency electricians in London",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "24/7 Emergency Electrician London | Instant Services 247",
    description:
      "Fast, local emergency electricians across London. 24/7 call-outs, clear pricing and qualified engineers.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e482b",
  colorScheme: "light",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Reading request headers opts the whole app into dynamic rendering, which
  // is required for the per-request CSP nonce set in middleware.
  await headers();

  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
