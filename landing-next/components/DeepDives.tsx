import Reveal from "./Reveal";
import { ControlWindow, PipWindow, ScenarioWindow } from "./mock/Windows";
import { Planned } from "./mock/Primitives";
import { links } from "@/lib/site";

const BLOCKS = [
  {
    id: "live",
    kicker: "01 · Control room",
    title: "One screen. Three private channels.",
    View: ControlWindow,
    href: links.control,
    cta: "Open the control room",
    items: [
      ["Live camera feed", "Watch what BOB sees from a phone or laptop.", false],
      ["Passcode channels", "Each channel has its own passcodes, so teams stay separate.", false],
      ["Demo mode", "Try every control without a robot.", false],
      ["Built-in guide", "Step by step help beside the controls.", false],
    ],
  },
  {
    kicker: "02 · Pip",
    title: "A scout drone that launches from BOB.",
    View: PipWindow,
    href: links.inside,
    cta: "See what is inside",
    items: [
      ["Hangar bay", "Pip rides in a protected bay on top of the rover.", true],
      ["Thermal camera", "Spot heat through smoke and darkness.", true],
      ["AI overlay", "Suggests detections. The operator decides.", true],
      ["Payload drop", "Small aid packets delivered through a trapdoor.", true],
    ],
  },
  {
    kicker: "03 · Scenarios",
    title: "Practice the rescue before the real one.",
    View: ScenarioWindow,
    href: links.scenarios,
    cta: "Browse scenarios",
    items: [
      ["Earthquake", "Navigate shifting rubble and find survivors.", false],
      ["Fire", "Work through smoke and heat.", false],
      ["Tunnel", "Low light and tight space.", false],
      ["Flood", "Water and debris on the ground floor.", false],
    ],
  },
];

export default function DeepDives() {
  return (
    <section className="section space-y-28 py-16">
      {BLOCKS.map(({ id, kicker, title, View, items, href, cta }, i) => (
        <div key={kicker} id={id} className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className={i % 2 ? "lg:order-2" : ""}>
            <View />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="kicker text-accent">[ {kicker} ]</p>
            <h2 className="display mt-4 text-3xl font-semibold sm:text-4xl">{title}</h2>
            <ul className="mt-8 divide-y divide-white/[0.08] border-y border-hair">
              {items.map(([t, d, planned]) => (
                <li key={t as string} className="py-4">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold">{t as string}</h3>
                    {planned ? <Planned /> : null}
                  </div>
                  <p className="mt-1 text-sm text-muted">{d as string}</p>
                </li>
              ))}
            </ul>
            <a href={href} className="btn-ghost mt-8 inline-flex">{cta} →</a>
          </Reveal>
        </div>
      ))}
    </section>
  );
}
