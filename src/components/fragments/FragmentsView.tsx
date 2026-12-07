import PageHeader from "@/components/site/PageHeader";
import { fragmentsPage } from "@/content/fragments";
import type { TransformedNotionItem } from "@/types";
import { byNewest, toFragment } from "./fragment";
import FragmentTable from "./FragmentTable";
import "./fragments.css";

// /∅: the file of collected notes, quotes and images, set as a dated tide
// table. Without Notion configured the table prints its own state: one row
// saying the shelf is being restocked, over still water.
export default function FragmentsView({ items }: { items: TransformedNotionItem[] }) {
  const fragments = items.map(toFragment).sort(byNewest);
  return (
    <>
      <PageHeader n={fragmentsPage.n} title={fragmentsPage.title} intro={fragmentsPage.intro} />
      <section className="band frag-band" aria-labelledby="frag-heading" data-rise-scope>
        <FragmentTable fragments={fragments} />
      </section>
    </>
  );
}
