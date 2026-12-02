'use client';
import { useEffect, useRef } from 'react';

// خلفية نجوم خفيفة: نجمة لكل ~٩٠٠٠ بكسل²، وميض هادئ، وثابتة عند تفضيل تقليل الحركة
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stars: { x: number; y: number; r: number; p: number; s: number }[] = [];
    let raf = 0, timer = 0, w = 0, h = 0;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--star').trim() || '#f4ecd2';
      for (const s of stars) {
        ctx.globalAlpha = reduce.matches ? 0.6 : 0.35 + 0.45 * Math.abs(Math.sin(t / 1000 * s.s + s.p));
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
      }
    };
    const loop = (t: number) => { draw(t); raf = requestAnimationFrame(loop); };
    const setup = () => {
      cancelAnimationFrame(raf);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 9000);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.1 + 0.3,
        p: Math.random() * 6.28, s: Math.random() * 1.2 + 0.4,
      }));
      if (reduce.matches) draw(0); else raf = requestAnimationFrame(loop);
    };
    const onResize = () => { clearTimeout(timer); timer = window.setTimeout(setup, 200); };
    setup();
    window.addEventListener('resize', onResize);
    reduce.addEventListener('change', setup);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); window.removeEventListener('resize', onResize); reduce.removeEventListener('change', setup); };
  }, []);
  return <canvas ref={ref} className="stars" aria-hidden="true" />;
}
