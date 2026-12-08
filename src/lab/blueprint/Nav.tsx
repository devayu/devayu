import Link from "next/link";

// The top of every sheet: the way back to the portfolio, the drawing's name, and the sheet list,
// set like the edge of a drawing set.

const SHEETS = [
  { href: "#top", no: "A-01", label: "whole" },
  { href: "#pieces", no: "A-02", label: "pieces" },
  { href: "#views", no: "A-03", label: "flat views" },
  { href: "#floors", no: "A-04", label: "floors" },
  { href: "#visit", no: "A-05", label: "visit" },
];

export default function Nav({ here = "set" }: { here?: "set" | "how" }) {
  return (
    <header className="st-nav">
      <Link href="/" className="st-nav-back">
        <span aria-hidden>←</span> <span className="st-nav-back-t">ayush&apos;s portfolio</span>
      </Link>
      <Link href={here === "set" ? "#top" : "/lab/slow-turn"} className="st-nav-mark">
        the Slow Turn
      </Link>
      <nav aria-label="Sheets" className="st-nav-sheets">
        {here === "set" ? (
          <>
            {SHEETS.map((s) => (
              <a key={s.href} href={s.href}>
                <span className="st-nav-no">{s.no}</span> {s.label}
              </a>
            ))}
            <Link href="/lab/slow-turn/how" className="st-nav-how">
              how it&apos;s made
            </Link>
          </>
        ) : (
          <Link href="/lab/slow-turn" className="st-nav-how">
            the drawings →
          </Link>
        )}
      </nav>
    </header>
  );
}
