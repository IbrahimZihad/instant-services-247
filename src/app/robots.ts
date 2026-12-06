import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Do not list a custom ADMIN_LOGIN_PATH here: robots.txt is public, so
  // naming the private entry point would defeat the obscurity. Admin and API
  // responses are already served with noindex headers.
  const disallow = new Set([
    "/api/",
    "/ops-portal/",
    "/ops-portal",
    "/admin",
    "/admin/",
  ]);

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: Array.from(disallow),
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
