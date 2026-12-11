"use client";

import Highlight from "@/components/Highlight";
import PageHeader from "@/components/site/PageHeader";
import { aboutPage } from "@/content/about";
import { personalInfo, skills } from "@/data/personal";
import { span, workExperience } from "@/data/work";
import { useEffect, useState } from "react";
import "./about.css";
import WorkDrawings from "./WorkDrawings";
import type { WorkExperience } from "@/types";

// /about, the long-form log. Experience as a tide table whose rows open to the
// full résumé record (native <details>, so it works without JS; each entry
// carries the work id, so /about#pilot lands on it open). Then skills (the core
// six large, the rest as a table), which recruiters look for next, and last
// recognition and education as two small rows. One light at a time on every table.

const pad = (n: number) => String(n).padStart(2, "0");

function Toggle() {
  return (
    <svg className="about-toggle" viewBox="0 0 16 16" aria-hidden>
      <path className="about-toggle-h" d="M2 8h12" />
      <path className="about-toggle-v" d="M8 2v12" />
    </svg>
  );
}

function Lines({ lines }: { lines: WorkExperience["description"] }) {
  return (
    <ul className="about-lines">
      {lines.map((line, j) => (
        <li key={j}>
          <Highlight text={typeof line === "string" ? line : line.text} className="about-hl" />
        </li>
      ))}
    </ul>
  );
}

/** The full record, opened under the drawings: each line beside its topic, in the entry's columns. */
function Record({ lines }: { lines: WorkExperience["description"] }) {
  return (
    <dl className="about-record-list">
      {lines.map((line, j) =>
        typeof line === "string" ? (
          <div key={j}>
            <dt />
            <dd>
              <Highlight text={line} className="about-hl" />
            </dd>
          </div>
        ) : (
          <div key={j}>
            <dt>{line.topic}</dt>
            <dd>
              <Highlight text={line.text} className="about-hl" />
            </dd>
          </div>
        )
      )}
    </dl>
  );
}

function Experience() {
  const c = aboutPage.experience;
  const [lit, setLit] = useState<string | null>(null);

  // Arriving at /about#<work id> opens that entry.
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) el.open = true;
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <section className="band about-band" aria-labelledby="about-exp-h" data-rise-scope>
      <div className="band-head">
        <h2 id="about-exp-h" className="band-title">
          <span className="rise">
            <span>{c.heading}</span>
          </span>
        </h2>
        {c.note ? <p className="about-note">{c.note}</p> : null}
      </div>

      <div className="tide about-log" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
        <div className="tide-head" aria-hidden>
          <span className="label">{c.columns.no}</span>
          <span className="label">{c.columns.from}</span>
          <span className="label">{c.columns.where}</span>
          <span className="label">{c.columns.place}</span>
          <span className="label tide-mark-head">{c.columns.mark}</span>
          <span />
        </div>
        <ol className="tide-rows">
          {workExperience.map((w, i) => (
            <li key={w.id}>
              <details id={w.id} className="about-entry" data-lit={lit === w.id || undefined}>
                <summary
                  className="about-summary"
                  onPointerEnter={(e) => e.pointerType === "mouse" && setLit(w.id)}
                  onFocus={() => setLit(w.id)}
                  onBlur={() => setLit(null)}
                >
                  <span className="tide-row about-row" data-lit={lit === w.id || undefined}>
                    <span className="tide-no">{pad(i + 1)}</span>
                    <span className="tide-from">{w.to ? span(w) : `${c.since} ${w.from}`}</span>
                    <span className="tide-where">
                      <span className="tide-title">{w.company}</span>
                      <span className="tide-role">
                  {w.role}
                  {w.note ? <span className="tide-note"> · {w.note}</span> : null}
                </span>
                    </span>
                    <span className="about-place">
                      {w.place ? <span>{w.place}</span> : null}
                      <span className="about-time">{c.time[w.time]}</span>
                    </span>
                    {w.mark ? (
                      <span className="tide-mark">
                        {w.mark.value}
                        <span className="tide-mark-label">{w.mark.label}</span>
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="about-toggle-cell">
                      <Toggle />
                    </span>
                  </span>
                </summary>
                <div className="about-record">
                  {w.shows ? (
                    <div className="about-shows">
                      <WorkDrawings shows={w.shows} />
                      {/* the entry's closing row, in the drawings' three columns: the smaller work, and the full record */}
                      <div className="about-tail">
                        {w.also ? (
                          <>
                            <p className="about-tail-h">{w.alsoTitle ?? c.also}</p>
                            <ul className="about-also">
                              {w.also.map((a) => (
                                <li key={a}>{a}</li>
                              ))}
                            </ul>
                          </>
                        ) : null}
                        <details className="about-more">
                          <summary>
                            {c.detail}
                            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden>
                              <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </summary>
                          <Record lines={w.description} />
                        </details>
                      </div>
                    </div>
                  ) : (
                    <Lines lines={w.description} />
                  )}
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Recognition() {
  const c = aboutPage.recognition;
  const [lit, setLit] = useState<string | null>(null);
  const { award, education } = personalInfo;
  const rows = [
    { id: "award", what: award.name, sub: `${c.awardFor} ${award.for}`, where: award.from, when: award.year },
    { id: "education", what: education.degree, sub: "", where: education.school, when: education.years },
  ];

  return (
    <section className="band about-band about-band-tight" aria-labelledby="about-rec-h" data-rise-scope>
      <div className="band-head">
        <h2 id="about-rec-h" className="band-title">
          <span className="rise">
            <span>{c.heading}</span>
          </span>
        </h2>
      </div>
      <div className="tide about-small" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
        <div className="tide-head" aria-hidden>
          <span className="label">{c.columns.no}</span>
          <span className="label">{c.columns.what}</span>
          <span className="label">{c.columns.where}</span>
          <span className="label">{c.columns.when}</span>
        </div>
        <ol className="tide-rows">
          {rows.map((r, i) => (
            <li
              key={r.id}
              className="tide-row about-small-row"
              data-lit={lit === r.id || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && setLit(r.id)}
            >
              <span className="tide-no">{pad(i + 1)}</span>
              <span className="tide-where">
                <span className="tide-title">{r.what}</span>
                {r.sub ? <span className="tide-role">{r.sub}</span> : null}
              </span>
              <span className="tide-what">{r.where}</span>
              <span className="tide-from about-when">{r.when}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  const c = aboutPage.skills;
  const [lit, setLit] = useState<string | null>(null);

  return (
    <section className="band about-band" aria-labelledby="about-skills-h" data-rise-scope>
      <div className="band-head">
        <h2 id="about-skills-h" className="band-title">
          <span className="rise">
            <span>{c.heading}</span>
          </span>
        </h2>
      </div>

      <h3 className="about-sub">{c.coreLabel}</h3>
      <ol className="about-core">
        {skills.core.map((s, i) => (
          <li key={s}>
            <span className="about-core-no">{pad(i + 1)}</span>
            <span className="about-core-name">{s}</span>
          </li>
        ))}
      </ol>

      <h3 className="about-sub">{c.groupsLabel}</h3>
      <div className="tide about-groups" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
        <div className="tide-head" aria-hidden>
          <span className="label">{c.columns.no}</span>
          <span className="label">{c.columns.group}</span>
          <span className="label">{c.columns.items}</span>
        </div>
        <ol className="tide-rows">
          {skills.groups.map((g, i) => (
            <li
              key={g.name}
              className="tide-row about-group-row"
              data-lit={lit === g.name || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && setLit(g.name)}
            >
              <span className="tide-no">{pad(i + 1)}</span>
              <span className="tide-where about-group-name">{g.name}</span>
              <span className="tide-what">{g.items.join(", ")}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function AboutView() {
  return (
    <>
      <PageHeader n={aboutPage.n} title={aboutPage.title} intro={aboutPage.intro} />
      <Experience />
      <Skills />
      <Recognition />
    </>
  );
}
