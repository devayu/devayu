"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// The room's scroll machinery. Scroll position is run through a cam: it
// catches up over half a second (scrub 0.5), then follows the room's cam
// curve, quick out of the notch and a hard stop with no overshoot. Nothing
// here runs with reduced motion, and nothing pins on a phone.

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);

CustomEase.create("bh-cam", "0.2,0.9,0.1,1");

export const CAM = "bh-cam";
export const SCRUB = 0.5;

/** gsap.matchMedia conditions shared by every scene in the room. */
export const WHEN = {
  motion: "(prefers-reduced-motion: no-preference)",
  wide: "(min-width: 761px)",
};

export type When = { motion?: boolean; wide?: boolean };

/** A section that scrubs must not also play its one-shot entrance. */
export function takeOver(section: HTMLElement | null) {
  if (!section) return () => {};
  section.dataset.reveal = "scrub";
  return () => {
    delete section.dataset.reveal;
  };
}

export { gsap, ScrollTrigger, useGSAP };
