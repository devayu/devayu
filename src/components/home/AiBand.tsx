import Highlight from "@/components/Highlight";
import "@/components/ai/ai.css";
import { aiPage } from "@/content/ai";
import Link from "next/link";

// The home page's entry into /ai: sharp one-line thesis beside the four-phase Tide Table,
// matching the site's exact .tide grammar (4ch muted numbers, --text-entry titles, hairlines).
export default function AiBand() {
  const b = aiPage.band;
  const phases = aiPage.workflow.phases;
  return (
    <section className="band ai" aria-labelledby="ai-band-h" data-rise-scope>
      <div className="band-head ai-band-head">
        <h2 id="ai-band-h" className="band-title">
          <span className="rise">
            <span>{b.heading}</span>
          </span>
        </h2>
        <Link href="/ai" className="band-link">
          {b.link}
        </Link>
      </div>
      <div className="ai-band-grid">
        <p className="ai-band-line">
          <Highlight text={b.line} />
        </p>
        <div className="tide ai-band-tide">
          <ol className="tide-rows">
            {phases.map((ph) => (
              <li key={ph.n}>
                <Link href="/ai#workflow" className="tide-row ai-band-row">
                  <span className="tide-no">{ph.n}</span>
                  <span className="tide-where">{ph.name}</span>
                  <span className="tide-what ai-band-sum">
                    <Highlight text={ph.summary} />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
