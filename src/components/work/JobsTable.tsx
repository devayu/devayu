"use client";

import { workPage } from "@/content/work";
import { span, workExperience } from "@/data/work";
import Link from "next/link";
import { useState } from "react";

// The employment record, set quieter than the projects above it: smaller
// entries, the same columns as the home page's record. Each row opens the
// role's entry on About. One light at a time.
export default function JobsTable({ start = 1 }: { start?: number }) {
  const [lit, setLit] = useState<string | null>(null);
  const c = workPage.jobsColumns;

  return (
    <div className="tide work-jobs" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
      <div className="tide-head" aria-hidden>
        <span className="label">{c.no}</span>
        <span className="label">{c.from}</span>
        <span className="label">{c.where}</span>
        <span className="label">{c.what}</span>
        <span className="label tide-mark-head">{c.mark}</span>
      </div>
      <ol className="tide-rows">
        {workExperience.map((w, i) => (
          <li key={w.id}>
            <Link
              href={`/about#${w.id}`}
              className="tide-row"
              data-lit={lit === w.id || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && setLit(w.id)}
              onFocus={() => setLit(w.id)}
              onBlur={() => setLit(null)}
            >
              <span className="tide-no">{String(start + i).padStart(2, "0")}</span>
              <span className="tide-from">{w.to ? span(w) : `${workPage.since} ${w.from}`}</span>
              <span className="tide-where">
                <span className="tide-title">{w.company}</span>
                <span className="tide-role">
                  {w.role}
                  {w.note ? <span className="tide-note"> · {w.note}</span> : null}
                </span>
              </span>
              <span className="tide-what">{w.summary}</span>
              {w.mark ? (
                <span className="tide-mark">
                  {w.mark.value}
                  <span className="tide-mark-label">{w.mark.label}</span>
                </span>
              ) : (
                <span />
              )}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
