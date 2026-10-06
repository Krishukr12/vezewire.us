import type { Metadata } from "next";
import { blogPath, blogPosts } from "./blog";
import {
  capabilityNav,
  industryNav,
  qualityNav,
  resourcesNav,
  site,
} from "./site";

export const metadataBase = new URL(site.url);

export const socialImage = {
  url: "/assets/hero-harness-Ced01Pw6.jpg",
  width: 1920,
  height: 1080,
  alt: "Precision custom wire harness with gold-pin connectors manufactured by VezeWire USA",
} as const;

const BRAND_TITLE_SUFFIX = /\s*\|\s*VezeWire USA\s*$/;

export function stripBrandTitleSuffix(title: string): string {
  return title.replace(BRAND_TITLE_SUFFIX, "").trim();
}

export function canonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  return withLeadingSlash.replace(/\/+$/, "");
}

export function absoluteUrl(path: string): string {
  if (canonicalPath(path) === "/") {
    return `${metadataBase.origin}/`;
  }
  return `${metadataBase.origin}${canonicalPath(path)}`;
}

type PageMetadataInput = {
  path: string;
  title?: string;
  description?: string;
};

export function pageMetadata({
  path,
  title,
  description,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const resolvedTitle = title ? stripBrandTitleSuffix(title) : undefined;

  return {
    ...(resolvedTitle ? { title: resolvedTitle } : {}),
    ...(description ? { description } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      images: [socialImage.url],
    },
  };
}

export const publicIndexablePaths: readonly string[] = [
  ...new Set([
    "/",
    "/about",
    "/contact",
    "/rfq",
    "/capabilities",
    ...capabilityNav.map((item) => item.href),
    "/industries",
    ...industryNav.map((item) => item.href),
    "/quality",
    ...qualityNav.map((item) => item.href),
    "/resources",
    ...resourcesNav.map((item) => item.href),
    ...blogPosts.map((post) => blogPath(post.slug)),
  ]),
];
