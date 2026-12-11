import { meta } from "@/content/site";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${meta.url}/sitemap.xml`,
    host: meta.url,
  };
}
