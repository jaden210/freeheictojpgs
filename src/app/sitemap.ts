import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = getSiteUrl();
  const now = new Date();
  return [
    {
      url: `${url}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}


