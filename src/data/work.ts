import { WorkExperience } from "@/types";

// Source: Ayush's résumé (26 Nov 2025).
// Wrap a phrase in **double asterisks** to highlight it.
export const workExperience: WorkExperience[] = [
  {
    id: "pilot",
    company: "Pilot",
    role: "Senior Software Engineer, Full Stack",
    from: "Oct 2025",
    to: null,
    place: "Remote",
    summary: "Fraud prevention, authorization, a hotel booking engine",
    description: [
      { topic: "How I work", text: "I own big pieces of work from start to finish: working out the problem, designing the system, splitting the work across the team, shipping it and checking it after launch." },
      { topic: "Fraud check", text: "Built a fraud check that weighs **50+ behavioural and transactional signals** across browsing, sign-in and payment, and sends unclear cases to a person with the evidence attached. It stopped an **estimated $15K–$20K** of booking fraud in its first six months." },
      { topic: "Permissions", text: "Designed permissions modelled on Google's Zanzibar, so access can be set down to a single resource, shared by **4 repositories** (backend, web, mobile)." },
      { topic: "Booking engine", text: "Rebuilt the hotel booking engine as small, traceable steps that run in the background. When a room sells out mid-booking, it offers other rooms and prices instead of failing." },
      { topic: "Design system", text: "Built the design system for web and mobile from Figma token exports, so both apps share one set of themes, styles and icons." },
      { topic: "Partner integrations", text: "Led the partner integrations for booking experiences and eSIMs, covering search, purchase and what happens after." },
      { topic: "SEO pages and tools", text: "Built generated SEO pages for points of interest, with hub navigation, and internal tools for adding, enriching and publishing hotels." },
      { topic: "Security and monitoring", text: "Tightened security and monitoring, with secrets in Google Secret Manager, errors in Sentry and sign-in by phone." },
    ],
    mark: { value: "$15–20K", label: "fraud stopped (est.)" },
    shows: [
      {
        drawing: "fraud",
        title: "Fraud check",
        line: "Weighs **50+ signals** and sends unclear cases to a person. Stopped an **estimated $15–20K** of fraud in six months.",
      },
      {
        drawing: "permissions",
        title: "Permissions",
        line: "One model, after Google's Zanzibar, down to a single resource, shared by **4 repos**.",
      },
      {
        drawing: "booking",
        title: "Hotel booking engine",
        line: "Small steps in the background; a sold-out room offers others instead of failing.",
      },
    ],
    also: ["Design system for web and mobile", "Partner integrations: experiences and eSIMs", "Generated SEO pages", "Security and monitoring"],
    time: "full-time",
  },
  {
    id: "agilon",
    company: "agilon Health",
    role: "Senior Software Engineer, Full Stack",
    from: "Mar 2023",
    to: "Oct 2025",
    place: "Gurugram, India",
    summary: "A Groovy monolith rebuilt as Spring Boot microservices",
    description: [
      { topic: "Microservices", text: "Broke a legacy Groovy monolith into Spring Boot services. It got **60% faster** and can now scale out." },
      { topic: "Clinical review", text: "Built the React module for reviewing clinical conditions. It made the review work quicker and contributed to an **estimated $10M** in revenue." },
      { topic: "Scheduled jobs", text: "Replaced a Kafka pipeline with scheduled Spring Boot jobs, and processing got **50% faster**." },
      { topic: "Recognition", text: "Received the CTO Recognition Award in 2024 for high-impact backend engineering." },
      { topic: "How I got here", text: "Joined when agilon Health acquired MphRx in Mar 2023, as a Software Engineer; promoted to Senior Software Engineer in Jul 2024." },
    ],
    mark: { value: "60%", label: "faster" },
    shows: [
      {
        drawing: "services",
        title: "Monolith to services",
        line: "Broke a Groovy monolith into Spring Boot services. **60% faster**, and it scales out.",
      },
      {
        drawing: "review",
        title: "Clinical review module",
        line: "A React module that made reviewing conditions quicker, helping an **estimated $10M** in revenue.",
      },
      {
        drawing: "jobs",
        title: "Kafka to scheduled jobs",
        line: "Swapped a Kafka pipeline for scheduled Spring Boot jobs. Processing got **50% faster**.",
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
    summary: "Native iOS and Android apps moved to one React Native codebase",
    description: [
      { topic: "React Native", text: "Worked on migrating the separate native iOS and Android apps to one shared React Native codebase. **Build times dropped sharply**, each feature was written once instead of twice, there was far less code to maintain, and the two apps reached **full feature parity**." },
      { topic: "How I got here", text: "Started my career here as a Software Engineer. agilon Health acquired MphRx in Mar 2023 and I moved across with the team." },
    ],
    mark: { value: "2 → 1", label: "codebases, full parity" },
    shows: [
      {
        drawing: "merge",
        title: "Two apps into one",
        line: "Native iOS and Android apps moved to **one React Native codebase**: each feature written once, **full feature parity**.",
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
