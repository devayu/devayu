// /work and /work/[slug] copy. Owned by the work page. Facts (names, years,
// stacks, links, record lines) come from src/data/projects.ts and src/data/work.ts;
// this file holds only words. Voice: first person, Ayush talking to the visitor.
import type { Project } from "@/types";

export const workPage = {
  n: "01",
  title: "Work",
  intro:
    "A mix of products I've built from scratch, sites designed for clients, and a lab where I let myself ~~get a little weird~~ with visual ideas. Scroll past those for the day jobs where most of my engineering happens.",
  projectsHeading: "Projects",
  jobsHeading: "Where I've worked",
  jobsLink: "See full experience",
  jobsColumns: { no: "No.", from: "When", where: "Company", what: "What I worked on", mark: "Impact" },
  since: "Since",
};

export const projectPage = {
  recordHeading: "The basics",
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
  caption: (title: string) => `${title}, live on desktop and mobile, December 2026.`,
  mobileAlt: (title: string) => `${title} on a phone.`,
  noScreenshot: (title: string) =>
    `No screenshot of ${title} just yet. I'm still actively building it, though you can follow along on GitHub as it comes together.`,
  repoLink: "Follow it on GitHub",
  overviewHeading: "What it's about",
  howHeading: "How it's built",
  howColumns: { no: "No.", part: "Part", how: "How it works" },
  stackHeading: "Why I picked this stack",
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
      "Most accessibility tools dump a scary wall of errors on you and leave you guessing where to start. Beacon scans the pages you care about and puts every violation in priority order, with a plain-English explanation, a concrete technical fix, and a score for what ~~actually~~ matters most. I'm still actively building it.",
    how: [
      {
        title: "Three apps, one repo",
        body: "Set up as a Turborepo monorepo on pnpm. A Next.js web app handles accounts, pages, and results; two Node workers (the scanner engine and the AI engine) do the heavy lifting in the background; shared packages hold the Prisma client, Redis connection, and logger.",
      },
      {
        title: "Scans stay out of the web request",
        body: "Kicking off a scan writes a job to Postgres, drops it onto a BullMQ queue in Redis, and returns right away. The scanner worker picks it up with three retry attempts and exponential backoff if a page flakes out.",
      },
      {
        title: "The scan itself",
        body: "The worker opens the page in headless Chromium with Playwright and runs axe-core against WCAG 2.0, 2.1, and 2.2 plus axe's best practices. Before scanning, it checks how the site handles dark mode (media query, stored theme, cookies, classes) so it tests the right surface.",
      },
      {
        title: "Screenshots that show you where",
        body: "It captures a clean full-page screenshot, then outlines every failing element with its rule ID and takes a second one. Both go to UploadThing, and the violations are written to Postgres in a single transaction.",
      },
      {
        title: "A second queue for AI scoring",
        body: "Next, the scanner hands the job off to an AI queue. That worker sends violations to Gemini ten at a time and asks for six scores per issue: impact, reach, frequency, legal risk, how far one fix carries, and effort. I weight those into one priority (urgent, high, medium, or low), and if the model ever returns something unusable, it safely falls back to axe's own impact rating.",
      },
      {
        title: "Live progress you can watch",
        body: "Each stage writes its status to a Redis key with a two-hour TTL. The dashboard polls a status endpoint so you can watch a scan move cleanly from scanning, to screenshots, to AI analysis, to done.",
      },
    ],
    stackNotes: [
      {
        piece: "BullMQ on Redis",
        why: "Headless browsers and model calls are slow, so they belong in background queues with retries, never inside a web request.",
      },
      {
        piece: "Playwright Docker image",
        why: "The scanner ships in Microsoft's Playwright image so all the browser binaries are already baked in.",
      },
      {
        piece: "Gemini and OpenAI",
        why: "Scoring runs on Gemini 2.5 Flash at temperature 0 by default, with OpenAI wired in as a backup provider.",
      },
      {
        piece: "Better Auth",
        why: "Email and password accounts stored right in the same Postgres database via its Prisma adapter.",
      },
      {
        piece: "UploadThing",
        why: "Stores the full-page screenshots so the scanner worker can clean up its local copies right after upload.",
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
      "I built Logbase as a lightweight way to track custom events and watch uptime without bolting on three heavy tools. You spin up a project, grab an API key, drop a tiny React SDK into your app, and events show up per project, with scheduled uptime checks and charts on the premium plan.",
    how: [
      {
        title: "SDK, app, and an earlier backend",
        body: "The repo holds the React SDK, a Next.js app that handles both the dashboard and ingest API, and the Express + Drizzle backend I started out with. Partway through I folded the API directly into Next.js route handlers and server actions with Prisma on Postgres. It's ~~much~~ simpler to ship.",
      },
      {
        title: "The React SDK",
        body: "One tracker instance per page, kept on window so React re-renders never duplicate it, wrapped in a provider and a useTracker hook. init validates the API key; trackEvent posts the event with path and user agent, and deduplicates repeat hits on the same path within two seconds.",
      },
      {
        title: "Automatic page views",
        body: "Turn on autoTrackRoutes and the SDK hooks into Next.js Router or React Router, or patches history.pushState and replaceState if neither is there. The server controls who gets it, enabling it during the key check for premium projects.",
      },
      {
        title: "Event ingest",
        body: "The track endpoint looks up the project by its bearer key and rejects events if the project is paused. It enriches city, region, and country from the IP via ipinfo, tags the device type from the user agent, and stores the event as JSON in Postgres.",
      },
      {
        title: "Scheduled uptime checks",
        body: "Adding a monitoring URL spins up an hourly QStash schedule for that project. Each run pings the URL and logs response time and status; the dashboard computes availability, average latency, and current uptime straight from those logs.",
      },
      {
        title: "The dashboard",
        body: "Every project gets an overview with charts, a full event table you can export as CSV or JSON, an uptime view, and settings for API keys, plan, and SDK setup.",
      },
    ],
    stackNotes: [
      {
        piece: "QStash",
        why: "Drives the cron-based uptime checks and cryptographically signs every request, so the check endpoint only trusts QStash.",
      },
      {
        piece: "Upstash Redis",
        why: "Stores login sessions as random IDs with a five-day expiry. I wrote the auth layer myself: scrypt password hashes compared in constant time behind an httpOnly cookie.",
      },
      {
        piece: "Prisma on Postgres",
        why: "Holds projects, events, accounts, and uptime logs cleanly, with each project's plan and paused flag right on the row.",
      },
      {
        piece: "Recharts",
        why: "Renders the event volume and response-time charts.",
      },
    ],
  },

  // www.asthamaurya.com, read 2026-12-08 (title, meta description, home page); the layouts
  // per project type and the admin portal are as Ayush describes them.
  inkdabble: {
    overview:
      "INKDABBLE is the portfolio I designed and built for Astha Maurya, a graphic and fashion designer. It opens with a split between her two worlds, fashion and graphic, and showcases her brand identities, printables, digital artwork, and client work, backed by an admin portal she uses to run it herself.",
    how: [
      {
        title: "Two doors in",
        body: "The home page splits right down the middle: Fashion (editorial and couture) on one side, Graphic (visual and digital) on the other. You pick which world you want to step into before seeing any projects.",
      },
      {
        title: "Tailored layouts per project type",
        body: "A brand identity, a printable, and a digital artwork ~~really~~ shouldn't be squeezed into the same rigid template. Each kind of work gets its own layout, and larger projects can branch into sub-pages of their own.",
      },
      {
        title: "An admin portal built for her",
        body: "She adds, edits, and rearranges her projects directly in a custom admin portal, so the site grows alongside her work without needing me to push code.",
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
      "Kalasa Tech connects companies with offshore engineering teams and delivery talent. I designed and built their landing site as a crisp, single-page story explaining what they do, how they deliver, and how to reach them cleanly from phone to desktop.",
    how: [
      {
        title: "One page, four clear beats",
        body: "Opens with their line ('Bridging ideas to execution') beside a custom drawn delivery pipeline, walks through six capability areas from product engineering to legacy modernisation, explains how they work, and closes with a direct call to talk.",
      },
      {
        title: "Fast, server-rendered HTML",
        body: "Built with Next.js and Tailwind CSS on Vercel, so every heading and detail arrives straight in the initial HTML without waiting on client-side loading.",
      },
    ],
  },

  "a1-associates": {
    overview:
      "A1 Associates is an IT and business consulting firm. I designed and built a focused one-page landing site that introduces who they are, lays out their services and solutions clearly, and makes getting in touch effortless on any screen.",
    how: [
      {
        title: "Structured for quick scanning",
        body: "Leads with 'Crafting solutions, building futures', followed by an About section, their seven core services, a five-solution carousel, and a closing contact section with a form and direct email.",
      },
      {
        title: "Clean Next.js delivery",
        body: "Shipped on Next.js and Vercel with static HTML out of the box so pages load fast on mobile connections.",
      },
      {
        title: "Search fundamentals that worked",
        body: "Set up proper metadata, keywords, robots.txt, and a sitemap, helping the company land in the top 5 Google results for its own name.",
      },
    ],
  },

  // github.com/devayu/thekickstore: README.md, docs/tech_stack.md, package.json,
  // pages/index.js, pages/products/all.js, pages/product.js, pages/cart.js,
  // pages/user.js, pages/api/create-checkout-session, pages/api/webhook,
  // pages/api/auth/[...nextauth].js, store/store.js, store/slices/cartSlice.js.
  "kicks-store": {
    overview:
      "The Kicks Store is an end-to-end sneaker shop I built to cover the whole e-commerce loop: browsing new arrivals and the full catalogue, adding pairs to a persistent cart, paying through Stripe, and viewing past orders in your account.",
    how: [
      {
        title: "Stripe doubles as the catalogue",
        body: "Products and prices (in rupees) live right inside Stripe. The home and catalogue pages pull them at build time, while each product page fetches its sneaker on demand.",
      },
      {
        title: "A cart that survives a refresh",
        body: "Cart state lives in a Redux Toolkit slice backed by redux-persist in browser storage, so closing the tab never wipes out what you picked.",
      },
      {
        title: "Real Stripe checkout",
        body: "Checking out posts the cart to an API route that spins up a Stripe Checkout session with prices, India shipping, and the buyer's email, then hands off straight to Stripe.",
      },
      {
        title: "Orders written by a webhook",
        body: "Once payment clears, Stripe hits a webhook route that verifies the raw body signature before writing the order (amount, payment, items, timestamp) to Firestore under the buyer's email.",
      },
      {
        title: "Google accounts & order history",
        body: "Sign in with Google through NextAuth, and the account page pulls your past orders from Firestore on the server, newest first.",
      },
    ],
    stackNotes: [
      {
        piece: "Firebase",
        why: "Firestore stores completed orders; the Stripe webhook writes them server-side via the Admin SDK.",
      },
      {
        piece: "Redux Toolkit",
        why: "Keeps cart state shared cleanly between product pages and the cart view.",
      },
      {
        piece: "Next.js 11 and SCSS modules",
        why: "Pages router combining static and server-rendered views, with scoped SCSS modules per page and component.",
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
