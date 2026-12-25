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
    studio: "Studio",
    stack: "Stack",
    links: "Links",
  },
  context: {
    "side project": "Side project",
    "client work": "Client work",
    exploration: "Design exploration",
  } satisfies Record<Project["context"], string>,
  studio: "[Offspace](https://www.offspace.studio), created by me",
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
  // github.com/devayu/hush: README.md, docs/ARCHITECTURE.md (components, crypto, auth,
  // CLI run and cache), docs/DESIGN.md, Dockerfile, commits 2026-12-11 to 2026-12-23,
  // and hush.offspace.studio/security (read 2026-12-23).
  hush: {
    overview:
      "Keeping env files in sync across all my projects was getting hard to maintain, so I built hush for myself, then opened it up so anyone can create an account. You create a project, add secrets per environment, and run your app with hush run; the secrets go straight into the process and never touch disk.",
    how: [
      {
        title: "Three apps, one shared package",
        body: "A Bun workspaces monorepo: a Hono API on SQLite that owns auth, data and crypto; a Next.js dashboard that never touches the database; a CLI; and a shared package of zod schemas, error codes and name rules all three import.",
      },
      {
        title: "Three keys, each locked by the next",
        body: "Every write gets a fresh data key and is sealed with XChaCha20-Poly1305. That key is locked by the environment's key, and that one by a master key inside Google Cloud KMS. The ciphertext is bound to its org, project, environment, key name and version, so a row copied anywhere else won't decrypt.",
      },
      {
        title: "A way back if KMS is gone",
        body: "Every environment key is also locked with a second, offline recovery key. The server can lock with it but not open. Encrypted backups run every hour, and each one is checked to make sure every secret in it still opens before it's stored.",
      },
      {
        title: "Fails loudly, not quietly",
        body: "At boot the API decrypts a canary for every master key. If one doesn't match, it starts in locked mode and refuses every route instead of looking healthy over data it can't read.",
      },
      {
        title: "hush run",
        body: "The CLI fetches one environment's secrets and starts your command with them applied on top of your shell's env, forwarding signals and passing the exit code back. Non-prod runs use a short encrypted cache keyed by the OS keychain, so a brief outage doesn't stop work; prod environments always revalidate and never fall back.",
      },
      {
        title: "Dashboard behind a gate",
        body: "Sign-in is only reachable through the dashboard: the API answers auth routes only when the request carries a proxy secret. Values are masked at a fixed width so length never leaks, and a revealed value hides itself after 30 seconds, on Esc, or when you switch tabs.",
      },
      {
        title: "Sign-in that's hard to steal",
        body: "Passkeys, GitHub, or email and password with an authenticator app. hush asks who you are again before it creates a token or changes how you sign in, and after 10 different secrets in 24 hours the dashboard asks before it shows more.",
      },
      {
        title: "Tokens, audit and alerts",
        body: "API tokens are read or write, optionally pinned to one project or environment, and stored only as hashes. Reveals, exports, changes and sign-ins land in an audit log. You get an email about a sign-in from a new browser, a token on a new network, or a token that reads many secrets within an hour.",
      },
      {
        title: "Honest about the limits",
        body: "It isn't end-to-end encrypted: the server has to unlock a value to hand it to you or your app, and key names are stored readable. The security page says so, next to what is protected.",
      },
    ],
    stackNotes: [
      {
        piece: "SQLite",
        why: "One process, one file. At this size it's the simplest store to run and back up, and the values in it are ciphertext anyway.",
      },
      {
        piece: "Hono on Bun",
        why: "A small, fast API with middleware for request ids, client IP, rate limits and the locked-mode gate, and Bun runs the CLI from the same codebase.",
      },
      {
        piece: "Better Auth",
        why: "Sessions, passkeys, authenticator codes and GitHub sign-in mounted inside the API, with the dashboard proxying sign-in so the CSRF origin check holds.",
      },
      {
        piece: "Google Cloud KMS",
        why: "It holds the master key and never hands it out, so a stolen copy of the database isn't enough to open anything, and access can be cut in one place.",
      },
      {
        piece: "@noble/ciphers",
        why: "Audited, dependency-free XChaCha20-Poly1305, with random 24-byte nonces that are safe to generate per write.",
      },
    ],
  },

  // github.com/devayu/beacon: turbo.json, dockerfile, packages/{db,redis},
  // apps/web (actions/route/register-route.ts, actions/scan/schedule-scan.ts,
  // api/jobs/[statusId]/status, hooks/useScanStatus.ts, lib/auth.ts),
  // apps/scanner-engine (services/scanner.ts, worker/scan-worker.ts,
  // utils/screenshot.ts, utils/dark-mode.ts, services/uploadthing-storage.ts),
  // apps/ai-engine (worker/ai-worker.ts, services/priority-scorer.ts, utils/prompt.ts).
  beacon: {
    overview:
      "I started Beacon as a Playwright and axe-core scanner that ranks WCAG violations and explains how to fix them. I am now evolving it into a two-agent accessibility engineering system that groups violations across routes, traces them back to shared components, proposes tested code fixes in an isolated worktree, and rescans after a developer approves the PR.",
    how: [
      {
        title: "Scanning foundation (built)",
        body: "Set up as a Turborepo monorepo with a Next.js dashboard and background Node workers on BullMQ and Redis. The scanner opens pages in headless Chromium with Playwright, detects dark mode, runs axe-core across WCAG 2.0, 2.1, and 2.2, captures full-page and annotated screenshots, and writes structured violations to Postgres via Prisma.",
      },
      {
        title: "Beacon Agent (platform-level)",
        body: "Owns the accessibility layer across routes. It normalizes raw scan output, spots when dozens of violations come from one shared component, pulls WCAG and WAI-ARIA guidance, prioritizes what to fix first, and independently verifies outcomes once changes land.",
      },
      {
        title: "Website Agent (repo-level)",
        body: "Works inside a connected customer codebase. It inspects the repository structure, design system, and existing component conventions, locates the source file behind an issue, applies a targeted patch in an isolated git worktree, runs build and tests, and prepares a pull request.",
      },
      {
        title: "Three knowledge layers",
        body: "Global WCAG, WAI-ARIA, and axe-core documentation served through hybrid RAG with reranking; per-site AST and symbol code indexing so the agent reads only relevant files; and operational memory tracking which past component fixes passed verification and developer review.",
      },
      {
        title: "Shared harness & deterministic core",
        body: "Both agents run on one model-agnostic runtime for model adapters, tool calling, context assembly, tracing, and evals while keeping separate prompts and permissions. Crawling, scanning, grouping, tests, and verification stay deterministic software; models handle investigation, planning, and patches.",
      },
      {
        title: "Human approval & independent rescan",
        body: "Nothing merges automatically. A developer reviews and approves the proposed PR, then Beacon rescans the affected routes and compares real output against the original violations to mark each issue resolved or escalate what still fails.",
      },
    ],
    stackNotes: [
      {
        piece: "Playwright + axe-core",
        why: "Runs real headless browser checks across WCAG 2.0, 2.1, and 2.2 with DOM evidence and screenshots, packaged in Microsoft's Playwright Docker image.",
      },
      {
        piece: "BullMQ on Redis",
        why: "Headless browser crawls, model calls, and rescans belong in retryable background queues, never inside a web request.",
      },
      {
        piece: "Model-agnostic harness",
        why: "A shared adapter layer lets me compare Gemini, OpenAI, and smaller local models against the same accessibility eval dataset without rewriting application code.",
      },
      {
        piece: "Prisma + Supabase",
        why: "Stores scan history, structured violations, screenshots, and operational memory of past fixes and developer approvals in Postgres.",
      },
      {
        piece: "Isolated git worktrees",
        why: "Every proposed remediation builds and runs tests inside a clean sandbox before a developer ever reviews the PR.",
      },
    ],
  },

  // github.com/devayu/strata: README.md, ARCHITECTURE.md, packages/shared/src (humanFilter.ts,
  // references.ts, safety.ts, uri.ts), packages/server/src (adapters, discovery.ts, store.ts),
  // read 2026-12-25. The reason it exists is Ayush's own.
  strata: {
    overview:
      "I wanted one app to look at my Postgres and MongoDB data. The ones I found were either paid or not very intuitive, so I built Strata. It opens both kinds of database in the same workspace, it's free, and the code is public.",
    how: [
      {
        title: "One workspace, two databases",
        body: "The workspace is React, and it talks to a small API: Hono when you host it yourself, Rust inside the desktop app. Both speak to Postgres and MongoDB through their own drivers. Each database has its own adapter, so the interface asks for rows the same way on both.",
      },
      {
        title: "One way to filter",
        body: "You type status:Pending amount:>=500 has:phone, with your real field names and values suggested as you go. Strata turns that into parameterized SQL on Postgres and a $match on MongoDB.",
      },
      {
        title: "Ids you can follow",
        body: "MongoDB doesn't store foreign keys, so most tools leave you copying a 24-character id into a new tab. Strata reads the field name instead: userId points to users, org_id to organizations. Click the arrow to peek at the linked document, or jump to it.",
      },
      {
        title: "Aggregations without the brackets",
        body: "You build $match, $group, $sort, $project and $lookup from dropdowns filled with your own fields and collections, and switch to the raw JSON whenever you want it.",
      },
      {
        title: "Hard to break production",
        body: "Double-click a cell and the change waits next to the old value until you save it. A connection locked to read only refuses writes on the server. A DROP, a TRUNCATE, or a DELETE without a WHERE stops and asks you first.",
      },
      {
        title: "Connecting is a paste",
        body: "Paste a connection string or the whole line from your .env file, or pick a database it found running locally or in Docker. Passwords are encrypted with AES-256-GCM and stay on your machine.",
      },
      {
        title: "Desktop or your own server",
        body: "It runs as an app on macOS and Windows, or in the browser with one Docker command. The desktop builds are early previews and aren't signed by Apple yet, so macOS needs one extra step the first time you open it.",
      },
    ],
    stackNotes: [
      {
        piece: "Rust and Tauri",
        why: "The desktop app started on Electron. Moving it to Tauri took the Mac download from about 100 MB to under 5.",
      },
      {
        piece: "Hono",
        why: "The small API behind the version you host yourself.",
      },
      {
        piece: "Native database drivers",
        why: "Talking to each database directly keeps their own types and errors, which a shared layer on top would flatten.",
      },
      {
        piece: "CodeMirror",
        why: "The SQL and JSON editors, with highlighting and autocomplete.",
      },
      {
        piece: "Zod",
        why: "On the version you host, one set of schemas checks every request before it reaches a database.",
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
        body: "The repo holds the React SDK, a Next.js app that handles both the dashboard and ingest API, and the Express + Drizzle backend I started out with. Partway through I folded the API directly into Next.js route handlers and server actions with Prisma on Postgres, which made it simpler to ship and maintain.",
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
        body: "A brand identity, a printable, and a digital artwork don't belong in the same rigid template. Each kind of work gets its own layout, and larger projects can branch into sub-pages of their own.",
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
      "Kalasa Tech connects companies with offshore engineering teams. They needed a single clear page a busy buyer could scan in under a minute to see what they build, how their delivery process works, and how to get in touch.",
    how: [
      {
        title: "Built to scan in four beats",
        body: "Opens with 'Bridging ideas to execution' beside a custom drawn delivery pipeline so visitors grasp their model right away, then moves through six capability areas, how their teams operate, and a direct closing CTA.",
      },
      {
        title: "Server-rendered speed on Vercel",
        body: "Built with Next.js and Tailwind CSS so every heading and detail arrives straight in the initial HTML, keeping mobile loads fast and search indexing clean.",
      },
    ],
  },

  "a1-associates": {
    overview:
      "A1 Associates is an IT and business consulting firm that needed a credible web presence people could find by name and read cleanly on a phone. I designed and built a focused one-page site covering who they are, what they offer, and how to reach them.",
    how: [
      {
        title: "Clear hierarchy without clutter",
        body: "Organizes seven core services and a five-solution carousel under a clean intro and About section, ending in a direct contact form and email so prospects never have to hunt for a way to reach out.",
      },
      {
        title: "Fast static delivery",
        body: "Built on Next.js and hosted on Vercel as pre-rendered HTML so pages open quickly even on slow mobile connections.",
      },
      {
        title: "Search fundamentals that worked",
        body: "Set up proper metadata, keywords, robots.txt, and a sitemap. That SEO groundwork put the company into the top 5 Google results for its own name.",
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
    project: "hush",
    supply: [
      "A dashboard screenshot (the public pages don't show it); use a demo account with fake values.",
    ],
  },
  {
    project: "beacon",
    supply: [
      "The problem: who Beacon is for and what they do today without it.",
      "Key decisions: why Playwright and axe-core, how the Redis queue is shaped, what the AI analysis adds.",
      "Results: anything measured so far (sites scanned, users), only if real.",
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
