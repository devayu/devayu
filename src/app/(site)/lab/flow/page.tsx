import FlowStage from "@/components/flow/FlowStage";
import "@/components/flow/flow.css";
import { flow, flowLabels, flowSteps } from "@/content/flow";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

// The flowing UI sketch, explaining itself: the question on the surface, one thing water does in
// every container, each one tried out as you open it. The portfolio is what it became.
export const metadata: Metadata = pageMetadata({
  title: "Flow: what if a website moved like water?",
  description:
    "How water became the design of my portfolio: six things water does, the interface rule I took from each, and a sketch where you can try them all. A design exploration by Ayush Maurya.",
  path: "/lab/flow",
  type: "article",
});

export default async function FlowPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const view = typeof sp.view === "string" ? `?view=${encodeURIComponent(sp.view)}` : "";
  return <FlowStage name={flow.name} claim={flow.claim} intro={flow.intro} projects={flowSteps} initial={view} labels={flowLabels} />;
}
