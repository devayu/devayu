import { plainText } from "@/components/Highlight";
import ContactCard from "@/components/site/ContactCard";
import ProjectView from "@/components/work/ProjectView";
import { getProjectById, projects } from "@/data/projects";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => !p.href).map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjectById(slug);
  if (!p) return {};
  return {
    title: `${p.title}: ${p.kind}`,
    description: `${plainText(p.description)} Built with ${p.techStack.join(", ")}.`,
    alternates: { canonical: `/work/${p.id}` },
  };
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project || project.href) notFound();
  return (
    <main id="main" tabIndex={-1}>
      <ProjectView project={project} />
      <ContactCard />
    </main>
  );
}
