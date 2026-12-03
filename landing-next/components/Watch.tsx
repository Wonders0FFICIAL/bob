import Reveal from "./Reveal";

export default function Watch() {
  return (
    <section id="watch" className="section scroll-mt-28 py-24">
      <div className="grid items-center gap-12 overflow-hidden rounded-xl border border-hair bg-panel p-8 sm:p-12 lg:grid-cols-[1.2fr_auto]">
        <Reveal>
          <p className="kicker text-accent">[ See BOB move ]</p>
          <h2 className="display mt-4 max-w-lg text-3xl font-semibold sm:text-4xl">
            The real prototype, on the move.
          </h2>
          <p className="mt-5 max-w-md text-muted">
            A foam board rover with a phone for eyes. This is BOB v1, the machine the whole system is built around.
          </p>
          <a
            href="https://www.youtube.com/shorts/W0G0fOATsiU"
            target="_blank"
            rel="noopener"
            className="btn-pill mt-8 inline-flex"
          >
            Watch on YouTube
          </a>
        </Reveal>
        <Reveal delay={0.05} className="mx-auto w-[260px]">
          <div className="overflow-hidden rounded-[28px] border border-hair bg-obsidian p-2">
            <iframe
              title="BOB moving, YouTube Short"
              src="https://www.youtube-nocookie.com/embed/W0G0fOATsiU?rel=0&playsinline=1"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="aspect-[9/16] w-full rounded-[20px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
