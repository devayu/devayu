// /work and /work/[slug] copy. Owned by the work page. Facts (names, years,
// stacks, links, record lines) come from src/data/projects.ts and src/data/work.ts;
// this file holds only words. Voice: first person, Ayush talking to the visitor.
import type { Project } from "@/types";

export const workPage = {
  n: "01",
  title: "Work",
  intro:
    "Products I've built end to end, sites for clients, and the lab, where I try out ideas in full. Under them, the jobs where most of my work happens.",
  projectsHeading: "Projects",
  jobsHeading: "Where I've worked",
  jobsLink: "Full history",
  jobsColumns: { no: "No.", from: "When", where: "Company", what: "What", mark: "Impact" },
  since: "Since",
};

export const projectPage = {
  recordHeading: "The record",
  builtHeading: "What it does",
  figureHeading: "As it stands",
  columns: { no: "No.", field: "Field", entry: "Entry", built: "What it does" },
  fields: {
    kind: "Kind",
    year: "Year",
    status: "Status",
    for: "For",
    stack: "Stack",
    links: "Links",
  },
  context: {
    "side project": "Side project",
    "client work": "Client work",
    exploration: "Design exploration",
  } satisfies Record<Project["context"], string>,
  live: "Live site",
  code: "Code",
  newTab: "(opens in a new tab)",
  /** Caption under the screenshots. The captures were taken from the live sites on 2026-12-07. */
  caption: (title: string) => `${title}, the live site on a desktop and a phone, December 2026.`,
  mobileAlt: (title: string) => `${title} on a phone.`,
  noScreenshot: (title: string) =>
    `There's no screenshot of ${title} yet. I'm still building it, and the code is on GitHub as it grows.`,
  repoLink: "Follow it on GitHub",
  overviewHeading: "Overview",
  howHeading: "How it's built",
  howColumns: { no: "No.", part: "Part", how: "How" },
  stackHeading: "Why these pieces",
  stackColumns: { no: "No.", piece: "Piece", why: "Why it's there" },
  nextLabel: "Next project",
  allWork: "All work",
};

export type ProjectStory = {
  /** What it is and who it's for, 2 to 3 sentences. */
  overview: string;
  /** How it works and how it's built, 3 to 6 parts. */
  how: { title: string; body: string }[];
  /** Why a piece of the stack is there, only where the code shows it. */
  stackNotes?: { piece: string; why: string }[];
};

/**
 * The long record for each project page, keyed by project id. Every sentence
 * comes from the project's own public code or README (sources noted per
 * project), or, for A1 Associates, from src/data and the live site.
 */
export const projectStories: Record<string, ProjectStory> = {
  // github.com/devayu/beacon: turbo.json, dockerfile, packages/{db,redis},
  // apps/web (actions/route/register-route.ts, actions/scan/schedule-scan.ts,
  // api/jobs/[statusId]/status, hooks/useScanStatus.ts, lib/auth.ts),
  // apps/scanner-engine (services/scanner.ts, worker/scan-worker.ts,
  // utils/screenshot.ts, utils/dark-mode.ts, services/uploadthing-storage.ts),
  // apps/ai-engine (worker/ai-worker.ts, services/priority-scorer.ts, utils/prompt.ts).
  beacon: {
    overview:
      "Beacon checks a website for accessibility problems and then puts them in order, so a team knows what to fix first. You register the pages you care about, run a scan, and every violation comes back with a plain explanation, a technical fix and a priority score. I'm still building it.",
    how: [
      {
        title: "Three apps, one repo",
        body: "It's a Turborepo monorepo on pnpm. A Next.js web app handles accounts, pages and results; two Node workers, the scanner engine and the AI engine, do the slow work; shared packages hold the Prisma client, the Redis connection and a logger.",
      },
      {
        title: "Scans leave the request",
        body: "Starting a scan writes a job to Postgres, puts it on a BullMQ queue in Redis and returns straight away. The scanner worker picks it up, with three attempts and exponential backoff if it fails.",
      },
      {
        title: "The scan",
        body: "The worker opens the page in headless Chromium with Playwright and runs axe-core against the WCAG 2.0, 2.1 and 2.2 rule sets plus axe's best practices. First it checks how the site does dark mode (media query, stored theme, cookies, classes) and sets up the scan to match.",
      },
      {
        title: "Screenshots that point",
        body: "It takes a full-page screenshot, then outlines every failing element with its rule id and takes a second one. Both go to UploadThing, and the violations are saved to Postgres in one transaction.",
      },
      {
        title: "A second queue for the AI",
        body: "The scanner then hands the job to an AI queue. That worker sends the violations to Gemini ten at a time and asks for six scores per issue: impact, reach, frequency, legal risk, how far one fix carries, and effort. I weight those into one score and sort each issue into urgent, high, medium or low; if the model's answer can't be used, the issue falls back to a score built from axe's own impact rating.",
      },
      {
        title: "Progress you can watch",
        body: "Each step writes its progress to a Redis key that lasts two hours. The dashboard polls a status endpoint and shows the scan moving from scanning, to screenshots, to AI analysis, to done.",
      },
    ],
    stackNotes: [
      {
        piece: "BullMQ on Redis",
        why: "Browser scans and model calls are slow, so they run as queued jobs with retries, never inside a web request.",
      },
      {
        piece: "Playwright Docker image",
        why: "The scanner engine ships in Microsoft's Playwright image, which already has the browsers it needs.",
      },
      {
        piece: "Gemini and OpenAI",
        why: "The scorer runs Gemini 2.5 Flash at temperature 0 by default; OpenAI is wired in as the other provider.",
      },
      {
        piece: "Better Auth",
        why: "Email and password accounts, stored in the same Postgres database through its Prisma adapter.",
      },
      {
        piece: "UploadThing",
        why: "Holds the screenshots, so the scanner can delete its local copies once they're uploaded.",
      },
    ],
  },

  // github.com/devayu/logbase: simple-log-sdk/src (core/tracker.ts,
  // react/TrackerProvider.tsx, react/useTracker.ts), simple-log-frontend
  // (prisma/schema.prisma, app/api/trackEvent, app/api/verifyProjectKey,
  // app/api/monitoring/check, actions/monitoring.ts, auth/core/session.ts,
  // lib/passwordHasher.ts, lib/dataExport.ts, app/dashboard/[projectId]/*),
  // simple-log-backend (Express and Drizzle), commit history (April to May 2025).
  logbase: {
    overview:
      "Logbase is event analytics and uptime monitoring for web apps. You create a project, get an API key, add a small React SDK to your app and send events; the dashboard shows them per project. On the premium plan it also checks your site on a schedule and charts whether it's up.",
    how: [
      {
        title: "SDK, app and an earlier backend",
        body: "The repo holds the SDK, a Next.js app that is both the dashboard and the ingest API, and the Express and Drizzle backend I started with. Partway through I moved the API into the Next.js app as route handlers and server actions, with Prisma on Postgres.",
      },
      {
        title: "The SDK",
        body: "One tracker instance per page, kept on window so it survives re-renders, wrapped in a React provider and a useTracker hook. init checks the API key; trackEvent posts the event with the path and user agent, and drops a repeat event for the same path within two seconds.",
      },
      {
        title: "Page views on their own",
        body: "With autoTrackRoutes on, the SDK listens to the Next.js router or React Router, and with neither it patches history.pushState and replaceState. The server decides who gets this: the key check only turns it on for premium projects.",
      },
      {
        title: "Ingest",
        body: "The track endpoint finds the project by its bearer key and refuses events for paused projects. It adds city, region and country from the IP through ipinfo, tags the device type from the user agent, and stores the event as JSON in Postgres.",
      },
      {
        title: "Uptime checks",
        body: "Setting a monitoring URL creates a QStash schedule for that project, hourly by default. Each run fetches the URL and logs the response time and whether it was offline; the dashboard works out availability, average response time and current uptime from those logs.",
      },
      {
        title: "The dashboard",
        body: "Each project has an overview with charts, a table of all events you can export as CSV or JSON, a monitoring view, and settings for the API key, plan and SDK setup.",
      },
    ],
    stackNotes: [
      {
        piece: "QStash",
        why: "Runs the uptime checks on a cron schedule and signs every call, so the check endpoint only answers QStash.",
      },
      {
        piece: "Upstash Redis",
        why: "Holds login sessions as random ids with a five-day expiry. I wrote that auth myself: scrypt password hashes, compared in constant time, behind an httpOnly cookie.",
      },
      {
        piece: "Prisma on Postgres",
        why: "The schema for projects, events, accounts and uptime logs, with each project's plan and paused state on the row.",
      },
      {
        piece: "Recharts",
        why: "Draws the event and response-time charts.",
      },
    ],
  },

  // www.asthamaurya.com, read 2026-12-08 (title, meta description, home page); the layouts
  // per project type and the admin portal are as Ayush describes them.
  inkdabble: {
    overview:
      "INKDABBLE is the portfolio of Astha Maurya, a graphic and fashion designer. It opens on a choice between her two worlds, fashion and graphic, and holds her brand identities, printables, digital artwork and client work. I designed and built it, along with the admin portal she uses to run it.",
    how: [
      {
        title: "Two doors",
        body: "The home page splits down the middle: Fashion, editorial and couture, on one side; Graphic, visual and digital, on the other. You choose a path before you see any work.",
      },
      {
        title: "Layouts by the kind of work",
        body: "A brand identity, a printable and a piece of digital artwork don't want the same page. Each kind of project gets its own layout, and a project can have sub-pages of its own.",
      },
      {
        title: "An admin portal",
        body: "She adds and edits her projects herself in an admin portal, so the site grows with her work without me in the loop.",
      },
    ],
  },

  // No public repo. From src/data/projects.ts and the live site
  // (www.a1associates.ai, read 2026-12-07: page sections, meta tags,
  // robots.txt, sitemap, served by Vercel).
  // www.kalasatech.com, read 2026-12-07: its HTML (title, meta description, headings) and the
  // response headers (Next.js on Vercel); Tailwind from its class names.
  "kalasa-tech": {
    overview:
      "Kalasa Tech is a global technology partner: it connects organisations with offshore engineering talent and delivery expertise. This is the landing site I designed and built for them, one page that says what they do, how they work and how to reach them, from a phone up to a desktop.",
    how: [
      {
        title: "One page, four stops",
        body: "A hero with their line, Bridging ideas to execution, and a drawn pipeline from idea to execution; six capability areas, from product engineering to legacy modernisation; how they work; and a closing call to build something together.",
      },
      {
        title: "Next.js and Tailwind, served as HTML",
        body: "The page is built with Next.js, styled with Tailwind CSS and served from Vercel, so the words are already in the HTML when it arrives.",
      },
    ],
  },

  "a1-associates": {
    overview:
      "A1 Associates is an IT and business consulting company, and this is the landing site I designed and built for them. It's one page that says who they are, lists what they do and gives people a way to reach them, from a phone up to a desktop.",
    how: [
      {
        title: "One page, five stops",
        body: "A hero with their line, Crafting solutions, building futures; an About section; their seven services; five solutions in a carousel; and a contact section with a form and their email.",
      },
      {
        title: "Next.js, served as HTML",
        body: "The page is built with Next.js and served from Vercel, so the words are already in the HTML when it arrives.",
      },
      {
        title: "Found by name",
        body: "The site carries a meta description and keywords, and a robots.txt that points to its sitemap. That SEO work put the company in the top 5 Google results for its name.",
      },
    ],
  },

  // github.com/devayu/thekickstore: README.md, docs/tech_stack.md, package.json,
  // pages/index.js, pages/products/all.js, pages/product.js, pages/cart.js,
  // pages/user.js, pages/api/create-checkout-session, pages/api/webhook,
  // pages/api/auth/[...nextauth].js, store/store.js, store/slices/cartSlice.js.
  "kicks-store": {
    overview:
      "The Kicks Store is a sneaker shop: you browse new arrivals and the full range, add pairs to a cart, pay through Stripe and see your past orders on your account page. It covers the whole path a shop needs, from catalogue to cart to payment to order history.",
    how: [
      {
        title: "Stripe is the catalogue",
        body: "Products and their prices, in rupees, live in Stripe. The home page and the all-products page fetch them at build time, and each product page fetches its sneaker when you open it.",
      },
      {
        title: "A cart that survives a reload",
        body: "The cart is a Redux Toolkit slice, saved to the browser's storage with redux-persist, so it's still there when you come back.",
      },
      {
        title: "Checkout",
        body: "The cart posts to an API route that creates a Stripe Checkout session with the cart's prices, shipping within India and the buyer's email. The browser then goes to Stripe to pay.",
      },
      {
        title: "Orders written by a webhook",
        body: "When a checkout completes, Stripe calls a webhook. The route checks Stripe's signature on the raw body, then writes the order (amount, payment, products, time) to Firestore under the buyer's email.",
      },
      {
        title: "Accounts",
        body: "You sign in with Google through NextAuth. The account page reads your orders from Firestore on the server, newest first.",
      },
    ],
    stackNotes: [
      {
        piece: "Firebase",
        why: "Firestore stores the orders; the webhook writes them with the Admin SDK, on the server.",
      },
      {
        piece: "Redux Toolkit",
        why: "Holds the cart, so the product pages that add to it and the cart page that reads it share one store.",
      },
      {
        piece: "Next.js 11 and SCSS modules",
        why: "Pages router with static and server-rendered pages, styled one SCSS module per page and component.",
      },
    ],
  },
};

/**
 * For Ayush, not for the page: what each project page still needs from you.
 * Nothing here is shown until you write it and it is wired into ProjectView.
 */
export const todo: { project: string; supply: string[] }[] = [
  {
    project: "beacon",
    supply: [
      "The problem: who Beacon is for and what they do today without it.",
      "Key decisions: why Playwright and axe-core, how the Redis queue is shaped, what the AI analysis adds.",
      "Results: anything measured so far (sites scanned, users), only if real.",
      "A screenshot once https://beacon-web.onrender.com responds (the harvest capture timed out).",
      "Scheduled scans: each page stores a schedule (weekly by default) but I found nothing in the code that runs it yet. Say if it does, and the page can mention it.",
      "Why the six AI factors and their weights (impact 25%, reach 20%, legal risk 20%, frequency 15%, reuse 10%, effort 10%).",
      "Lessons: what was hard about splitting the scan and the AI into two queues.",
    ],
  },
  {
    project: "logbase",
    supply: [
      "The problem: why build your own analytics and uptime monitoring.",
      "Key decisions: the SDK's API, Prisma and Redis, why QStash for scheduled checks.",
      "Results: real usage, if any (projects tracked, events per day).",
      "Why you moved from the Express and Drizzle backend to Next.js server actions and Prisma.",
      "Whether the Basic and Premium plans ever took payment, or were a gate for the demo.",
      "Why you wrote your own auth with Redis sessions instead of a library.",
    ],
  },
  {
    project: "kalasa-tech",
    supply: [
      "Confirm the year: the site's footer says 2025.",
      "Confirm the scope: design and build, or build from someone else's design; and permission to name the client.",
      "Anything measured since launch (leads, rankings), only if it was actually measured.",
    ],
  },
  {
    project: "a1-associates",
    supply: [
      "The brief from the client, in a sentence, and permission to name them on the page (they are named today from the site data).",
      "Key decisions: what the SEO work actually was. The live site has a meta description, keywords, robots.txt and a sitemap; confirm which of these you set up.",
      "Lessons from working with a client: brief, handover, who maintains it now.",
      "Results: the top 5 Google ranking is stated; when it was measured and for which query.",
      "A client quote, only if the client gives one in writing.",
    ],
  },
  {
    project: "kicks-store",
    supply: [
      "Confirm the year: the data says 2022, the repo activity is June to September 2021.",
      "The problem and what you learned: a store built to learn Stripe and Firebase, or for someone?",
      "Key decisions: why Stripe as the product catalogue instead of a database.",
      "Lessons: what you'd do differently today.",
    ],
  },
];
