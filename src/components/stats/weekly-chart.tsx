interface WeeklyChartProps {
  data: { week: string; accuracy: number; minutes: number }[];
}

/** One bar per week on a fixed 0-100% scale, labelled directly. */
export function WeeklyChart({ data }: WeeklyChartProps) {
  return (
    <ol className="weekly-chart">
      {data.map((d, i) => (
        <li key={d.week}>
          <span className="weekly-plot">
            <span className="weekly-bar" style={{ height: `${d.accuracy}%`, animationDelay: `${i * 60}ms` }}><b>{d.accuracy}%</b></span>
          </span>
          <span className="weekly-week">{d.week}</span>
        </li>
      ))}
    </ol>
  );
}
