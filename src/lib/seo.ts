import { meta } from "@/content/site";
import type { Metadata } from "next";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(meta.url),
  applicationName: meta.siteName,
  title: { default: meta.title, template: `%s · ${meta.siteName}` },
  description: meta.description,
  keywords: [
    "Ayush Maurya",
    "devayu",
    "Senior Full Stack Engineer",
    "Full Stack Developer India",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Spring Boot",
    "PostgreSQL",
    "AI Engineering",
    "WebGL",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: meta.siteName, url: meta.url }],
  creator: meta.siteName,
  publisher: meta.siteName,
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: meta.url,
    siteName: meta.siteName,
    title: meta.title,
    description: meta.description,
  },
  twitter: {
    card: "summary_large_image",
    creator: meta.twitterHandle,
    title: meta.title,
    description: meta.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

/**
 * Complete per-page metadata with matching canonical, OpenGraph, and Twitter card fields.
 * Prevents inner pages from inheriting the homepage's og:title, og:description, og:url, or canonical.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  hasOwnOgImage = false,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  /** True when the route defines a sibling opengraph-image.tsx so Next.js attaches it automatically. */
  hasOwnOgImage?: boolean;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = `${title} · ${meta.siteName}`;
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const fallbackImages = hasOwnOgImage
    ? undefined
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: fullTitle }];
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type,
      locale: "en_US",
      siteName: meta.siteName,
      url: canonical,
      title: fullTitle,
      description,
      ...(fallbackImages ? { images: fallbackImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      creator: meta.twitterHandle,
      title: fullTitle,
      description,
      ...(fallbackImages ? { images: ["/opengraph-image"] } : {}),
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
