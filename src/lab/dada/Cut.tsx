import { dice } from "./chance";

// A heading cut from four printings. Each word (or syllable, split with "|") gets its own face at
// 1.0×, 0.6× or 1.8× on a shared baseline. The loudest word, marked with "*", is the only red one
// and the only 1.8× one; at most one slip leans. Seeded, so it is the same every visit. The real
// words are read from the aria-label; the cut-up itself is hidden from screen readers.

const FACES = ["hn-f-wood", "hn-f-didone", "hn-f-grot", "hn-f-type"] as const;

export default function Cut({ text, as: Tag = "h2", seed = 7, className = "" }: { text: string; as?: "h1" | "h2" | "p"; seed?: number; className?: string }) {
  const d = dice(seed);
  const words = text.split(" ");
  const tilt = Math.floor(d.next() * words.length);
  const plain = text.replace(/[|*]/g, "");
  // draw every slip's face and size up front: neighbours never share a face
  const slips: { key: string; text: string; face: string; size: number; red: boolean; tilt: boolean }[] = [];
  let lastFace = -1;
  words.forEach((w, i) => {
    const loud = w.startsWith("*");
    w.replace("*", "")
      .split("|")
      .forEach((syl, k) => {
        let f = Math.floor(d.next() * FACES.length);
        if (f === lastFace) f = (f + 1) % FACES.length;
        lastFace = f;
        const size = loud ? 1.8 : d.next() < 0.3 ? 0.6 : 1;
        slips.push({ key: `${i}-${k}`, text: syl, face: FACES[f], size, red: loud, tilt: i === tilt && k === 0 && !loud });
      });
  });
  return (
    <Tag className={`hn-cut ${className}`} aria-label={plain}>
      <span aria-hidden className="hn-cut-row">
        {slips.map((sl) => (
          <span key={sl.key} className={`${sl.face}${sl.red ? " hn-red" : ""}${sl.tilt ? " hn-tilt" : ""}`} style={{ fontSize: `${sl.size}em` }}>
            {sl.text}
          </span>
        ))}
      </span>
    </Tag>
  );
}
