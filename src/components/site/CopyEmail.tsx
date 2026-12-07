"use client";

import { contactCard } from "@/content/site";
import { personalInfo } from "@/data/personal";
import { useRef, useState } from "react";
import { useGlass } from "../glass/glass";

// The email, shown in full as a mailto link, with a Copy button beside it for
// devices with no mail app.
export default function CopyEmail({ className }: { className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const email = personalInfo.email;
  const box = useRef<HTMLDivElement>(null);
  useGlass(box, { radius: 999, bleed: 8, optics: { refraction: 12, bezel: 0.7, curvature: 3, chroma: 0.06, blur: 1, specular: 0.5 } });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2000);
  };

  return (
    <div ref={box} className={`copy-email ${className ?? ""}`}>
      <a className="copy-email-link" href={`mailto:${email}?subject=${encodeURIComponent("Hello from your site")}`}>
        {email}
      </a>
      <button type="button" className="copy-email-btn" onClick={copy} data-state={state}>
        {state === "copied" ? contactCard.copied : state === "failed" ? "Select it" : contactCard.copy}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied" ? "Email address copied" : ""}
      </span>
    </div>
  );
}
