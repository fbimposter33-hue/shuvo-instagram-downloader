import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteConfig.url}/`, lastModified: new Date("2026-12-17") },
    { url: `${siteConfig.url}/privacy`, lastModified: new Date("2026-12-17") },
    { url: `${siteConfig.url}/terms`, lastModified: new Date("2026-12-17") },
  ];
}
