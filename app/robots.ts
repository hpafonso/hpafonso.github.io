import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    // The Playwright report is linked from the Quality Log but is not a page to index.
    rules: { userAgent: "*", allow: "/", disallow: "/report/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
