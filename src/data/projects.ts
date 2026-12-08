import { Project } from "@/types";

// Sources: the earlier site data, Ayush's résumé (26 Nov 2025), the GitHub repos.
// Beacon and Logbase dates confirmed by Ayush (2025). The Kicks Store's year is
// 2022 in the old data but its repo activity is 2021: unconfirmed.
export const projects: Project[] = [
  {
    id: "beacon",
    category: "product",
    title: "Beacon",
    kind: "Accessibility SaaS",
    description:
      "An accessibility checker that scans websites and helps teams decide what to fix first.",
    record: [
      "Browser-based scanning with Playwright and axe-core.",
      "Redis-backed asynchronous processing, so large scans run in the background.",
      "AI-assisted analysis of each violation, to help developers prioritise remediation.",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Playwright",
      "axe-core",
      "Redis",
    ],
    githubLink: "https://github.com/devayu/beacon",
    featured: true,
    year: "2025",
    status: "in-progress",
    context: "side project",
  },
  {
    id: "logbase",
    category: "product",
    title: "Logbase",
    kind: "Analytics and monitoring",
    description:
      "A React event-tracking SDK with an analytics dashboard and uptime monitoring.",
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
    id: "kicks-store",
    category: "product",
    title: "The Kicks Store",
    kind: "E-commerce",
    description:
      "A sneaker store with Stripe checkout and Firebase-backed accounts and orders.",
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
  {
    // From the live site (www.asthamaurya.com, read 2026-12-08: title, meta description, its
    // pages, Next.js); the per-type layouts and the admin portal are as Ayush describes them.
    id: "inkdabble",
    category: "client",
    title: "INKDABBLE",
    kind: "Designer portfolio and CMS",
    description:
      "A portfolio for a graphic and fashion designer: project pages laid out by the kind of work, and an admin portal to run it all.",
    record: [
      "A multi-page portfolio with a page for each project, and sub-pages inside a project.",
      "Different layouts for different kinds of project, so a brand identity and a printable aren't forced into one template.",
      "An admin portal where the designer adds and edits her own projects, no code needed.",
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
      "A landing site for a technology partner that connects companies with offshore engineering teams.",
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
    category: "client",
    title: "A1 Associates",
    kind: "Client landing site",
    description:
      "A responsive Next.js landing site that took the company into the top 5 Google results for its name.",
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
    id: "fizzerama",
    category: "lab",
    title: "Fizzerama!",
    kind: "Pop Art exploration",
    description:
      "Can Pop Art's loud look make a page that's easy to look at? A whole shop for a soda that doesn't exist, printed like a silkscreen.",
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
    description: "Can everyday things be simple, useful and cheap, and still be art? A shop for a made-up maker of chairs, lamps and tableware, in the language of the Bauhaus.",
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
    description: "Can a page run on chance and nonsense and still tell you when to turn up? A weekly cabaret that doesn't exist, its running order drawn from a hat.",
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
    description: "Can you show every side of a café at once and still tell people when it's open? A Paris café and dance hall that doesn't exist, painted the Cubist way.",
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
    description: "A drawing set for a made-up twisting tower, explained in small words: a 3D wireframe you walk round, stack and cut open, with every measurement marked.",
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
      "Where this portfolio's design came from: I asked what water actually does, and turned each answer into a rule for the interface.",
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
    line: "Things I've built end to end, from the database to the last pixel.",
    intro:
      "Products I've built end to end, on my own time: the data, the backend, the interface and everything between.",
    cover: "logbase",
  },
  {
    id: "client",
    slug: "client-sites",
    label: "Client sites",
    line: "Websites I've designed and built for other people.",
    intro:
      "Websites I've designed and built for other people, from one-page landing sites to a portfolio with its own admin portal.",
    cover: "inkdabble",
  },
  {
    id: "lab",
    slug: "design-explorations",
    label: "Design explorations",
    line: "Ideas tried out in full: the thinking, then the thing you can step into.",
    intro:
      "Ideas I've tried out in full. Each one has two halves: the thinking behind it, and the finished thing you can step into.",
    cover: "fizzerama",
  },
] as const satisfies {
  id: Project["category"];
  slug: string;
  label: string;
  line: string;
  intro: string;
  cover: string;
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
