import Reveal from "./Reveal";
import { links } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="section scroll-mt-28 pb-24 pt-8">
      <Reveal>
        <div className="dot-grid rounded-xl border border-hair bg-panel px-8 py-14 text-center sm:py-20">
          <p className="kicker text-accent">[ Contact ]</p>
          <h2 className="display mx-auto mt-4 max-w-2xl text-3xl font-semibold sm:text-5xl">
            A rescue team, a sponsor, a judge, or just a question?
          </h2>
          <a href={links.mail} className="btn-pill mt-8 inline-flex">bob@jrofficial.org</a>
        </div>
      </Reveal>
    </section>
  );
}
