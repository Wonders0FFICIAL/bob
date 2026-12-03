import Reveal from "./Reveal";

const GROUPS = [
  {
    title: "Building the robot",
    sub: "The physical BOB.",
    people: [
      ["01", "Izaan", ["Robot builder"]],
      ["02", "Anupam", ["Robot builder"]],
      ["03", "Prithvidev", ["Robot builder"]],
    ],
  },
  {
    title: "Code and 3D concept",
    sub: "The software and the 3D models of BOB.",
    people: [
      ["04", "Ryan", ["Programmer", "3D modelling", "Website and design system"]],
      ["05", "Johaan", ["Programmer", "3D modelling"]],
    ],
  },
] as const;

export default function Team() {
  return (
    <section id="team" className="section scroll-mt-28 py-24">
      <Reveal>
        <p className="kicker text-muted">[ The team ]</p>
        <h2 className="display mt-4 max-w-2xl text-3xl font-semibold sm:text-5xl">
          Five people building a robot that goes in first.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {GROUPS.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 0.05}>
            <div className="panel h-full overflow-hidden">
              <div className="border-b border-hair p-6">
                <h3 className="text-lg font-semibold">{g.title}</h3>
                <p className="mt-1 text-sm text-muted">{g.sub}</p>
              </div>
              <ul className="divide-y divide-white/[0.08]">
                {g.people.map(([n, name, roles]) => (
                  <li key={name} className="flex items-start gap-5 px-6 py-5">
                    <span className="font-mono text-[11px] text-accent">{n}</span>
                    <div>
                      <p className="font-semibold">{name}</p>
                      <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-muted">
                        {roles.map((r) => (
                          <span key={r}>{r}</span>
                        ))}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
