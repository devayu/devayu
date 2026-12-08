import AiView from "@/components/ai/AiView";
import ContactCard from "@/components/site/ContactCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How I work with AI",
  description:
    "How Ayush Maurya works with AI: the loop he runs with Claude Code, the skills and workflows he uses, real sessions from building his site, and the AI he has built into products.",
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
