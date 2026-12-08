import ContactCard from "@/components/site/ContactCard";
import WorkIndex from "@/components/work/WorkIndex";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Work by Ayush Maurya: products (Beacon, Logbase, The Kicks Store), client sites (INKDABBLE, Kalasa Tech, A1 Associates) and lab explorations (Fizzerama!, Flow).",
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
