'use client';

import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
}

export default function SnowCap() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 64; // Matches Tailwind w-16 (64px)
    const height = 64; // Matches Tailwind h-16 (64px)
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1D heightmap representing snow depth along the top edge of the card
    const bins = 32;
    const snowHeight = new Array<number>(bins).fill(0).map((_, i) => {
      // Initial soft mounded snow drift so it looks good immediately on load
      const t = i / (bins - 1);
      return 3 + Math.sin(t * Math.PI) * 5 + Math.random() * 1.5;
    });

    const flakes: Flake[] = Array.from({ length: 12 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2 + 0.6,
      vy: Math.random() * 0.45 + 0.25,
      vx: (Math.random() - 0.5) * 0.25,
    }));

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      // Only brush snow if cursor is near the top half of the icon card
      if (relX >= 0 && relX <= width && relY >= -6 && relY <= 24) {
        const centerBin = Math.floor((relX / width) * bins);
        for (let b = centerBin - 3; b <= centerBin + 3; b++) {
          if (b >= 0 && b < bins) {
            const falloff = 1 - Math.abs(b - centerBin) / 4;
            snowHeight[b] = Math.max(0.5, snowHeight[b] - 2.2 * falloff);
          }
        }
      }
    };

    const parent = canvas.parentElement;
    parent?.addEventListener('mousemove', handlePointerMove);

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Update & draw falling snowflakes inside the icon card
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx;

        if (f.x < 0) f.x = width;
        if (f.x > width) f.x = 0;

        if (f.y > height) {
          f.y = -2;
          f.x = Math.random() * width;
          // Slightly accumulate snow where the flake entered
          const bin = Math.min(bins - 1, Math.max(0, Math.floor((f.x / width) * bins)));
          if (snowHeight[bin] < 11) {
            snowHeight[bin] += 0.22;
          }
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Smoothly settle neighboring snow bins so the drift stays curved
      for (let i = 1; i < bins - 1; i++) {
        snowHeight[i] =
          snowHeight[i] * 0.92 + ((snowHeight[i - 1] + snowHeight[i + 1]) / 2) * 0.08;
      }

      // 3. Draw the snowdrift cap sitting along the top edge of the card
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let i = 0; i < bins; i++) {
        const x = (i / (bins - 1)) * width;
        const y = snowHeight[i];
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, 0);
      ctx.closePath();

      // Cool icy white gradient so it pops clearly against both dark & bright icon badges
      const grad = ctx.createLinearGradient(0, 0, 0, 12);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(1, '#dceeff');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(130, 165, 200, 0.45)';
      ctx.lineWidth = 0.75;
      ctx.stroke();

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      parent?.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
    />
  );
}
