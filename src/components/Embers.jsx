/**
 * @file Embers.jsx
 * @description Glowing embers drifting up the screen, nudged aside by the pointer.
 *
 * One 2D canvas; each ember is a pre-rendered glow sprite drawn with additive
 * blending, so a frame is a few dozen drawImage calls. Stops while the tab is
 * hidden and doesn't run at all for visitors who prefer reduced motion.
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import { useEffect, useRef } from 'react';

const REPEL_RADIUS = 130;

function makeSprite() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 246, 215, 1)');
  grad.addColorStop(0.12, 'rgba(255, 208, 120, 0.95)');
  grad.addColorStop(0.32, 'rgba(240, 140, 50, 0.35)');
  grad.addColorStop(1, 'rgba(200, 80, 20, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export default function Embers({ className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = canvas.getContext('2d');
    const sprite = makeSprite();
    const pointer = { x: -1e4, y: -1e4 };
    let w = 0;
    let h = 0;
    let embers = [];
    let raf = 0;
    let last = 0;

    const spawn = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 20,
      r: 0.5 + Math.random() ** 2 * 2.2, // mostly small, a few large
      vy: 14 + Math.random() * 30, // px per second, upward
      sway: 6 + Math.random() * 22,
      freq: 0.3 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      flicker: Math.random() * Math.PI * 2,
      life: anywhere ? Math.random() * 6 : 0,
      maxLife: 9 + Math.random() * 12,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(80, Math.max(22, (w * h) / 20000)));
      embers = embers.slice(0, target);
      while (embers.length < target) embers.push(spawn(true));
    };

    const frame = (now) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.life += dt;
        e.y -= e.vy * dt;
        e.phase += e.freq * dt;
        const x = e.x + Math.sin(e.phase) * e.sway;

        // Push embers away from the pointer
        const dx = x - pointer.x;
        const dy = e.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < REPEL_RADIUS * REPEL_RADIUS) {
          const d = Math.sqrt(d2) || 1;
          const force = (1 - d / REPEL_RADIUS) * 220 * dt;
          e.x += (dx / d) * force;
          e.y += (dy / d) * force;
        }

        const t = e.life / e.maxLife;
        if (t >= 1 || e.y < -30) {
          embers[i] = spawn(false);
          continue;
        }
        const fade = Math.min(1, t * 5) * Math.min(1, (1 - t) * 2.5);
        const flicker = 0.6 + 0.4 * Math.sin(e.flicker + now * 0.004 * (1 + e.r));
        ctx.globalAlpha = fade * flicker * 0.9;
        const size = e.r * 9;
        ctx.drawImage(sprite, x - size / 2, e.y - size / 2, size, size);
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onPointer = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -1e4;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    start();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      stop();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
