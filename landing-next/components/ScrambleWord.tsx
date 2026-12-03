"use client";

import { useEffect, useRef, useState } from "react";

type Cell = { ch: string; tone: "settled" | "green" | "red" };

const POOL = "abcdefghijklmnopqrstuvwxyz0123456789<>/{}[]=+-*";
const STEP_MS = 45;
const HOLD_MS = 3000;

function rand() {
  return POOL[Math.floor(Math.random() * POOL.length)];
}

export default function ScrambleWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [cells, setCells] = useState<Cell[]>(() =>
    words[0].split("").map((ch) => ({ ch, tone: "settled" as const }))
  );
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clear = () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };

    const run = (from: string, to: string, done: () => void) => {
      const len = Math.max(from.length, to.length);
      const settleAt = Array.from({ length: len }, (_, i) => 6 + i * 2 + Math.floor(Math.random() * 4));
      const total = Math.max(...settleAt) + 2;
      let tick = 0;

      const step = () => {
        tick += 1;
        const next: Cell[] = [];
        for (let i = 0; i < len; i++) {
          if (tick >= settleAt[i]) {
            if (i < to.length) next.push({ ch: to[i], tone: "settled" });
          } else {
            const ch = rand();
            next.push({ ch, tone: Math.random() < 0.5 ? "green" : "red" });
          }
        }
        setCells(next);
        if (tick < total) {
          timers.current.push(window.setTimeout(step, STEP_MS));
        } else {
          done();
        }
      };
      step();
    };

    const loop = (i: number) => {
      timers.current.push(
        window.setTimeout(() => {
          const next = (i + 1) % words.length;
          if (reduce) {
            setCells(words[next].split("").map((ch) => ({ ch, tone: "settled" as const })));
            setIndex(next);
            loop(next);
            return;
          }
          run(words[i], words[next], () => {
            setIndex(next);
            loop(next);
          });
        }, HOLD_MS)
      );
    };

    loop(0);
    return clear;
  }, [words]);

  return (
    <span className="inline-block whitespace-pre text-ink" aria-label={words[index]}>
      <span aria-hidden="true">
        {cells.map((c, i) => (
          <span
            key={i}
            className={
              c.tone === "green"
                ? "bg-mint text-obsidian"
                : c.tone === "red"
                ? "bg-diff text-obsidian"
                : ""
            }
          >
            {c.ch}
          </span>
        ))}
      </span>
    </span>
  );
}
