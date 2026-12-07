import FlowStage, { type FlowProject } from "@/components/flow/FlowStage";
import "@/components/flow/flow.css";
import { home } from "@/content/home";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";
import type { Metadata } from "next";

// The flowing UI prototype: Surface → Work → a project as one continuous body of water.
// Kept out of search while it is an experiment.
export const metadata: Metadata = {
  title: "Flow (prototype)",
  robots: { index: false, follow: false },
};

export default async function FlowPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const view = typeof sp.view === "string" ? `?view=${encodeURIComponent(sp.view)}` : "";
  const list: FlowProject[] = projects.map((p) => ({
    id: p.id,
    title: p.title,
    kind: p.kind,
    year: p.year,
    description: p.description,
    record: p.record,
    techStack: p.techStack,
    status: p.status,
    liveLink: p.liveLink,
    githubLink: p.githubLink,
    image: p.images ? { src: p.images.desktop, alt: p.images.alt } : undefined,
  }));
  return <FlowStage name={personalInfo.name} claim={home.claim} intro={home.intro} projects={list} initial={view} />;
}
