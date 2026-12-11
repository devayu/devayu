import { meta } from "@/content/site";
import { categories, projectHref, projects } from "@/data/projects";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const LAB_ROOMS = [
  "/lab/flow",
  "/lab/fizzerama",
  "/lab/fizzerama/how",
  "/lab/plainly",
  "/lab/plainly/how",
  "/lab/hat-night",
  "/lab/hat-night/how",
  "/lab/side-by-side",
  "/lab/side-by-side/how",
  "/lab/slow-turn",
  "/lab/slow-turn/how",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const seen = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  const add = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  ) => {
    if (seen.has(path)) return;
    seen.add(path);
    entries.push({
      url: `${meta.url}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
    });
  };

  add("", 1.0, "monthly");
  add("/work", 0.9, "monthly");
  add("/ai", 0.9, "monthly");
  add("/about", 0.9, "monthly");

  for (const c of categories) {
    add(`/work/${c.slug}`, 0.8, "monthly");
  }
  for (const p of projects) {
    add(projectHref(p), p.href ? 0.65 : 0.8, p.href ? "yearly" : "monthly");
  }

  add("/contact", 0.75, "yearly");
  // /∅ (Fragments) is hidden for now: out of the nav and the sitemap.

  for (const room of LAB_ROOMS) {
    add(room, 0.6, "yearly");
  }

  return entries;
}
