// /lab/flow: the flowing-UI sketch, explaining itself. The surface asks the question the idea
// started from; each channel is one thing water does, and opening it is the demonstration: every
// pool says what water does, what that became on screen, and how to try it right here.
// Voice: first person, Ayush to the visitor. Plain words; no jargon without the thing it means.
import type { FlowLabels, FlowProject } from "@/components/flow/FlowStage";

export const flow = {
  name: "Flow",
  claim: "What if a website moved like water?",
  intro:
    "I wanted my site to feel liquid, so I started with a plain question: what does water actually do? It takes the shape of whatever holds it. Each step below is one thing I took from water, and you can try every one right here.",
};

export const flowLabels: FlowLabels = {
  surface: "The question",
  work: "What water does",
  home: { href: "/", label: "ayush's portfolio" },
  exit: { href: "/", label: "What it became →" },
  pour: "Open the steps",
  back: "All steps",
  try: "Try it",
  list: "Steps",
};

export const flowSteps: FlowProject[] = [
  {
    id: "shape",
    form: "vessels",
    title: "It takes the shape of what holds it",
    meta: "The idea",
    description: "Content is the water. Components are only the containers it's poured into.",
    parts: [
      {
        label: "In water",
        text: "Pour water from a glass into a bowl. Nothing new appears and nothing disappears: it's the same water in a new shape.",
      },
      {
        label: "On screen",
        text: "Most sites swap one screen for the next. Here, changing view pours the same content into a new container. On the first screen it lay as one sea. The steps split it into channels. Opening this one drained the others into it.",
      },
    ],
    try: "Press Escape twice to go back to the sea, then come back to this step. Watch where the water goes each time.",
    tryTouch: "Tap All steps, then The question, then come back to this step. Watch where the water goes each time.",
  },
  {
    id: "edges",
    form: "shore",
    title: "It has no straight edges",
    meta: "The tide line",
    description: "Where water stops there's a tide line, never a ruled line.",
    parts: [
      {
        label: "In water",
        text: "The edge of the sea is never straight and never quite still. It curves and shifts, even on a calm day.",
      },
      {
        label: "On screen",
        text: "So the water never gets a hard, straight edge. Its edges tremble a little all the time, and more while they move. This is where the tides on my portfolio came from: a tide line where a site would usually draw a straight rule.",
      },
    ],
    try: "Look at the edge of this pool. With a mouse, bring your pointer close to it: the water leans toward you.",
    tryTouch: "Watch the edge of the sea down here for a few seconds. It never stops moving, even when you do.",
  },
  {
    id: "light",
    form: "deep",
    title: "Light moves through it",
    meta: "The sheen",
    description: "The water is never one flat colour: light drifts through it.",
    parts: [
      {
        label: "In water",
        text: "When sunlight hits a pool, it throws a moving net of bright lines across the floor, and every ripple catches a glint. Deep water looks darker, and the edge goes white with foam.",
      },
      {
        label: "On screen",
        text: "So the water isn't a flat blue shape. A slow net of light drifts through it, it darkens toward the middle, and it pales just under its edge. On my portfolio the ripples catch the light too, and screenshots rising through the water pick up the same sheen.",
      },
    ],
    try: "Look into the middle of this pool and wait a few seconds. The light keeps drifting, even when nothing else moves.",
  },
  {
    id: "amount",
    form: "swell",
    title: "There's always the same amount",
    meta: "Hover",
    description: "When one container grows, its neighbours give up the space.",
    parts: [
      {
        label: "In water",
        text: "Press down on one side of a full bath and the water rises somewhere else. None is added and none is lost.",
      },
      {
        label: "On screen",
        text: "Point at a step and its channel swells, while the others shrink to make room. The page never gets longer and nothing new arrives. Only your attention moves.",
      },
    ],
    try: "Go back to the steps and run your pointer down them, or move through them with the Tab key.",
    tryTouch: "This one needs a pointer: a phone can't hover, so here the steps stay even. Open this page on a computer and run the pointer down the steps.",
  },
  {
    id: "weight",
    form: "cascade",
    title: "It moves with weight",
    meta: "Motion",
    description: "Things arrive a little late, go a little too far, then settle.",
    parts: [
      {
        label: "In water",
        text: "Carry a full glass and stop suddenly: the water keeps going, sloshes back and settles. And when two drops get close, they pull together into one.",
      },
      {
        label: "On screen",
        text: "Each container moves like a weight on a spring, not along a fixed animation, so it lags, overshoots and settles. While containers move, neighbours melt into each other and stretch a neck of water between them. The faster they go, the more they melt. At rest they separate again.",
      },
    ],
    try: "Go back and open a few steps quickly, one after another. Watch the gaps between the channels.",
  },
  {
    id: "reading",
    form: "column",
    title: "You can't read through it",
    meta: "Reading",
    description: "The words float above the water and never bend.",
    parts: [
      {
        label: "In water",
        text: "Words seen through moving water warp and blur until you can't read them.",
      },
      {
        label: "On screen",
        text: "So the text never goes into the water. It sits above it as ordinary text and only slides along with its container. Underneath, it's plain links, headings and lists, so the keyboard, Back and Escape work as on any page.",
      },
    ],
    try: "Press Escape and watch this text as it goes: it moves with the water but never bends.",
    tryTouch: "Tap All steps and watch this text as it goes: it moves with the water but never bends.",
  },
  {
    id: "became",
    form: "pieces",
    title: "What it became",
    meta: "The result",
    description: "A whole site can't be one shape-shifting stage, so I gave the water smaller jobs.",
    parts: [
      {
        label: "This sketch",
        text: "This page was the first design: the whole interface is water, poured from one shape into the next. It's good to play with, but a portfolio needs real pages and words that stay still.",
      },
      {
        label: "My portfolio",
        list: [
          "A calm sea under the headline on the home page.",
          "Tide lines instead of straight rules, under page titles and between sections.",
          "Project screenshots that surface through the water.",
          "Links that ripple when you point at them.",
          "Page changes that pour: the link you click fills with water and pours into the next page's own water.",
        ],
      },
    ],
    try: "Open the portfolio and click any link.",
    links: [{ href: "/", label: "Open the portfolio" }],
  },
];
