// Robert Delaunay's simultaneous disc: concentric rings cut into segments, each set against its
// complementary neighbour. Pure geometry, drawn here.

const RINGS = [
  ["#E07B39", "#2F4FA2", "#E5B42A", "#6B4C9A"],
  ["#3E8E6B", "#C8372D", "#7FB3D5", "#E07B39"],
  ["#6B4C9A", "#E5B42A", "#2F4FA2", "#C8372D"],
];

function arc(r0: number, r1: number, a0: number, a1: number) {
  const p = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  return `M${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
}

export default function Disc({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-50 -50 100 100" aria-hidden focusable="false">
      {RINGS.map((ring, k) => {
        const r1 = 48 - k * 15;
        const r0 = r1 - 15;
        return (
          <g key={k} className={`tc-ring tc-ring-${k}`}>
            {ring.map((c, i) => (
              <path key={i} d={arc(Math.max(0, r0), r1, (i * Math.PI) / 2, ((i + 1) * Math.PI) / 2)} fill={c} />
            ))}
          </g>
        );
      })}
      <circle r="3" fill="#2A2622" />
    </svg>
  );
}
