import { meta } from "@/content/site";
import { projects } from "@/data/projects";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/work", ...projects.map((p) => `/work/${p.id}`), "/about", "/contact", "/%E2%88%85"];
  return routes.map((route) => ({
    url: `${meta.url}${route}`,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.7,
  }));
}
