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
    "As software engineers, our job is changing. It's not about memorizing syntax or cranking out code anymore. ~~Honestly,~~ it never really was. It's always been about understanding the problem and figuring out the right way to solve it. With how capable AI has become, our role has shifted to knowing what needs to be built and how it should hold together. Left on its own, AI loves to over-engineer things into solutions that are overkill, hard to follow, and painful to debug or maintain later.\n\nSo I treat my job as being ~~a harness~~ for it: steering the decisions, keeping things simple, and owning everything that ships.",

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
        mine: "Figuring out what we're actually building, what to leave out, and what makes sense for the real constraints.",
        ai: "Interviewing me with grill-me to catch blind spots, surface edge cases, and turn rough thoughts into a clear brief.",
      },
      {
        n: "02",
        area: "Architecture",
        mine: "Setting data boundaries, keeping the design simple, and saying ~~no~~ when a model tries to over-engineer a small job.",
        ai: "Poking holes in my first draft, hunting for failure modes, and tracing every file a change is going to touch.",
      },
      {
        n: "03",
        area: "Building it",
        mine: "Splitting the work into clean, independent pieces and holding the visual and UX bar across screens.",
        ai: "Running focused tasks in parallel through T3 Code, Claude Code, and OpenCode, with impeccable and genjutsu on the UI.",
      },
      {
        n: "04",
        area: "Sign-off",
        mine: "Clicking through the real thing myself, calling it out when something feels off, and deciding when it's ready to ship.",
        ai: "Checking the live running app with pstack and running accessibility, layout, and motion reviews with better-interface.",
      },
    ],
  },

  workflow: {
    heading: "How a feature ships",
    leadOverview:
      "The short version: four phases showing where I stay in the driver's seat and which skill I plug in at each stage. Flip to Technical if you want the full nine-step loop.",
    leadTechnical:
      "The full nine-step loop I run day to day: architecture pushback, parallel UI and logic tracks, live checks, and design reviews, with each skill named right where it sits.",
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
          "I start with grill-me so I don't skip past hard decisions, then let Claude Code poke holes in my architecture before a single line of code gets written.",
        name: "Frame & push back",
        summary: "Turn a rough idea into a clear brief with grill-me, design the shape myself, then make AI argue with it.",
        body: "I start by saying what I want to build and letting grill-me interview me in rounds until nothing is left fuzzy. Then I sketch the architecture myself (where data lives, what talks to what) and tell Claude Code to argue against every piece of it. It catches real gaps fast, and I push back the moment it reaches for heavy machinery a small problem doesn't need.",
        why: "Bad assumptions and over-engineering are cheapest to kill before line one of code exists. I keep the architecture call because ~~I'm the one~~ who has to debug and maintain it later.",
        output: "A settled brief and a simple, clear system boundary.",
        tools: ["grill-me", "Claude Code"],
      },
      {
        n: "02",
        short: "Build",
        slotTag: "T3 Code · impeccable · genjutsu",
        slotReason:
          "I run parallel agents in T3 Code (Claude Code & OpenCode), giving impeccable and genjutsu the UI track while core logic builds beside it.",
        name: "Split & build in parallel",
        summary: "Run UI (impeccable + genjutsu) and core logic side by side in separate worktrees inside T3 Code.",
        body: "I separate how something looks and feels from the logic underneath so both can move at once. On the UI side, I plug in impeccable for layout and hierarchy discipline and genjutsu for interaction and motion craft. Meanwhile, scoped agents build the logic in isolated worktrees inside T3 Code, using Claude Code or OpenCode depending on the job.",
        why: "Agents do ~~way better~~ work with one narrow job and a clear finish line than in one sprawling thread trying to juggle design taste and backend logic at the same time.",
        output: "Focused branches for UI and core logic, each easy to check on its own.",
        tools: ["T3 Code", "Claude Code", "OpenCode", "impeccable", "genjutsu"],
      },
      {
        n: "03",
        short: "Verify",
        slotTag: "pstack",
        slotReason:
          "pstack sits here so nothing gets accepted just because it compiles. Every check runs against the live app.",
        name: "Verify it actually runs",
        summary: "Use pstack to check real behavior in the browser, real screenshots, and actual diffs.",
        body: "Nothing counts as done just because TypeScript is happy. With pstack's verification loop, agents boot the built app, inspect real output and diffs, and look at rendered desktop and phone states. If something fails, the concrete failure goes back to a fresh agent along with the original brief.",
        why: "Models love to declare victory on code that breaks the second a real browser opens it. Checking the live running app catches silent bugs before they ever reach my review.",
        output: "Real runtime checks, clean diffs, and verified desktop and phone captures.",
        tools: ["pstack", "T3 Code"],
      },
      {
        n: "04",
        short: "Ship",
        slotTag: "impeccable · better-interface",
        slotReason:
          "Right before merging, I run impeccable and better-interface to catch accessibility, layout, copy, and motion issues at real screen sizes.",
        name: "Audit & ship small",
        summary: "Run impeccable and better-interface across rendered screens, review it myself, and ship one piece at a time.",
        body: "Before anything merges, I run impeccable's checks and better-interface's review across accessibility, layout, copy, typography, color, and motion at real screen sizes. Then I click through the live build myself, cut anything that feels noisy or unnecessary, and commit one finished change at a time.",
        why: "Working isn't the same as feeling right. Awkward phrasing, tight contrast, or clumsy spacing only show up when you look at the real page. Small commits stay easy to read and trivial to undo.",
        output: "One reviewed, easy-to-revert commit pushed cleanly.",
        tools: ["impeccable", "better-interface", "Claude Code"],
      },
    ] as WorkflowStep[],

    technical: [
      {
        n: "01",
        short: "Brief",
        slotTag: "grill-me",
        slotReason: "Runs first to interview me in rounds so hidden assumptions turn into explicit calls.",
        name: "Grill me into a brief",
        summary: "grill-me interviews me in rounds until nothing is left assumed.",
        body: "I describe what I want to build and run grill-me inside T3 Code or Warp. It asks me focused questions one round at a time until scope, audience, edge cases, and what we're ~~not~~ building are all locked down. Those answers become the brief.",
        why: "Writing a vague prompt and hoping for the best wastes hours. Getting interrogated upfront exposes gaps while changing direction is still free.",
        output: "A tight brief with no fuzzy corners.",
        tools: ["grill-me", "T3 Code"],
      },
      {
        n: "02",
        short: "Architecture",
        slotTag: "just me",
        slotReason: "Intentionally human-only: I own the data boundaries, state shape, and complexity budget.",
        name: "I decide the architecture",
        summary: "I map out data boundaries and system shape before any agent writes a line.",
        body: "This part stays mine: where state lives, which boundaries stay separate, what stays static vs. dynamic, and which dependencies we're refusing to add. I write the shape down plainly before handing anything to an agent.",
        why: "I'm the one who has to live with the code, and I know the real constraints (team, timeline, actual scale) better than a model can guess.",
        output: "Plain written boundaries and clear constraints.",
        tools: [],
      },
      {
        n: "03",
        short: "AI argues",
        slotTag: "Claude Code",
        slotReason: "Used as an adversarial reviewer to poke holes in my design while I keep veto power over overkill.",
        name: "AI argues back",
        summary: "Claude Code challenges my architecture; I keep the real catches and reject the overkill.",
        body: "I tell Claude Code to push back on my design and challenge every assumption. It spots real failure modes and edge cases quickly, and occasionally tries to pull in enterprise machinery for a tiny problem. That's where I step in and keep it simple.",
        why: "Letting AI attack my first draft catches blind spots without letting it turn a clean design into a maze of abstractions.",
        output: "A stress-tested architecture that's still simple to read.",
        tools: ["Claude Code", "OpenCode"],
      },
      {
        n: "04",
        short: "Break down",
        slotTag: "T3 Code",
        slotReason: "Acts as my workspace to split UI and logic into isolated worktrees with clear finish checks.",
        name: "Break it down",
        summary: "Split the feature into parallel UI and core logic tasks in T3 Code.",
        body: "Inside T3 Code, I split the work into a UI/interaction track and independent core logic tasks, deciding what can run in parallel worktrees and what needs to land first. Every task gets a clear check for what 'done' looks like.",
        why: "Small tasks with clear file ownership prevent merge headaches and produce much cleaner code than one giant session.",
        output: "A parallel task list with a clear check for each piece.",
        tools: ["T3 Code", "OpenCode"],
      },
      {
        n: "05",
        short: "Design",
        slotTag: "impeccable · genjutsu",
        slotReason: "Runs on the UI track: impeccable guards layout and hierarchy; genjutsu shapes motion and feel.",
        name: "Design: impeccable + genjutsu",
        summary: "Share real references, set layout discipline with impeccable, and shape interaction with genjutsu.",
        body: "I hand the agent my visual references and product context, then pair impeccable for layout hierarchy and craft discipline with genjutsu for deliberate, 60fps motion. I never just ask AI to 'make it look modern'.",
        why: "Without real design references and constraints, models fall straight back to generic card grids and aimless animations.",
        output: "UI and interaction that actually belong to the site's visual world.",
        tools: ["impeccable", "genjutsu", "Figma"],
      },
      {
        n: "06",
        short: "Core logic ×n",
        slotTag: "Claude Code · OpenCode",
        slotReason: "Runs on the parallel track inside T3 Code so scoped agents build core logic alongside the UI.",
        name: "Core logic in parallel",
        summary: "Scoped Claude Code and OpenCode agents build independent pieces at the same time.",
        body: "While the UI comes together, parallel agents build the underlying logic, shaders, or data layer in isolated threads inside T3 Code. For small, quick jobs, a single Claude Code or OpenCode session in Warp is plenty.",
        why: "Keeping design and logic on separate tracks gets both done faster and keeps every agent's context focused on one job.",
        output: "Clean, scoped code ready to test live.",
        tools: ["T3 Code", "Claude Code", "OpenCode", "Warp"],
      },
      {
        n: "07",
        short: "Verify",
        slotTag: "pstack",
        slotReason: "Mandatory live check: anything that fails loops back with real failure details until it passes.",
        name: "Verify with pstack",
        summary: "Check real behavior against the running app; failures loop back with fresh context.",
        body: "Using pstack's verification loop, nothing passes just because TypeScript went green. Agents run the app, inspect real browser behavior, measure actual values, and check desktop and phone layouts. If a check fails, it loops back with concrete evidence of what broke.",
        why: "Code that compiles cleanly can still clip text, burn GPU in an idle loop, or break on a phone unless you actually run it.",
        output: "Verified live behavior plus passing build, lint, and type checks.",
        tools: ["pstack", "T3 Code"],
      },
      {
        n: "08",
        short: "Audit",
        slotTag: "impeccable · better-interface",
        slotReason: "Runs right after verification to catch accessibility, layout, copy, typography, color, and motion flaws.",
        name: "Design audit, then iterate",
        summary: "impeccable + better-interface review real screens; I inspect it myself and trim the noise.",
        body: "I run impeccable's checks and better-interface's review across accessibility, layout, copy, typography, contrast, and motion from 320px phones up to 1440px screens. Then I look at it myself, push back on anything that doesn't help the reader, and polish.",
        why: "Looking at rendered pixels catches that last 20% between 'it works' and genuine craft: clipped lines, stiff copy, or motion that gets in the way.",
        output: "No glaring UX, accessibility, or visual rough edges left behind.",
        tools: ["impeccable", "better-interface"],
      },
      {
        n: "09",
        short: "Ship",
        slotTag: "Claude Code",
        slotReason: "Handles the finish line: clean, scoped commits and a plain summary of what actually changed.",
        name: "Ship it, next task",
        summary: "Commit one finished change at a time and move straight to the next piece.",
        body: "Once I've personally checked the live result and signed off, the change gets committed cleanly with a plain summary of what changed and pushed. Then it's on to the next scoped task.",
        why: "Shipping one finished change at a time keeps git history readable, reviews quick, and rollbacks painless.",
        output: "A clean commit pushed to the branch.",
        tools: ["Claude Code", "Warp"],
      },
    ] as WorkflowStep[],
  },

  built: {
    heading: "AI I've built into products",
    lead: "Using AI in my workflow is one thing, and I also build it ~~into~~ real products. Here's an accessibility tool of my own, plus two systems I worked on at Pilot.",
    beacon: {
      name: "Beacon",
      role: "My accessibility checker",
      flow: "Site URL → Playwright + axe-core → prioritized plain-English fixes",
      line: "Playwright and axe-core scan a site for accessibility violations; then the AI explains each issue in plain English, ranks what actually matters most, and suggests a concrete fix.",
      href: "/work/beacon",
      link: "Read Beacon's story",
    },
    pilot: {
      role: "At Pilot · shape only",
      note: "Pilot's work is shown at the architectural shape level only. Product internals stay private.",
      items: [
        {
          id: "video",
          name: "Video to trip",
          flow: "Travel video → speech + on-screen text → structured trip draft",
          line: "Turns a travel video into a structured trip draft: spoken audio gets transcribed, on-screen text gets read, and both signals merge into real places and plans.",
        },
        {
          id: "layer",
          name: "An AI layer for trips",
          flow: "Natural request → trip context → grounded read & edit",
          line: "A conversational layer over a traveller's itinerary so they can ask questions about their trip and change plans in their own words.",
        },
      ],
    },
  },

  practice: {
    heading: "In practice",
    lead: "Talk is cheap, so here are two real pieces of work from building this site: what went wrong, how I steered the agents, and what ~~actually~~ changed.",
    cases: [
      {
        id: "water-shader",
        label: "WebGL performance",
        title: "Stopping this site's WebGL2 water shader from melting laptops",
        goal: "This portfolio runs a live WebGL2 fluid and ripple simulation behind every page. It looked smooth on a fast laptop, ~~until~~ I checked the profiler and saw it burning idle GPU at 120Hz and blowing up simulation memory on portrait phones.",
        beats: [
          {
            step: "01",
            title: "Trace the real loop, don't guess",
            detail:
              "Instead of blindly tweaking JS, I had the agent trace every shader pass and timer end to end. It found three real culprits: a footer drip timer waking 26 fluid FBO passes forever even offscreen, a 4-step trig caustic loop running on every screen pixel, and portrait phone FBOs scaling up to 280K cells.",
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
              "Batched all DOM rect reads before writing the canvas transform (zero forced reflows per frame), throttled idle water to 30fps with tab-visibility pause, and dropped a 71 KB GSAP dependency that was ~~literally~~ only tweening one number.",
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
        goal: "My Pilot section on the About page read like a dense wall of résumé text that ~~nobody~~ was going to finish reading. I wanted three scannable system drawings instead: fraud pipeline, permissions model, and booking recovery.",
        beats: [
          {
            step: "01",
            title: "Set the visual rules before generating",
            detail:
              "Instead of asking AI to 'make diagrams', I locked down strict constraints first: inline SVG using the site's ink stroke for structure and sounding blue only for data flow. No generic boxes, no icon packs, no extra fonts.",
          },
          {
            step: "02",
            title: "Check real rendered screens",
            detail:
              "Rather than trusting 'it compiles', the agent captured headless desktop (1440px) and phone (390px) screenshots of the rendered Pilot entry so we could judge legibility at real size.",
          },
          {
            step: "03",
            title: "Catch what a code diff hides",
            detail:
              "Looking at the actual screenshots caught two things no code review would spot: the booking recovery path felt cramped on a phone, and a key number was repeated in both the SVG and its caption. We simplified the path and cut the duplicate before shipping.",
          },
          {
            step: "04",
            title: "Final check by me",
            detail:
              "Agents built, captured, and refined the drawings; I opened the live About page myself, made sure it actually felt right, and approved the commit.",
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
    heading: "Tools I actually use",
    columns: { tool: "Tool", when: "Role", for: "Why I use it" },
    rows: [
      {
        tool: "T3 Code",
        when: "Workspace",
        for: "Where I run, steer, and review multiple coding agents side by side across threads and worktrees without losing track.",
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
    line: "Our job as engineers isn't typing syntax anymore, it's being ~~a harness~~ for AI. I own the problem, the architecture, and the final call; AI helps me move faster without cutting corners.",
    link: "See how I use AI",
  },
};
