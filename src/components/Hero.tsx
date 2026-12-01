import React, { useEffect, useRef } from "react";
import { ArrowRight, Github, Download } from "lucide-react";
import TypingAnimation from "./TypingAnimation";
import Resume from "./../assets/Aquib_Ahmed_Resume.pdf";

const MAX_DPR = 1.5;          // dots don't need retina-sharp rendering; caps fill cost
const FRAME_INTERVAL = 1000 / 30; // ambient motion looks identical at 30fps, half the work
const MAX_PARTICLES = 60;
const AREA_PER_PARTICLE = 14000;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
}

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let rafId = 0;
    let lastFrame = 0;
    let inView = true;
    let resizeTimeout: ReturnType<typeof setTimeout> | undefined;

    const makeParticle = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      radius: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.5,
    });

    const resize = () => {
      // Size to the hero section, not the whole window, and use a capped DPR.
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.min(MAX_PARTICLES, Math.round((width * height) / AREA_PER_PARTICLE));
      particles = particles.slice(0, target);
      while (particles.length < target) particles.push(makeParticle());
      for (const p of particles) {
        p.x = Math.min(Math.max(p.x, 0), width);
        p.y = Math.min(Math.max(p.y, 0), height);
      }
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${p.opacity})`;
        ctx.fill();
      }
    };

    const frame = (time: number) => {
      // Stop the loop entirely when the hero is off-screen or the tab is hidden.
      if (!inView || document.hidden) {
        rafId = 0;
        return;
      }
      if (time - lastFrame >= FRAME_INTERVAL) {
        lastFrame = time;
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx = -p.vx;
          if (p.y < 0 || p.y > height) p.vy = -p.vy;
        }
        draw();
      }
      rafId = requestAnimationFrame(frame);
    };

    const start = () => {
      if (rafId || !inView || document.hidden) return;
      lastFrame = 0;
      rafId = requestAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
    });
    observer.observe(canvas);

    const onVisibilityChange = () => start();
    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resize, 150);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", onResize);

    resize();
    start();

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimeout);
      cancelAnimationFrame(rafId);
      rafId = 0;
      observer.disconnect();
    };
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      <canvas ref={canvasRef} id="particle-canvas" className="absolute" aria-hidden="true" />
      <div className="container mx-auto px-4 py-20 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Hi, I'm <span className="text-blue-500">Aquib Ahmed</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-600 mb-8">
            <TypingAnimation />
          </h2>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            I lead frontend development at Aahlaad, where I build Saarathy, a self-hosted office suite.
            <br className="md:block" />
            In my free time I build WebRTC apps, offline-first web apps and a phone that works as a server.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-3 bg-blue-500 text-white rounded-full flex items-center gap-2 hover:bg-blue-600 transition-colors"
            >
              View My Work
              <ArrowRight size={20} />
            </a>
            <a
              href="https://github.com/aquibahmed21"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-gray-800 text-white rounded-full flex items-center gap-2 hover:bg-gray-900 transition-colors"
            >
              <Github size={20} />
              GitHub Profile
            </a>
            <a
              href={Resume}
              download
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-full flex items-center gap-2 hover:border-blue-500 hover:text-blue-500 transition-colors"
            >
              <Download size={20} />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
