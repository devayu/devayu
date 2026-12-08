import { room } from "./content";

// The room, on a regulating grid: diagonals run through the whole section and cut every
// plane. Each part of the café is one band, broken into three planes, each from another side, the
// bands nudged a few pixels off true.

export default function Room() {
  return (
    <section id="room" className="tc-roomsec" data-reveal aria-labelledby="tc-room-h">
      <svg className="tc-grid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path d="M0 100 L100 0 M-30 100 L70 0 M30 100 L130 0 M0 0 L100 100" stroke="#2A2622" strokeWidth=".15" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="tc-head">
        <p className="tc-kicker">inside</p>
        <h2 id="tc-room-h" className="tc-h2">
          the room
        </h2>
        <p className="tc-intro">One long room, seen from three sides: where to stand, where to sit, and where to listen.</p>
      </div>
      <ul className="tc-bands">
        {room.map((r, i) => (
          <li key={r.id} className="tc-band" style={{ ["--nudge" as string]: `${[-8, 6, -4][i]}px` }}>
            <span className="tc-band-planes" aria-hidden>
              {r.planes.map((c, k) => (
                <i key={k} style={{ background: c }} />
              ))}
            </span>
            <span className="tc-band-text">
              <span className="tc-band-side">{r.side}</span>
              <b className="tc-band-title">{r.title}</b>
              <span>{r.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
