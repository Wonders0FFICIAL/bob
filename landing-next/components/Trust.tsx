import Reveal from "./Reveal";

const PLACES = [
  ["Collapsed buildings", "Crawl through rubble to find voids and survivors."],
  ["Earthquakes", "Search unstable structures without sending people in."],
  ["Fires and smoke", "See through the dark and read the heat."],
  ["Floods", "Reach flooded ground floors and stairwells."],
  ["Tunnels and mines", "Go deep where signals and air are poor."],
  ["Industrial accidents", "Check hazardous areas before crews enter."],
];

const STATS = [
  ["50×25", "cm footprint"],
  ["4WD", "independent suspension"],
  ["3", "private live channels"],
  ["4", "simulated scenarios"],
];

export default function Trust() {
  return (
    <section id="where" className="section py-24">
      <Reveal>
        <p className="kicker text-muted">[ Where BOB can help ]</p>
        <h2 className="display mt-4 max-w-2xl text-3xl font-semibold sm:text-5xl">
          Built for one job, useful in many emergencies.
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-hair bg-hair sm:grid-cols-2 lg:grid-cols-3">
          {PLACES.map(([t, d], i) => (
            <div key={t} className="bg-obsidian p-6 transition-colors hover:bg-panel">
              <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
              <h3 className="mt-6 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <div className="mt-px grid gap-px overflow-hidden rounded-xl border border-hair bg-hair md:mt-6 md:grid-cols-[1fr_1.4fr]">
        <div className="grid grid-cols-2 gap-px bg-hair">
          {STATS.map(([n, l]) => (
            <div key={l} className="bg-panel p-6">
              <p className="font-mono text-3xl font-semibold tracking-display text-ink">{n}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted">{l}</p>
            </div>
          ))}
        </div>
        <figure className="flex flex-col justify-between bg-panel p-8">
          <blockquote className="display text-2xl font-semibold sm:text-3xl">
            “A rescue that arrives in time can feel like a miracle. We want to make it a method.”
          </blockquote>
          <figcaption className="mt-8 font-mono text-[11px] uppercase tracking-wider text-muted">
            Team Divine Intervention
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
