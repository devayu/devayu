"use client";

import { useEffect, useState } from "react";
import { ANNOUNCEMENTS } from "./content";

// The strip across the top that every drinks brand's site has: shipping, the new pack, the club.
// It flips to the next line every few seconds, in one hard step, like a split-flap sign. Reduced
// motion keeps the first line.

export default function Announce() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % ANNOUNCEMENTS.length), 4500);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div className="pp-announce" role="region" aria-label="Offers">
      <p key={i} className="pp-announce-line">
        {ANNOUNCEMENTS[i]}
      </p>
    </div>
  );
}
