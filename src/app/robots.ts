import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const url = getSiteUrl();
  return {
    rules: [{ userAgent: "*" }],
    sitemap: `${url}/sitemap.xml`,
  };
}


