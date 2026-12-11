import { PageSchema } from "@/components/StructuredData";
import AboutView from "@/components/about/AboutView";
import ContactCard from "@/components/site/ContactCard";
import { meta } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const title = "About";
const description =
  "Ayush Maurya, senior full stack engineer in India: travel booking systems at Pilot, healthcare engineering at agilon Health and MphRx, technical skills, awards, and education.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/about",
  type: "profile",
  hasOwnOgImage: true,
});

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <PageSchema
        type="ProfilePage"
        name={`${title} · ${meta.siteName}`}
        description={description}
        path="/about"
        mainEntityId={`${meta.url}/#person`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <AboutView />
      <ContactCard />
    </main>
  );
}
