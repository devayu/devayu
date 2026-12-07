import ContactView from "@/components/contact/ContactView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a call with Ayush Maurya, or write to him.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <ContactView />
    </main>
  );
}
