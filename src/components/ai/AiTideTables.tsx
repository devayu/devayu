"use client";

import Highlight from "@/components/Highlight";
import { aiLinks, aiPage } from "@/content/ai";
import { useState } from "react";

// Site-standard .tide tables (site.css) with one-light-at-a-time hover (data-lit),
// matching Home's Hero tide table, /work's JobsTable, and /about's Experience & Skills.

const pad = (n: number) => String(n).padStart(2, "0");

export function SplitTideTable() {
  const s = aiPage.split;
  const [lit, setLit] = useState<string | null>(null);

  return (
    <div className="ai-split-block" aria-labelledby="ai-split-h">
      <h3 id="ai-split-h" className="ai-sub">
        {s.heading}
      </h3>
      <div className="tide ai-split-tide" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
        <div className="tide-head" aria-hidden>
          <span className="label">No.</span>
          <span className="label">{s.columns.area}</span>
          <span className="label">{s.columns.mine}</span>
          <span className="label">{s.columns.ai}</span>
        </div>
        <ol className="tide-rows">
          {s.rows.map((row) => (
            <li
              key={row.n}
              className="tide-row ai-split-row"
              data-lit={lit === row.n || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && setLit(row.n)}
            >
              <span className="tide-no">{row.n}</span>
              <span className="tide-where">{row.area}</span>
              <span className="tide-what ai-split-mine">
                <span className="ai-split-k label" aria-hidden>
                  {s.columns.mine}
                </span>
                <Highlight text={row.mine} />
              </span>
              <span className="tide-what ai-split-ai">
                <span className="ai-split-k label" aria-hidden>
                  {s.columns.ai}
                </span>
                <Highlight text={row.ai} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function ToolsTideTable() {
  const t = aiPage.toolkit;
  const [lit, setLit] = useState<string | null>(null);

  return (
    <div className="tide ai-tools-tide" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
      <div className="tide-head" aria-hidden>
        <span className="label">No.</span>
        <span className="label">{t.columns.tool}</span>
        <span className="label">{t.columns.when}</span>
        <span className="label">{t.columns.for}</span>
      </div>
      <ol className="tide-rows">
        {t.rows.map((r, i) => {
          const href = aiLinks[r.tool];
          const content = (
            <>
              <span className="tide-no">{pad(i + 1)}</span>
              <span className="tide-where">{r.tool}</span>
              <span className="tide-from">{r.when}</span>
              <span className="tide-what">
                <Highlight text={r.for} />
              </span>
            </>
          );
          return (
            <li key={r.tool}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="tide-row ai-tools-row"
                  data-lit={lit === r.tool || undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setLit(r.tool)}
                  onFocus={() => setLit(r.tool)}
                  onBlur={() => setLit(null)}
                >
                  {content}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <div
                  className="tide-row ai-tools-row"
                  data-lit={lit === r.tool || undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setLit(r.tool)}
                >
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function BeaconTideTable() {
  const b = aiPage.built.beacon;
  const [lit, setLit] = useState<string | null>(null);

  return (
    <div className="tide ai-beacon-tide" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
      <div className="tide-head" aria-hidden>
        <span className="label">No.</span>
        <span className="label">{b.columns.part}</span>
        <span className="label">{b.columns.detail}</span>
      </div>
      <ol className="tide-rows">
        {b.layers.map((layer) => (
          <li
            key={layer.n}
            className="tide-row ai-beacon-row"
            data-lit={lit === layer.n || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && setLit(layer.n)}
          >
            <span className="tide-no">{layer.n}</span>
            <span className="tide-where">
              <span className="tide-title">{layer.name}</span>
              <span className="tide-role">{layer.scope}</span>
            </span>
            <span className="tide-what">{layer.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
