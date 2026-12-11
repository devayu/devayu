import { getProjectById, projects, statusLabel } from "@/data/projects";
import { ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "A project by Ayush Maurya";

export function generateStaticParams() {
  return projects.filter((p) => !p.href).map((p) => ({ slug: p.id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProjectById(slug) ?? projects[0];
  return ogImage({
    claim: p.title,
    corner: p.kind,
    rows: [
      { a: p.year, b: p.context === "client work" ? "Client work" : "Side project", c: statusLabel(p.status) },
      { a: "Stack", b: p.techStack.slice(0, 4).join(", "), c: "" },
    ],
  });
}
