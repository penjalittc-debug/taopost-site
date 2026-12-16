'use client';
import { useEffect, useRef } from 'react';

/**
 * Санта на санях с тремя оленями: пролетает через экран, делает петлю и роняет
 * подарки. Лежит поверх страницы, но нажатия пропускает. Каждая часть упряжки
 * идёт по одному пути со своим отставанием — поэтому в петле поезд изгибается,
 * а не крутится целиком. Не летает, пока человек заполняет форму, и при
 * «уменьшить движение» в системе.
 */
const FIRST_MS = 1500;
const PAUSE_MS = 25_000;
// Отставание от головы поезда, px при масштабе 1: три оленя и сани.
const LAG = [0, 84, 168, 290];
const GIFTS = 3;

type Point = { x: number; y: number; a: number };

function Deer({ lead }: { lead?: boolean }) {
  const leg = (x: number, back: boolean, far: boolean) => (
    <g transform={`translate(${x} 9)`}>
      <path
        className={back ? 'w-leg w-leg--b' : 'w-leg'}
        d={back ? 'M0 0Q-3 9-9 13L-13 22' : 'M0 0Q7 7 7 13L14 19'}
        fill="none" stroke={far ? '#6E4527' : '#8A5A34'} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round"
      />
    </g>
  );
  return (
    <>
      {leg(-17, true, true)}{leg(15, false, true)}
      <path d="M-26-5Q-34-9-33-14Q-27-13-23-8Z" fill="#F3E3CC" />
      <path d="M-27 0C-27-11-14-13 0-11C9-10 15-15 20-25L30-20C28-8 27 4 18 10C8 15-12 13-20 10C-25 8-27 5-27 0Z" fill="#9C673D" />
      <path d="M-14 11C-4 14 8 14 17 10C10 6-6 6-14 11Z" fill="#F3E3CC" />
      <path d="M18-24C18-32 26-35 32-32L43-25C46-23 45-18 41-18L29-18C22-18 18-20 18-24Z" fill="#9C673D" />
      <path d="M20-29Q11-34 12-38Q20-38 23-32Z" fill="#8A5A34" />
      <path d="M24-32C20-40 22-46 17-52M21-41L12-44M28-33C27-41 31-46 29-54M28-43L36-48" fill="none" stroke="#5B3A22" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="-27" r="1.7" fill="#1B1410" />
      {lead && <circle cx="44.5" cy="-22" r="8" fill="#FF5A47" opacity=".3" />}
      <circle cx="44" cy="-22" r={lead ? 4 : 2.6} fill={lead ? '#FF3B2B' : '#3A2417'} />
      <path d="M17-17L28-11" stroke="#E5322D" strokeWidth="5" strokeLinecap="round" />
      <path d="M2-11Q6 1 3 13" fill="none" stroke="#E5322D" strokeWidth="4" />
      <circle cx="23" cy="-10" r="2.8" fill="#F5B93F" />
      {leg(-20, true, false)}{leg(12, false, false)}
    </>
  );
}

function Box({ x, y, s, c, r }: { x: number; y: number; s: number; c: string; r: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-s / 2} y={-s / 2} width={s} height={s} rx="2" fill={c} />
      <path d={`M0 ${-s / 2}V${s / 2}M${-s / 2} 0H${s / 2}`} stroke={r} strokeWidth={s * 0.18} />
      <path d={`M0 ${-s / 2}q${-s * 0.42} ${-s * 0.42} ${-s * 0.4} 0M0 ${-s / 2}q${s * 0.42} ${-s * 0.42} ${s * 0.4} 0`} fill="none" stroke={r} strokeWidth={s * 0.13} />
    </g>
  );
}

function Sleigh() {
  return (
    <>
      {/* Мешок и подарки */}
      <Box x={-31} y={-42} s={18} c="#F5B93F" r="#E5322D" />
      <Box x={-12} y={-47} s={15} c="#0B8A66" r="#FFF3DC" />
      <path d="M-52-6C-60-28-46-44-27-40C-9-42 0-26-5-6Z" fill="#B98245" />
      <path d="M-42-35Q-27-28-13-36" fill="none" stroke="#7C5227" strokeWidth="3.4" strokeLinecap="round" />
      {/* Санта */}
      <path d="M-5-2C-9-24 0-35 12-35C25-35 32-22 30-2Z" fill="#E5322D" />
      <path d="M-5-10H31V-4H-5Z" fill="#2A1D18" />
      <rect x="10" y="-11.500" width="9" height="9" rx="1.500" fill="none" stroke="#F5B93F" strokeWidth="2.400" />
      <circle cx="15" cy="-43" r="10.500" fill="#F8CDAE" />
      <path d="M5-42C3-28 12-21 19-23C28-24 30-34 26-41C22-37 18-38 15-39C11-37 8-38 5-42Z" fill="#fff" />
      <path d="M13-38Q18-42 24-38Q18-34 13-38Z" fill="#F1EFEA" />
      <circle cx="24.500" cy="-42" r="2.600" fill="#EE9C83" />
      <circle cx="19.500" cy="-45.500" r="1.500" fill="#1B1410" />
      <path d="M4-50C5-64 20-67 25-51Z" fill="#E5322D" />
      <path d="M11-61C2-67-8-62-11-53" fill="none" stroke="#E5322D" strokeWidth="7" strokeLinecap="round" />
      <circle cx="-12" cy="-50" r="5" fill="#fff" />
      <rect x="2" y="-54" width="26" height="7" rx="3.500" fill="#fff" />
      <path d="M12-27Q24-18 37-24" fill="none" stroke="#C92823" strokeWidth="9" strokeLinecap="round" />
      <circle cx="39" cy="-25" r="5" fill="#17493B" />
      {/* Сани */}
      <path d="M-60-22C-70-24-72-12-62-10C-60 4-52 12-38 12H28C46 12 54 0 54-14C54-24 66-25 66-16C68-30 46-34 44-16C42-8 34-6 24-6H-30C-44-6-50-14-52-20C-54-24-58-24-60-22Z" fill="#0B6B50" />
      <path d="M-50-10C-44-2-38-1-30-1H26C38-1 45-5 48-14" fill="none" stroke="#F5B93F" strokeWidth="2.600" strokeLinecap="round" />
      <path d="M-32 12V22M24 12V22" stroke="#C98F22" strokeWidth="4" />
      <path d="M-58 22H42C60 22 70 12 64 4" fill="none" stroke="#F5B93F" strokeWidth="4.500" strokeLinecap="round" />
    </>
  );
}

export default function Santa() {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = root.current;
    if (!svg || !document.documentElement.classList.contains('winter')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const scene = svg.querySelector<SVGGElement>('[data-scene]')!;
    const parts = [...svg.querySelectorAll<SVGGElement>('[data-part]')];
    const gifts = [...svg.querySelectorAll<SVGGElement>('[data-gift]')];
    const rope = svg.querySelector<SVGPathElement>('[data-rope]')!;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    let flight = 0;

    const fly = () => {
      // Вкладка скрыта, человек пишет в форме или открыто меню — пропускаем круг.
      if (document.hidden || document.activeElement?.matches('input, textarea, select') || document.querySelector('.hdr__mobile')) {
        timer = setTimeout(fly, PAUSE_MS / 3);
        return;
      }
      const w = window.innerWidth, h = window.innerHeight;
      const k = w < 600 ? 0.56 : w < 1100 ? 0.78 : 1;
      const R = 92 * k, amp = 20 * k, wave = 190 * k, tail = 400 * k;
      const back = flight % 2 === 1; // через раз — справа налево
      const low = 80 + 2 * R + 80 * k;
      const base = Math.max(low, h * [0.74, 0.52, 0.64][flight % 3]);
      const loopAt = w * [0.5, 0.42, 0.55][flight % 3];
      const around = 2 * Math.PI * R;
      const speed = w < 600 ? 150 : 250;
      flight++;

      const at = (s: number): Point => {
        const s0 = loopAt + 80 * k;
        if (s > s0 && s < s0 + around) {
          const t = (s - s0) / R;
          return { x: loopAt + R * Math.sin(t), y: base - amp - R + R * Math.cos(t), a: -t };
        }
        const x = (s >= s0 + around ? s - around : s) - 80 * k;
        const p = (x - loopAt) / wave;
        return { x, y: base - amp * Math.cos(p), a: Math.atan((amp / wave) * Math.sin(p)) };
      };

      const total = w + 160 * k + around + tail;
      const dropAt = gifts.map((_, i) => total * (0.3 + i * 0.2));
      const dropped: ({ x: number; y: number; t: number } | null)[] = gifts.map(() => null);
      scene.setAttribute('transform', back ? `translate(${w} 0) scale(-1 1)` : '');
      svg.style.display = 'block';
      const t0 = performance.now();

      const frame = (now: number) => {
        const t = (now - t0) / 1000;
        const s = t * speed;
        const pts = LAG.map((l) => at(s - l * k));
        pts.forEach((p, i) => parts[i].setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${((p.a * 180) / Math.PI).toFixed(1)}) scale(${k})`));

        // Вожжи: от рук Санты через спины оленей, по тому же пути.
        const line: string[] = [];
        for (let l = LAG[3] - 40; l >= -22; l -= 12) {
          const p = at(s - l * k), up = (l > LAG[2] + 30 ? 24 : 11) * k;
          line.push(`${(p.x + Math.sin(p.a) * up).toFixed(1)} ${(p.y - Math.cos(p.a) * up).toFixed(1)}`);
        }
        rope.setAttribute('d', `M${line.join('L')}`);

        gifts.forEach((g, i) => {
          if (!dropped[i] && s > dropAt[i]) dropped[i] = { x: pts[3].x, y: pts[3].y, t };
          const d = dropped[i];
          const age = d ? t - d.t : -1;
          if (!d || age > 2.6) { g.setAttribute('opacity', '0'); return; }
          g.setAttribute('opacity', String(Math.min(1, (2.6 - age) / 0.6)));
          g.setAttribute('transform', `translate(${(d.x + age * 26).toFixed(1)} ${(d.y + 20 * k + 46 * age + 52 * age * age).toFixed(1)}) rotate(${(Math.sin(age * 4 + i) * 22).toFixed(1)}) scale(${k * 1.25})`);
        });

        if (s < total) raf = requestAnimationFrame(frame);
        else { svg.style.display = ''; timer = setTimeout(fly, PAUSE_MS); }
      };
      raf = requestAnimationFrame(frame);
    };

    timer = setTimeout(fly, FIRST_MS);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); svg.style.display = ''; };
  }, []);

  const colors = [['#E5322D', '#FFF3DC'], ['#0B8A66', '#F5B93F'], ['#F5B93F', '#E5322D']];
  return (
    <svg ref={root} className="w-santa" aria-hidden="true">
      <g data-scene="">
        {Array.from({ length: GIFTS }, (_, i) => (
          <g key={i} data-gift="" opacity="0"><Box x={0} y={0} s={18} c={colors[i][0]} r={colors[i][1]} /></g>
        ))}
        <path data-rope="" fill="none" stroke="#7C2A1E" strokeWidth="2" strokeLinejoin="round" />
        <g data-part=""><Deer lead /></g>
        <g data-part=""><Deer /></g>
        <g data-part=""><Deer /></g>
        <g data-part=""><Sleigh /></g>
      </g>
    </svg>
  );
}
