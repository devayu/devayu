import AboutView from "@/components/about/AboutView";
import ContactCard from "@/components/site/ContactCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Ayush Maurya, senior full stack engineer: experience at Pilot and agilon Health, skills, education.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <AboutView />
      <ContactCard />
    </main>
  );
}
