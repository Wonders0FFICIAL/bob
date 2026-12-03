import { Badge, Planned, WindowChrome } from "./Primitives";

function Feed({ boxes = false, thermal = false }: { boxes?: boolean; thermal?: boolean }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-hair bg-[#0d0d10]">
      <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a1a20" />
            <stop offset="1" stopColor="#0b0b0e" />
          </linearGradient>
          <radialGradient id="heat" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffd34d" stopOpacity="0.95" />
            <stop offset="0.45" stopColor="#ffb020" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffb020" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="320" height="200" fill="url(#floor)" />
        <path d="M0 120 L60 96 L110 118 L170 88 L230 116 L320 84 V200 H0Z" fill="#17171c" />
        <path d="M0 150 L80 132 L150 150 L220 128 L320 146 V200 H0Z" fill="#111116" />
        <path d="M30 200 L130 130 M290 200 L190 130 M160 200 V130" stroke="#26262e" strokeWidth="1" />
        {thermal && (
          <>
            <circle cx="205" cy="128" r="44" fill="url(#heat)" />
            <circle cx="96" cy="146" r="26" fill="url(#heat)" opacity="0.5" />
          </>
        )}
        {boxes && (
          <g fill="none" strokeWidth="1.5">
            <rect x="178" y="98" width="54" height="64" stroke="#25E2A8" />
            <rect x="74" y="128" width="44" height="40" stroke="#FF4D4D" strokeDasharray="4 3" />
          </g>
        )}
      </svg>
      <div className="absolute left-3 top-3 flex items-center gap-2 font-mono text-[10px] text-ink/80">
        <i className="pulse-soft h-2 w-2 rounded-full bg-diff" aria-hidden="true" />
        LIVE
      </div>
      {boxes && (
        <>
          <span className="absolute font-mono text-[9px] text-mint" style={{ left: "55.5%", top: "46%" }}>person 0.91</span>
          <span className="absolute font-mono text-[9px] text-diff" style={{ left: "23%", top: "63%" }}>check 0.54</span>
        </>
      )}
    </div>
  );
}

export function DriveWindow() {
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="control room · channel 1" right={<Badge tone="mint">connected</Badge>} />
      <div className="grid gap-4 p-4 md:grid-cols-[1.5fr_1fr]">
        <Feed />
        <div className="space-y-3 text-sm">
          {[
            ["Link", "stable", "mint"],
            ["Battery", "2200 mAh LiPo", "muted"],
            ["Camera mast", "3-axis", "muted"],
            ["Lights", "on", "mint"],
          ].map(([k, v, tone]) => (
            <div key={k} className="flex items-center justify-between rounded-lg border border-hair bg-white/[0.02] px-3 py-2">
              <span className="text-muted">{k}</span>
              <Badge tone={tone as "mint" | "muted"}>{v}</Badge>
            </div>
          ))}
          <div className="rounded-lg border border-hair p-3">
            <div className="mb-2 flex justify-between font-mono text-[10px] text-muted"><span>THROTTLE</span><span>62%</span></div>
            <div className="h-1.5 rounded-full bg-white/10"><div className="h-full w-[62%] rounded-full bg-accent" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScoutWindow() {
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="pip · scout flight" right={<Planned />} />
      <div className="grid gap-4 p-4 md:grid-cols-[1.5fr_1fr]">
        <div className="dot-grid relative aspect-[16/10] overflow-hidden rounded-lg border border-hair bg-[#0d0d10]">
          <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <rect x="40" y="40" width="70" height="50" rx="3" fill="#1c1c22" stroke="#2b2b34" />
            <rect x="150" y="30" width="90" height="70" rx="3" fill="#1c1c22" stroke="#2b2b34" />
            <rect x="200" y="120" width="80" height="50" rx="3" fill="#1c1c22" stroke="#2b2b34" />
            <path d="M30 170 C 90 150, 100 100, 150 110 S 230 70, 262 52" fill="none" stroke="#25E2A8" strokeWidth="2" strokeDasharray="5 4" />
            <circle cx="30" cy="170" r="6" fill="#FFD60A" />
            <circle cx="262" cy="52" r="5" fill="#25E2A8" />
          </svg>
          <span className="absolute bottom-2 left-3 font-mono text-[10px] text-muted">BOB · launch point</span>
        </div>
        <ul className="space-y-2 text-sm">
          {["Open the upper top bay", "Take off from BOB", "Sweep the room from above", "Return and dock"].map((s, i) => (
            <li key={s} className="flex items-center gap-3 rounded-lg border border-hair bg-white/[0.02] px-3 py-2">
              <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function DetectWindow() {
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="pip · thermal view" right={<Planned />} />
      <div className="grid gap-4 p-4 md:grid-cols-[1.5fr_1fr]">
        <Feed thermal />
        <div className="space-y-3">
          <div className="rounded-lg border border-hair p-3">
            <p className="kicker text-muted">Heat sources</p>
            <p className="mt-2 text-3xl font-semibold tracking-display">2</p>
          </div>
          {[["Source A", "36.4 °C", "mint"], ["Source B", "29.1 °C", "muted"]].map(([k, v, t]) => (
            <div key={k} className="flex items-center justify-between rounded-lg border border-hair bg-white/[0.02] px-3 py-2 text-sm">
              <span className="text-muted">{k}</span>
              <Badge tone={t as "mint" | "muted"}>{v}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MarkWindow() {
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="overlay · operator review" right={<Planned />} />
      <div className="grid gap-4 p-4 md:grid-cols-[1.5fr_1fr]">
        <Feed boxes thermal />
        <div className="rounded-lg border border-hair font-mono text-[11px] leading-6">
          <div className="border-b border-hair px-3 py-1.5 text-muted">detections.log</div>
          <div className="bg-mint/10 px-3 text-mint">+ person · 0.91 · confirm?</div>
          <div className="bg-diff/10 px-3 text-diff">- shadow · 0.54 · dismissed</div>
          <div className="px-3 text-muted">  operator decides every mark</div>
        </div>
      </div>
    </div>
  );
}

export function DeliverWindow() {
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="payload · trapdoor" right={<Badge tone="muted">small packets</Badge>} />
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        {[
          ["Radio", "ready", "mint"],
          ["First aid", "ready", "mint"],
          ["Medicine", "loaded", "orange"],
        ].map(([k, v, t]) => (
          <div key={k} className="rounded-lg border border-hair bg-white/[0.02] p-4">
            <div className="mb-8 h-9 w-9 rounded-lg border border-hair bg-white/5" />
            <p className="font-medium">{k}</p>
            <div className="mt-2"><Badge tone={t as "mint" | "orange"}>{v}</Badge></div>
          </div>
        ))}
        <button type="button" className="sm:col-span-3 rounded-lg bg-accent py-2.5 text-sm font-semibold text-obsidian transition hover:brightness-110">
          Open trapdoor
        </button>
      </div>
    </div>
  );
}

export function ControlWindow() {
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="channels" right={<Badge tone="mint">3 private</Badge>} />
      <div className="grid gap-4 p-4 md:grid-cols-[1.4fr_1fr]">
        <Feed />
        <ul className="space-y-2 text-sm">
          {[["Channel 1", "phone + laptop", "mint"], ["Channel 2", "phone + laptop", "mint"], ["Channel 3", "phone + laptop", "mint"]].map(([k, v, t]) => (
            <li key={k} className="flex items-center justify-between rounded-lg border border-hair bg-white/[0.02] px-3 py-2.5">
              <span>{k}</span>
              <Badge tone={t as "mint"}>{v}</Badge>
            </li>
          ))}
          <li className="rounded-lg border border-dashed border-hair px-3 py-2.5 text-muted">Demo mode · no robot needed</li>
        </ul>
      </div>
    </div>
  );
}

export function PipWindow() {
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="pip · from the bay" right={<Planned />} />
      <div className="grid gap-4 p-4 md:grid-cols-[1.3fr_1fr]">
        <Feed thermal />
        <div className="space-y-2 font-mono text-[11px]">
          {[["ALT", "2.4 m"], ["THERMAL", "on"], ["LIGHT", "on"], ["PAYLOAD", "1 packet"]].map(([k, v]) => (
            <div key={k} className="flex justify-between rounded-lg border border-hair bg-white/[0.02] px-3 py-2">
              <span className="text-muted">{k}</span>
              <span className="text-ink">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ScenarioWindow() {
  const rows = [
    ["Earthquake", "3 / 3", "00:48", "mint"],
    ["Fire", "2 / 3", "01:12", "mint"],
    ["Tunnel", "1 / 3", "01:40", "orange"],
    ["Flood", "locked", "–", "muted"],
  ];
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="scenarios" right={<Badge tone="muted">keys 1–4</Badge>} />
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        {rows.map(([name, stars, time, t]) => (
          <div key={name} className="rounded-lg border border-hair bg-white/[0.02] p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium">{name}</p>
              <Badge tone={t as "mint" | "orange" | "muted"}>{stars}</Badge>
            </div>
            <p className="mt-6 font-mono text-[11px] text-muted">BEST <span className="text-ink">{time}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
}
