import type { DomainId } from '../types';

function Neural() {
  const layers = [3, 5, 4, 2];
  const xs = [34, 92, 150, 206];
  const pts = layers.map((n, i) =>
    Array.from({ length: n }, (_, j) => ({ x: xs[i], y: 70 + (j - (n - 1) / 2) * 24 })),
  );
  return (
    <g>
      {pts.slice(0, -1).flatMap((layer, i) =>
        layer.flatMap((a, ai) =>
          pts[i + 1].map((b, bi) => (
            <line key={`${i}-${ai}-${bi}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} opacity={0.22} />
          )),
        ),
      )}
      {pts.flat().map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={4} fill="currentColor" stroke="none" />
      ))}
    </g>
  );
}

function Plot() {
  const dots = Array.from({ length: 16 }, (_, i) => ({
    x: 34 + i * 12,
    y: 112 - i * 4.6 + ((i * 37) % 17 - 8) * 1.4,
  }));
  return (
    <g>
      <line x1="26" y1="20" x2="26" y2="116" opacity={0.5} />
      <line x1="26" y1="116" x2="224" y2="116" opacity={0.5} />
      {[40, 64, 88].map((y) => (
        <line key={y} x1="26" y1={y} x2="224" y2={y} opacity={0.12} />
      ))}
      <line x1="34" y1="108" x2="214" y2="34" strokeDasharray="4 4" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={3} fill="currentColor" stroke="none" opacity={0.85} />
      ))}
    </g>
  );
}

function Stack() {
  return (
    <g>
      <rect x="14" y="30" width="62" height="80" rx="5" />
      <line x1="24" y1="48" x2="66" y2="48" opacity={0.6} />
      <line x1="24" y1="62" x2="56" y2="62" opacity={0.4} />
      <line x1="24" y1="76" x2="62" y2="76" opacity={0.4} />
      <rect x="90" y="30" width="62" height="80" rx="5" />
      <text x="121" y="76" textAnchor="middle" fontSize="16" fill="currentColor" stroke="none" fontFamily="monospace">
        {'{ }'}
      </text>
      <ellipse cx="200" cy="44" rx="24" ry="8" />
      <path d="M176 44v52c0 4.4 10.7 8 24 8s24-3.6 24-8V44" />
      <path d="M176 70c0 4.4 10.7 8 24 8s24-3.6 24-8" opacity={0.5} />
      <line x1="76" y1="70" x2="90" y2="70" />
      <line x1="152" y1="70" x2="176" y2="70" />
    </g>
  );
}

function Distributed() {
  const left = [28, 52, 76, 100].map((y) => ({ x: 24, y }));
  const mid = [34, 70, 106].map((y) => ({ x: 120, y }));
  return (
    <g>
      {left.flatMap((a, i) => mid.map((b, j) => <line key={`${i}${j}`} x1={a.x} y1={a.y} x2={b.x - 14} y2={b.y} opacity={0.22} />))}
      {mid.map((m, i) => (
        <line key={`s${i}`} x1={m.x + 14} y1={m.y} x2="204" y2="70" opacity={0.4} />
      ))}
      {left.map((p, i) => (
        <circle key={`l${i}`} cx={p.x} cy={p.y} r={4} fill="currentColor" stroke="none" />
      ))}
      {mid.map((m, i) => (
        <rect key={`m${i}`} x={m.x - 14} y={m.y - 11} width="28" height="22" rx="4" />
      ))}
      <rect x="204" y="54" width="22" height="32" rx="4" fill="currentColor" fillOpacity={0.25} />
    </g>
  );
}

function Topology() {
  const cx = 120;
  const cy = 70;
  const sats = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(a) * 82, y: cy + Math.sin(a) * 46 };
  });
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx="82" ry="46" strokeDasharray="3 5" opacity={0.35} />
      {sats.map((s, i) => (
        <line key={`l${i}`} x1={cx} y1={cy} x2={s.x} y2={s.y} opacity={0.3} />
      ))}
      {sats.map((s, i) => (
        <circle key={`c${i}`} cx={s.x} cy={s.y} r={i === 2 ? 5 : 3.5} fill="currentColor" stroke="none" opacity={i === 2 ? 1 : 0.75} />
      ))}
      <circle cx={sats[2].x} cy={sats[2].y} r={11} strokeDasharray="2 3" />
      <circle cx={cx} cy={cy} r={12} />
      <circle cx={cx} cy={cy} r={5} fill="currentColor" stroke="none" />
    </g>
  );
}

const glyphs: Record<DomainId, () => JSX.Element> = {
  ai: Neural,
  data: Plot,
  software: Stack,
  bigdata: Distributed,
  security: Topology,
};

export default function DomainGlyph({ domain, className = '' }: { domain: DomainId; className?: string }) {
  const Glyph = glyphs[domain];
  return (
    <svg
      viewBox="0 0 240 140"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Glyph />
    </svg>
  );
}
