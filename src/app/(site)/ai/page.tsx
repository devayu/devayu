import { PageSchema } from "@/components/StructuredData";
import AiView from "@/components/ai/AiView";
import ContactCard from "@/components/site/ContactCard";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const title = "How I work with AI";
const description =
  "How Ayush Maurya works with AI as a harness: owning the problem, architecture, and final bar while steering agents across real projects, plus AI systems built into Beacon and Pilot.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/ai",
  type: "article",
  hasOwnOgImage: true,
});

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <PageSchema
        type="TechArticle"
        name={title}
        description={description}
        path="/ai"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "AI", path: "/ai" },
        ]}
      />
      <AiView />
      <ContactCard />
    </main>
  );
}
