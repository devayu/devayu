import ContactCard from "@/components/site/ContactCard";
import WorkIndex from "@/components/work/WorkIndex";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects by Ayush Maurya: Beacon, Logbase, A1 Associates and The Kicks Store.",
  alternates: { canonical: "/work" },
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <WorkIndex />
      <ContactCard />
    </main>
  );
}
