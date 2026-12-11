// /ai: how I work with AI, and what I've built with it.
// Voice: first person, conversational, Ayush talking directly to the visitor.
// Real work and real commits only, nothing fabricated, and Pilot's work stays
// at the architectural shape level. Wrap inner-voice asides in ~~double tildes~~
// (handwritten water blue) and key numbers in **double asterisks**.

export const aiLinks: Record<string, string> = {
  "T3 Code": "https://t3.codes/",
  "Claude Code": "https://www.anthropic.com/claude-code",
  OpenCode: "https://opencode.ai/",
  Warp: "https://www.warp.dev/",
  Figma: "https://www.figma.com/",
  "grill-me": "https://github.com/mattpocock/skills",
  impeccable: "https://impeccable.style/",
  genjutsu: "https://genjutsu.athevon.dev/",
  pstack: "https://github.com/cursor/plugins/tree/main/pstack",
  "better-interface": "https://github.com/jakubkrehel/skills",
};

export interface WorkflowStep {
  n: string;
  short: string;
  /** The exact skill or tool slotted in at this point in the diagram */
  slotTag: string;
  /** Plain one-liner explaining why that specific skill/tool sits right here */
  slotReason: string;
  name: string;
  summary: string;
  body: string;
  why: string;
  output: string;
  tools: string[];
}

export interface PracticeBeat {
  step: string;
  title: string;
  detail: string;
}

export interface PracticeCase {
  id: string;
  label: string;
  title: string;
  goal: string;
  beats: PracticeBeat[];
  outcome: string;
  commit: string;
  href?: string;
  linkLabel?: string;
}

export const aiPage = {
  n: "02",
  title: "AI",
  intro:
    "As software engineers, our job is changing. It's not about memorizing syntax or cranking out code anymore. ~~Honestly,~~ it never really was. It's always been about understanding the problem and figuring out the right way to solve it. With how capable AI has become, our work has shifted to knowing what needs to be built and how it should hold together. Left on its own, AI loves to over-engineer things into solutions that are overkill and painful to debug or maintain later.\n\nSo I act as ~~a harness~~ for it: making the architecture calls, keeping the design simple, and owning what ships.",

  split: {
    heading: "Where I draw the line",
    columns: {
      area: "Part",
      mine: "What stays mine",
      ai: "What I hand to AI",
    },
    rows: [
      {
        n: "01",
        area: "The problem",
        mine: "Deciding what we're building, what stays out of scope, and what fits the real constraints.",
        ai: "Interviewing me with grill-me to catch blind spots and turn rough notes into a clear brief.",
      },
      {
        n: "02",
        area: "Architecture",
        mine: "Setting data boundaries and pushing back whenever a model over-engineers a small job.",
        ai: "Poking holes in my first draft for failure modes and tracing every file a change touches.",
      },
      {
        n: "03",
        area: "Building it",
        mine: "Splitting work into independent pieces and holding the visual and UX bar across screens.",
        ai: "Running parallel tasks through T3 Code, Claude Code, and OpenCode, with impeccable and genjutsu on the UI.",
      },
      {
        n: "04",
        area: "Sign-off",
        mine: "Testing the live product myself, flagging what feels off, and deciding when it ships.",
        ai: "Checking the running app with pstack and auditing accessibility, layout, and motion with better-interface.",
      },
    ],
  },

  workflow: {
    heading: "How a feature ships",
    leadOverview:
      "The short version: four phases showing where I stay in charge and which skill I plug in at each stage. Flip to Technical for the full nine-step loop.",
    leadTechnical:
      "The full nine-step loop I run day to day: architecture pushback, parallel UI and logic tracks, live checks, and design reviews.",
    modeOverview: "Overview (4 phases)",
    modeTechnical: "Technical (9 steps)",
    slotLabel: "What sits here",
    whyLabel: "Why I do it this way",
    outputLabel: "What comes out",
    toolsLabel: "Links",
    prev: "Previous step",
    next: "Next step",
    phases: [
      {
        n: "01",
        short: "Frame",
        slotTag: "grill-me · Claude Code",
        slotReason:
          "grill-me surfaces missing decisions first, then Claude Code challenges my architecture before any code gets written.",
        name: "Frame & push back",
        summary: "Lock down a clear brief with grill-me, sketch the architecture myself, then make AI argue against it.",
        body: "I start by locking down scope and edge cases with grill-me, then sketch the architecture myself. Before writing code, I tell Claude Code to argue against every piece of my draft. It spots real holes quickly, and I veto anything that adds unnecessary weight.",
        why: "Bad assumptions and over-engineering are cheapest to kill before line one exists. I keep the architecture call because ~~I'm the one~~ who has to debug and maintain it later.",
        output: "A settled brief and a simple system boundary.",
        tools: ["grill-me", "Claude Code"],
      },
      {
        n: "02",
        short: "Build",
        slotTag: "T3 Code · impeccable · genjutsu",
        slotReason:
          "T3 Code runs parallel agents across worktrees while impeccable and genjutsu keep the UI track sharp.",
        name: "Split & build in parallel",
        summary: "Run UI (impeccable + genjutsu) and core logic side by side in separate worktrees inside T3 Code.",
        body: "I separate how a feature looks from the logic underneath so both move at once. impeccable and genjutsu guide the interface and motion while scoped Claude Code or OpenCode agents build the backend, state, or shaders in parallel worktrees.",
        why: "Agents produce cleaner code when each thread owns one narrow job with a clear finish line.",
        output: "Focused branches for UI and core logic that can be reviewed independently.",
        tools: ["T3 Code", "Claude Code", "OpenCode", "impeccable", "genjutsu"],
      },
      {
        n: "03",
        short: "Verify",
        slotTag: "pstack",
        slotReason:
          "pstack tests every change against the live running app instead of stopping at green types.",
        name: "Verify it runs",
        summary: "Use pstack to check real browser behavior, screenshots, and diffs against the built app.",
        body: "Agents boot the built app, inspect real rendered desktop and phone states, and check diffs against the brief. Any failure loops back to a fresh agent with the exact error evidence.",
        why: "Code that compiles cleanly can still break the moment a real browser loads it. Checking live behavior catches silent misses before my review.",
        output: "Observed runtime checks, clean diffs, and verified desktop and phone captures.",
        tools: ["pstack", "T3 Code"],
      },
      {
        n: "04",
        short: "Ship",
        slotTag: "impeccable · better-interface",
        slotReason:
          "impeccable and better-interface run a final pass over real screens to catch a11y, layout, copy, and motion flaws.",
        name: "Audit & ship small",
        summary: "Audit rendered screens with impeccable and better-interface, review it myself, and commit one piece at a time.",
        body: "Before merging, I run a full UI and accessibility review at real screen sizes. Then I click through the live build myself, cut anything noisy, and push one finished change at a time.",
        why: "Tight contrast, awkward wording, and cramped mobile spacing only show up on the rendered page. Small commits stay easy to read and trivial to undo.",
        output: "One reviewed, reversible commit pushed cleanly.",
        tools: ["impeccable", "better-interface", "Claude Code"],
      },
    ] as WorkflowStep[],

    technical: [
      {
        n: "01",
        short: "Brief",
        slotTag: "grill-me",
        slotReason: "Interviews me in rounds upfront so hidden assumptions turn into explicit decisions.",
        name: "Grill me into a brief",
        summary: "grill-me interviews me in rounds until scope and non-goals are locked down.",
        body: "I describe what I want to build and run grill-me inside T3 Code or Warp. It asks focused questions one round at a time until audience, edge cases, and non-goals are settled. Those answers become the brief.",
        why: "A vague prompt wastes hours downstream. Getting interrogated upfront exposes gaps while changing direction is still free.",
        output: "A tight brief with clear scope and non-goals.",
        tools: ["grill-me", "T3 Code"],
      },
      {
        n: "02",
        short: "Architecture",
        slotTag: "just me",
        slotReason: "Human-only step: I own the data boundaries, state shape, and complexity budget.",
        name: "I decide the architecture",
        summary: "I write out data boundaries and system shape before any agent writes a line.",
        body: "This step stays mine: where state lives, which modules stay decoupled, what stays static vs. dynamic, and which dependencies we refuse to add. I write the shape down plainly before handing work to an agent.",
        why: "I know the real constraints (team, timeline, actual scale) better than a model can guess, and I have to live with the codebase.",
        output: "Plain written boundaries and constraints.",
        tools: [],
      },
      {
        n: "03",
        short: "AI argues",
        slotTag: "Claude Code",
        slotReason: "Adversarial reviewer that pokes holes in my design while I keep veto power over overkill.",
        name: "AI argues back",
        summary: "Claude Code challenges my architecture; I keep real catches and reject overkill.",
        body: "I ask Claude Code to attack my design and challenge every assumption. It finds failure modes and race conditions fast, and occasionally reaches for heavy abstractions on a small problem. That is where I push back and keep it simple.",
        why: "Stress-testing my own draft catches blind spots without turning a clean design into a maze of layers.",
        output: "A battle-tested architecture that stays simple to read.",
        tools: ["Claude Code", "OpenCode"],
      },
      {
        n: "04",
        short: "Break down",
        slotTag: "T3 Code",
        slotReason: "Workspace for splitting UI and logic into isolated worktrees with explicit finish checks.",
        name: "Break it down",
        summary: "Split the feature into parallel UI and core logic tasks in T3 Code.",
        body: "Inside T3 Code, I split the work into a UI track and independent core logic tasks, deciding what runs in parallel worktrees and what has to land first. Each task gets a concrete check for what done looks like.",
        why: "Clear file ownership prevents merge collisions and gives every agent a cleaner context window.",
        output: "A parallel task list with a check for each piece.",
        tools: ["T3 Code", "OpenCode"],
      },
      {
        n: "05",
        short: "Design",
        slotTag: "impeccable · genjutsu",
        slotReason: "Runs on the UI track: impeccable guards layout and hierarchy; genjutsu shapes motion.",
        name: "Design: impeccable + genjutsu",
        summary: "Feed real visual references, anchor layout with impeccable, and shape motion with genjutsu.",
        body: "I pass in visual references and product context, then pair impeccable for layout hierarchy with genjutsu for deliberate, 60fps interaction rules.",
        why: "Without explicit visual references and constraints, models default to generic card grids and aimless animations.",
        output: "UI and motion that fit the site's visual system.",
        tools: ["impeccable", "genjutsu", "Figma"],
      },
      {
        n: "06",
        short: "Core logic ×n",
        slotTag: "Claude Code · OpenCode",
        slotReason: "Parallel execution inside T3 Code so scoped agents build core logic beside the UI.",
        name: "Core logic in parallel",
        summary: "Scoped Claude Code and OpenCode agents build independent pieces simultaneously.",
        body: "While the UI comes together, parallel agents build the underlying logic, shaders, or data layer in isolated threads inside T3 Code. For small, focused jobs, a single session in Warp is enough.",
        why: "Separating design and logic finishes both faster and keeps each agent focused on one concern.",
        output: "Scoped implementation ready for live testing.",
        tools: ["T3 Code", "Claude Code", "OpenCode", "Warp"],
      },
      {
        n: "07",
        short: "Verify",
        slotTag: "pstack",
        slotReason: "Mandatory live check where failures loop back with evidence until everything passes.",
        name: "Verify with pstack",
        summary: "Prove behavior against the running app; failures loop back with fresh context.",
        body: "pstack's verification loop checks the running app instead of stopping at green types. Agents inspect real browser behavior, measure values, and verify desktop and phone states. Any failing check routes back with concrete failure logs.",
        why: "Code that compiles can still clip text, burn GPU in an idle loop, or break on mobile unless you run it.",
        output: "Verified live behavior plus passing build, lint, and type checks.",
        tools: ["pstack", "T3 Code"],
      },
      {
        n: "08",
        short: "Audit",
        slotTag: "impeccable · better-interface",
        slotReason: "Scores accessibility, layout, copy, typography, color, and motion across real screen sizes.",
        name: "Design audit, then iterate",
        summary: "impeccable and better-interface review rendered screens; I inspect and trim the noise.",
        body: "I run impeccable's checks and better-interface's ranked review across accessibility, layout, copy, contrast, and motion from 320px phones up to 1440px screens. Then I open the site myself, cut anything that gets in the reader's way, and polish.",
        why: "Looking at rendered pixels catches the last 20% that turns working software into solid craft.",
        output: "No high-severity UX, accessibility, or visual rough edges left behind.",
        tools: ["impeccable", "better-interface"],
      },
      {
        n: "09",
        short: "Ship",
        slotTag: "Claude Code",
        slotReason: "Handles clean, scoped commits and a plain summary of what changed.",
        name: "Ship it, next task",
        summary: "Commit one finished change at a time and move to the next piece.",
        body: "Once I have checked the live result and signed off, the change gets committed with a plain summary of what changed and pushed. Then I move on to the next scoped task.",
        why: "One finished change per commit keeps git history readable, reviews quick, and rollbacks painless.",
        output: "A clean commit pushed to the branch.",
        tools: ["Claude Code", "Warp"],
      },
    ] as WorkflowStep[],
  },

  built: {
    heading: "AI I've built into products",
    lead: "Beyond using AI in my workflow, I design and build AI systems inside products: Beacon (my accessibility engineering platform in progress) and two systems I worked on at Pilot.",
    beacon: {
      name: "Beacon",
      role: "Accessibility engineering platform · in progress",
      summary:
        "I started Beacon as a Playwright and axe-core scanner for WCAG violations. I am now rebuilding it into a two-agent accessibility engineering system that investigates root causes across routes, proposes code fixes in an isolated worktree, runs tests, and rescans the site after a developer approves the PR.",
      principle:
        "Deterministic software still does the crawling, scanning, grouping, test runs, and verification checks. The models stay scoped to ambiguous interpretation, root-cause investigation, planning, and code patches on a shared, model-agnostic runtime.",
      columns: {
        part: "Layer",
        detail: "What it handles",
      },
      layers: [
        {
          n: "01",
          name: "Beacon Agent",
          scope: "Platform-level",
          detail:
            "Normalizes Playwright and axe-core results across routes, groups duplicate violations back to shared root causes, pulls WCAG and WAI-ARIA docs, prioritizes fixes, and independently verifies results after merge.",
        },
        {
          n: "02",
          name: "Website Agent",
          scope: "Repo-level",
          detail:
            "Inspects a connected repository, its design system, and component patterns, locates the source file behind an issue, applies a patch inside an isolated git worktree, runs tests, and prepares a PR for human approval.",
        },
        {
          n: "03",
          name: "Three knowledge layers",
          scope: "RAG, code & memory",
          detail:
            "Global accessibility RAG over WCAG, WAI-ARIA, and axe-core rules (hybrid retrieval with reranking), per-site AST and symbol code indexing, and operational memory recording which component fixes passed verification and customer review.",
        },
        {
          n: "04",
          name: "Shared harness & evals",
          scope: "Runtime & quality",
          detail:
            "Both agents share one runtime for model adapters, tool calling, context assembly, tracing, and limits while keeping separate instructions and permissions. Known test sites measure retrieval, tool choice, and verified fix outcomes.",
        },
      ],
      href: "/work/beacon",
      link: "Read Beacon's story",
    },
    pilot: {
      heading: "At Pilot",
      role: "At Pilot · shape only",
      note: "Pilot's work is shown at the architectural shape level only. Product internals stay private.",
      items: [
        {
          id: "video",
          name: "Video to trip",
          flow: "Travel video → speech + on-screen text → structured trip draft",
          line: "Turns a travel video into a structured trip draft: spoken audio gets transcribed, on-screen text gets read, and both signals merge into places and plans.",
        },
        {
          id: "layer",
          name: "An agentic travel layer",
          flow: "Traveller intent + preferences → agentic layer → tailored destinations, stays & experiences",
          line: "An agentic layer we've been building to read a traveller's intent and preferences, then recommend tailored destinations, stays, and experiences.",
        },
      ],
    },
  },

  practice: {
    heading: "In practice",
    lead: "Two real pieces of work from building this site: what broke, how I steered the agents, and what changed.",
    cases: [
      {
        id: "water-shader",
        label: "WebGL performance",
        title: "Stopping this site's WebGL2 water shader from melting laptops",
        goal: "This portfolio runs a live WebGL2 fluid and ripple simulation behind every page. It looked smooth on a fast laptop, until the profiler showed it burning idle GPU at 120Hz and blowing up memory on portrait phones.",
        beats: [
          {
            step: "01",
            title: "Trace the real loop, don't guess",
            detail:
              "I had the agent trace every shader pass and timer end to end. It found three real culprits: a footer drip timer waking 26 fluid FBO passes forever even offscreen, a 4-step trig caustic loop running on every screen pixel, and portrait phone FBOs scaling up to 280K cells.",
          },
          {
            step: "02",
            title: "Redesign the GPU hot path",
            detail:
              "We pre-rendered the periodic caustic math once per frame into a tileable 128×128 texture (~99% fewer caustic evaluations), split the shader by surface type so section rules skip caustics altogether, and decoupled scroll and tap from the velocity solver so phones allocate zero fluid FBOs.",
          },
          {
            step: "03",
            title: "Cut layout thrash & dead weight",
            detail:
              "Batched all DOM rect reads before writing the canvas transform (zero forced reflows per frame), throttled idle water to 30fps with tab-visibility pause, and dropped a 71 KB GSAP dependency that was only tweening one number.",
          },
          {
            step: "04",
            title: "Ship with zero visual regression",
            detail:
              "Ran typecheck, lint, and a full 46-page production build, keeping the exact same water feel while cutting mobile sim cells by 95% and shaving ~0.8–1.2s off the initial page reveal.",
          },
        ],
        outcome: "Running live behind this page right now: ~99% less caustic ALU, 0 fluid passes on scroll or touch.",
        commit: "d6eceab",
      },
      {
        id: "experience-drawings",
        label: "UI & verification",
        title: "Turning eight paragraphs of work history into three drawings",
        goal: "My Pilot section on the About page read like a dense wall of résumé text that recruiters skimmed past. I wanted three scannable system drawings instead: fraud pipeline, permissions model, and booking recovery.",
        beats: [
          {
            step: "01",
            title: "Set the visual rules before generating",
            detail:
              "Before generating anything, I locked down strict visual rules: inline SVG using the site's ink stroke for structure, sounding blue strictly for data flow, and only the existing typeface.",
          },
          {
            step: "02",
            title: "Check real rendered screens",
            detail:
              "The agent captured headless desktop (1440px) and phone (390px) screenshots of the rendered Pilot entry so we could judge legibility at real size.",
          },
          {
            step: "03",
            title: "Catch what a code diff hides",
            detail:
              "Looking at the screenshots caught two things a code review would miss: the booking recovery path felt cramped on a phone, and a metric was repeated in both the SVG and its caption. We simplified the path and cut the duplicate before shipping.",
          },
          {
            step: "04",
            title: "Final check by me",
            detail:
              "Agents built, captured, and refined the drawings. I opened the live About page myself and approved the commit.",
          },
        ],
        outcome: "Eight dense paragraphs turned into three scannable system drawings, checked at 1440px and 390px.",
        commit: "8da901a",
        href: "/about",
        linkLabel: "See the drawings on About",
      },
    ] as PracticeCase[],
  },

  toolkit: {
    heading: "Tools I use",
    columns: { tool: "Tool", when: "Role", for: "Why I use it" },
    rows: [
      {
        tool: "T3 Code",
        when: "Workspace",
        for: "Where I run, steer, and review multiple coding agents side by side across threads and worktrees.",
      },
      {
        tool: "Claude Code",
        when: "Primary agent",
        for: "Reads the codebase, argues with my architecture, builds features, runs live checks, and writes clean commits.",
      },
      {
        tool: "OpenCode",
        when: "Open agent",
        for: "Open-source terminal coding agent I keep right beside Claude Code across models and workflows.",
      },
      {
        tool: "Warp",
        when: "Terminal",
        for: "My everyday terminal for local builds, git, and quick CLI agent runs.",
      },
      {
        tool: "Skills",
        when: "Every stage",
        for: "grill-me for briefs, impeccable for visual discipline, genjutsu for motion, pstack for live verification, and better-interface for UI audits.",
      },
      {
        tool: "Figma",
        when: "Design",
        for: "Sketching layouts and moving design tokens cleanly into code.",
      },
    ],
  },

  band: {
    heading: "How I work with AI",
    line: "With AI writing more of the code, my job is acting as ~~a harness~~ for it. I own the problem, the architecture, and the final bar while agents handle the heavy lifting.",
    link: "See how I use AI",
  },
};
