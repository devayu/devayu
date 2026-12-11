import { plainText } from "@/components/Highlight";
import { CollectionSchema } from "@/components/StructuredData";
import ContactCard from "@/components/site/ContactCard";
import CategoryView from "@/components/work/CategoryView";
import { categories, inCategory, projectHref } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const category = categories.find((c) => c.id === "lab")!;
const description = plainText(category.intro);

export const metadata: Metadata = pageMetadata({
  title: category.label,
  description,
  path: "/work/design-explorations",
});

export default function Page() {
  const items = inCategory(category.id);
  return (
    <main id="main" tabIndex={-1}>
      <CollectionSchema
        name={category.label}
        description={description}
        path="/work/design-explorations"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: category.label, path: "/work/design-explorations" },
        ]}
        items={items.map((p) => ({
          name: p.title,
          url: projectHref(p),
          description: plainText(p.description),
        }))}
      />
      <CategoryView category={category} />
      <ContactCard />
    </main>
  );
}
