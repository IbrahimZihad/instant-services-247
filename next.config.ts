import type { NextConfig } from "next";

/**
 * Old WordPress service URLs mapped to the new descriptive slugs.
 * These are permanent (301) redirects so existing rankings and links survive.
 */
const serviceRedirects: Array<[string, string]> = [
  ["/service-1", "/services/rcd-keeps-tripping-london"],
  ["/service-2", "/services/electrical-burning-smell-london"],
  ["/service-3", "/services/lights-not-working-london"],
  ["/service-4", "/services/fuse-keeps-blowing-london"],
  ["/service-5", "/services/broken-damaged-sockets-london"],
  ["/service-6", "/services/electric-shower-repair-london"],
  ["/service-7", "/services/emergency-electrical-faults-london"],
  ["/service-8", "/services/consumer-unit-replacement-london"],
  ["/service-9", "/services/house-rewiring-london"],
  ["/service-10", "/services/electric-cooker-installation-london"],
  ["/service-11", "/services/underfloor-heating-repair-london"],
  ["/service-12", "/services/tripping-circuit-repair-london"],
  ["/service-13", "/services/security-light-installation-london"],
  ["/service-14", "/services/socket-switch-testing-london"],
  ["/service-15", "/services/electric-water-heater-repair-london"],
  ["/service-16", "/services/storage-heater-repair-london"],
  ["/service-17", "/services/dimmer-switch-installation-london"],
  ["/service-18", "/services/eicr-landlord-safety-certificate-london"],
  ["/privacy", "/privacy-policy"],
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 420, 640, 768, 1024, 1280, 1536],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Never allow admin, auth or API responses to be cached or indexed.
        source: "/ops-portal/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      ...serviceRedirects.map(([source, destination]) => ({
        source,
        destination,
        // Next.js returns 308 for `permanent: true`. Use an explicit 301 so
        // search engines treat these as permanent moves for the old URLs.
        statusCode: 301,
      })),
      // Catch the old WordPress feed paths.
      { source: "/feed", destination: "/", statusCode: 301 },
      { source: "/services/feed", destination: "/services", statusCode: 301 },
    ];
  },
};

export default nextConfig;
