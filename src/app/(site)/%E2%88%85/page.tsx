import FragmentsView from "@/components/fragments/FragmentsView";
import ContactCard from "@/components/site/ContactCard";
import { getFragments } from "@/lib/notion";
import type { TransformedNotionItem } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fragments",
  description: "Notes, quotes and images Ayush Maurya has collected.",
  alternates: { canonical: "/%E2%88%85" },
};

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
      <FragmentsView items={items} />
      <ContactCard />
    </main>
  );
}
