"use client";

import { home } from "@/content/home";
import { contactCard } from "@/content/site";
import { personalInfo } from "@/data/personal";
import { span, workExperience } from "@/data/work";
import Link from "next/link";
import { useRef, useState } from "react";
import CopyEmail from "../site/CopyEmail";
import { useWaterSurface } from "../water/Water";
import "./home.css";
import Highlight from "@/components/Highlight";
import SignalButton from "@/components/glass/SignalButton";

// The first screen: the claim, who and where, the action, and the record set as
// a tide table floating on still water. The water is drawn by the WebGL layer
// when it runs; otherwise the CSS band under the table is the sea.
export default function Hero() {
  const sea = useRef<HTMLDivElement>(null);
  useWaterSurface(sea, "sea");
  const [lit, setLit] = useState<string | null>(null);

  return (
    <section className="hero" aria-labelledby="hero-claim">
      <div className="hero-top">
        <h1 id="hero-claim" className="hero-claim">
          {home.claim}
        </h1>
        <div className="hero-side">
          <p className="hero-intro">
            <Highlight text={home.intro} />
          </p>
          <div className="hero-actions">
            <SignalButton href={personalInfo.calendarLink}>{contactCard.book}</SignalButton>
            <CopyEmail />
          </div>
        </div>
      </div>

      <div className="hero-water">
        <div ref={sea} className="hero-sea" data-water-surface data-flow-target aria-hidden />
        <div className="tide hero-tide" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
          <h2 className="sr-only">{home.tideHeading}</h2>
          <div className="tide-head" aria-hidden>
            <span className="label">{home.tideColumns.no}</span>
            <span className="label">{home.tideColumns.from}</span>
            <span className="label">{home.tideColumns.where}</span>
            <span className="label">{home.tideColumns.what}</span>
            <span className="label tide-mark-head">{home.tideColumns.mark}</span>
          </div>
          <ol className="tide-rows">
            {workExperience.map((w, i) => (
              <li key={w.id}>
                <Link
                  href={`/about#${w.id}`}
                  className="tide-row record-row"
                  data-lit={lit === w.id || undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setLit(w.id)}
                  onFocus={() => setLit(w.id)}
                  onBlur={() => setLit(null)}
                >
                  <span className="tide-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="tide-from">{w.to ? span(w) : `Since ${w.from}`}</span>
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
      </div>
    </section>
  );
}
