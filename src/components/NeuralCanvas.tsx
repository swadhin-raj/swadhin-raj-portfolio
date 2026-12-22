import { useEffect, useRef } from 'react';
import { useReducedMotionPreference } from '../hooks/useReducedMotion';
import { useTheme } from '../hooks/useTheme';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  colorIndex: number;
}

interface Pulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  colorIndex: number;
}

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let pulses: Pulse[] = [];

    const pointer = { x: -9999, y: -9999, active: false };

    const palette =
      theme === 'dark'
        ? ['0, 229, 255', '59, 130, 246', '139, 92, 246']
        : ['29, 78, 216', '2, 132, 199', '109, 40, 217'];

    const initParticles = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 22 : width < 1024 ? 34 : 52;
      particles = Array.from({ length: count }, (_, idx) => {
        const depth = 0.45 + Math.random() * 0.75;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.34 * depth,
          vy: (Math.random() - 0.5) * 0.34 * depth,
          radius: (1.3 + Math.random() * 1.6) * depth,
          depth,
          colorIndex: idx % palette.length,
        };
      });

      pulses = [];
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const connectionDistance = width < 640 ? 120 : 160;
      const baseLineAlpha = theme === 'dark' ? 0.16 : 0.14;
      const baseNodeAlpha = theme === 'dark' ? 0.72 : 0.65;

      if (animate) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
          p.x = Math.max(0, Math.min(width, p.x));
          p.y = Math.max(0, Math.min(height, p.y));

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 900 && distSq < 32400) {
              p.x += dx * 0.0022 * p.depth;
              p.y += dy * 0.0022 * p.depth;
            }
          }
        }
      }

      const activePairs: [number, number][] = [];
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDistance) {
            const strength = 1 - dist / connectionDistance;
            const rgb = palette[a.colorIndex];
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${rgb}, ${(strength * baseLineAlpha).toFixed(3)})`;
            ctx.lineWidth = 0.8 + strength * 0.6;
            ctx.stroke();

            if (animate && strength > 0.35 && activePairs.length < 40) {
              activePairs.push([i, j]);
            }
          }
        }

        if (pointer.active && width >= 768) {
          const pdx = pointer.x - a.x;
          const pdy = pointer.y - a.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < 175) {
            const strength = 1 - pDist / 175;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${palette[0]}, ${(strength * 0.22).toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      if (animate && activePairs.length > 0 && pulses.length < 7 && Math.random() < 0.08) {
        const [fromIdx, toIdx] = activePairs[Math.floor(Math.random() * activePairs.length)];
        pulses.push({
          fromIdx,
          toIdx,
          progress: 0,
          speed: 0.015 + Math.random() * 0.015,
          colorIndex: particles[fromIdx].colorIndex,
        });
      }

      if (animate) {
        pulses = pulses.filter((pulse) => {
          pulse.progress += pulse.speed;
          if (pulse.progress >= 1) return false;
          const from = particles[pulse.fromIdx];
          const to = particles[pulse.toIdx];
          if (!from || !to) return false;

          const px = from.x + (to.x - from.x) * pulse.progress;
          const py = from.y + (to.y - from.y) * pulse.progress;
          const rgb = palette[pulse.colorIndex];

          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, 0.9)`;
          ctx.fill();
          return true;
        });
      }

      for (const p of particles) {
        const rgb = palette[p.colorIndex];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(baseNodeAlpha * p.depth).toFixed(3)})`;
        ctx.fill();
      }
    };

    const tick = () => {
      drawFrame(true);
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleResize = () => {
      initParticles();
      if (reducedMotion) {
        drawFrame(false);
      }
    };

    initParticles();

    if (reducedMotion) {
      drawFrame(false);
    } else {
      animationFrameId = window.requestAnimationFrame(tick);
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
