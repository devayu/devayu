import { PageSchema } from "@/components/StructuredData";
import ContactView from "@/components/contact/ContactView";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const title = "Contact";
const description =
  "Book a quick call with Ayush Maurya (devayu) or send an email about full stack engineering roles, product builds, or client websites.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/contact",
  hasOwnOgImage: true,
});

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <PageSchema
        type="ContactPage"
        name={title}
        description={description}
        path="/contact"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <ContactView />
    </main>
  );
}
