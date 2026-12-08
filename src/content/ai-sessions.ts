// Claude Code sessions for the /ai page. "real" ones come from my session logs, trimmed:
// long output is cut (the "more" count says how much), my home folder, temp paths and internal
// agent IDs are removed. My own prompts are lightly edited for spelling and grammar; nothing
// the agent said or ran is reworded. "example" ones are written for this page, to show how a step
// that has no logged session would run on this very task; the page labels them as examples.

export type SessionLine =
  | { k: "prompt"; t: string }
  | { k: "say"; t: string }
  | { k: "tool"; name: string; t: string; note?: string }
  | { k: "out"; lines: string[]; more: number }
  | { k: "gap" };

/** "real": from my session logs. "example": written for this page to show how a step runs, and labelled so. */
export type Session = { id: string; kind: "real" | "example"; title: string; caption: string; lines: SessionLine[] };

export const sessions: Record<string, Session> = {
  "verify": {
    "id": "verify",
    "title": "claude · the experience section, as drawings",
    "caption": "Turning the Experience section into drawings: it reads the code, builds, screenshots desktop and phone, notices a miss, fixes it, and reports.",
    "lines": [
      {
        "k": "prompt",
        "t": "Yeah, let's go with that."
      },
      {
        "k": "say",
        "t": "Starting with Pilot. First, how the About page renders an entry today:"
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "sed -n 60,140p src/components/about/AboutView.tsx; grep -n \"interface WorkEx…",
        "note": "Read the experience entry markup, type and styles"
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "sed -n 60,200p src/components/about/about.css; grep -n \"color-water\\|color-i…",
        "note": "Read the entry body styles and colour tokens"
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "python3 - <<'EOF'",
        "note": "Add drawings, captions and an \"also\" line for Pilot"
      },
      {
        "k": "say",
        "t": "Now the drawings themselves:"
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "grep -rn \"\\.wf-\\|\\\"wf-\" src | head -3; cat > src/components/about/WorkDrawin…",
        "note": "Write the drawings and use them in the opened entry"
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "python3 - <<'EOF'",
        "note": "Style the drawings; screenshot Pilot's entry"
      },
      {
        "k": "out",
        "lines": [
          "1440 [] 1440",
          "390 [] 390"
        ],
        "more": 0
      },
      {
        "k": "tool",
        "name": "Read",
        "t": "$TMP/exp/pilot-1440.png",
        "note": ""
      },
      {
        "k": "out",
        "lines": [
          "[image]"
        ],
        "more": 0
      },
      {
        "k": "say",
        "t": "The screenshot missed the entry. Taking it of the element directly:"
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "S=$TMP; cd $S && python3 - <<'EOF'",
        "note": "Screenshot the Pilot entry element"
      },
      {
        "k": "tool",
        "name": "Read",
        "t": "$TMP/exp/pilot-1440.png",
        "note": ""
      },
      {
        "k": "out",
        "lines": [
          "1440 [] 1440",
          "390 [] 390"
        ],
        "more": 0
      },
      {
        "k": "out",
        "lines": [
          "[image]"
        ],
        "more": 0
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "python3 - <<'EOF'",
        "note": "Route the booking only round the sold-out step; drop the repeated figure"
      },
      {
        "k": "tool",
        "name": "Read",
        "t": "$TMP/exp/pilot-390.png",
        "note": ""
      },
      {
        "k": "out",
        "lines": [
          "done"
        ],
        "more": 0
      },
      {
        "k": "out",
        "lines": [
          "[image]"
        ],
        "more": 0
      },
      {
        "k": "say",
        "t": "The Pilot entry on the About page now opens to three drawings instead of eight paragraphs. Nothing is committed yet."
      }
    ],
    "kind": "real"
  },
  "ship": {
    "id": "ship",
    "title": "claude · commit and push",
    "caption": "Commit and push once I've approved it, with a report of what went out.",
    "lines": [
      {
        "k": "prompt",
        "t": "OK, commit and push the changes. Then we'll move to the next task."
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "git add src/app/site.css src/components/site && git status --short && git co…",
        "note": "Commit the footer and push the branch"
      },
      {
        "k": "out",
        "lines": [
          "M  src/app/site.css",
          "M  src/components/site/Footer.tsx"
        ],
        "more": 5
      },
      {
        "k": "say",
        "t": "I've committed the footer as `49fcc00` and pushed `flowing-ui` to GitHub. That push also carried the earlier commits from today that were still local: the five lab rooms, the back and home links, and the new screenshots."
      }
    ],
    "kind": "real"
  },
  "plan": {
    "id": "plan",
    "title": "claude · planning this page with impeccable",
    "caption": "Planning this page: impeccable reads the product context, then interviews me before any code.",
    "lines": [
      {
        "k": "prompt",
        "t": "Next up: a brand new, big section on how I work with AI. My workflow with AI: how I use it to code and design, the tools, skills and workflows I use. It needs proper diagrams, terminal designs, and an explanation of each skill and what it does. It's going to be one of the main highlights, because right now people want developers who can work with AI."
      },
      {
        "k": "say",
        "t": "I'll load the impeccable skill to plan and build this page."
      },
      {
        "k": "tool",
        "name": "Skill",
        "t": "impeccable:impeccable",
        "note": ""
      },
      {
        "k": "out",
        "lines": [
          "Launching skill: impeccable:impeccable"
        ],
        "more": 0
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "\"~/.claude/plugins/cache/impeccable/impeccable/4.7.1/skills/impeccable/scrip…",
        "note": "Load impeccable's project context"
      },
      {
        "k": "out",
        "lines": [
          "# PRODUCT.md",
          "# Product"
        ],
        "more": 109
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "B=~/.claude/plugins/cache/impeccable/impeccable/4.7.1/skills/impeccable; cat…",
        "note": "Read impeccable's shape (plan) playbook"
      },
      {
        "k": "out",
        "lines": [
          "# Shape",
          "Discover what should be made and how it should work, then return a confirmed design brief withou"
        ],
        "more": 36
      },
      {
        "k": "tool",
        "name": "AskUserQuestion",
        "t": "Tools / Placement / Disclosure",
        "note": ""
      },
      {
        "k": "out",
        "lines": [
          "Your questions have been answered: \"Which AI tools do you actually use day to day? Only what you"
        ],
        "more": 0
      },
      {
        "k": "say",
        "t": "Got it: Claude Code and design AI, its own page at /ai with a band on the home page, and the Pilot and Beacon work shown by its shape only. A second round on what actually goes on the page:"
      },
      {
        "k": "tool",
        "name": "AskUserQuestion",
        "t": "Skills / Workflows / Beacon AI",
        "note": ""
      },
      {
        "k": "out",
        "lines": [
          "Your questions have been answered: \"Which kinds of Claude Code skills should the page explain? I"
        ],
        "more": 0
      },
      {
        "k": "say",
        "t": "Beacon is your own project, so it can be explained in full. The earlier \"shape only\" rule applies to Pilot alone."
      }
    ],
    "kind": "real"
  },
  "brief": {
    "id": "brief",
    "kind": "example",
    "title": "claude · grilling the brief for the AI page",
    "caption": "An example of how the brief step runs, written for this page: grill-me questions me in rounds, each question with its recommended answer.",
    "lines": [
      {
        "k": "prompt",
        "t": "I want a page on how I work with AI. Grill me before anything gets built."
      },
      {
        "k": "tool",
        "name": "Skill",
        "t": "grill-me"
      },
      {
        "k": "out",
        "lines": [
          "Launching skill: grill-me"
        ],
        "more": 0
      },
      {
        "k": "say",
        "t": "Round 1. Each question comes with my recommended answer; a yes accepts it."
      },
      {
        "k": "tool",
        "name": "AskUserQuestion",
        "t": "Audience / Proof / Main action"
      },
      {
        "k": "out",
        "lines": [
          "Q1 Who is it for? Recommended: hiring managers and clients → yes",
          "Q2 What counts as proof? Recommended: real sessions and real links, no invented numbers → yes",
          "Q3 What should they do next? Recommended: book a call → yes"
        ],
        "more": 0
      },
      {
        "k": "say",
        "t": "Round 2: where it lives, and what it may say about work at Pilot."
      },
      {
        "k": "tool",
        "name": "AskUserQuestion",
        "t": "Placement / Pilot"
      },
      {
        "k": "out",
        "lines": [
          "Q4 Its own page at /ai, with a band on the home page → yes",
          "Q5 Pilot's work by its shape only, no internals → yes"
        ],
        "more": 0
      },
      {
        "k": "say",
        "t": "Nothing is left assumed. The brief: a page at /ai for hiring managers and clients, real sessions as proof, Pilot by its shape only, booking a call as the one action."
      }
    ]
  },
  "argue": {
    "id": "argue",
    "kind": "example",
    "title": "claude · arguing with the architecture",
    "caption": "An example of the counter step, written for this page: the AI attacks my plan, over-engineers, and I keep it simple.",
    "lines": [
      {
        "k": "prompt",
        "t": "My plan: one page, words in a content file, sessions as static data, the drawings as inline SVG. Attack it."
      },
      {
        "k": "say",
        "t": "Three challenges. 1: static sessions go stale; store them in a CMS with a sync job. 2: nine steps with an auto-running tour want a state-machine library. 3: water moving between steps wants a physics engine."
      },
      {
        "k": "prompt",
        "t": "No. It's a portfolio page. Sessions change when I change them, so a file is enough; a useState and a timer run the tour; the site already has springs for its water."
      },
      {
        "k": "say",
        "t": "Agreed: those were sized for a scale this page will never have. Keeping static files, one useState, the existing springs."
      },
      {
        "k": "say",
        "t": "One real gap: the tour and the water need a reduced-motion path, and the terminals need their full text for screen readers. Adding both to the plan."
      }
    ]
  },
  "breakdown": {
    "id": "breakdown",
    "kind": "example",
    "title": "orchestrator · splitting the AI page",
    "caption": "An example of the break-down step, written for this page: the work splits into design and logic, then into tasks an agent can finish and check alone.",
    "lines": [
      {
        "k": "prompt",
        "t": "Build /ai from this brief and architecture. Split design from core logic."
      },
      {
        "k": "say",
        "t": "Planned two tracks, six tasks:"
      },
      {
        "k": "out",
        "lines": [
          "design 1  research the design space with the saved references",
          "design 2  layout and drawings with impeccable  (waits for 1)",
          "logic 3   the terminal replay",
          "logic 4   session data from the logs, trimmed and cleaned",
          "logic 5   the workflow tour and its water",
          "logic 6   nav, sitemap and the home band"
        ],
        "more": 0
      },
      {
        "k": "say",
        "t": "Tasks 3 to 6 touch different files, so they run in parallel, each in its own worktree. Each one ends on a check it can run itself."
      }
    ]
  },
  "core": {
    "id": "core",
    "kind": "example",
    "title": "orchestrator · agents in parallel",
    "caption": "An example of the core-logic step, written for this page: four agents on their own branches, one of them stopping to ask me.",
    "lines": [
      {
        "k": "tool",
        "name": "Agent",
        "t": "the terminal replay",
        "note": "branch ai/terminal"
      },
      {
        "k": "tool",
        "name": "Agent",
        "t": "session data from the logs",
        "note": "branch ai/sessions"
      },
      {
        "k": "tool",
        "name": "Agent",
        "t": "the workflow tour and its water",
        "note": "branch ai/tour"
      },
      {
        "k": "tool",
        "name": "Agent",
        "t": "nav, sitemap and the home band",
        "note": "branch ai/nav"
      },
      {
        "k": "out",
        "lines": [
          "4 agents running"
        ],
        "more": 0
      },
      {
        "k": "gap"
      },
      {
        "k": "say",
        "t": "ai/terminal: done. Types and lint clean, plays and pauses in the browser."
      },
      {
        "k": "say",
        "t": "ai/nav: done."
      },
      {
        "k": "say",
        "t": "ai/sessions: needs you. Two excerpts name a client; cut them or keep them?"
      },
      {
        "k": "prompt",
        "t": "Cut them."
      },
      {
        "k": "say",
        "t": "Cut. ai/sessions: done. ai/tour is still running."
      }
    ]
  },
  "pstack": {
    "id": "pstack",
    "kind": "example",
    "title": "claude · proving it works with pstack",
    "caption": "An example of the verify step, written for this page: every piece proven against the running page, not against \"it compiles\".",
    "lines": [
      {
        "k": "prompt",
        "t": "/poteto-mode prove the AI page works"
      },
      {
        "k": "tool",
        "name": "Skill",
        "t": "poteto-mode"
      },
      {
        "k": "say",
        "t": "Checking each piece against the running page, not against \"it compiles\"."
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "node verify/tour.mjs",
        "note": "run the tour in a browser and read where it is"
      },
      {
        "k": "out",
        "lines": [
          "at 4.5 s: step 01, segment 50%",
          "at 9.7 s: step 02"
        ],
        "more": 0
      },
      {
        "k": "tool",
        "name": "Bash",
        "t": "node verify/layout.mjs",
        "note": "step through all nine at 1440 and 390"
      },
      {
        "k": "out",
        "lines": [
          "heading and controls at the same height on all 9 steps",
          "step 05: panel 1003 px tall, expected about 360"
        ],
        "more": 0
      },
      {
        "k": "say",
        "t": "One fails: a closed box still takes up 672 px. Sending it back to a fresh agent with the original brief and this report."
      }
    ]
  },
  "audit": {
    "id": "audit",
    "kind": "example",
    "title": "claude · auditing the AI page",
    "caption": "An example of the audit step, written for this page: impeccable and better-interface review it at real sizes, and I choose what gets fixed.",
    "lines": [
      {
        "k": "prompt",
        "t": "Audit the AI page at real screen sizes."
      },
      {
        "k": "tool",
        "name": "Skill",
        "t": "impeccable"
      },
      {
        "k": "tool",
        "name": "Skill",
        "t": "better-interface"
      },
      {
        "k": "say",
        "t": "Rendered at 1440, 1024, 390 and 320. Findings, ranked:"
      },
      {
        "k": "out",
        "lines": [
          "HIGH    the step details overflow sideways at 320 px",
          "MEDIUM  three dividers stack between the drawing and the steps",
          "MEDIUM  a centred statement band appears on no other page"
        ],
        "more": 2
      },
      {
        "k": "prompt",
        "t": "Fix the first two, and drop the statement."
      },
      {
        "k": "say",
        "t": "Done. Re-checked at 320, 390 and 1440: no sideways scroll, one rule left, and the statement is gone."
      }
    ]
  }
};
