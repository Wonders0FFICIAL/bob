import Reveal from "./Reveal";
import Embed from "./Embed";
import { WindowChrome } from "./mock/Primitives";

const POINTS = [
  ["Live camera feed", "Enter a channel passcode and press Connect to watch what BOB sees."],
  ["Demo mission", "No robot nearby? Press Demo view and drive a practice mission with the keyboard."],
  ["Use a phone as the camera", "Open this page on the phone riding BOB and press Use this device as BOB's camera."],
];

export default function LiveRoom() {
  return (
    <section id="live" className="section scroll-mt-28 py-24">
      <Reveal>
        <p className="kicker text-accent">[ Control room ]</p>
        <h2 className="display mt-4 max-w-3xl text-3xl font-semibold sm:text-5xl">
          The real control room, right here.
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          This is the working control room, not a picture of it. Connect to a live robot or try the demo.
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <div className="panel mt-10 overflow-hidden">
          <WindowChrome title="control room" />
          <div className="p-3 sm:p-5">
            <Embed name="live" src="/embed-live.html" title="BOB control room" minHeight={520} />
          </div>
        </div>
      </Reveal>
      <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-hair bg-hair md:grid-cols-3">
        {POINTS.map(([t, d], i) => (
          <li key={t} className="bg-panel p-6">
            <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
            <h3 className="mt-4 font-semibold">{t}</h3>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
