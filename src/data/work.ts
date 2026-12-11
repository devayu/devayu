import { WorkExperience } from "@/types";

// Source: Ayush's résumé (26 Nov 2025).
// Wrap a phrase in **double asterisks** to highlight it.
export const workExperience: WorkExperience[] = [
  {
    id: "pilot",
    company: "Pilot",
    role: "Senior Software Engineer, Full Stack",
    from: "Nov 2025",
    to: null,
    place: "Remote",
    summary: "Stopped booking fraud, unified permissions across 4 repos, and rebuilt the hotel booking engine",
    description: [
      { topic: "How I work", text: "I own big features from the first spec to production: scoping the problem, designing the architecture, splitting work across the team, and watching how it behaves after launch." },
      { topic: "Fraud check", text: "Built a multi-stage fraud check that weighs **50+ behavioural and transactional signals** across browsing, sign-in, and payment. Grey-area cases go to a human reviewer with all the evidence attached. It stopped an **estimated $15K–$20K** in booking fraud within its first six months." },
      { topic: "Permissions", text: "Designed an authorization model inspired by Google's Zanzibar so access can be controlled down to a single resource, shared across **4 repositories** (backend, web, and mobile)." },
      { topic: "Booking engine", text: "Re-architected the hotel booking engine into small, traceable async steps. When a room sells out mid-checkout, it recovers automatically and offers alternative rooms and rates instead of hitting the user with an error." },
      { topic: "Design system", text: "Built a shared design system for web and mobile straight from Figma tokens, so both apps pull from one source of truth for themes, styles, and icons." },
      { topic: "Partner integrations", text: "Led the partner integrations for booking experiences and eSIMs, covering search, checkout, and post-booking flows." },
      { topic: "SEO pages and tools", text: "Built programmatic SEO pages for points of interest with hub navigation, plus internal tools for adding, enriching, and publishing hotel inventory." },
      { topic: "Security and monitoring", text: "Hardened production security and observability: secrets in Google Secret Manager, error tracking in Sentry, and phone-based sign-in." },
    ],
    mark: { value: "$15–20K", label: "fraud stopped (est.)" },
    shows: [
      {
        drawing: "fraud",
        title: "Fraud check",
        line: "Weighs **50+ signals** and routes grey-area cases to a person with evidence. Stopped an **estimated $15–20K** of fraud in six months.",
      },
      {
        drawing: "permissions",
        title: "Permissions",
        line: "One Zanzibar-style model down to a single resource, shared cleanly across **4 repos**.",
      },
      {
        drawing: "booking",
        title: "Hotel booking engine",
        line: "Async steps with automatic recovery. If a room sells out mid-booking, it offers alternatives instead of failing.",
      },
    ],
    also: ["Shared web & mobile design system", "Partner integrations: experiences & eSIMs", "Programmatic SEO pages", "Security & monitoring"],
    time: "full-time",
  },
  {
    id: "agilon",
    company: "agilon Health",
    role: "Senior Software Engineer, Full Stack",
    from: "Mar 2023",
    to: "Oct 2025",
    place: "Gurugram, India",
    summary: "Broke a legacy Groovy monolith into Spring Boot services (60% faster) and built a clinical review tool",
    description: [
      { topic: "Microservices", text: "Rebuilt a legacy Groovy monolith into Spring Boot microservices. It ran **60% faster** and could finally scale horizontally." },
      { topic: "Clinical review", text: "Built a React module that sped up clinical condition reviews for care teams, supporting an **estimated $10M** in revenue." },
      { topic: "Scheduled jobs", text: "Replaced an over-complicated Kafka pipeline with scheduled Spring Boot jobs. Processing ran **50% faster** and became far easier to operate." },
      { topic: "Recognition", text: "Received the CTO Recognition Award in 2024 for high-impact backend engineering." },
      { topic: "How I got here", text: "Joined when agilon Health acquired MphRx in Mar 2023 as a Software Engineer, and was promoted to Senior Software Engineer in Jul 2024." },
    ],
    mark: { value: "$10M", label: "est. revenue impact" },
    shows: [
      {
        drawing: "services",
        title: "Monolith to services",
        line: "Split a legacy Groovy monolith into Spring Boot services. **60% faster**, and built to scale out.",
      },
      {
        drawing: "review",
        title: "Clinical review module",
        line: "A React workflow that sped up clinical condition reviews, behind an **estimated $10M** in revenue.",
      },
      {
        drawing: "jobs",
        title: "Kafka to scheduled jobs",
        line: "Swapped a heavy Kafka pipeline for scheduled Spring Boot jobs. **50% faster** and simpler to maintain.",
      },
    ],
    alsoTitle: "Also",
    also: ["CTO Recognition Award, 2024", "Promoted to Senior Software Engineer, Jul 2024"],
    time: "full-time",
  },
  {
    id: "mphrx",
    company: "MphRx",
    role: "Software Engineer, Full Stack",
    from: "Oct 2021",
    to: "Mar 2023",
    place: "Gurugram, India",
    note: "acquired by agilon Health",
    summary: "Merged separate iOS and Android apps into one shared React Native codebase",
    description: [
      { topic: "React Native", text: "Helped migrate separate native iOS and Android apps into one shared React Native codebase. **Build times dropped sharply**, features stopped being written twice, and both apps finally reached **full feature parity**." },
      { topic: "How I got here", text: "Where I started my career as a Software Engineer. When agilon Health acquired MphRx in Mar 2023, I moved over with the team." },
    ],
    mark: { value: "2 → 1", label: "codebases, full parity" },
    shows: [
      {
        drawing: "merge",
        title: "Two apps into one",
        line: "Merged native iOS and Android apps into **one React Native codebase**: built once, with **full feature parity**.",
      },
    ],
    alsoTitle: "Also",
    also: ["Where my career started, Oct 2021", "Moved to agilon Health with the team, Mar 2023"],
    time: "full-time",
  },
];

export const getWorkById = (id: string) => workExperience.find((w) => w.id === id);

/** "Oct 2025 – now", "Oct 2021 – Oct 2025", "2024". */
export const span = (w: WorkExperience) =>
  w.to === w.from ? w.from : `${w.from} – ${w.to ?? "now"}`;
