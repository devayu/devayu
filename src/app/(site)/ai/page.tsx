import AiView from "@/components/ai/AiView";
import ContactCard from "@/components/site/ContactCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How I work with AI",
  description:
    "How Ayush Maurya works with AI as a harness: owning the problem, architecture, and final bar while steering agents across real projects, plus AI systems built into products.",
  alternates: { canonical: "/ai" },
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <AiView />
      <ContactCard />
    </main>
  );
}
