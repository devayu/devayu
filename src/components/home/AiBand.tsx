import { codeFont } from "@/components/ai/fonts";
import Terminal from "@/components/ai/Terminal";
import "@/components/ai/ai.css";
import { aiPage } from "@/content/ai";
import { sessions } from "@/content/ai-sessions";
import Link from "next/link";

// The home page's way into /ai: one line on what it is, the link, and a real session playing.
export default function AiBand() {
  const b = aiPage.band;
  return (
    <section className={`band ai ${codeFont.variable}`} aria-labelledby="ai-band-h" data-rise-scope>
      <div className="band-head">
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
        <Terminal session={sessions.plan} compact />
      </div>
    </section>
  );
}
