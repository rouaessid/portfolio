import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  tint: number;
}
interface Pulse {
  a: number;
  b: number;
  t: number;
  speed: number;
}

const LINK = 140;

/** Connected nodes with data pulses travelling along the links. Static when reduced motion is requested. */
export default function NetworkCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let frame = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(72, Math.max(22, (w * h) / 15000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1 + Math.random() * 1.8,
        tint: Math.random(),
      }));
      pulses = [];
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const draw = (animate: boolean) => {
      ctx.clearRect(0, 0, w, h);
      if (animate) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
      }
      const links: Array<[number, number]> = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < LINK) {
            links.push([i, j]);
            const mx = (nodes[i].x + nodes[j].x) / 2 - mouse.x;
            const my = (nodes[i].y + nodes[j].y) / 2 - mouse.y;
            const near = Math.max(0, 1 - Math.hypot(mx, my) / 160);
            const alpha = (1 - d / LINK) * 0.3 + near * 0.35;
            ctx.strokeStyle = `rgba(99,140,255,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      if (animate) {
        frame++;
        if (frame % 40 === 0 && links.length) {
          const [a, b] = links[Math.floor(Math.random() * links.length)];
          pulses.push({ a, b, t: 0, speed: 0.012 + Math.random() * 0.012 });
        }
        pulses = pulses.filter((p) => (p.t += p.speed) < 1);
        for (const p of pulses) {
          const A = nodes[p.a];
          const B = nodes[p.b];
          const x = A.x + (B.x - A.x) * p.t;
          const y = A.y + (B.y - A.y) * p.t;
          ctx.fillStyle = 'rgba(45,212,224,0.95)';
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = n.tint > 0.66 ? 'rgba(139,108,255,0.9)' : n.tint > 0.33 ? 'rgba(45,212,224,0.85)' : 'rgba(120,150,255,0.9)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw(true);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const observer = new ResizeObserver(() => {
      resize();
      if (reduce) draw(false);
    });
    observer.observe(canvas);

    if (reduce) {
      draw(false);
    } else {
      window.addEventListener('pointermove', onMove);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} className={`pointer-events-none h-full w-full ${className}`} aria-hidden="true" />;
}
