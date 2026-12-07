import { meta } from "@/content/site";
import type { Metadata } from "next";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(meta.url),
  title: { default: meta.title, template: `%s · ${meta.siteName}` },
  description: meta.description,
  authors: [{ name: meta.siteName, url: meta.url }],
  creator: meta.siteName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: meta.url,
    siteName: meta.siteName,
    title: meta.title,
    description: meta.description,
  },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  robots: { index: true, follow: true },
};
