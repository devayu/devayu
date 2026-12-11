import { SocialLink } from "@/types";

// Source: Ayush's résumé (26 Nov 2025) and the earlier site data.
// Email: the résumé's address is used. The earlier site showed ayushmaurya36@gmail.com;
// change it here if that one should be public instead.
export const personalInfo = {
  name: "Ayush Maurya",
  handle: "devayu",
  title: "Senior Software Engineer, Full Stack",
  shortTitle: "Full stack engineer",
  years: "5+",
  location: "India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  email: "ayushmaurya.work@gmail.com",
  calendarLink: "https://cal.com/idntknw/quick-chat",
  currentProject: {
    name: "Beacon",
    href: "https://github.com/devayu/beacon",
    blurb: "an accessibility checker that scans websites and helps teams decide what to fix first",
  },
  award: { name: "CTO Recognition Award", from: "agilon Health", for: "high-impact backend engineering", year: "2024" },
  education: { school: "Sharda University", degree: "B.Tech in Computer Science", years: "2018 – 2022" },
};

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/devayu", note: "Code, side projects, and experiments" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/ayushmaurya-work/", note: "The formal work history" },
  { name: "X", url: "https://x.com/idntkno_w", note: "Short notes and updates in passing" },
];

/** The skills that carry most of the work, then the rest, from the résumé. */
export const skills = {
  core: ["TypeScript", "React", "Next.js", "Node.js", "Spring Boot", "PostgreSQL"],
  groups: [
    { name: "Languages", items: ["TypeScript", "JavaScript", "Java", "Python", "SQL"] },
    {
      name: "Frontend and mobile",
      items: ["React", "Next.js", "React Native", "Redux", "Zustand", "TanStack Query", "Tailwind CSS", "Material UI"],
    },
    {
      name: "Backend and data",
      items: ["Node.js", "Spring Boot", "GraphQL", "PostgreSQL", "MongoDB", "Redis", "Prisma", "Kafka", "Airflow"],
    },
    {
      name: "Cloud and DevOps",
      items: ["AWS", "GCP", "Firebase", "Docker", "Jenkins", "CI/CD", "Sentry", "Grafana", "Prometheus"],
    },
  ],
};
