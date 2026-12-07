import { meta } from "@/content/site";
import { personalInfo, skills, socialLinks } from "@/data/personal";

// One Person and one WebSite, generated from the same data as the visible copy.
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${meta.url}/#website`,
        url: meta.url,
        name: personalInfo.name,
        alternateName: [personalInfo.handle],
        publisher: { "@id": `${meta.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${meta.url}/#person`,
        name: personalInfo.name,
        alternateName: personalInfo.handle,
        url: meta.url,
        jobTitle: personalInfo.title,
        worksFor: { "@type": "Organization", name: "Pilot" },
        alumniOf: { "@type": "CollegeOrUniversity", name: personalInfo.education.school },
        award: `${personalInfo.award.name}, ${personalInfo.award.from}`,
        knowsAbout: skills.core,
        sameAs: [...socialLinks.map((s) => s.url), personalInfo.calendarLink],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
