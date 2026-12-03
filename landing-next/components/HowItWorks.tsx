"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCanvasLoop } from "@/lib/canvas";
import Reveal from "./Reveal";

const ITEMS = [
  { t: "Drive in", d: "Operators steer BOB over rubble on four independent wheels while the camera streams live.", pills: ["4WD", "live feed", "low profile"], planned: false },
  { t: "Launch Pip", d: "A scout drone lifts out of the top bay to look at rooms the rover cannot reach.", pills: ["scout", "top bay", "aerial view"], planned: true },
  { t: "Find heat", d: "A thermal camera highlights warm shapes through smoke and darkness.", pills: ["thermal", "heat map", "smoke"], planned: true },
  { t: "Mark what matters", d: "An overlay suggests possible survivors. The operator confirms every mark.", pills: ["overlay", "operator", "confirm"], planned: true },
  { t: "Deliver aid", d: "Small packets such as a radio or first aid are dropped close to those who need them.", pills: ["payload", "radio", "first aid"], planned: true },
];

const DURATION = 5000;
const DOTS = 520;

type Dot = { a: number; r: number; z: number };

function useDots() {
  const ref = useRef<Dot[]>([]);
  if (ref.current.length === 0) {
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < DOTS; i++) {
      const y = 1 - (i / (DOTS - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      ref.current.push({ a: g * i, r: rad, z: y });
    }
  }
  return ref.current;
}

function Sphere({ active }: { active: number }) {
  const dots = useDots();
  const activeRef = useRef(active);
  activeRef.current = active;

  const ref = useCanvasLoop((ctx, w, h, t, p) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.38;
    const spin = t / 1000 * 0.25 + (p.on ? (p.x - cx) / w * 0.6 : 0);
    const tilt = 0.35 + (p.on ? (p.y - cy) / h * 0.3 : 0);
    const ca = Math.cos(tilt);
    const sa = Math.sin(tilt);
    const pts: { x: number; y: number; d: number }[] = [];

    for (const d of dots) {
      const ang = d.a + spin;
      const x = Math.cos(ang) * d.r;
      const z0 = Math.sin(ang) * d.r;
      const y0 = d.z;
      const y = y0 * ca - z0 * sa;
      const z = y0 * sa + z0 * ca;
      pts.push({ x: cx + x * R, y: cy + y * R, d: z });
    }

    const hot = activeRef.current;
    for (const q of pts) {
      const near = (q.d + 1) / 2;
      const glow = Math.max(0, Math.sin((q.x + q.y) * 0.02 + t / 600 + hot) - 0.82) * 5;
      ctx.fillStyle = glow > 0.2 ? `rgba(255,214,10,${0.4 + glow * 0.5})` : `rgba(250,250,250,${0.1 + near * 0.55})`;
      ctx.beginPath();
      ctx.arc(q.x, q.y, 0.7 + near * 1.1 + glow, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.lineWidth = 0.6;
    for (let i = 0; i < pts.length; i += 4) {
      for (let j = i + 4; j < Math.min(i + 40, pts.length); j += 4) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dist = dx * dx + dy * dy;
        if (dist < 900 && pts[i].d > 0 && pts[j].d > 0) {
          ctx.strokeStyle = `rgba(37,226,168,${0.18 * (1 - dist / 900)})`;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }

    for (let k = 0; k < 3; k++) {
      const rr = R * (1.12 + k * 0.14);
      const start = t / 1000 * (0.5 - k * 0.15) + hot + k * 2;
      ctx.strokeStyle = k === 0 ? "rgba(255,214,10,0.8)" : "rgba(255,176,32,0.35)";
      ctx.lineWidth = k === 0 ? 1.6 : 1;
      ctx.shadowColor = "rgba(255,214,10,0.8)";
      ctx.shadowBlur = k === 0 ? 12 : 0;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rr, rr * 0.38, -0.4 + k * 0.3, start, start + 1.2 + k * 0.5);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  });

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      setProgress(p);
      if (p >= 1) {
        setActive((a) => (a + 1) % ITEMS.length);
        start = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, active]);

  return (
    <section id="how" className="section py-24">
      <Reveal>
        <p className="kicker text-muted">[ How it works ]</p>
        <h2 className="display mt-4 max-w-2xl text-3xl font-semibold sm:text-5xl">
          From the first look to the first aid.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <ul className="relative">
          {ITEMS.map((it, i) => {
            const on = i === active;
            return (
              <li key={it.t} className="relative border-b border-hair">
                <span className="absolute left-0 top-0 h-full w-0.5 bg-white/10" aria-hidden="true">
                  {on && <span className="block w-full bg-accent" style={{ height: `${progress * 100}%` }} />}
                </span>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => {
                    setActive(i);
                    setProgress(0);
                  }}
                  className="w-full py-5 pl-6 text-left"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                    <span className={`text-xl font-semibold tracking-display transition-colors ${on ? "text-ink" : "text-muted"}`}>{it.t}</span>
                    {it.planned && <span className="rounded border border-accent/30 bg-accent/10 px-1.5 py-0.5 font-mono text-[10px] uppercase text-accent">Planned</span>}
                  </span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden pt-3 text-muted"
                      >
                        {it.d}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="relative aspect-square min-h-[340px] overflow-hidden rounded-xl border border-hair bg-panel">
          <Sphere active={active} />
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0"
            >
              {ITEMS[active].pills.map((pl, k) => (
                <motion.span
                  key={pl}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3 + k, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute rounded-full border border-hair bg-obsidian/80 px-3 py-1 font-mono text-[11px] text-ink backdrop-blur"
                  style={{ left: `${[8, 62, 30][k]}%`, top: `${[18, 30, 78][k]}%` }}
                >
                  <i className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-mint" />
                  {pl}
                </motion.span>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
