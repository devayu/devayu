import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Link previews in the site's own grammar: chart white, a hairline header,
// one claim in large uppercase, and the sea band carrying a short tide table.

export const ogSize = { width: 1200, height: 630 };

const INK = "#0e1a24";
const GROUND = "#f3f6f6";
const QUIET = "#4a545b";
const WATER = "#1f5f8b";

export async function ogImage({
  claim,
  rows,
  corner,
}: {
  claim: string;
  rows: { a: string; b: string; c: string }[];
  corner: string;
}) {
  const font = await readFile(join(process.cwd(), "src/assets/fonts/HostGrotesk-SemiBold.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: GROUND, color: INK, fontFamily: "Host Grotesk" }}>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "26px 56px", borderBottom: `2px solid ${INK}`, fontSize: 24 }}>
          <span>Ayush Maurya · devayu</span>
          <span style={{ color: QUIET }}>{corner}</span>
        </div>
        <div style={{ display: "flex", flex: 1, padding: "40px 56px 0", fontSize: 84, lineHeight: 0.95, letterSpacing: -3, textTransform: "uppercase" }}>
          {claim}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "18px 56px 26px",
            borderTop: `3px solid ${WATER}`,
            background: "linear-gradient(#d5e2e8, #b3c9d5)",
          }}
        >
          {rows.map((r, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "baseline",
                padding: "10px 0",
                borderBottom: i < rows.length - 1 ? "1px solid rgba(14,26,36,0.28)" : "none",
              }}
            >
              <span style={{ width: 70, fontSize: 22, color: QUIET }}>{String(i + 1).padStart(2, "0")}</span>
              <span style={{ width: 420, fontSize: 36 }}>{r.a}</span>
              <span style={{ flex: 1, fontSize: 24, color: QUIET }}>{r.b}</span>
              <span style={{ fontSize: 36 }}>{r.c}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Host Grotesk", data: font, weight: 600, style: "normal" }] }
  );
}
