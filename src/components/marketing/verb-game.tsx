"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

const words = {
  ich: { de: "ich", id: "saya" },
  heute: { de: "heute", id: "hari ini" },
  berlin: { de: "in Berlin", id: "di Berlin" },
  deutsch: { de: "Deutsch", id: "bahasa Jerman" },
} as const;
type WordId = keyof typeof words;
type Tile = WordId | "verb";

// Every order below is a complete, natural main clause. The finite verb is always second.
const orders: Record<WordId, Tile[]> = {
  ich: ["ich", "verb", "heute", "berlin", "deutsch"],
  heute: ["heute", "verb", "ich", "berlin", "deutsch"],
  berlin: ["berlin", "verb", "ich", "heute", "deutsch"],
  deutsch: ["deutsch", "verb", "ich", "heute", "berlin"],
};
const meaning: Record<WordId, string> = {
  ich: "Saya belajar bahasa Jerman di Berlin hari ini.",
  heute: "Hari ini saya belajar bahasa Jerman di Berlin.",
  berlin: "Di Berlin saya belajar bahasa Jerman hari ini.",
  deutsch: "Bahasa Jermanlah yang saya pelajari di Berlin hari ini.",
};
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function VerbGame() {
  const [front, setFront] = useState<WordId>("ich");
  const rail = useRef<HTMLDivElement>(null);
  const before = useRef<Map<string, DOMRect>>(new Map());
  const order = orders[front];
  const sentence = `${order.map((t, i) => { const de = t === "verb" ? "lerne" : words[t].de; return i === 0 ? capital(de) : de; }).join(" ")}.`;

  const tiles = () => Array.from(rail.current?.querySelectorAll<HTMLElement>("[data-tile]") ?? []);

  function move(id: WordId) {
    if (id === front) return;
    before.current = new Map(tiles().map((el) => [el.dataset.tile!, el.getBoundingClientRect()]));
    setFront(id);
  }

  // FLIP: the chosen carriage arcs over the others, the rest slide along the rail.
  useLayoutEffect(() => {
    const prev = before.current;
    if (!prev.size || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    before.current = new Map();
    for (const el of tiles()) {
      const from = prev.get(el.dataset.tile!);
      const to = el.getBoundingClientRect();
      if (!from) continue;
      const dx = from.left - to.left;
      const dy = from.top - to.top;
      if (el.dataset.tile === front) {
        el.animate(
          [
            { transform: `translate(${dx}px, ${dy}px)`, zIndex: 2 },
            { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 92}px) rotate(-4deg)`, zIndex: 2, offset: 0.45 },
            { transform: "none", zIndex: 2 },
          ],
          { duration: 720, easing: "cubic-bezier(.4,0,.1,1)" }
        );
      } else if (el.dataset.tile === "verb") {
        el.animate(
          [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none", offset: 0.6 }, { transform: "scale(1.06)", offset: 0.8 }, { transform: "none" }],
          { duration: 780, easing: "cubic-bezier(.2,0,0,1)" }
        );
      } else {
        el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 560, easing: "cubic-bezier(.2,0,0,1)" });
      }
    }
  }, [front]);

  async function listen() {
    const { speak } = await import("@/lib/speech");
    speak(sentence);
  }

  return (
    <div className="verb-game">
      <div className="verb-rail" ref={rail}>
        {order.map((tile, i) =>
          tile === "verb" ? (
            <span key="verb" data-tile="verb" className="car car-verb">
              <span className="car-pos">Posisi 2, tetap</span>
              <b lang="de">lerne</b>
              <small>belajar</small>
            </span>
          ) : (
            <button key={tile} type="button" data-tile={tile} className="car" aria-pressed={i === 0} onClick={() => move(tile)}>
              <b lang="de">{i === 0 ? capital(words[tile].de) : words[tile].de}</b>
              <small>{words[tile].id}</small>
            </button>
          )
        )}
      </div>
      <div className="verb-result" aria-live="polite">
        <button type="button" className="verb-listen" onClick={listen} data-no-sound aria-label={`Dengarkan: ${sentence}`}>
          <Volume2 size={22} aria-hidden="true" />
        </button>
        <p><b lang="de">{sentence}</b><span>{meaning[front]}</span></p>
      </div>
    </div>
  );
}
