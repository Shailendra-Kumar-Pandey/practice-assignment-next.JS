import type { MetadataRoute } from "next";
import { absoluteSiteUrl, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    host: siteUrl.host,
    sitemap: absoluteSiteUrl("/sitemap.xml"),
  };
}
