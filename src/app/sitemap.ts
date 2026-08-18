import type { MetadataRoute } from "next";
import { absoluteUrl, publicIndexablePaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicIndexablePaths.map((path) => ({
    url: absoluteUrl(path),
  }));
}
