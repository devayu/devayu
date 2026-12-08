import { COLS, ROWS, finishById, partById, type FinishId, type PartId, type Placed } from "./content";

// One teilbar module, drawn the way the workshop would: a flat painted box with a black edge,
// and its front (open, a drawer, a door, a bench top) in plain lines. No shading, no shadows.

export function ModuleFace({ part, finish }: { part: PartId; finish: FinishId }) {
  const p = partById(part);
  const f = finishById(finish);
  return (
    <span className={`tb-mod tb-mod-${p.face}`} style={{ ["--c" as string]: f.color, ["--k" as string]: f.ink }} aria-hidden>
      {p.face === "open" && <span className="tb-mod-back" />}
      {p.face === "drawer" && <span className="tb-mod-pull" />}
      {p.face === "door" && <span className="tb-mod-hinge" />}
      {p.face === "bench" && <span className="tb-mod-seat" />}
    </span>
  );
}

/** A finished shelf on its wall grid (the rooms show these; the builder draws its own). */
export function ShelfWall({ placed, label }: { placed: Placed[]; label: string }) {
  return (
    <div className="tb-wall" role="img" aria-label={label} style={{ ["--cols" as string]: COLS, ["--rows" as string]: ROWS }}>
      {placed.map((pl, i) => {
        const p = partById(pl.part);
        return (
          <span key={i} className="tb-slot" style={{ gridColumn: `${pl.x + 1} / span ${p.w}`, gridRow: `${pl.y + 1} / span ${p.h}` }}>
            <ModuleFace part={pl.part} finish={pl.finish} />
          </span>
        );
      })}
    </div>
  );
}
