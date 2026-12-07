"use client";

import { useRef } from "react";
import { useWaterSurface } from "./Water";

// The divider between sections: the sea's living tide line on its own, drawn by the water
// engine in a thin strip across the section's bottom edge. Without the engine (touch,
// reduced motion, no WebGL2) the strip shows a plain sounding-blue line instead.
export default function WaterRule() {
  const el = useRef<HTMLDivElement>(null);
  useWaterSurface(el, "rule");
  return <div ref={el} className="water-rule" data-water-surface aria-hidden />;
}
