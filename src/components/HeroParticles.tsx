import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
};

type Projected = Particle & {
  sx: number;
  sy: number;
  scale: number;
};

const FOV = 320;
const DEPTH = 900;

const HeroParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !parent || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let running = true;
    let lastTime = 0;

    const particleCount = () => (mobileQuery.matches ? 52 : 108);
    const isDark = () => document.documentElement.classList.contains('dark');

    const spawn = (atBack = false): Particle => ({
      x: (Math.random() - 0.5) * width * 1.6,
      y: (Math.random() - 0.5) * height * 1.6,
      z: atBack ? DEPTH : Math.random() * DEPTH,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.18,
      vz: -(0.28 + Math.random() * 0.32),
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextCount = particleCount();
      if (particles.length !== nextCount) {
        particles = Array.from({ length: nextCount }, () => spawn());
      }
    };

    const project = (particle: Particle): Projected => {
      const scale = FOV / (FOV + particle.z);
      return {
        ...particle,
        sx: width / 2 + particle.x * scale,
        sy: height / 2 + particle.y * scale,
        scale,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const dark = isDark();
      const rgb = dark ? '167, 119, 255' : '109, 40, 217';
      const projected = particles.map(project).sort((a, b) => b.z - a.z);
      const linkDistance = mobileQuery.matches ? 86 : 124;

      for (let i = 0; i < projected.length; i += 1) {
        for (let j = i + 1; j < projected.length; j += 1) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist > linkDistance || Math.abs(a.z - b.z) > 240) continue;

          const depthFade = Math.min(a.scale, b.scale);
          const alpha = (1 - dist / linkDistance) * depthFade * (dark ? 0.38 : 0.28);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
          ctx.lineWidth = depthFade > 0.7 ? 1.2 : 0.8;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      for (const particle of projected) {
        const radius = Math.max(0.9, (mobileQuery.matches ? 2.8 : 3.6) * particle.scale);
        const alpha = Math.min(dark ? 0.95 : 0.86, 0.32 + particle.scale * 0.72);

        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.18})`;
        ctx.arc(particle.sx, particle.sy, radius * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.arc(particle.sx, particle.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = (time: number) => {
      if (!running) return;

      const delta = lastTime ? Math.min(32, time - lastTime) / 16.67 : 1;
      lastTime = time;

      if (!reduceMotion) {
        for (const particle of particles) {
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;
          particle.z += particle.vz * delta;

          if (
            particle.z < 8 ||
            particle.x < -width ||
            particle.x > width ||
            particle.y < -height ||
            particle.y > height
          ) {
            Object.assign(particle, spawn(true));
          }
        }
      }

      draw();
      frame = window.requestAnimationFrame(step);
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        running = false;
        window.cancelAnimationFrame(frame);
        return;
      }

      if (!running) {
        running = true;
        lastTime = 0;
        frame = window.requestAnimationFrame(step);
      }
    };

    resize();
    frame = window.requestAnimationFrame(step);

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    mobileQuery.addEventListener('change', resize);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      mobileQuery.removeEventListener('change', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />;
};

export default HeroParticles;
