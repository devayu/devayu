import { aiLinks, aiPage } from "@/content/ai";
import { sessions } from "@/content/ai-sessions";
import Link from "next/link";
import { BeaconDiagram, TripLayerDiagram, VideoTripDiagram } from "./AiDiagrams";
import "./ai.css";
import { codeFont } from "./fonts";
import PageHeader from "@/components/site/PageHeader";
import SeaBand from "./SeaBand";
import Terminal from "./Terminal";
import WorkflowExplorer from "./WorkflowExplorer";

// /ai, in the same format as every inner page, with the taste skill's software plan for the rest:
//   the page head (number, title, intro), then a real session floating on the sea
//   workflow (paper): the flow drawing as the way through nine steps, the chosen step's details under it
//   tools (sea): a table with each tool's real icon and when I use it
//   built (paper): three pieces of AI I've built, side by side
// then the contact card on its own sea.

const P = aiPage;



export default function AiView() {
  return (
    <div className={`ai ${codeFont.variable}`}>
      {/* the page head, as on every inner page; it ends where the sea begins */}
      <PageHeader n={P.n} title={P.title} intro={P.intro} rule={false} />

      {/* a real session, floating on the water */}
      <SeaBand className="ai-open" label="A real session">
        <Terminal session={sessions.verify} />
      </SeaBand>

      {/* the workflow: the whole flow, then nine steps in three phases */}
      <section className="band ai-flow-band" id="workflow" aria-labelledby="ai-flow-h" data-rise-scope>
        <div className="band-head">
          <h2 id="ai-flow-h" className="band-title">
            <span className="rise">
              <span>{P.workflow.heading}</span>
            </span>
          </h2>
        </div>
        {/* the lead is in WorkflowExplorer: its words follow the map or the accordion */}
        <WorkflowExplorer />
      </section>

      {/* the tools, on the water, with their real icons */}
      <SeaBand labelledBy="ai-tools-h">
        <div className="band-head">
          <h2 id="ai-tools-h" className="band-title">
            <span className="rise">
              <span>{P.toolkit.heading}</span>
            </span>
          </h2>
        </div>
        <div className="ai-table ai-tools">
          <div className="ai-table-head" aria-hidden>
            <span className="label">{P.toolkit.columns.tool}</span>
            <span className="label">{P.toolkit.columns.when}</span>
            <span className="label">{P.toolkit.columns.for}</span>
          </div>
          <ul>
            {P.toolkit.rows.map((r) => {
              const icon = P.icons[r.tool];
              const name = (
                <>
                  {icon ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="ai-tool-ic" src={icon} alt="" width={28} height={28} />
                  ) : (
                    <span className="ai-tool-ic ai-tool-ic-none" aria-hidden />
                  )}
                  {r.tool}
                </>
              );
              return (
                <li key={r.tool}>
                  <span className="ai-tool-name">
                    {aiLinks[r.tool] ? (
                      <a href={aiLinks[r.tool]} target="_blank" rel="noreferrer">
                        {name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      name
                    )}
                  </span>
                  <span className="ai-tool-when">{r.when}</span>
                  <span className="ai-tool-for">{r.for}</span>
                </li>
              );
            })}
          </ul>
          <p className="ai-tm">{P.trademarks}</p>
        </div>
      </SeaBand>

      {/* what I've built with AI: three side by side */}
      <section className="band" aria-labelledby="ai-built-h" data-rise-scope>
        <div className="band-head">
          <h2 id="ai-built-h" className="band-title">
            <span className="rise">
              <span>{P.built.heading}</span>
            </span>
          </h2>
        </div>
        <p className="ai-lead">{P.built.lead}</p>
        <ul className="ai-built-row">
          <li className="ai-built-item">
            <BeaconDiagram />
            <p className="ai-built-kind">{P.built.beacon.kind}</p>
            <h3 className="ai-built-name">{P.built.beacon.name}</h3>
            <p className="ai-built-line">{P.built.beacon.line}</p>
            <Link href={P.built.beacon.href} className="ai-built-link">
              {P.built.beacon.link}
            </Link>
          </li>
          {P.built.pilot.items.map((it) => (
            <li key={it.id} className="ai-built-item">
              {it.id === "video" ? <VideoTripDiagram /> : <TripLayerDiagram />}
              <p className="ai-built-kind">{P.built.pilot.name}, the shape only</p>
              <h3 className="ai-built-name">{it.name}</h3>
              <p className="ai-built-line">{it.line}</p>
            </li>
          ))}
        </ul>
        <p className="ai-built-note">{P.built.pilot.note}</p>
      </section>
    </div>
  );
}
