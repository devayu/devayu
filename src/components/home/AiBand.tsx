import { codeFont } from "@/components/ai/fonts";
import Terminal from "@/components/ai/Terminal";
import "@/components/ai/ai.css";
import { aiPage } from "@/content/ai";
import { sessions } from "@/content/ai-sessions";
import Link from "next/link";

// The home page's way into /ai: the head row, then two columns like every home band: one line on
// what it is, and a real session in ink on the page (the way /ai writes its sessions), shown whole
// as evidence rather than playing; Replay plays it. The session is an excerpt: it starts at the
// agent's first move, so the window shows the work rather than my long opening prompt.
export default function AiBand() {
  const b = aiPage.band;
  return (
    <section className={`band ai ${codeFont.variable}`} aria-labelledby="ai-band-h" data-rise-scope>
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
        <p className="ai-band-line">{b.line}</p>
        <Terminal session={sessions.plan} fromLine={b.fromLine} compact surface staticOnMount />
      </div>
    </section>
  );
}
