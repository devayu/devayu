import Highlight from "@/components/Highlight";
import { BeaconDiagram } from "@/components/ai/AiDiagrams";
import "@/components/ai/ai.css";
import PageHeader from "@/components/site/PageHeader";
import { projectPage as c, projectStories } from "@/content/work";
import {
  categoryOf,
  inCategory,
  projectHref,
  statusLabel,
} from "@/data/projects";
import type { Project } from "@/types";
import Link from "next/link";
import ProjectFigure from "./ProjectFigure";
import ProjectHow from "./ProjectHow";
import "./work.css";

// One station's full record: the back of the row, denser than the front.
// The overview, the metadata as a tide table, the record lines numbered, how
// it's built as a numbered table, then the one image that owns the sheet.
// The data states the facts; the story copy lives in src/content/work.ts.

const pad = (n: number) => String(n).padStart(2, "0");
const host = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="project-link-arrow">
      <path
        d="M4 12 12 4M6 4h6v6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="project-link" href={href} target="_blank" rel="noreferrer">
      <span className="project-link-label">{label}</span>
      <span className="project-link-dest">
        <span className="project-link-host">{host(href)}</span>
        <Arrow />
      </span>
      <span className="sr-only">{c.newTab}</span>
    </a>
  );
}

export default function ProjectView({ project: p }: { project: Project }) {
  // next goes round the project's own category
  const cat = categoryOf(p);
  const siblings = inCategory(p.category);
  const index = siblings.findIndex((x) => x.id === p.id);
  const nextIndex = (index + 1) % siblings.length;
  const next = siblings[nextIndex];
  const story = projectStories[p.id];

  const links = (
    <span className="project-links">
      {p.liveLink ? <ExternalLink href={p.liveLink} label={c.live} /> : null}
      {p.githubLink ? (
        <ExternalLink href={p.githubLink} label={c.code} />
      ) : null}
    </span>
  );

  const fields: { key: string; label: string; value: React.ReactNode }[] = [
    { key: "kind", label: c.fields.kind, value: p.kind },
    { key: "year", label: c.fields.year, value: p.year },
    { key: "status", label: c.fields.status, value: statusLabel(p.status) },
    { key: "for", label: c.fields.for, value: c.context[p.context] },
    ...(p.studio ? [{ key: "studio", label: c.fields.studio, value: <Highlight text={c.studio} /> }] : []),
    { key: "stack", label: c.fields.stack, value: p.techStack.join(", ") },
    { key: "links", label: c.fields.links, value: links },
  ];

  return (
    <>
      <PageHeader n="01" title={p.title} intro={p.description} />

      {story ? (
        <section
          className="band project-overview"
          aria-labelledby="overview-h"
          data-rise-scope
        >
          <h2 id="overview-h" className="project-section-title">
            <span className="rise">
              <span>{c.overviewHeading}</span>
            </span>
          </h2>
          <p className="project-overview-lead">
            <Highlight text={story.overview} />
          </p>
        </section>
      ) : null}

      <section className="band project-record" aria-label={c.recordHeading}>
        <div className="tide project-meta">
          <h2 className="sr-only">{c.recordHeading}</h2>
          <div className="tide-head" aria-hidden>
            <span className="label">{c.columns.no}</span>
            <span className="label">{c.columns.field}</span>
            <span className="label">{c.columns.entry}</span>
          </div>
          <dl className="tide-rows">
            {fields.map((f, i) => (
              <div key={f.key} className="tide-row project-meta-row">
                <dt className="project-meta-key">
                  <span className="tide-no" aria-hidden>
                    {pad(i + 1)}
                  </span>
                  <span>{f.label}</span>
                </dt>
                <dd className="project-meta-val">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="tide project-built">
          <h2 className="sr-only">{c.builtHeading}</h2>
          <div className="tide-head" aria-hidden>
            <span className="label">{c.columns.no}</span>
            <span className="label">{c.columns.built}</span>
          </div>
          <ol className="tide-rows">
            {p.record.map((line, i) => (
              <li key={line} className="tide-row project-built-row">
                <span className="tide-no" aria-hidden>
                  {pad(i + 1)}
                </span>
                <span className="project-built-line">
                  <Highlight text={line} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {story ? (
        <section
          className="band project-story"
          aria-labelledby="how-h"
          data-rise-scope
        >
          <h2 id="how-h" className="project-section-title">
            <span className="rise">
              <span>{c.howHeading}</span>
            </span>
          </h2>
          <ProjectHow rows={story.how} columns={c.howColumns} />

          {story.stackNotes?.length ? (
            <>
              <h2
                id="stack-h"
                className="project-section-title project-stack-title"
              >
                <span className="rise">
                  <span>{c.stackHeading}</span>
                </span>
              </h2>
              <ProjectHow
                className="project-stack"
                rows={story.stackNotes.map((n) => ({
                  title: n.piece,
                  body: n.why,
                }))}
                columns={{
                  no: c.stackColumns.no,
                  part: c.stackColumns.piece,
                  how: c.stackColumns.why,
                }}
              />
            </>
          ) : null}
        </section>
      ) : null}

      <section className="band project-sheet" aria-label={c.figureHeading}>
        {p.images ? (
          <ProjectFigure project={{ ...p, images: p.images }} />
        ) : (
          <div className="project-pending">
            {p.id === "beacon" ? (
              <>
                <div className="project-beacon-diagram">
                  <BeaconDiagram />
                </div>
                <p className="ai-diagram-hint" aria-hidden="true">
                  Scroll diagram →
                </p>
              </>
            ) : null}
            <p className="project-pending-text">
              <Highlight text={c.noScreenshot(p.title)} />
            </p>
            {p.githubLink ? (
              <a
                className="project-link project-pending-link"
                href={p.githubLink}
                target="_blank"
                rel="noreferrer"
              >
                <span className="project-link-label">{c.repoLink}</span>
                <span className="project-link-dest">
                  <span className="project-link-host">{host(p.githubLink)}</span>
                  <Arrow />
                </span>
                <span className="sr-only">{c.newTab}</span>
              </a>
            ) : null}
          </div>
        )}
      </section>

      <nav
        className="band project-next"
        aria-label={c.nextLabel}
        data-rise-scope
      >
        <div className="tide">
          <div className="tide-head" aria-hidden>
            <span className="label">{c.columns.no}</span>
            <span className="label">{c.nextLabel}</span>
          </div>
          <ol className="tide-rows">
            <li>
              <Link
                href={projectHref(next)}
                className="tide-row project-next-row"
              >
                <span className="tide-no">{pad(nextIndex + 1)}</span>
                <span className="tide-where">
                  <span className="rise">
                    <span>{next.title}</span>
                  </span>
                </span>
                <span className="tide-what">
                  <Highlight text={next.description} />
                </span>
                <span className="tide-state">{statusLabel(next.status)}</span>
              </Link>
            </li>
          </ol>
        </div>
        <Link href={`/work/${cat.slug}`} className="band-link project-all">
          All {cat.label.toLowerCase()} ({siblings.length})
        </Link>
      </nav>
    </>
  );
}
