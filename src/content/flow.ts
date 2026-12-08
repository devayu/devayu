// /flow: the flowing-UI prototype, explaining itself. The surface states the idea; each channel
// is one step of the thinking, and opening a channel pours the rest of the water into it, which
// is the demonstration of what the step says. Voice: first person, Ayush to the visitor.
import type { FlowLabels, FlowProject } from "@/components/flow/FlowStage";

export const flow = {
  name: "Flow",
  claim: "Content is water. Components are containers.",
  intro:
    "The idea this portfolio grew from: one body of water, poured from one container into the next. This is the prototype. Open the steps below and watch the water do what each one says.",
};

export const flowLabels: FlowLabels = {
  surface: "The idea",
  work: "How it works",
  exit: { href: "/", label: "What it became →" },
  pour: "See how it works",
  back: "All steps",
  made: "Made with",
  list: "Steps",
};

export const flowSteps: FlowProject[] = [
  {
    id: "one-body",
    title: "One body of water",
    meta: "The idea",
    description: "There is only ever one body of water. Components don't appear and disappear; the water moves between them.",
    record: [
      "On the surface it lies as a sea under the headline.",
      "Open the steps and it splits into a container per step.",
      "Open one and the others drain into it, as they just did.",
    ],
    made: "One WebGL pass drawing every container",
  },
  {
    id: "attention",
    title: "Attention is conserved",
    meta: "Hover",
    description: "Point at a container and it swells by taking water from its neighbours. The total never changes.",
    record: ["Go back and hover the steps: one grows, the rest give way.", "Nothing new arrives on the page. Focus just moves."],
    made: "Heights shared out from a fixed total",
  },
  {
    id: "springs",
    title: "Springs, not tweens",
    meta: "Motion",
    description: "Every container's position, size and corners are springs, so the water lags, overshoots and settles.",
    record: [
      "While containers move, neighbours melt together and pull necks of water between them.",
      "The faster they move, the more they melt.",
    ],
    made: "Signed distance fields, a smooth union",
  },
  {
    id: "words",
    title: "Words never melt",
    meta: "Reading",
    description: "The text sits in the page above the water and only moves. The water never draws a word.",
    record: ["Underneath it's plain links, headings and lists.", "The keyboard, Back and Escape all work."],
    made: "HTML above a canvas",
  },
  {
    id: "stage-to-site",
    title: "From a stage to a site",
    meta: "The turn",
    description: "A whole portfolio can't be one shape-shifting stage: people need real pages and something still to read.",
    record: [
      "So I kept the water and gave it jobs: a still sea under the home page, a tide line under every title.",
      "Project screenshots surface through it.",
    ],
    made: "A small fluid simulation, by hand",
    links: [{ href: "/", label: "See the portfolio" }],
  },
  {
    id: "the-pour",
    title: "The pour became the page change",
    meta: "What it became",
    description: "On the portfolio, the link you click is the container: it floods the page, then pours into the next page's own water.",
    record: [
      "The pour lands exactly on the next page's tide line and hands over in a single frame.",
      "Try it: open the portfolio and click any link.",
    ],
    made: "The same liquid renderer as this page",
    links: [{ href: "/", label: "Open the portfolio" }],
  },
];
