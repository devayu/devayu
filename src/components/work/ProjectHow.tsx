"use client";

import Highlight from "@/components/Highlight";
import { useState } from "react";

type Row = { title: string; body: string };

// A numbered tide table of parts: No. | Part | How. One light at a time: the
// row under a mouse pointer is lit and the others go quiet. Rows are text, not
// links, so nothing depends on the hover.
export default function ProjectHow({
  rows,
  columns,
  className,
}: {
  rows: Row[];
  columns: { no: string; part: string; how: string };
  className?: string;
}) {
  const [lit, setLit] = useState<number | null>(null);

  return (
    <div
      className={`tide project-how${className ? ` ${className}` : ""}`}
      data-lit={lit ?? undefined}
      onPointerLeave={() => setLit(null)}
    >
      <div className="tide-head" aria-hidden>
        <span className="label">{columns.no}</span>
        <span className="label">{columns.part}</span>
        <span className="label">{columns.how}</span>
      </div>
      <ol className="tide-rows">
        {rows.map((r, i) => (
          <li
            key={r.title}
            className="tide-row project-how-row"
            data-lit={lit === i || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && setLit(i)}
          >
            <span className="tide-no" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="tide-where project-how-part">{r.title}</h3>
            <p className="tide-what project-how-body">
              <Highlight text={r.body} />
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
