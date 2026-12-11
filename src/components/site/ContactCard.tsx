"use client";

import { contactCard } from "@/content/site";
import { personalInfo, socialLinks } from "@/data/personal";
import CopyEmail from "./CopyEmail";
import Highlight from "@/components/Highlight";
import SignalButton from "@/components/glass/SignalButton";
import { useWaterSurface } from "@/components/water/Water";
import { useRef } from "react";

// The card that closes every page: a glass panel floating on its own band of water, holding
// one heading, the call, the email and the links.
export default function ContactCard({ n }: { n?: string }) {
  const sea = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // the panel's glass is drawn by the water shader under it: a page filter this large is too slow
  useWaterSurface(sea, "sea", undefined, panel);
  return (
    <section className="contact-card" aria-labelledby="contact-card-h" data-rise-scope>
      <div ref={sea} className="contact-sea" data-water-surface aria-hidden />
      <div ref={panel} className="contact-card-inner">
        <h2 id="contact-card-h" className="contact-card-h">
          <span className="rise">
            <span>{contactCard.heading}</span>
          </span>
        </h2>
        <p className="contact-card-body">
          <Highlight text={contactCard.body} />
        </p>
        <div className="contact-card-actions">
          <SignalButton href={personalInfo.calendarLink}>{contactCard.book}</SignalButton>
          <CopyEmail />
        </div>
        <ul className="contact-card-links">
          {socialLinks.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noreferrer">
                <span className="contact-card-link-name">{s.name}</span>
                <span className="contact-card-link-note">{s.note}</span>
              </a>
            </li>
          ))}
        </ul>
        {n ? <span className="sr-only">Section {n}</span> : null}
      </div>
    </section>
  );
}
