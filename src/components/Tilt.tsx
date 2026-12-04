import { useEffect, useRef, type ReactNode } from 'react';

interface TiltProps {
  children: ReactNode;
  className?: string;
  max?: number; // max rotation in degrees
}

// 3D tilt that follows the pointer, with a soft light glare. Mouse only; skipped on touch and for reduced motion.
const Tilt = ({ children, className = '', max = 7 }: TiltProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * max * 2).toFixed(2)}deg) rotateY(${((x - 0.5) * max * 2).toFixed(2)}deg) translateZ(0)`;
        el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
      });
    };
    const enter = () => { el.style.transition = 'transform .12s ease-out'; el.classList.add('tilting'); };
    const leave = () => {
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      el.style.transition = 'transform .5s ease';
      el.style.transform = '';
      el.classList.remove('tilting');
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [max]);

  return <div ref={ref} className={`tilt ${className}`}>{children}</div>;
};

export default Tilt;
