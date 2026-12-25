import type { SkillScore } from "@/types";

interface SkillRadarProps {
  data: SkillScore[];
  height?: number;
}

const R = 104;

/** Single-series radar drawn as plain SVG. Exact values are listed next to it on the page. */
export function SkillRadar({ data, height = 280 }: SkillRadarProps) {
  const at = (i: number, r: number) => {
    const a = (i / data.length) * 2 * Math.PI - Math.PI / 2;
    return [Math.cos(a) * r, Math.sin(a) * r] as const;
  };
  const ring = (r: (i: number) => number) => data.map((_, i) => at(i, r(i)).map((n) => n.toFixed(1)).join(",")).join(" ");

  return (
    <svg
      viewBox="-200 -140 400 280"
      style={{ width: "100%", height }}
      role="img"
      aria-label={`Akurasi per format latihan: ${data.map((d) => `${d.skill} ${d.value}%`).join(", ")}`}
    >
      <g fill="none" stroke="rgb(var(--border))">
        {[0.25, 0.5, 0.75, 1].map((s) => <polygon key={s} points={ring(() => R * s)} />)}
        {data.map((d, i) => { const [x, y] = at(i, R); return <line key={d.skill} x2={x} y2={y} />; })}
      </g>
      <g className="radar-shape">
        <polygon points={ring((i) => (R * data[i].value) / 100)} fill="rgb(var(--primary))" fillOpacity={0.3} stroke="rgb(var(--primary))" strokeWidth={2} strokeLinejoin="round" />
        {data.map((d, i) => {
          const [x, y] = at(i, (R * d.value) / 100);
          return <circle key={d.skill} cx={x} cy={y} r={4} fill="rgb(var(--primary))" stroke="rgb(var(--card))" strokeWidth={2}><title>{`${d.skill}: ${d.value}%`}</title></circle>;
        })}
      </g>
      {data.map((d, i) => {
        const [x, y] = at(i, R + 16);
        return (
          <text key={d.skill} x={x} y={y} fontSize={11} fill="rgb(var(--muted))" dominantBaseline="middle" textAnchor={Math.abs(x) < 8 ? "middle" : x > 0 ? "start" : "end"}>
            {d.skill}
          </text>
        );
      })}
    </svg>
  );
}
