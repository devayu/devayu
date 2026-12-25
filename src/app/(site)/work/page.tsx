import { plainText } from "@/components/Highlight";
import { CollectionSchema } from "@/components/StructuredData";
import ContactCard from "@/components/site/ContactCard";
import WorkIndex from "@/components/work/WorkIndex";
import { projectHref, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const title = "Work";
const description =
  "Work by Ayush Maurya: products (hush, Beacon, Strata, Logbase, The Kicks Store), client websites (INKDABBLE, Kalasa Tech, A1 Associates), and interactive design lab explorations.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/work",
  hasOwnOgImage: true,
});

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <CollectionSchema
        name="Work by Ayush Maurya"
        description={description}
        path="/work"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ]}
        items={projects.map((p) => ({
          name: p.title,
          url: projectHref(p),
          description: plainText(p.description),
        }))}
      />
      <WorkIndex />
      <ContactCard />
    </main>
  );
}
