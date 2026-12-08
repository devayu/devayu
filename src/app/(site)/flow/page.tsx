import FlowStage from "@/components/flow/FlowStage";
import "@/components/flow/flow.css";
import { flow, flowLabels, flowSteps } from "@/content/flow";
import type { Metadata } from "next";

// The flowing UI prototype, explaining itself: the idea on the surface, a step of the thinking in
// every container. The portfolio is what it became.
export const metadata: Metadata = {
  title: "Flow: a flowing UI concept",
  description: "Content is water; components are containers. The prototype this portfolio grew from, explaining itself.",
  alternates: { canonical: "/flow" },
};

export default async function FlowPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const view = typeof sp.view === "string" ? `?view=${encodeURIComponent(sp.view)}` : "";
  return <FlowStage name={flow.name} claim={flow.claim} intro={flow.intro} projects={flowSteps} initial={view} labels={flowLabels} />;
}
