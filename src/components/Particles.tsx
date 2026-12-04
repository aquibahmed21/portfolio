import { useEffect, useRef } from 'react';

const MAX_DPR = 1.5;
const FRAME_INTERVAL = 1000 / 30;
const MAX_PARTICLES = 70;
const AREA_PER_PARTICLE = 16000;
const LINK_DIST = 120;
const COLORS = ['147,197,253', '110,231,183', '165,180,252']; // blue, green (the nature bit), indigo

interface P { x: number; y: number; vx: number; vy: number; r: number; c: string }

// Drifting particles with faint links. Runs only while visible, capped at 30fps, and not at all for reduced motion.
const Particles = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, raf = 0, last = 0, inView = true;
    let parts: P[] = [];
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(MAX_PARTICLES, Math.floor((w * h) / AREA_PER_PARTICLE));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6, c: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 10000 && d2 > 1) { const f = 0.6 / Math.sqrt(d2); p.x += dx * f; p.y += dy * f; }
      }
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i];
        ctx.fillStyle = `rgba(${a.c},0.75)`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.2832); ctx.fill();
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            ctx.strokeStyle = `rgba(${a.c},${(0.16 * (1 - Math.sqrt(d2) / LINK_DIST)).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (t - last < FRAME_INTERVAL) return;
      last = t; draw();
    };
    const start = () => { if (!raf && !reduce && inView && !document.hidden) raf = requestAnimationFrame(frame); };
    const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };

    resize();
    if (reduce) draw();
    start();

    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView ? start() : stop(); });
    io.observe(canvas);
    const vis = () => (document.hidden ? stop() : start());
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = mouse.y = -999; };
    let rt = 0;
    const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => { resize(); if (reduce) draw(); }, 150); };

    document.addEventListener('visibilitychange', vis);
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerleave', leave);
    return () => {
      stop(); io.disconnect(); clearTimeout(rt);
      document.removeEventListener('visibilitychange', vis);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
};

export default Particles;
