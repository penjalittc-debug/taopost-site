'use client';
import { useEffect, useRef } from 'react';

type Flake = { x: number; y: number; r: number; v: number; sway: number; phase: number; a: number };

/**
 * Падающий снег на фоне блока-родителя (родителю нужны position: relative и isolation).
 * Рисуется под содержимым, нажатиям не мешает. Вне экрана останавливается,
 * при «уменьшить движение» в системе — неподвижные снежинки.
 */
export default function Snow({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !document.documentElement.classList.contains('winter')) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, last = 0, visible = false;
    let flakes: Flake[] = [];

    const make = (): Flake => {
      // Глубина: много мелких дальних, мало крупных ближних — те быстрее.
      const depth = Math.pow(Math.random(), 2.2);
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.4 + depth * 5,
        v: 20 + depth * 52,
        sway: 6 + Math.random() * 16,
        phase: Math.random() * Math.PI * 2,
        a: 0.95 - depth * 0.3,
      };
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      for (const f of flakes) {
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x + Math.sin(t * 0.7 + f.phase) * f.sway, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;
      const wind = Math.sin(t * 0.13) * 14 + 8;
      for (const f of flakes) {
        f.y += f.v * dt;
        f.x += wind * (f.v / 60) * dt;
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        if (f.x > w + 24) f.x = -24;
        else if (f.x < -24) f.x = w + 24;
      }
      draw(t);
      raf = requestAnimationFrame(tick);
    };

    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const start = () => {
      if (still || raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      const nw = canvas.clientWidth, nh = canvas.clientHeight;
      if (!nw || !nh || (nw === w && nh === h)) return;
      const sx = w ? nw / w : 1, sy = h ? nh / h : 1;
      w = nw; h = nh;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(190, (w * h) / 6500) * density);
      for (const f of flakes) { f.x *= sx; f.y *= sy; }
      flakes = flakes.slice(0, count);
      while (flakes.length < count) flakes.push(make());
      draw(performance.now() / 1000);
    });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start(); else stop();
    });
    ro.observe(canvas);
    io.observe(canvas);
    return () => { stop(); ro.disconnect(); io.disconnect(); };
  }, [density]);

  return <canvas ref={ref} className="w-snow" aria-hidden="true" />;
}
