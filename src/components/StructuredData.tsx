import { meta } from "@/content/site";
import { personalInfo, skills, socialLinks } from "@/data/personal";
import type { Project } from "@/types";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbGraph(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${meta.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

// One Person and one WebSite, generated from the same verified data as the visible copy.
export function StructuredData() {
  const allSkills = Array.from(
    new Set([
      ...skills.core,
      ...skills.groups.flatMap((g) => g.items),
      "AI Engineering",
      "Web Accessibility (WCAG)",
      "WebGL",
    ])
  );

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${meta.url}/#website`,
        url: meta.url,
        name: personalInfo.name,
        alternateName: [personalInfo.handle],
        description: meta.description,
        inLanguage: "en-US",
        publisher: { "@id": `${meta.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${meta.url}/#person`,
        name: personalInfo.name,
        alternateName: personalInfo.handle,
        url: meta.url,
        image: `${meta.url}/opengraph-image`,
        email: `mailto:${personalInfo.email}`,
        jobTitle: personalInfo.title,
        description: meta.description,
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
        },
        worksFor: { "@type": "Organization", name: "Pilot" },
        alumniOf: { "@type": "CollegeOrUniversity", name: personalInfo.education.school },
        award: `${personalInfo.award.name}, ${personalInfo.award.from}`,
        knowsAbout: allSkills,
        sameAs: [...socialLinks.map((s) => s.url), personalInfo.calendarLink],
      },
    ],
  };

  return <JsonLd data={data} />;
}

export function PageSchema({
  type = "WebPage",
  name,
  description,
  path,
  breadcrumbs,
  mainEntityId,
}: {
  type?: "WebPage" | "ProfilePage" | "ContactPage" | "CollectionPage" | "TechArticle";
  name: string;
  description: string;
  path: string;
  breadcrumbs: Crumb[];
  mainEntityId?: string;
}) {
  const url = `${meta.url}${path === "/" ? "" : path}`;
  const pageNode: Record<string, unknown> = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": `${meta.url}/#website` },
    author: { "@id": `${meta.url}/#person` },
  };
  if (type === "TechArticle") {
    pageNode.headline = name;
    pageNode.publisher = { "@id": `${meta.url}/#person` };
  }
  if (mainEntityId) {
    pageNode.mainEntity = { "@id": mainEntityId };
  }
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [pageNode, breadcrumbGraph(breadcrumbs)],
      }}
    />
  );
}

export function CollectionSchema({
  name,
  description,
  path,
  breadcrumbs,
  items,
}: {
  name: string;
  description: string;
  path: string;
  breadcrumbs: Crumb[];
  items: { name: string; url: string; description: string }[];
}) {
  const url = `${meta.url}${path}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": `${url}#webpage`,
            url,
            name,
            description,
            inLanguage: "en-US",
            isPartOf: { "@id": `${meta.url}/#website` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: items.map((item, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: item.name,
                description: item.description,
                url: `${meta.url}${item.url}`,
              })),
            },
          },
          breadcrumbGraph(breadcrumbs),
        ],
      }}
    />
  );
}

export function ProjectSchema({
  project,
  description,
  categoryLabel,
  categorySlug,
}: {
  project: Project;
  description: string;
  categoryLabel: string;
  categorySlug: string;
}) {
  const path = `/work/${project.id}`;
  const url = `${meta.url}${path}`;
  const node: Record<string, unknown> = {
    "@type": project.githubLink ? "SoftwareSourceCode" : "CreativeWork",
    "@id": `${url}#project`,
    name: project.title,
    description,
    url,
    image: `${url}/opengraph-image`,
    author: { "@id": `${meta.url}/#person` },
    creator: { "@id": `${meta.url}/#person` },
    keywords: project.techStack.join(", "),
    dateCreated: project.year,
    inLanguage: "en-US",
  };
  if (project.githubLink) {
    node.codeRepository = project.githubLink;
    node.programmingLanguage = project.techStack;
  }
  if (project.liveLink) {
    node.sameAs = project.liveLink;
  }
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          node,
          breadcrumbGraph([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: categoryLabel, path: `/work/${categorySlug}` },
            { name: project.title, path },
          ]),
        ],
      }}
    />
  );
}
