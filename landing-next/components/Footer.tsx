"use client";

import { useCanvasLoop } from "@/lib/canvas";
import Logo from "./Logo";
import { links } from "@/lib/site";

const REPO = "https://github.com/Wonders0FFICIAL/bob";
const VIDEO = "https://www.youtube.com/shorts/W0G0fOATsiU";

const COLS = [
  { h: "Product", items: [["Control room", links.control], ["Simulation", links.simulation], ["Scenarios", links.scenarios], ["Guide", links.guide], ["3D model", links.inside]] },
  { h: "Explore", items: [["How it works", "#how"], ["See BOB move", "#watch"], ["Inside BOB", "#inside"], ["Roadmap", "#roadmap"]] },
  { h: "Resources", items: [["Downloads", links.downloads], ["Source code", REPO], ["BOB on YouTube", VIDEO]] },
  { h: "Company", items: [["About us", links.more], ["Team", "#team"], ["Why Divine Intervention", links.more]] },
  { h: "Contact", items: [["bob@jrofficial.org", links.mail], ["Try the live demo", links.control]] },
];

function Icon({ d, label, href }: { d: string; label: string; href: string }) {
  return (
    <a href={href} aria-label={label} className="grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:text-ink">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
    </a>
  );
}

function Wordmark() {
  const ref = useCanvasLoop(
    (ctx, w, h, t, p) => {
      ctx.clearRect(0, 0, w, h);
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d");
      if (!o) return;
      o.fillStyle = "#fff";
      o.textAlign = "center";
      o.textBaseline = "alphabetic";
      let size = h * 1.2;
      o.font = `700 ${size}px Geist, system-ui, sans-serif`;
      const m = o.measureText("BOB");
      size = Math.min(size * ((w * 0.98) / m.width), h * 1.25);
      o.font = `700 ${size}px Geist, system-ui, sans-serif`;
      o.fillText("BOB", w / 2, h * 0.92);
      const data = o.getImageData(0, 0, w, h).data;
      const gap = Math.max(5, Math.round(w / 190));
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const a = data[(Math.floor(y) * w + Math.floor(x)) * 4 + 3];
          if (a < 128) continue;
          const fade = 1 - y / h;
          const d = p.on ? Math.hypot(x - p.x, y - p.y) : 999;
          const lift = d < 90 ? 1 - d / 90 : 0;
          ctx.fillStyle = lift > 0 ? `rgba(255,255,255,${0.6 + lift * 0.4})` : `rgba(255,214,10,${0.06 + fade * fade * 0.7})`;
          ctx.beginPath();
          ctx.arc(x, y, gap * (0.2 + lift * 0.15), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
    { still: true }
  );
  return <canvas ref={ref} className="h-full w-full" aria-hidden="true" />;
}

export default function Footer() {
  return (
    <footer className="border-t border-hair">
      <div className="section pt-14">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 font-semibold tracking-display" aria-label="BOB home">
            <Logo size={28} />
          </a>
          <div className="flex items-center gap-1">
            <Icon label="Source code on GitHub" href={REPO} d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
            <Icon label="BOB on YouTube" href={VIDEO} d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8ZM9.7 15.5v-7l6 3.5-6 3.5Z" />
            <Icon label="Email" href={links.mail} d="M2 5h20v14H2V5Zm2.4 2L12 12.6 19.6 7H4.4ZM20 8.9l-8 5.7-8-5.7V17h16V8.9Z" />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {COLS.map((c) => (
            <div key={c.h}>
              <p className="text-sm font-semibold text-accent">{c.h}</p>
              <ul className="mt-5 space-y-3.5 text-sm">
                {c.items.map(([l, href]) => (
                  <li key={l}>
                    <a href={href} className="text-ink/85 transition-colors hover:text-ink">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 h-44 sm:h-64 lg:h-80">
        <Wordmark />
      </div>

      <div className="section">
        <form
          action={links.mail}
          method="post"
          encType="text/plain"
          className="grid items-center gap-5 rounded-lg border border-hair bg-panel/50 p-5 lg:grid-cols-[auto_1fr_1.2fr] lg:gap-8 lg:px-8"
        >
          <p className="text-sm font-semibold text-accent">Sign up for our newsletter</p>
          <div className="flex gap-3">
            <label htmlFor="nl" className="sr-only">Email</label>
            <input
              id="nl"
              name="email"
              type="email"
              required
              placeholder="youremail@domain.com"
              className="min-w-0 flex-1 rounded-md border border-hair bg-obsidian px-4 py-2.5 text-sm outline-none placeholder:text-muted focus:border-accent"
            />
            <button type="submit" className="rounded-md border border-hair bg-white/[0.04] px-5 text-sm font-semibold transition-colors hover:bg-white/10">
              Subscribe
            </button>
          </div>
          <p className="text-[11px] leading-relaxed text-muted">
            Signing up opens an email to the BOB team. We only use your address to send occasional updates about the
            project, and you can ask us to remove it at any time.
          </p>
        </form>

        <div className="flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex gap-6 text-ink/85" aria-label="Legal">
            <a href={links.more} className="hover:text-ink">About</a>
            <a href={links.guide} className="hover:text-ink">Guide</a>
            <a href={links.mail} className="hover:text-ink">Contact</a>
          </nav>
          <p>Team Divine Intervention © 2026</p>
        </div>
      </div>
    </footer>
  );
}
