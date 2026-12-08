"use client";

import { aiPage } from "@/content/ai";
import type { Session, SessionLine } from "@/content/ai-sessions";
import { useCallback, useEffect, useRef, useState } from "react";

// A real Claude Code session, replayed the way it looked: my prompt after ">", the agent's
// messages and tool calls after "⏺", their output under "⎿". It plays once when it scrolls into
// view, at reading speed, and can be paused, replayed or shown all at once.
//
// Every line is in the HTML from the start (so screen readers, search and no-JS get the whole
// transcript); lines not yet played are only faded out, so nothing shifts as it plays. Reduced
// motion: it starts complete.

const T = aiPage.terminal;

// how long each kind of line holds before the next appears, in ms
function hold(l: SessionLine) {
  if (l.k === "prompt") return 260 + Math.min(1400, l.t.length * 14);
  if (l.k === "say") return 520 + Math.min(900, l.t.length * 5);
  if (l.k === "tool") return 520;
  if (l.k === "out") return 300;
  return 400;
}

function Line({ l }: { l: SessionLine }) {
  if (l.k === "prompt")
    return (
      <>
        <span className="ai-t-mark ai-t-you" aria-hidden>
          {">"}
        </span>
        <span className="ai-t-ptext">{l.t}</span>
      </>
    );
  if (l.k === "say")
    return (
      <>
        <span className="ai-t-mark ai-t-dot" aria-hidden />
        <span className="ai-t-say">{l.t}</span>
      </>
    );
  if (l.k === "tool")
    return (
      <>
        <span className="ai-t-mark ai-t-act ai-t-dot" aria-hidden />
        <span>
          <b className="ai-t-tool">{l.name}</b>({l.t})
          {l.note ? <span className="ai-t-note"> {l.note}</span> : null}
        </span>
      </>
    );
  if (l.k === "out")
    return (
      <>
        <span className="ai-t-mark ai-t-dim" aria-hidden>
          ⎿
        </span>
        <span className="ai-t-out">
          {l.lines.map((x, i) => (
            <span key={i}>{x}</span>
          ))}
          {l.more ? <span className="ai-t-more">{T.more(l.more)}</span> : null}
        </span>
      </>
    );
  return (
    <span className="ai-t-gap" aria-hidden>
      ⋯
    </span>
  );
}

// No caption under the terminal (the page's rule): its title bar says what the session is, and the
// full caption is the transcript's accessible name.
export default function Terminal({
  session,
  compact = false,
  onClose,
  focusClose = false,
}: {
  session: Session;
  compact?: boolean;
  /** shows a Close button in the title bar */
  onClose?: () => void;
  /** opened by the visitor: put focus on Close, so the keyboard isn't left where the opener was */
  focusClose?: boolean;
}) {
  const lines = session.lines;
  const box = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLOListElement>(null);
  // how many lines have played; null = not started (everything shows, as on the server)
  const [shown, setShown] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  // opened by the visitor: focus Close without scrolling the page to it
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (focusClose) closeBtn.current?.focus({ preventScroll: true });
  }, [focusClose]);

  // start when it comes into view, unless motion is unwelcome
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    setShown(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setPlaying(true);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // advance one line at a time while playing
  useEffect(() => {
    if (!playing || shown === null) return;
    if (shown >= lines.length) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(
      () => setShown((n) => (n ?? 0) + 1),
      shown === 0 ? 300 : hold(lines[shown - 1]),
    );
    return () => window.clearTimeout(t);
  }, [playing, shown, lines]);

  // keep the newest line in view, inside the terminal only (never the page); the terminal itself
  // takes no wheel or touch scroll, so this is the only thing that moves it
  useEffect(() => {
    const sc = scroller.current;
    if (!sc || shown === null || shown === 0) return;
    const li = sc.children[Math.min(shown, lines.length) - 1] as
      HTMLElement | undefined;
    if (!li) return;
    const target = li.offsetTop + li.offsetHeight - sc.clientHeight + 16;
    if (target > sc.scrollTop) sc.scrollTo({ top: target, behavior: "smooth" });
  }, [shown, lines.length]);

  const done = shown === null || shown >= lines.length;
  const replay = useCallback(() => {
    scroller.current?.scrollTo({ top: 0 });
    setShown(0);
    setPlaying(true);
  }, []);

  return (
    <figure
      ref={box}
      className={compact ? "ai-term ai-term-compact" : "ai-term"}
    >
      <div className="ai-term-bar">
        <span className="ai-term-title">
          <span className="ai-term-kind" data-kind={session.kind}>
            {session.kind === "real" ? T.real : T.example}
          </span>
          {session.title}
        </span>
        <span className="ai-term-ctl">
          {done ? (
            shown !== null ? (
              <button type="button" onClick={replay}>
                {T.replay}
              </button>
            ) : null
          ) : (
            <>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-pressed={!playing}
              >
                {playing ? T.pause : T.play}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setShown(lines.length);
                }}
              >
                {T.all}
              </button>
            </>
          )}
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="ai-term-close"
              autoFocus={focusClose}
            >
              {T.close}
            </button>
          ) : null}
        </span>
      </div>
      <ol
        ref={scroller}
        className="ai-term-lines"
        aria-label={`Session transcript: ${session.caption}`}
      >
        {lines.map((l, i) => (
          <li
            key={i}
            className={`ai-t ai-t-row-${l.k}`}
            data-hidden={shown !== null && i >= shown ? "" : undefined}
          >
            <Line l={l} />
          </li>
        ))}
      </ol>
    </figure>
  );
}
