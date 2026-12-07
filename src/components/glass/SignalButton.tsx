"use client";

import { useRef } from "react";
import { useGlass } from "./glass";

// The one primary action, "Book a call": a capsule of harbour-light red glass that bends the
// water behind it and squishes under the pointer.
export default function SignalButton({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useGlass(ref, { radius: 999, bleed: 10, press: true, optics: { refraction: 14, bezel: 0.8, curvature: 3, chroma: 0.08, specular: 0.6, specularWidth: 1.5 } });
  return (
    <a ref={ref} className={`btn-signal ${className ?? ""}`} href={href} target="_blank" rel="noreferrer">
      <span className="btn-label">{children}</span>
      <svg aria-hidden viewBox="0 0 16 16" className="btn-arrow">
        <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </a>
  );
}
