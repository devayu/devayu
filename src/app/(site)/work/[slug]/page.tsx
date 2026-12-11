import { plainText } from "@/components/Highlight";
import { ProjectSchema } from "@/components/StructuredData";
import ContactCard from "@/components/site/ContactCard";
import ProjectView from "@/components/work/ProjectView";
import { categoryOf, getProjectById, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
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
  return pageMetadata({
    title: `${p.title}: ${p.kind}`,
    description: `${plainText(p.description)} Built with ${p.techStack.join(", ")}.`,
    path: `/work/${p.id}`,
    type: "article",
    hasOwnOgImage: true,
  });
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project || project.href) notFound();
  const cat = categoryOf(project);
  return (
    <main id="main" tabIndex={-1}>
      <ProjectSchema
        project={project}
        description={`${plainText(project.description)} Built with ${project.techStack.join(", ")}.`}
        categoryLabel={cat.label}
        categorySlug={cat.slug}
      />
      <ProjectView project={project} />
      <ContactCard />
    </main>
  );
}
