"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ScrambleWord from "./ScrambleWord";
import { links } from "@/lib/site";
import { DeliverWindow, DetectWindow, DriveWindow, MarkWindow, ScoutWindow } from "./mock/Windows";
import { Planned } from "./mock/Primitives";

const WORDS = ["safe", "ahead", "in control", "ready"];

const TABS = [
  { id: "drive", label: "Drive", planned: false, View: DriveWindow },
  { id: "scout", label: "Scout", planned: true, View: ScoutWindow },
  { id: "detect", label: "Detect", planned: true, View: DetectWindow },
  { id: "mark", label: "Mark", planned: true, View: MarkWindow },
  { id: "deliver", label: "Deliver", planned: true, View: DeliverWindow },
];

const DURATION = 6000;

function AppWindow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      setProgress(p);
      if (p >= 1) {
        setActive((a) => (a + 1) % TABS.length);
        start = now;
        setProgress(0);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, active]);

  const View = TABS[active].View;

  return (
    <div
      className="mx-auto mt-16 max-w-[1100px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div role="tablist" aria-label="BOB mission steps" className="grid grid-cols-2 gap-px overflow-hidden rounded-t-xl border border-b-0 border-hair bg-hair sm:grid-cols-5">
        {TABS.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              type="button"
              onClick={() => {
                setActive(i);
                setProgress(0);
              }}
              className={`relative bg-panel px-4 py-3 text-left transition-colors ${on ? "text-ink" : "text-muted hover:text-ink"}`}
            >
              <span className="flex items-center justify-between">
                <span className="font-mono text-[11px]">
                  <span className={on ? "text-accent" : ""}>0{i + 1}</span> {t.label}
                </span>
                {t.planned && <span className="hidden sm:block"><Planned /></span>}
              </span>
              {on && (
                <motion.span layoutId="tab-line" className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10">
                  <span className="block h-full origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
                </motion.span>
              )}
            </button>
          );
        })}
      </div>
      <div className="rounded-b-xl border border-hair bg-panel/60 p-3 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={TABS[active].id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
            role="tabpanel"
          >
            <View />
          </motion.div>
        </AnimatePresence>
        <p className="mt-3 text-center font-mono text-[10px] text-muted">
          Illustrative interface. Steps marked Planned are not built yet.
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden="true" />
      <div className="section relative">
        <p className="kicker text-accent">[ Rescue robotics · Team Divine Intervention ]</p>
        <div className="mt-6">
          <h1 className="display text-4xl font-semibold sm:text-6xl lg:text-7xl">
            Send the robot in first.
            <br />
            Keep your people <ScrambleWord words={WORDS} />.
          </h1>
          <div>
            <p className="mt-8 max-w-xl text-lg text-muted">
              BOB is a rugged rescue rover with a launchable drone. It drives into places too risky to enter, so
              responders can see before they step.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={links.control} className="btn-pill">Try the live demo</a>
              <a href={links.guide} className="btn-ghost">Read the guide</a>
            </div>
          </div>
        </div>
        <AppWindow />
      </div>
    </section>
  );
}
