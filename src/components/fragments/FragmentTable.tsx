"use client";

import Highlight from "@/components/Highlight";
import { fragmentsPage as c } from "@/content/fragments";
import { useRef, useState } from "react";
import { useWaterSurface } from "../water/Water";
import { type Fragment, printDate } from "./fragment";

function Head() {
  return (
    <div className="tide-head" aria-hidden>
      <span className="label">{c.columns.no}</span>
      <span className="label">{c.columns.date}</span>
      <span className="label">{c.columns.fragment}</span>
      <span className="label">{c.columns.tags}</span>
      <span />
    </div>
  );
}

// No entries: the table still stands, with one row that prints its state, and
// the still water under it owns the sheet.
function Restocking() {
  const sea = useRef<HTMLDivElement>(null);
  useWaterSurface(sea, "sea");
  return (
    <>
      <div className="tide frag-tide">
        <Head />
        <ol className="tide-rows">
          <li className="tide-row frag-row frag-row-empty">
            <span className="tide-no">{c.empty.no}</span>
            <span className="tide-from frag-date">{c.empty.state}</span>
            <div className="frag-body">
              <h3 className="tide-where frag-title">
                <span className="rise">
                  <span>{c.empty.title}</span>
                </span>
              </h3>
              <p className="tide-what frag-note">
                <Highlight text={c.empty.body} />
              </p>
            </div>
            <span className="tide-state frag-tags">{c.empty.tags}</span>
            <span aria-hidden />
          </li>
        </ol>
      </div>
      <div ref={sea} className="frag-sea" data-water-surface aria-hidden />
    </>
  );
}

function Row({ f, i, lit, onLight }: { f: Fragment; i: number; lit: boolean; onLight: (id: string | null) => void }) {
  const title = f.title ?? c.untitled;
  return (
    <li
      className="tide-row frag-row"
      data-lit={lit || undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && onLight(f.id)}
      onFocus={() => onLight(f.id)}
      onBlur={() => onLight(null)}
    >
      <span className="tide-no">{String(i + 1).padStart(2, "0")}</span>
      <span className="tide-from frag-date">
        <time dateTime={f.date}>{printDate(f.date)}</time>
      </span>
      <div className="frag-body">
        <h3 className="tide-where frag-title">
          <span className="rise">
            <span style={{ "--i": Math.min(i, 6) } as React.CSSProperties}>{title}</span>
          </span>
        </h3>
        {f.quote ? (
          <blockquote className="tide-what frag-quote">
            <p>{f.quote}</p>
          </blockquote>
        ) : null}
        {f.note ? <p className="tide-what frag-note">{f.note}</p> : null}
        {f.by ? <p className="frag-by">{f.by}</p> : null}
        {f.href ? (
          <a className="frag-link" href={f.href} target="_blank" rel="noreferrer">
            {c.open}
            <span className="sr-only"> {c.opensNewTab}</span>
            <svg aria-hidden viewBox="0 0 16 16" className="frag-link-arrow">
              <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </a>
        ) : null}
      </div>
      <span className="tide-state frag-tags">{f.tags.length ? f.tags.join(", ") : c.untagged}</span>
      {f.cover ? (
        <figure className="frag-figure">
          {/* Notion covers are remote and short-lived: a plain img, no optimizer. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={f.cover} alt={title} width={480} height={360} loading="lazy" decoding="async" />
        </figure>
      ) : (
        <span aria-hidden />
      )}
    </li>
  );
}

export default function FragmentTable({ fragments }: { fragments: Fragment[] }) {
  const [lit, setLit] = useState<string | null>(null);

  return (
    <>
      <h2 id="frag-heading" className="sr-only">
        {c.heading}
      </h2>
      {fragments.length ? <p className="frag-count">{c.count(fragments.length)}</p> : null}
      {fragments.length ? (
        <div className="tide frag-tide" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
          <Head />
          <ol className="tide-rows">
            {fragments.map((f, i) => (
              <Row key={f.id} f={f} i={i} lit={lit === f.id} onLight={setLit} />
            ))}
          </ol>
        </div>
      ) : (
        <Restocking />
      )}
    </>
  );
}
