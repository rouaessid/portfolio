import { useState } from 'react';
import type { ArchStage } from '../types';

export default function ArchitectureDiagram({ stages, draft }: { stages: ArchStage[]; draft?: boolean }) {
  const [selected, setSelected] = useState(0);
  const current = stages[selected];

  return (
    <div>
      <ol
        className="m-0 grid list-none gap-8 p-0 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none"
        aria-label="System architecture stages"
      >
        {stages.map((s, i) => (
          <li key={s.label} className="stage">
            <button
              type="button"
              onClick={() => setSelected(i)}
              aria-pressed={selected === i}
              className={`h-full w-full rounded-lg border p-3 text-left transition-colors ${
                selected === i
                  ? 'border-[color:var(--accent)] bg-ink-700'
                  : 'border-ink-600 bg-ink-800 hover:border-ink-500'
              }`}
            >
              <span className="font-mono text-[10px] text-slate-500">{String(i + 1).padStart(2, '0')}</span>
              <span className="mt-1 block text-sm font-semibold leading-snug text-white">{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="mt-6 rounded-lg border border-ink-600 bg-ink-900 p-4">
        <p className="label" style={{ color: 'var(--accent)' }}>
          Stage {String(selected + 1).padStart(2, '0')} · {current.label}
        </p>
        <p className="mt-2 text-sm text-slate-300">
          {current.detail ?? 'Add a description for this stage in src/data/projects.ts.'}
        </p>
      </div>
      {draft && (
        <p className="mt-3 font-mono text-xs text-amber-300/80">
          Draft structure built from the listed technologies and aspects. Refine it in src/data/projects.ts, then remove
          the draft flag.
        </p>
      )}
    </div>
  );
}
