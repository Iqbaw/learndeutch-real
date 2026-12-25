"use client";

import { useEffect, useRef, useState } from "react";

export interface BoardRow {
  day: number;
  theme: string;
  minutes: number;
}

const THEME_CELLS = 26;
const VISIBLE = 4;
const INTERVAL = 4200;

function Cells({ text, length, delay = 0, tone }: { text: string; length: number; delay?: number; tone?: string }) {
  const chars = text.toUpperCase().slice(0, length).padEnd(length, " ").split("");
  return (
    <span className={`flap-group ${tone ?? ""}`}>
      {chars.map((ch, i) => (
        // The character is part of the key, so only cells whose letter changed remount and flip.
        <span key={`${i}-${ch}`} className="flap" style={{ animationDelay: `${delay + i * 16}ms` }}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}

/** Split-flap station board that runs through the real A1 sprint schedule. */
export function DepartureBoard({ rows }: { rows: BoardRow[] }) {
  const [page, setPage] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const pages = Math.ceil(rows.length / VISIBLE);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => { clearInterval(timer); timer = undefined; };
    const io = new IntersectionObserver(([entry]) => {
      stop();
      if (entry.isIntersecting) timer = setInterval(() => setPage((p) => (p + 1) % pages), INTERVAL);
    });
    if (ref.current) io.observe(ref.current);
    return () => { stop(); io.disconnect(); };
  }, [pages]);

  const visible = Array.from({ length: VISIBLE }, (_, i) => rows[(page * VISIBLE + i) % rows.length]);

  return (
    <div ref={ref} className="board" role="img" aria-label="Contoh jadwal sprint A1, 30 hari dengan satu tema per hari">
      <div className="board-head" aria-hidden="true">
        <b>Abfahrt</b>
        <span>Jadwal sprint A1</span>
      </div>
      <div className="board-cols" aria-hidden="true"><span>Tag</span><span>Tema</span><span>Min</span></div>
      <div aria-hidden="true">
        {visible.map((row, i) => (
          <div className="board-row" key={i}>
            <Cells text={String(row.day).padStart(2, "0")} length={2} delay={i * 90} tone="is-yellow" />
            <Cells text={row.theme} length={THEME_CELLS} delay={i * 90 + 40} />
            <Cells text={String(row.minutes)} length={2} delay={i * 90 + 380} tone="is-yellow" />
          </div>
        ))}
      </div>
    </div>
  );
}
