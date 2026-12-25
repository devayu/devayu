import { Project } from "@/types";

// Sources: the earlier site data, Ayush's résumé (26 Nov 2025), the GitHub repos.
// Beacon and Logbase dates confirmed by Ayush (2025). The Kicks Store's year is
// 2022 in the old data but its repo activity is 2021: unconfirmed.
export const projects: Project[] = [
  {
    // From github.com/devayu/hush (README, docs/ARCHITECTURE.md, docs/DESIGN.md, commits
    // 2026-12-11 to 2026-12-23) and the live site's landing and security pages, read 2026-12-23.
    id: "hush",
    studio: true,
    category: "product",
    title: "hush",
    kind: "Developer secrets manager",
    description:
      "A secrets manager for developers: keep env vars per project and environment, then run your app through the CLI and they're injected into the process, never written to disk.",
    record: [
      "One command, hush run, starts your app with an environment's secrets injected into the process; nothing lands in a .env file.",
      "Three layers of keys: every secret version has its own, locked by its environment's key, locked by a master key that never leaves Google Cloud KMS.",
      "Passkeys and authenticator sign-in, scoped tokens for CI, an audit log, and an email when a token turns up on a new network.",
    ],
    techStack: ["Bun", "Hono", "SQLite", "Better Auth", "Next.js"],
    liveLink: "https://hush.offspace.studio",
    featured: true,
    year: "2026",
    status: "completed",
    context: "side project",
    images: {
      desktop: "/work/hush-1440.webp",
      mobile: "/work/hush-390.webp",
      alt: "The hush landing page: a white halftone astronaut on cobalt blue holding a finger to the visor, between Your .env, kept quiet and Create an account.",
    },
  },
  {
    id: "beacon",
    studio: true,
    category: "product",
    title: "Beacon",
    kind: "AI accessibility platform",
    description:
      "An accessibility engineering platform evolving from a Playwright and axe-core WCAG scanner into a two-agent system that investigates root causes, patches code in isolated worktrees, and rescans to verify fixes.",
    record: [
      "Real browser scanning with Playwright and axe-core across WCAG 2.0, 2.1, and 2.2 on Redis-backed BullMQ queues.",
      "Two-agent architecture in progress: Beacon Agent groups violations via WCAG RAG while Website Agent patches shared components in an isolated git worktree.",
      "Deterministic scanning, test runs, and independent post-PR rescan verification kept separate from model reasoning.",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Playwright",
      "axe-core",
      "Prisma",
      "Supabase",
      "Redis",
    ],
    githubLink: "https://github.com/devayu/beacon",
    liveLink: "https://beacon.offspace.studio",
    featured: true,
    year: "2025",
    status: "in-progress",
    context: "side project",
    images: {
      desktop: "/work/beacon-1440.webp",
      mobile: "/work/beacon-390.webp",
      alt: "The Beacon landing page: Find what your page hides from people, over dark reeded glass, with a field to scan a page and a sample report below.",
    },
  },
  {
    // From github.com/devayu/strata (README, ARCHITECTURE.md, packages/shared and packages/server)
    // and strata.offspace.studio, read 2026-12-25.
    id: "strata",
    studio: true,
    category: "product",
    title: "Strata",
    kind: "Database client",
    description:
      "A free, open-source app for looking through and editing your Postgres and MongoDB data, on macOS, Windows, or your own server.",
    record: [
      "One filter syntax for both databases: type status:Pending amount:>=500 and it becomes SQL on Postgres or a query document on MongoDB.",
      "MongoDB ids turn into links. A userId opens the matching document in users without copying it into another tab.",
      "Edits wait as old and new values until you save them, and any connection can be locked to read only.",
    ],
    techStack: ["TypeScript", "React", "Rust", "Hono", "PostgreSQL", "MongoDB"],
    githubLink: "https://github.com/devayu/strata",
    liveLink: "https://strata.offspace.studio",
    featured: true,
    year: "2026",
    status: "completed",
    context: "side project",
    images: {
      desktop: "/work/strata-1440.webp",
      mobile: "/work/strata-390.webp",
      alt: "The end of the Strata landing page: Every layer. Finally quiet. over a dark oxblood ground crossed by a diagonal beam of orange light, with the name Strata in large faint letters.",
    },
  },
  {
    id: "logbase",
    category: "product",
    title: "Logbase",
    kind: "Analytics and monitoring",
    description:
      "A lightweight React SDK for tracking custom events, paired with a clean dashboard and scheduled uptime checks.",
    record: [
      "A small React SDK for tracking custom events and route changes.",
      "Per-project analytics dashboard with charts and CSV/JSON export.",
      "Scheduled uptime monitoring powered by QStash.",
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
      alt: "The Logbase landing page: See what happens in your app, over pixel-art mountains at sunset, above a sample analytics dashboard.",
    },
  },
  {
    id: "kicks-store",
    category: "product",
    title: "The Kicks Store",
    kind: "E-commerce",
    description:
      "A full sneaker shop built around Stripe checkout and Firebase-backed accounts and order history.",
    record: [
      "Full storefront: home, new arrivals, product pages, cart, and past orders.",
      "Checkout handled through Stripe with webhook-verified order creation.",
      "Google sign-in and Firestore order history.",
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
  {
    // From the live site (www.asthamaurya.com, read 2026-12-08: title, meta description, its
    // pages, Next.js); the per-type layouts and the admin portal are as Ayush describes them.
    id: "inkdabble",
    studio: true,
    category: "client",
    title: "INKDABBLE",
    kind: "Designer portfolio and CMS",
    description:
      "A portfolio for a graphic and fashion designer, with custom layouts per project type and an admin portal she runs herself.",
    record: [
      "Splits into her two worlds, fashion and graphic, with project pages and sub-pages inside them.",
      "Tailored layouts for each kind of work, so brand identities and printables aren't forced into one rigid template.",
      "An admin portal so she can add and edit projects anytime without touching code.",
    ],
    techStack: ["Next.js", "CMS"],
    liveLink: "https://www.asthamaurya.com",
    featured: true,
    year: "2026",
    status: "completed",
    context: "client work",
    images: {
      desktop: "/work/inkdabble-1440.webp",
      mobile: "/work/inkdabble-390.webp",
      alt: "The INKDABBLE home page: Fashion and Graphic, side by side, choose your path.",
    },
  },
  {
    // From the live site (www.kalasatech.com, read 2026-12-07): Next.js on Vercel, styled with
    // Tailwind; title, description and sections as published; "© 2025" in its footer.
    id: "kalasa-tech",
    category: "client",
    title: "Kalasa Tech",
    kind: "Client landing site",
    description:
      "A clean, fast landing site for a technology partner connecting companies with offshore engineering teams.",
    record: [
      "Designed and built with Next.js and Tailwind CSS, tuned from phone screens up to desktop.",
      "A hero with a custom drawn delivery pipeline, six capability areas, how they work, and a clear path to reach them.",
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
    category: "client",
    title: "A1 Associates",
    kind: "Client landing site",
    description:
      "A responsive Next.js landing site whose SEO work put the company in the top 5 Google results for its name.",
    record: [
      "Designed and built from scratch with Next.js, responsive across every screen size.",
      "Clean metadata, sitemap, and search fundamentals that put them in the top 5 Google results for their name.",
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
    id: "fizzerama",
    category: "lab",
    title: "Fizzerama!",
    kind: "Pop Art exploration",
    description:
      "Can Pop Art's loud look be easy to look at? A shop for a made-up soda, printed like a silkscreen.",
    record: [
      "A full shop for an invented soda, laid out like a real drinks brand's site: variety packs, six flavours, reviews, a cart, a store finder and a mix-your-own six.",
      "3D cartons in CSS: the brand on every face, the cans visible in the lid, the back of the pack worked out from what's in the box.",
      "Every surface printed in flat inks with a black key screen pulled off-register; motion steps like a press, never glides.",
      "Lives inside this portfolio and loads only when you step in; the portfolio's water turns into the print on the way.",
    ],
    techStack: ["Next.js", "CSS 3D", "Web Audio"],
    year: "2026",
    status: "completed",
    context: "exploration",
    href: "/lab/fizzerama/how",
    images: {
      desktop: "/work/fizzerama-1440.webp",
      mobile: "/work/fizzerama-390.webp",
      alt: "Fizzerama!: a silkscreen run of soda cans behind a big yellow Variety Six carton.",
    },
  },
  {
    id: "plainly",
    category: "lab",
    title: "plainly",
    kind: "Bauhaus exploration",
    description: "Can everyday things be cheap, useful and still art? A Bauhaus shop for chairs, lamps and a teapot.",
    record: [
      "A full shop for an invented company, laid out like a real furniture brand's site: a catalogue, a chair you build, a set for one room, samples, showrooms and a cart.",
      "Every product is a loose catalogue sheet, as the Bauhaus sold its own: a plain drawing, the sizes, what it's good for, the price.",
      "Colour has a job: red marks what you can do, each family has its own colour. One alphabet, lowercase; motion only to show how things work.",
    ],
    techStack: ["Next.js", "SVG", "Web Audio"],
    year: "2026",
    status: "completed",
    context: "exploration",
    href: "/lab/plainly/how",
    images: {
      desktop: "/work/plainly-1440.webp",
      mobile: "/work/plainly-390.webp",
      alt: "plainly: a steel tube chair, a glass lamp, nesting tables and a teapot drawn on one floor line, beside the words good things for every home.",
    },
  },
  {
    id: "hat-night",
    category: "lab",
    title: "Hat Night",
    kind: "Dada exploration",
    description: "Can nonsense still tell you when to turn up? A Dada cabaret whose running order comes from a hat.",
    record: [
      "A venue site for an invented Friday cabaret of sound poems and noise: this week's running order, the coming Fridays, a box office, members, your visit, questions.",
      "The running order is drawn from Tzara's hat once per visit, then kept: chance with rules you can see. Dates, prices and doors never move.",
      "Headings set from a small typecase of four faces, mixed by word, with one red word; cut paper with hard edges; a sound poem made live.",
    ],
    techStack: ["Next.js", "Seeded chance", "Web Audio"],
    year: "2026",
    status: "completed",
    context: "exploration",
    href: "/lab/hat-night/how",
    images: {
      desktop: "/work/hat-night-1440.webp",
      mobile: "/work/hat-night-390.webp",
      alt: "Hat Night: a cabaret poster with HAT NIGHT overprinted in red and cut-up syllables scattered around the bill.",
    },
  },
  {
    id: "side-by-side",
    category: "lab",
    title: "Side by Side",
    kind: "Cubism exploration",
    description: "Can you show every side of a café and still say when it's open? A Cubist café and dance hall.",
    record: [
      "A café site laid out like a real Paris café's: hours, tonight's music in two sets, a papier-collé menu, booking, your visit and the room's history.",
      "The still life on the table is built of flat planes that each change view as you walk round it; nothing turns in 3D.",
      "The page starts in ochre and umber and earns its colour with the dance nights; stencilled letters live in the pictures, never in the facts.",
    ],
    techStack: ["Next.js", "CSS", "Web Audio"],
    year: "2026",
    status: "completed",
    context: "exploration",
    href: "/lab/side-by-side/how",
    images: {
      desktop: "/work/side-by-side-1440.webp",
      mobile: "/work/side-by-side-390.webp",
      alt: "Side by Side: a Cubist still life of a cup, a glass, a bottle and a trumpet on a café table.",
    },
  },
  {
    id: "slow-turn",
    category: "lab",
    title: "the Slow Turn",
    kind: "Technical drawing exploration",
    description: "Can a whole tower be explained in everyday words? A twisting tower's sales site, after Thing Explainer.",
    record: [
      "A full drawing set for an invented 45-floor tower: the whole building, its pieces pulled apart, flat views, floor plans and a visit form.",
      "A 3D wireframe projected in the browser: walk round it, change its floors and its twist, cut it open, and every dimension redraws.",
      "Every part named in plain words, after Thing Explainer; measurements in one red, on drafting paper or blueprint.",
    ],
    techStack: ["Next.js", "SVG", "3D projection"],
    year: "2026",
    status: "completed",
    context: "exploration",
    href: "/lab/slow-turn/how",
    images: {
      desktop: "/work/slow-turn-1440.webp",
      mobile: "/work/slow-turn-390.webp",
      alt: "The Slow Turn: a twisting tower drawn as a wireframe on drafting paper, its height and widths marked in red.",
    },
  },
  {
    id: "flow",
    category: "lab",
    title: "Flow",
    kind: "Flowing UI concept",
    description:
      "Where this portfolio's design came from: what water does, turned into rules for the interface.",
    record: [
      "Water takes the shape of what holds it, so content is poured from one container into the next instead of swapping screens.",
      "Water has no straight edges, so the site has tide lines where it would usually have rules.",
      "A sketch where you can try each idea: the same amount of water shared out on hover, containers that move with weight, words that never bend.",
    ],
    techStack: ["WebGL2", "SDF shaders", "Next.js"],
    year: "2026",
    status: "completed",
    context: "exploration",
    href: "/lab/flow",
    images: {
      desktop: "/work/flow-1440.webp",
      mobile: "/work/flow-390.webp",
      alt: "The Flow prototype: the claim above a single body of still water.",
    },
  },
];

export const getProjectById = (id: string) => projects.find((p) => p.id === id);

/** The three ways into the work. Each has its own page at /work/<slug>. */
export const categories = [
  {
    id: "product",
    slug: "products",
    label: "Products",
    line: "Apps I built from scratch: idea, backend, interface, and all.",
    intro:
      "Products I built on my own time because I wanted them to exist, handling the data, the backend, the UI, and ~~probably too many~~ late-night details.",
    deck: ["hush", "beacon", "strata", "logbase"],
  },
  {
    id: "client",
    slug: "client-sites",
    label: "Client sites",
    line: "Sites I've designed and shipped for real people and teams.",
    intro:
      "Sites I've designed and built for real clients, now through my studio, [Offspace](https://www.offspace.studio). They run from focused one-page launches to a designer portfolio with its own custom admin portal.",
    deck: ["inkdabble", "a1-associates", "kalasa-tech"],
  },
  {
    id: "lab",
    slug: "design-explorations",
    label: "Design explorations",
    line: "Visual ideas pushed all the way into live pages you can play with.",
    intro:
      "My sandbox for pushing visual ideas ~~way further~~ than a normal brief allows. Each one pairs the thinking behind it with a live interactive page you can step into.",
    deck: ["fizzerama", "flow", "slow-turn"],
  },
] as const satisfies {
  id: Project["category"];
  slug: string;
  label: string;
  line: string;
  intro: string;
  /** The screenshots stacked on the home page, front to back. */
  deck: string[];
}[];

export type Category = (typeof categories)[number];
export const categoryOf = (p: Project) =>
  categories.find((c) => c.id === p.category)!;
/** Where a project's row goes: its own page, or, for a design exploration, the exploration. */
export const projectHref = (p: Project) => p.href ?? `/work/${p.id}`;
export const inCategory = (id: Project["category"]) =>
  projects.filter((p) => p.category === id);

export const statusLabel = (s: Project["status"]) =>
  s === "in-progress" ? "In progress" : s === "planned" ? "Planned" : "Shipped";
