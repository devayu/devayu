import { Project } from "@/types";

// Sources: the earlier site data, Ayush's résumé (26 Nov 2025), the GitHub repos.
// Beacon and Logbase dates confirmed by Ayush (2025). The Kicks Store's year is
// 2022 in the old data but its repo activity is 2021: unconfirmed.
export const projects: Project[] = [
  {
    id: "beacon",
    title: "Beacon",
    kind: "Accessibility SaaS",
    description: "An accessibility checker that scans websites and helps teams decide what to fix first.",
    record: [
      "Browser-based scanning with Playwright and axe-core.",
      "Redis-backed asynchronous processing, so large scans run in the background.",
      "AI-assisted analysis of each violation, to help developers prioritise remediation.",
    ],
    techStack: ["React", "TypeScript", "Node.js", "Playwright", "axe-core", "Redis"],
    githubLink: "https://github.com/devayu/beacon",
    featured: true,
    year: "2025",
    status: "in-progress",
    context: "side project",
  },
  {
    id: "logbase",
    title: "Logbase",
    kind: "Analytics and monitoring",
    description: "A React event-tracking SDK with an analytics dashboard and uptime monitoring.",
    record: [
      "A React SDK for tracking custom events.",
      "A dashboard for usage visualisation, per project.",
      "Website uptime monitoring.",
    ],
    techStack: ["Next.js", "React", "Prisma", "Redis", "QStash"],
    githubLink: "https://github.com/devayu/logbase",
    liveLink: "https://logbase.vercel.app",
    featured: true,
    year: "2025",
    status: "completed",
    context: "side project",
    images: {
      desktop: "/work/logbase-1440.webp",
      mobile: "/work/logbase-390.webp",
      alt: "The Logbase landing page: Industrial-grade analytics made simple, on a dark ground.",
    },
  },
  {
    // From the live site (www.kalasatech.com, read 2026-12-07): Next.js on Vercel, styled with
    // Tailwind; title, description and sections as published; "© 2025" in its footer.
    id: "kalasa-tech",
    title: "Kalasa Tech",
    kind: "Client landing site",
    description: "A landing site for a technology partner that connects companies with offshore engineering teams.",
    record: [
      "Designed and built with Next.js and Tailwind CSS, responsive from phone to desktop.",
      "A hero with a drawn delivery pipeline, six capability areas, how they work, and a call to get in touch.",
    ],
    techStack: ["Next.js", "Tailwind CSS"],
    liveLink: "https://www.kalasatech.com",
    featured: true,
    year: "2025",
    status: "completed",
    context: "client work",
    images: {
      desktop: "/work/kalasa-1440.webp",
      mobile: "/work/kalasa-390.webp",
      alt: "The Kalasa Tech home page: Bridging ideas to execution, beside a diagram of a delivery pipeline.",
    },
  },
  {
    id: "a1-associates",
    title: "A1 Associates",
    kind: "Client landing site",
    description: "A responsive Next.js landing site that took the company into the top 5 Google results for its name.",
    record: [
      "Designed and built with Next.js, responsive from phone to desktop.",
      "SEO work that put the company in the top 5 Google results for its name.",
    ],
    techStack: ["Next.js", "SEO"],
    liveLink: "https://www.a1associates.ai",
    featured: true,
    year: "2024",
    status: "completed",
    context: "client work",
    images: {
      desktop: "/work/a1-1440.webp",
      mobile: "/work/a1-390.webp",
      alt: "The A1 Associates home page: Crafting solutions, building futures.",
    },
  },
  {
    id: "kicks-store",
    title: "The Kicks Store",
    kind: "E-commerce",
    description: "A sneaker store with Stripe checkout and Firebase-backed accounts and orders.",
    record: [
      "Home, new arrivals, product pages and order history.",
      "Secure checkout through Stripe.",
      "Firebase for backend services.",
    ],
    techStack: ["Next.js", "Stripe", "Firebase"],
    githubLink: "https://github.com/devayu/thekickstore",
    liveLink: "https://thekickstore.vercel.app",
    featured: true,
    year: "2022",
    status: "completed",
    context: "side project",
    images: {
      desktop: "/work/kicks-store-1440.webp",
      mobile: "/work/kicks-store-390.webp",
      alt: "The Kicks Store home page: New season, no limits, with a row of new arrivals.",
    },
  },
];

export const getProjectById = (id: string) => projects.find((p) => p.id === id);

export const statusLabel = (s: Project["status"]) =>
  s === "in-progress" ? "In progress" : s === "planned" ? "Planned" : "Shipped";
