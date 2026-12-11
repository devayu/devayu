"use client";

import Highlight from "@/components/Highlight";
import { aiPage } from "@/content/ai";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

// Two real, self-contained cases from building this site, floating on live WebGL water.
// Uses the site's exact .tide table grammar (4ch numbers, --text-entry titles, one-light-at-a-time
// hover) paired with a GPU gliding inkbar and zero-jump directional panel reveals.

const CASES = aiPage.practice.cases;

export default function PracticeCases() {
  const [at, setAt] = useState(0);
  const [lit, setLit] = useState<string | null>(null);
  const tabsWrapRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);

  const syncBar = useCallback((idx: number, animate: boolean) => {
    const tab = tabs.current[idx];
    const bar = barRef.current;
    const wrap = tabsWrapRef.current;
    if (!tab || !bar || !wrap) return;
    if (!animate) bar.style.transition = "none";
    const y = tab.offsetTop + tab.offsetHeight - 1;
    bar.style.transform = `translate3d(${tab.offsetLeft}px, ${y}px, 0) scaleX(${tab.offsetWidth})`;
    if (!animate) {
      void bar.offsetWidth;
      bar.style.transition = "";
    }
    wrap.dataset.ready = "true";
  }, []);

  useEffect(() => {
    syncBar(at, Boolean(tabsWrapRef.current?.dataset.ready));
    const wrap = tabsWrapRef.current;
    if (!wrap) return;
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) syncBar(at, false);
    });
    if (typeof ResizeObserver === "undefined") {
      return () => {
        alive = false;
      };
    }
    const ro = new ResizeObserver(() => syncBar(at, false));
    ro.observe(wrap);
    return () => {
      alive = false;
      ro.disconnect();
    };
  }, [at, syncBar]);

  const go = useCallback((next: number, moveFocus = false) => {
    const idx = (next + CASES.length) % CASES.length;
    setAt(idx);
    setLit(null);
    if (moveFocus) tabs.current[idx]?.focus();
  }, []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(i + 1, true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(i - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      go(CASES.length - 1, true);
    }
  };

  return (
    <div className="ai-practice">
      <div ref={tabsWrapRef} className="ai-case-tabs" role="tablist" aria-label="Real work examples">
        {CASES.map((c, i) => {
          const on = i === at;
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`ai-case-tab-${c.id}`}
              className="ai-case-tab"
              tabIndex={on ? 0 : -1}
              aria-selected={on}
              aria-controls={`ai-case-panel-${c.id}`}
              data-on={on || undefined}
              onClick={() => go(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="ai-case-tab-n">0{i + 1}</span>
              <span>{c.label}</span>
            </button>
          );
        })}
        <span ref={barRef} className="ai-case-inkbar" aria-hidden />
      </div>

      <div className="ai-case-panels">
        {CASES.map((c, i) => {
          const on = i === at;
          const pos: "before" | "active" | "after" = on ? "active" : i < at ? "before" : "after";
          return (
            <div
              key={c.id}
              id={`ai-case-panel-${c.id}`}
              className="ai-case-panel"
              role="tabpanel"
              aria-labelledby={`ai-case-tab-${c.id}`}
              data-pos={pos}
              data-on={on || undefined}
              aria-hidden={!on}
              inert={!on}
            >
              <div className="ai-case-intro">
                <h3 className="ai-case-title">{c.title}</h3>
                <p className="ai-case-goal">
                  <Highlight text={c.goal} />
                </p>
              </div>

              <div className="tide ai-beats-tide" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
                <div className="tide-head" aria-hidden>
                  <span className="label">No.</span>
                  <span className="label">Stage</span>
                  <span className="label">What happened</span>
                </div>
                <ol className="tide-rows">
                  {c.beats.map((b, bi) => {
                    const key = `${c.id}-${b.step}`;
                    return (
                      <li
                        key={b.step}
                        className="tide-row ai-beat"
                        style={{ "--beat-i": bi } as React.CSSProperties}
                        data-lit={lit === key || undefined}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setLit(key)}
                      >
                        <span className="tide-no">{b.step}</span>
                        <span className="tide-where">{b.title}</span>
                        <span className="tide-what">
                          <Highlight text={b.detail} />
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="ai-case-foot">
                <p className="ai-case-out">
                  <span className="ai-case-commit">{c.commit}</span>
                  <span>
                    <Highlight text={c.outcome} />
                  </span>
                </p>
                {c.href && c.linkLabel ? (
                  <Link href={c.href} className="band-link ai-case-link">
                    {c.linkLabel}
                  </Link>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
