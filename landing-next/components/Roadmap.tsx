import Reveal from "./Reveal";

const STEPS: [string, string, string, "done" | "doing" | "next"][] = [
  ["BOB v1", "A car with a phone for eyes, and the control room.", "Done", "done"],
  ["Control room site", "Live video, snapshots, a practice mission and a 3D model.", "Done", "done"],
  ["BOB v3 design", "A full shell, an ESP32-CAM eye, lights and an LCD, modelled in CAD.", "In progress", "doing"],
  ["3D print BOB v3", "Print the new body for a better demo.", "Planned", "next"],
  ["ESP32-CAM replaces the phone", "The camera moves inside the shell and still streams to the site.", "Planned", "next"],
  ["Drone hangar and payload drop", "A micro-drone on the roof and a trapdoor for supplies.", "Planned", "next"],
  ["Competition demo", "BOB running a full mission in front of judges.", "Planned", "next"],
];

const TONE = {
  done: "border-mint/30 bg-mint/10 text-mint",
  doing: "border-accent/30 bg-accent/10 text-accent",
  next: "border-hair text-muted",
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="section scroll-mt-28 py-24">
      <Reveal>
        <p className="kicker text-muted">[ Roadmap ]</p>
        <h2 className="display mt-4 max-w-2xl text-3xl font-semibold sm:text-5xl">Where BOB is, and where it goes.</h2>
        <p className="mt-4 max-w-xl text-muted">There are no dates yet, because we only promise what we have built.</p>
      </Reveal>
      <ol className="relative mt-12 border-l border-hair pl-8">
        {STEPS.map(([t, d, tag, st], i) => (
          <Reveal key={t} delay={i * 0.03}>
            <li className="relative pb-10 last:pb-0">
              <span
                className={`absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border border-obsidian ${
                  st === "done" ? "bg-mint" : st === "doing" ? "bg-accent" : "bg-white/20"
                }`}
              />
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-semibold tracking-display">{t}</h3>
                <span className={`rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${TONE[st]}`}>{tag}</span>
              </div>
              <p className="mt-1 max-w-xl text-sm text-muted">{d}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
