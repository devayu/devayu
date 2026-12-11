import Highlight from "@/components/Highlight";
import PageHeader from "@/components/site/PageHeader";
import { aiPage } from "@/content/ai";
import Link from "next/link";
import { BeaconDiagram, TripLayerDiagram, VideoTripDiagram } from "./AiDiagrams";
import { BeaconTideTable, SplitTideTable, ToolsTideTable } from "./AiTideTables";
import PracticeCases from "./PracticeCases";
import SeaBand from "./SeaBand";
import WorkflowExplorer from "./WorkflowExplorer";
import "./ai.css";
import { codeFont } from "./fonts";

// /ai, in the exact inner-page grammar shared with /work, /about, and /:
//   White: PageHeader (pure, untouched — ends cleanly where the opening sea begins)
//   Water: In practice (real worked cases on live WebGL water, in .tide table grammar)
//   White: How a feature ships (Overview / Technical toggle in .band-head, diagram + tour,
//          followed by Where I draw the line as a .tide sub-table, mirroring /about Skills)
//   Water: Tools I work in (.tide table on live WebGL water)
//   White: AI I've built into products (3-column authored ink & water drawings, mirroring /about)
// followed by ContactCard (Water) and FooterScene (White mountain -> Water sea).

const P = aiPage;

export default function AiView() {
  return (
    <div className={`ai ${codeFont.variable}`}>
      {/* 0. Pure PageHeader — identical proportions to /work and /about */}
      <PageHeader n={P.n} title={P.title} intro={P.intro} rule={false} />

      {/* 1. Water: In practice (two real cases floating on live WebGL water) */}
      <SeaBand className="ai-practice-sea" labelledBy="ai-practice-h">
        <div className="band-head" id="practice">
          <h2 id="ai-practice-h" className="band-title">
            <span className="rise">
              <span>{P.practice.heading}</span>
            </span>
          </h2>
        </div>
        <p className="ai-lead">
          <Highlight text={P.practice.lead} />
        </p>
        <PracticeCases />
      </SeaBand>

      {/* 2. White: How a feature ships (Overview / Technical toggle lives in .band-head) + Where I draw the line */}
      <section className="band ai-flow-band" id="workflow" aria-labelledby="ai-flow-h" data-rise-scope>
        <WorkflowExplorer />
        <SplitTideTable />
      </section>

      {/* 3. Water: Tools I work in (standard .tide table on live WebGL water) */}
      <SeaBand className="ai-tools-sea" labelledBy="ai-tools-h">
        <div className="band-head">
          <h2 id="ai-tools-h" className="band-title">
            <span className="rise">
              <span>{P.toolkit.heading}</span>
            </span>
          </h2>
        </div>
        <ToolsTideTable />
      </SeaBand>

      {/* 4. White: AI I've built into products — Beacon architectural spotlight + Pilot 2-up below */}
      <section className="band ai-built-band" aria-labelledby="ai-built-h" data-rise-scope>
        <div className="band-head">
          <h2 id="ai-built-h" className="band-title">
            <span className="rise">
              <span>{P.built.heading}</span>
            </span>
          </h2>
        </div>
        <p className="ai-lead">
          <Highlight text={P.built.lead} />
        </p>

        {/* Beacon: dedicated explanation, full-width two-agent architecture drawing, and .tide breakdown */}
        <article className="ai-beacon" aria-labelledby="ai-beacon-h">
          <div className="ai-beacon-head">
            <div>
              <p className="ai-built-role">{P.built.beacon.role}</p>
              <h3 id="ai-beacon-h" className="ai-beacon-name">
                {P.built.beacon.name}
              </h3>
            </div>
            <Link href={P.built.beacon.href} className="ai-built-link">
              {P.built.beacon.link}
              <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden>
                <path d="M2.5 6h7M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          <div className="ai-beacon-copy">
            <p className="ai-beacon-summary">
              <Highlight text={P.built.beacon.summary} />
            </p>
            <p className="ai-beacon-principle">
              <Highlight text={P.built.beacon.principle} />
            </p>
          </div>

          <div className="ai-beacon-diagram">
            <BeaconDiagram />
          </div>
          <p className="ai-diagram-hint" aria-hidden="true">
            Scroll diagram →
          </p>

          <BeaconTideTable />
        </article>

        {/* Pilot: two architectural shapes underneath */}
        <div className="ai-pilot-block">
          <div className="ai-pilot-head">
            <h3 className="ai-sub">{P.built.pilot.heading}</h3>
            <p className="ai-built-note">{P.built.pilot.note}</p>
          </div>
          <ul className="ai-built-row ai-built-pilot">
            {P.built.pilot.items.map((it) => (
              <li key={it.id} className="ai-built-item">
                {it.id === "video" ? <VideoTripDiagram /> : <TripLayerDiagram />}
                <p className="ai-built-role">{P.built.pilot.role}</p>
                <h4 className="ai-built-name">{it.name}</h4>
                <p className="ai-built-line">
                  <Highlight text={it.line} />
                </p>
                <p className="ai-built-flow">{it.flow}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
