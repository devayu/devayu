"use client";

import Clock from "@/components/site/Clock";
import { contactPage } from "@/content/contact";
import { personalInfo, socialLinks } from "@/data/personal";
import { useRef, useState } from "react";
import { useWaterSurface } from "../water/Water";

type Channel = { id: string; name: string; note: string; href: string; at: string; external: boolean };

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Every way to reach me, in the order a visitor is most likely to want them,
// set as a tide table on still water. One row lit at a time.
function channels(): Channel[] {
  const { email, call } = contactPage.channels;
  const social = ["LinkedIn", "GitHub", "X"]
    .map((name) => socialLinks.find((s) => s.name === name))
    .filter((s): s is NonNullable<typeof s> => s !== undefined)
    .map((s) => ({ id: s.name.toLowerCase(), name: s.name, note: s.note, href: s.url, at: bare(s.url), external: true }));
  return [
    { id: "email", name: email.name, note: email.note, href: `mailto:${personalInfo.email}`, at: personalInfo.email, external: false },
    { id: "call", name: call.name, note: call.note, href: personalInfo.calendarLink, at: bare(personalInfo.calendarLink), external: true },
    ...social,
  ];
}

export default function Channels() {
  const sea = useRef<HTMLDivElement>(null);
  useWaterSurface(sea, "sea");
  const [lit, setLit] = useState<string | null>(null);
  const c = contactPage.channels;
  const rows = channels();

  return (
    <section className="contact-sea-band" aria-labelledby="channels-h" data-rise-scope>
      <div ref={sea} className="contact-sea" data-water-surface aria-hidden />
      <div className="contact-channels-inner">
        <header className="door-head channels-head">
          <p className="door-n" aria-hidden>
            {c.n}
          </p>
          <h2 id="channels-h" className="door-title">
            <span className="rise">
              <span>{c.heading}</span>
            </span>
          </h2>
        </header>

        <div className="tide contact-channels" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
          <div className="tide-head" aria-hidden>
            <span className="label">{c.columns.no}</span>
            <span className="label">{c.columns.name}</span>
            <span className="label">{c.columns.what}</span>
            <span className="label channel-at-head">{c.columns.at}</span>
          </div>
          <ol className="tide-rows">
            {rows.map((r, i) => (
              <li key={r.id}>
                <a
                  className="tide-row channel-row"
                  href={r.href}
                  {...(r.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  data-lit={lit === r.id || undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setLit(r.id)}
                  onFocus={() => setLit(r.id)}
                  onBlur={() => setLit(null)}
                >
                  <span className="tide-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="tide-where">{r.name}</span>
                  <span className="tide-what">{r.note}</span>
                  <span className="channel-at">{r.at}</span>
                  {r.external ? <span className="sr-only">{contactPage.newTab}</span> : null}
                </a>
              </li>
            ))}
          </ol>
          <div className="channel-where">
            <span className="tide-no" aria-hidden />
            <span className="channel-where-label">{c.whereLabel}</span>
            <Clock className="channel-clock" />
          </div>
        </div>
      </div>
    </section>
  );
}
