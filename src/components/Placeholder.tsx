export default function Placeholder({ label, hint }: { label: string; hint?: string }) {
  return (
    <div className="rounded-lg border border-dashed border-ink-500 bg-ink-900/40 p-4 text-sm text-slate-400">
      <span className="font-mono text-[11px] uppercase tracking-widest text-amber-300/80">To complete</span>
      <p className="mt-1">{label}</p>
      {hint && <p className="mt-1 font-mono text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
