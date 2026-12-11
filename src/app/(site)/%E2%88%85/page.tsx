import { PageSchema } from "@/components/StructuredData";
import FragmentsView from "@/components/fragments/FragmentsView";
import ContactCard from "@/components/site/ContactCard";
import { getFragments } from "@/lib/notion";
import { pageMetadata } from "@/lib/seo";
import type { TransformedNotionItem } from "@/types";
import type { Metadata } from "next";

const title = "Fragments";
const description = "Notes, quotes, and images Ayush Maurya has collected.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/%E2%88%85",
  noIndex: true,
});

async function load(): Promise<TransformedNotionItem[]> {
  try {
    return await getFragments();
  } catch {
    // Without NOTION_TOKEN / NOTION_DB_ID the page shows its empty state.
    return [];
  }
}

export default async function Page() {
  const items = await load();
  return (
    <main id="main" tabIndex={-1}>
      <PageSchema
        type="CollectionPage"
        name={title}
        description={description}
        path="/%E2%88%85"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Fragments", path: "/%E2%88%85" },
        ]}
      />
      <FragmentsView items={items} />
      <ContactCard />
    </main>
  );
}
