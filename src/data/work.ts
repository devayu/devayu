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
      "I own big pieces of work from start to finish: working out the problem, designing the system, splitting the work across the team, shipping it and checking it after launch.",
      "Built a fraud check that weighs **50+ behavioural and transactional signals** across browsing, sign-in and payment, and sends unclear cases to a person with the evidence attached. It stopped an **estimated $15K–$20K** of booking fraud in its first six months.",
      "Designed permissions modelled on Google's Zanzibar, so access can be set down to a single resource, shared by **4 repositories** (backend, web, mobile).",
      "Rebuilt the hotel booking engine as small, traceable steps that run in the background. When a room sells out mid-booking, it offers other rooms and prices instead of failing.",
      "Built the design system for web and mobile from Figma token exports, so both apps share one set of themes, styles and icons.",
      "Led the partner integrations for booking experiences and eSIMs, covering search, purchase and what happens after.",
      "Built generated SEO pages for points of interest, with hub navigation, and internal tools for adding, enriching and publishing hotels.",
      "Tightened security and monitoring, with secrets in Google Secret Manager, errors in Sentry and sign-in by phone.",
    ],
    mark: { value: "$15–20K", label: "fraud stopped (est.)" },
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
      "Broke a legacy Groovy monolith into Spring Boot services. It got **60% faster** and can now scale out.",
      "Built the React module for reviewing clinical conditions. It made the review work quicker and contributed to an **estimated $10M** in revenue.",
      "Replaced a Kafka pipeline with scheduled Spring Boot jobs, and processing got **50% faster**.",
      "Received the CTO Recognition Award in 2024 for high-impact backend engineering.",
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
    summary: "A Next.js landing site, and the SEO behind it",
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
