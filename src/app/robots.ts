import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  if (!SITE_CONFIG.officialSiteUrl) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot"], allow: "/" },
    ],
    host: SITE_CONFIG.officialSiteUrl,
    sitemap: `${SITE_CONFIG.officialSiteUrl}/sitemap.xml`,
  };
}
