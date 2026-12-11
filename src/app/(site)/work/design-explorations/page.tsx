import { plainText } from "@/components/Highlight";
import ContactCard from "@/components/site/ContactCard";
import CategoryView from "@/components/work/CategoryView";
import { categories } from "@/data/projects";
import type { Metadata } from "next";

const category = categories.find((c) => c.id === "lab")!;

export const metadata: Metadata = {
  title: category.label,
  description: plainText(category.intro),
  alternates: { canonical: "/work/design-explorations" },
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <CategoryView category={category} />
      <ContactCard />
    </main>
  );
}
