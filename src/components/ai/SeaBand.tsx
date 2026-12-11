"use client";

import { useRef } from "react";
import { useWaterSurface } from "../water/Water";

// A band of the site's sea with something floating on it, as the home page's table and the
// contact channels do: a real water surface behind (its top edge is the living tide line), the
// content on the water. Without WebGL the band is the still-water gradient with a blue line.
export default function SeaBand({
  children,
  className = "",
  label,
  labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  label?: string;
  labelledBy?: string;
}) {
  const sea = useRef<HTMLDivElement>(null);
  useWaterSurface(sea, "sea");
  return (
    <section className={`ai-sea-band ${className}`} aria-label={label} aria-labelledby={labelledBy} data-rise-scope>
      <div ref={sea} className="ai-sea" data-water-surface data-flow-target aria-hidden />
      <div className="ai-sea-inner">{children}</div>
    </section>
  );
}
