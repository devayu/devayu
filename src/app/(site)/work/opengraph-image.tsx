import { categories, inCategory } from "@/data/projects";
import { ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Work by Ayush Maurya: products, client websites, and interactive design explorations.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    claim: "Selected Work",
    corner: "01 · Projects & Lab",
    rows: categories.map((c) => ({
      a: c.label,
      b: inCategory(c.id)
        .slice(0, 3)
        .map((p) => p.title)
        .join(", "),
      c: `${inCategory(c.id).length} pieces`,
    })),
  });
}
