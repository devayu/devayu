"use client";

import { personalInfo } from "@/data/personal";
import { useEffect, useState } from "react";

// Local time in India, to the minute. Rendered only in the browser, so the
// server's clock never disagrees with the visitor's.
const fmt = () =>
  new Intl.DateTimeFormat("en-GB", { timeZone: personalInfo.timeZone, hour: "2-digit", minute: "2-digit" }).format(new Date());

export default function Clock({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(fmt());
    tick();
    // align to the minute, then every minute
    const first = window.setTimeout(() => {
      tick();
      id = window.setInterval(tick, 60_000);
    }, 60_000 - (Date.now() % 60_000));
    let id = 0;
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  return (
    <p className={className}>
      {personalInfo.location} ·{" "}
      <time suppressHydrationWarning aria-label={time ? `${time} India Standard Time` : undefined}>
        {time ?? "--:--"}
      </time>{" "}
      {personalInfo.timeZoneLabel}
    </p>
  );
}
