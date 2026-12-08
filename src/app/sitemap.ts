import { meta } from "@/content/site";
import { categories, projectHref, projects } from "@/data/projects";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/work", ...categories.map((c) => `/work/${c.slug}`), ...projects.map(projectHref), "/ai", "/about", "/contact", "/%E2%88%85", "/lab/fizzerama"];
  return routes.map((route) => ({
    url: `${meta.url}${route}`,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.7,
  }));
}
