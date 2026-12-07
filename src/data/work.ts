import { WorkExperience } from "@/types";

// Source: Ayush's résumé (26 Nov 2025) and, for A1 Associates, the earlier site data.
// Wrap a phrase in **double asterisks** to highlight it.
export const workExperience: WorkExperience[] = [
  {
    id: "pilot",
    company: "Pilot",
    role: "Senior Software Engineer, Full Stack",
    from: "Nov 2025",
    to: null,
    place: "Remote",
    summary: "Fraud prevention, authorization, a hotel booking engine",
    description: [
      "Own end-to-end delivery of business-critical work: discovery, architecture, scoping, implementation, delegation, releases and post-launch evaluation.",
      "Architected a multi-stage fraud prevention system that weighs **50+ behavioural and transactional signals** across browsing, sign-in and payment, with evidence-driven manual review. It prevented an **estimated $15K–$20K** in booking fraud within six months.",
      "Designed a Zanzibar-inspired authorization framework across **4 repositories** (backend, web, mobile), with fine-grained resource-level access control.",
      "Re-architected the hotel booking engine into modular, traceable workflows with asynchronous processing, plus automatic recovery that offers alternative rooms and prices when inventory runs out.",
      "Architected a cross-platform design system from Figma token exports: shared themes, styling tokens and icon libraries for web and mobile.",
      "Led third-party travel integrations for experiences and eSIMs, from discovery to post-purchase.",
      "Built programmatic SEO (POI pages, hub navigation) and internal tools for hotel inventory, enrichment and publishing.",
      "Improved security and observability with Google Secret Manager, Sentry and phone-based authentication.",
    ],
    mark: { value: "50+", label: "fraud signals" },
    time: "full-time",
  },
  {
    id: "agilon",
    company: "agilon Health",
    role: "Senior Software Engineer, Full Stack",
    from: "Oct 2021",
    to: "Oct 2025",
    place: "Gurugram, India",
    summary: "A Groovy monolith rebuilt as Spring Boot microservices",
    description: [
      "Re-architected a legacy Groovy monolith into Spring Boot microservices: a **60% performance improvement** and horizontal scalability.",
      "Built a React clinical condition review module that streamlined workflows and contributed to an **estimated $10M revenue impact**.",
      "Replaced Kafka-based processing with a Spring Boot scheduling architecture: **50% faster processing**.",
      "Received the CTO Recognition Award for high-impact backend engineering.",
    ],
    mark: { value: "60%", label: "faster" },
    time: "full-time",
  },
  {
    id: "a1-associates",
    company: "A1 Associates",
    role: "Freelance",
    from: "2024",
    to: "2024",
    summary: "A Next.js landing site, top 5 on Google for the company name",
    description: [
      "Designed and built a responsive landing site with Next.js.",
      "SEO work that put the company in the **top 5 Google results** for its name.",
    ],
    mark: { value: "Top 5", label: "on Google" },
    time: "part-time",
  },
];

export const getWorkById = (id: string) => workExperience.find((w) => w.id === id);

/** "Nov 2025 – now", "Oct 2021 – Oct 2025", "2024". */
export const span = (w: WorkExperience) =>
  w.to === w.from ? w.from : `${w.from} – ${w.to ?? "now"}`;
