"use client";

import { useCanvasLoop } from "@/lib/canvas";
import Logo from "./Logo";
import { links } from "@/lib/site";

const COLS = [
  { h: "Product", items: [["Control room", links.control], ["Simulation", links.simulation], ["Scenarios", links.scenarios], ["Guide", links.guide]] },
  { h: "Project", items: [["How it works", "#how"], ["Inside BOB", links.inside], ["Roadmap", links.roadmap], ["Team", links.team]] },
  { h: "Resources", items: [["More about us", links.more], ["Downloads", links.downloads], ["Contact", links.mail]] },
];

function Wordmark() {
  const ref = useCanvasLoop(
    (ctx, w, h, t, p) => {
      ctx.clearRect(0, 0, w, h);
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d");
      if (!o) return;
      const size = Math.min(h * 1.05, w * 0.55);
      o.fillStyle = "#fff";
      o.font = `700 ${size}px Geist, system-ui, sans-serif`;
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillText("BOB", w / 2, h * 0.52);
      const data = o.getImageData(0, 0, w, h).data;
      const gap = Math.max(6, Math.round(w / 150));
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const a = data[(Math.floor(y) * w + Math.floor(x)) * 4 + 3];
          if (a < 128) continue;
          const fade = 1 - (y / h) * 0.85;
          const d = p.on ? Math.hypot(x - p.x, y - p.y) : 999;
          const lift = d < 90 ? 1 - d / 90 : 0;
          ctx.fillStyle = lift > 0 ? `rgba(255,255,255,${0.6 + lift * 0.4})` : `rgba(255,214,10,${0.1 + fade * 0.6})`;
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
      <div className="section grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <a href="/" className="flex items-center gap-2 font-semibold"><Logo /> BOB</a>
          <p className="mt-4 max-w-xs text-sm text-muted">The rescue robot that goes in first. Built by Team Divine Intervention.</p>
          <form action={links.mail} method="post" encType="text/plain" className="mt-8 flex max-w-sm overflow-hidden rounded-full border border-hair bg-panel focus-within:border-accent">
            <label htmlFor="nl" className="sr-only">Email</label>
            <input id="nl" name="email" type="email" required placeholder="you@example.com" className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-muted" />
            <button type="submit" className="m-1 rounded-full bg-ink px-4 text-sm font-semibold text-obsidian">Get updates</button>
          </form>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLS.map((c) => (
            <div key={c.h}>
              <p className="kicker text-muted">{c.h}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {c.items.map(([l, href]) => (
                  <li key={l}><a href={href} className="text-ink/80 transition-colors hover:text-ink">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="h-48 sm:h-64 lg:h-80"><Wordmark /></div>
      <p className="section pb-8 font-mono text-[11px] text-muted">© Team Divine Intervention · bob@jrofficial.org</p>
    </footer>
  );
}
