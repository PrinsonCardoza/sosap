import { useEffect, useRef } from 'react';

const FLARE_STACKS = [
  { x: 0.29, y: 0.275, size: 1.0 },
  { x: 0.348, y: 0.355, size: 0.72 },
];

const TOWER_BEACONS = [
  { x: 0.415, y: 0.345, phase: 0.2 },
  { x: 0.568, y: 0.245, phase: 1.7 },
  { x: 0.533, y: 0.31, phase: 3.1 },
  { x: 0.375, y: 0.41, phase: 4.4 },
];

function createSmokeParticles(count) {
  return Array.from({ length: count }, (_, idx) => {
    const stack = FLARE_STACKS[idx % FLARE_STACKS.length];
    return {
      stack,
      progress: (idx / count) % 1,
      speed: 0.09 + (idx % 5) * 0.018,
      drift: 0.03 + (idx % 4) * 0.009,
      radius: 10 + (idx % 4) * 5,
    };
  });
}

export default function HeroVideoBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const img = new Image();
    img.src = '/images/hero-refinery.jpg';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const smokeParticles = createSmokeParticles(18);

    let rafId = null;
    let isLoaded = false;
    let cw = 0;
    let ch = 0;
    const startTime = performance.now();

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      cw = rect.width;
      ch = rect.height;
      if (cw <= 0 || ch <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now) => {
      if (!isLoaded || cw <= 0 || ch <= 0) return;

      const t = reducedMotion ? 0 : (now - startTime) / 1000;

      // Fit full container cleanly (cover) with subtle slow cinematic drift
      const baseScale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const zoom = reducedMotion ? 1 : 1.015 + Math.sin(t * 0.22) * 0.015;
      const drawW = img.naturalWidth * baseScale * zoom;
      const drawH = img.naturalHeight * baseScale * zoom;

      const maxShiftX = Math.max(0, drawW - cw);
      const maxShiftY = Math.max(0, drawH - ch);
      const panX = reducedMotion ? 0.5 : 0.5 + Math.sin(t * 0.16) * 0.08;
      const panY = reducedMotion ? 0.54 : 0.54 + Math.cos(t * 0.13) * 0.04;

      const drawX = -maxShiftX * panX;
      const drawY = -maxShiftY * panY;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      if (!reducedMotion) {
        // Warm sunset horizon glow breathing gently
        const sunX = drawX + drawW * 0.85;
        const sunY = drawY + drawH * 0.37;
        const sunPulse = 0.14 + Math.sin(t * 0.6) * 0.04;
        const sunGrad = ctx.createRadialGradient(
          sunX,
          sunY,
          0,
          sunX,
          sunY,
          drawW * 0.26
        );
        sunGrad.addColorStop(0, `rgba(255, 198, 105, ${sunPulse})`);
        sunGrad.addColorStop(0.5, `rgba(255, 145, 72, ${sunPulse * 0.45})`);
        sunGrad.addColorStop(1, 'rgba(255, 145, 72, 0)');
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, cw, ch);

        // Animated refinery flare stack flames
        FLARE_STACKS.forEach((stack, index) => {
          const fx = drawX + drawW * stack.x;
          const fy = drawY + drawH * stack.y;
          const flicker =
            0.85 +
            Math.sin(t * 7.5 + index * 2.1) * 0.1 +
            Math.cos(t * 12.3 + index) * 0.06;
          const glowRadius = 36 * stack.size * flicker;

          const flameGrad = ctx.createRadialGradient(fx, fy, 1, fx, fy, glowRadius);
          flameGrad.addColorStop(0, 'rgba(255, 244, 196, 0.92)');
          flameGrad.addColorStop(0.32, 'rgba(255, 168, 52, 0.62)');
          flameGrad.addColorStop(0.7, 'rgba(235, 86, 28, 0.22)');
          flameGrad.addColorStop(1, 'rgba(235, 86, 28, 0)');

          ctx.fillStyle = flameGrad;
          ctx.beginPath();
          ctx.arc(fx, fy, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        });

        // Twinkling industrial tower lights
        TOWER_BEACONS.forEach((beacon) => {
          const bx = drawX + drawW * beacon.x;
          const by = drawY + drawH * beacon.y;
          const intensity = 0.3 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.2 + beacon.phase));
          const bGrad = ctx.createRadialGradient(bx, by, 0, bx, by, 14);
          bGrad.addColorStop(0, `rgba(255, 232, 160, ${intensity})`);
          bGrad.addColorStop(1, 'rgba(255, 232, 160, 0)');
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.arc(bx, by, 14, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();

        // Rising smoke wisps from flare stacks
        smokeParticles.forEach((p, idx) => {
          const life = (p.progress + t * p.speed) % 1;
          const sx =
            drawX +
            drawW * p.stack.x +
            life * drawW * p.drift +
            Math.sin(t * 1.4 + idx) * 6;
          const sy = drawY + drawH * p.stack.y - life * drawH * 0.16;
          const radius = p.radius * (0.7 + life * 1.8);
          const alpha = Math.sin(life * Math.PI) * 0.11;

          const sGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius);
          sGrad.addColorStop(0, `rgba(226, 212, 200, ${alpha})`);
          sGrad.addColorStop(1, 'rgba(226, 212, 200, 0)');
          ctx.fillStyle = sGrad;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const parentEl = canvas.parentElement;
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && parentEl
        ? new ResizeObserver(() => {
            resizeCanvas();
            if (reducedMotion && isLoaded) {
              drawFrame(performance.now());
            }
          })
        : null;

    if (resizeObserver && parentEl) {
      resizeObserver.observe(parentEl);
    }

    img.onload = () => {
      isLoaded = true;
      resizeCanvas();
      drawFrame(performance.now());
    };

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      resizeObserver?.disconnect();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      {/* Static poster layer framed on refinery skyline & storage tanks */}
      <img
        src="/images/hero-refinery.jpg"
        alt="Saudi Arabia oil refinery and petrochemical plant illuminated at sunset"
        className="absolute inset-0 h-full w-full object-cover object-[center_54%]"
      />
      {/* Live 60fps animated refinery video canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block h-full w-full"
      />
    </>
  );
}
