export function WindowChrome({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-hair px-4 py-2.5">
      <div className="flex items-center gap-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </span>
        <span className="font-mono text-[11px] text-muted">{title}</span>
      </div>
      {right}
    </div>
  );
}

export function Badge({
  children,
  tone = "muted",
}: {
  children: React.ReactNode;
  tone?: "muted" | "mint" | "red" | "orange";
}) {
  const tones = {
    muted: "border-hair text-muted",
    mint: "border-mint/30 bg-mint/10 text-mint",
    red: "border-diff/30 bg-diff/10 text-diff",
    orange: "border-accent/30 bg-accent/10 text-accent",
  };
  return (
    <span className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Planned() {
  return <Badge tone="orange">Planned</Badge>;
}
