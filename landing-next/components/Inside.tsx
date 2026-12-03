import Reveal from "./Reveal";
import { Badge, WindowChrome } from "./mock/Primitives";
import { ASSET, links } from "@/lib/site";

const PARTS: [string, string, string, "mint" | "muted" | "orange"][] = [
  ["FlySky controller", "Main driving controller", "Built", "mint"],
  ["Motor driver and DC motors", "Movement", "Built", "mint"],
  ["Android phone", "Camera feed, zoom, camera switch", "Used in the demo", "mint"],
  ["ESP32-CAM", "Camera eye inside the shell, replaces the phone", "Design plan", "orange"],
  ["Outer shell", "Covers the robot with windows for camera, lights and display", "Design plan", "orange"],
  ["Lights and 16x2 LCD", "Headlights, tail lights, roof beacon, status display", "Design plan", "orange"],
  ["Drone hangar and payload bay", "Roof launch for a micro-drone and a supply trapdoor", "Design plan", "orange"],
];

const SPECS: [string, string][] = [
  ["Size, shell closed", "466 × 252 × 210 mm"],
  ["Height, hangar open", "About 298 mm"],
  ["Drive", "Four-wheel drive, 100 mm wheels"],
  ["Wheelbase", "350 mm"],
  ["Suspension", "Solid axles, 55 mm oil-filled shocks"],
  ["Chassis", "Two plates, 424 × 180 mm"],
  ["Camera", "Phone today, ESP32-CAM planned"],
  ["Driving", "FlySky radio controller"],
];

const PIPE = [
  ["BOB's camera", "A phone today. An ESP32-CAM in the shell next."],
  ["The internet", "Mobile data or WiFi through LiveKit Cloud, over HTTPS."],
  ["The control room", "Shows the view and sends camera commands back."],
];

export default function Inside() {
  return (
    <section id="inside" className="section scroll-mt-28 py-24">
      <Reveal>
        <p className="kicker text-muted">[ Inside BOB ]</p>
        <h2 className="display mt-4 max-w-2xl text-3xl font-semibold sm:text-5xl">
          The v3 concept, part by part.
        </h2>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="panel mt-12 overflow-hidden">
          <WindowChrome title="bob-v3.glb · concept" right={<Badge tone="orange">Concept v3</Badge>} />
          <div className="grid lg:grid-cols-[1.6fr_1fr]">
            <div className="relative border-b border-hair lg:border-b-0 lg:border-r">
              <img
                src={`${ASSET}/bob-v3-poster.webp`}
                width={960}
                height={600}
                alt="BOB v3 concept: a four-wheel-drive rover under a charcoal shell with a round camera eye, lights at the front and a drone hangar on the roof."
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-6 p-6">
              <div>
                <h3 className="text-lg font-semibold">Turn it around yourself</h3>
                <p className="mt-2 text-sm text-muted">
                  The interactive model lets you drag to rotate, pick a part to zoom in, launch Pip and open the hangar.
                  Sizes may change when the real parts arrive.
                </p>
              </div>
              <a href={links.inside} className="btn-pill self-start">Open the 3D model</a>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="panel h-full overflow-hidden">
            <div className="border-b border-hair px-5 py-3 font-mono text-[11px] text-muted">PARTS AND STATUS</div>
            <ul className="divide-y divide-white/[0.08]">
              {PARTS.map(([n, d, s, t]) => (
                <li key={n} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div>
                    <p className="text-sm font-medium">{n}</p>
                    <p className="text-xs text-muted">{d}</p>
                  </div>
                  <Badge tone={t}>{s}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="panel h-full overflow-hidden">
            <div className="border-b border-hair px-5 py-3 font-mono text-[11px] text-muted">SPECS · SIZES MAY CHANGE</div>
            <dl className="divide-y divide-white/[0.08] text-sm">
              {SPECS.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-5 py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-hair bg-hair md:grid-cols-3">
          {PIPE.map(([t, d], i) => (
            <div key={t} className="bg-panel p-6">
              <span className="font-mono text-[11px] text-accent">0{i + 1} {i < 2 ? "→ video" : ""}</span>
              <h3 className="mt-4 font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-[11px] text-muted">Driving is separate. A FlySky radio controller talks to the motors directly.</p>
      </Reveal>
    </section>
  );
}
