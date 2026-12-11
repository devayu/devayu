// /ai: how I work with AI, and what I've built with it. Words only; the terminal sessions are real
// and live in ai-sessions.ts. Voice: first person, plain. Nothing here claims a number I haven't
// measured, and Pilot's work is described by its shape only: the details belong to Pilot.

/** Where each tool or skill lives, so a visitor can look it up. A name with no entry stays plain text. */
export const aiLinks: Record<string, string> = {
  "grill-me": "https://github.com/mattpocock/skills",
  "Claude Code": "https://www.anthropic.com/claude-code",
  Orchestrator: "https://orchestrator.inc/",
  "Hermes Agent": "https://hermes-agent.nousresearch.com/",
  impeccable: "https://impeccable.style/",
  pstack: "https://github.com/cursor/plugins/tree/main/pstack",
  Warp: "https://www.warp.dev/",
  Figma: "https://www.figma.com/",
};

export const aiPage = {
  n: "02",
  title: "AI",
  intro:
    "I build with AI every day, and I build AI into products. This is how I work with it, step by step, with the tool or skill I use at each step, and what I've made with it. Some terminals are real sessions from building this site; the others are examples of how a step runs, written for this page, and say so.",

  workflow: {
    heading: "Nine steps, brief to shipped",
    lead: "Every feature goes through the same steps. The tour runs through them on its own; pick any step in the drawing to stop and read it.",
    /** phones and tablets: the steps are an accordion there, with no drawing and no tour */
    leadSmall: "Every feature goes through the same steps. Open any step to read it, and to see it run.",
    steps: [
      {
        n: "01",
        name: "Grill me into a brief",
        uses: ["grill-me", "Claude Code"],
        body: "I say what I want to build, and the grill-me skill (from Matt Pocock's skills) interviews me in rounds. Every question comes with its recommended answer, and it keeps going until nothing is left assumed. My answers become the brief.",
        why: "Instead of writing a long spec and hoping it's complete, I let it question me. The gaps show up as questions before any code exists, when they're cheapest to fix.",
        session: "brief",
      },
      {
        n: "02",
        name: "I decide the architecture",
        uses: ["me"],
        body: "This step is mine: the shape of the system, where the data lives, what talks to what. I write it down before any agent writes code.",
        why: "Instead of letting the AI choose the architecture, I choose it. I'm the one who maintains it, and I know the real constraints (the team, the budget, the actual scale) better than a model can guess.",
      },
      {
        n: "03",
        name: "AI argues back",
        uses: ["Claude Code"],
        body: "I ask the AI to counter my architecture and question every part of it. It catches what I missed, and sometimes it reaches for something built for a million users when the job is small. That's where I push back and keep it simple.",
        why: "Instead of trusting my first design, I make the AI attack it; it's quick at finding holes. But I keep the final say, because models over-engineer: a queue and three services for what one table would do.",
        session: "argue",
      },
      {
        n: "04",
        name: "Break it down",
        uses: ["Orchestrator", "Hermes Agent"],
        body: "I split the work into design and core logic, then into tasks an agent can finish and check on its own. The task breakdown is part of orchestrating: it decides what runs in parallel and what waits.",
        why: "Instead of one agent doing everything in one long session, I give each agent one small task with its own check. Agents do their best work with a narrow job and a clear finish line, and parallel tasks land sooner.",
        session: "breakdown",
      },
      {
        n: "05",
        name: "Design: research, then impeccable",
        uses: ["research agent", "impeccable"],
        body: "An agent researches the design space, and I hand it the inspiration I've collected. Then the impeccable skill turns it into a direction: it reads the product's context, interviews me, and builds the design against its own quality bar.",
        why: "Instead of asking AI to “make it look good”, I give it research and my own references and run impeccable. Without that, you get the same generic look every AI-made site has.",
        session: "plan",
      },
      {
        n: "06",
        name: "Core logic: agents in parallel",
        uses: ["Orchestrator", "Hermes Agent", "Claude Code"],
        body: "While the design is being finished, other agents build the core logic in parallel. For a big feature I spawn them with Orchestrator or Hermes Agent, each working on its own piece; for a small task, one Claude Code session in my terminal is enough.",
        why: "Instead of building design and logic one after the other, they run at the same time. And for a big feature I use Orchestrator or Hermes instead of one Claude Code session, so each agent has its own branch and I can see which one needs me.",
        session: "core",
      },
      {
        n: "07",
        name: "Verify with pstack",
        uses: ["pstack"],
        body: "Nothing is done until it's proven against the real thing: run it, read the actual value, look at the diff. pstack's verification loop does this, and a fix that fails goes back to a fresh agent with the original brief.",
        why: "Instead of taking an agent's “done” at its word, I want proof from the running thing. Agents can report success that isn't real; checking the actual output catches it.",
        session: "pstack",
      },
      {
        n: "08",
        name: "Design audit, then iterate",
        uses: ["impeccable", "better-interface"],
        body: "The built feature gets a design audit at real screen sizes: impeccable's critique and audit, and better-interface's review across accessibility, layout, copy, type, colour and motion. I look at it myself, say no when it's wrong, and it goes round again.",
        why: "Instead of shipping as soon as it works, I audit it at real sizes and look at it myself. Working isn't the same as good: layout, contrast and motion problems only show up rendered.",
        session: "audit",
      },
      {
        n: "09",
        name: "Ship it, next task",
        uses: ["Claude Code"],
        body: "Once I'm happy with the built feature, it's committed and pushed with a plain report of what went out, and I move on to the next task.",
        why: "Instead of piling several features into one big change, I ship one finished feature at a time. Small changes are easy to review and easy to roll back.",
        session: "ship",
      },
    ],
    see: "See it run",
    why: "Why this way",
    whyLabel: "Why",
    prev: "Previous step",
    next: "Next step",
    pause: "Pause the tour",
    play: "Play the tour",
  },

  toolkit: {
    heading: "Tools I work in",
    columns: { tool: "Tool", when: "When", for: "What it does for me" },
    rows: [
      { tool: "Warp", when: "Always", for: "The terminal everything runs in." },
      { tool: "Claude Code", when: "Smaller tasks", for: "One agent in the terminal: it reads the code, edits, runs the checks and screenshots its own work." },
      { tool: "Orchestrator", when: "Big features", for: "Runs a fleet of coding agents: a main agent plans the work and starts a worker for each piece, and review feedback goes back to the worker that owns it." },
      { tool: "Hermes Agent", when: "Big features", for: "Nous Research's open-source agent, which I use to orchestrate several agents on one feature." },
      { tool: "Skills", when: "Every step", for: "grill-me for the brief, impeccable for design, pstack for verification, better-interface for review: each one teaches the agent a way of working, so the same standard applies every time." },
      { tool: "Figma", when: "Design", for: "Exploring layouts, and moving designs between Figma and code." },
    ],
  },

  built: {
    heading: "AI I've built into products",
    lead: "Beyond working with AI, I build it in: one product of my own, and two pieces of work at Pilot.",
    beacon: {
      name: "Beacon",
      kind: "My accessibility checker",
      line: "Playwright and axe-core find the accessibility problems on a site; the AI explains each one in plain words, ranks what to fix first and suggests the fix.",
      // the full write-up comes from Ayush; until then the page says only what's above
      pending: "The full write-up is on its way.",
      href: "/work/beacon",
      link: "Beacon's project page",
    },
    pilot: {
      name: "At Pilot",
      note: "The shape only: the details belong to Pilot.",
      items: [
        {
          id: "video",
          name: "Video to trip",
          line: "A travel video becomes a trip draft: its speech is transcribed, the text on screen is read, and the two together are turned into places and plans.",
        },
        {
          id: "layer",
          name: "An AI layer for trips",
          line: "An AI layer over a traveller's trips, so they can ask about and change them in their own words.",
        },
      ],
    },
  },

  terminal: { real: "Real session", example: "Example", play: "Play", pause: "Pause", replay: "Replay", all: "Show all", close: "Close", more: (n: number) => `… +${n} lines` },

  icons: {
    "Claude Code": "/icons/ai/claude-code.svg",
    Warp: "/icons/ai/warp.svg",
    Figma: "/icons/ai/figma.svg",
    Skills: "/icons/ai/github.svg",
  } as Record<string, string>,
  trademarks: "Product names and logos are trademarks of their owners.",

  band: {
    heading: "How I work with AI",
    // two lines at 390 (and still two at 1440)
    line: "I build with AI daily, and build it into products. Here's how, with real sessions.",
    link: "See the whole workflow",
    /** the home session starts here (a real excerpt): the agent's first move, not my long prompt */
    fromLine: 2,
  },
};
