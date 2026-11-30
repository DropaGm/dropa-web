import type { MetadataRoute } from "next";
import { sitePages, siteUrl } from "@/config/site";

// No lastModified: a build-time `new Date()` would change on every build without the content changing.
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
