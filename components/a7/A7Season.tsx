'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { winterStudio } from './winterStudio';

// Зимний режим A7 Ready. Включается тем же календарём сайта (html.winter, components/winter/season.ts:
// 1 декабря — 14 января по МСК). Элементы рисуют шапка (кнопка паузы, гирлянда) и первый экран
// (Тоби в санях); здесь — снег на всю страницу и запуск анимации, как startWinter() в source/winter.js.
const SeasonCtx = createContext({ winter: false });
export const useSeason = () => useContext(SeasonCtx);

export function A7SeasonProvider({ children }: { children: ReactNode }) {
  const [winter, setWinter] = useState(false);
  useEffect(() => { setWinter(document.documentElement.classList.contains('winter')); }, []);
  useEffect(() => (winter ? startWinter() : undefined), [winter]);
  return (
    <SeasonCtx.Provider value={{ winter }}>
      {children}
      {winter && <canvas aria-hidden="true" id="flakes" />}
    </SeasonCtx.Provider>
  );
}

type Layer = { el: HTMLCanvasElement; c: CanvasRenderingContext2D | null; w: number; h: number };

function startWinter(): (() => void) | undefined {
  const controller = new AbortController();
  const observers: { disconnect(): void }[] = [];
  const listen = (el: EventTarget, event: string, fn: EventListener, options: AddEventListenerOptions = {}) =>
    el.addEventListener(event, fn, { ...options, signal: controller.signal });
  const byId = <T extends HTMLElement>(s: string) => document.getElementById(s) as T | null;
  const scene = winterStudio();
  const actor = byId<HTMLCanvasElement>('journey');
  const img = byId<HTMLImageElement>('sleigh');
  const shell = actor?.parentElement ?? null;
  const flakes = byId<HTMLCanvasElement>('flakes');
  const lightsEl = byId<HTMLCanvasElement>('lights');
  const toggle = byId<HTMLButtonElement>('pauseSnow');
  const again = byId<HTMLButtonElement>('flyAgain');
  if (!flakes || !lightsEl) return;
  const canvases = [flakes, lightsEl, actor].filter(Boolean) as HTMLCanvasElement[];
  const layers: Layer[] = canvases.map((el) => ({ el, c: el.getContext('2d'), w: 0, h: 0 }));
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = media.matches, loaded = false, heroOn = !!actor, lightsOn = true, raf = 0, prev = 0, world = 0, flight = 0, oneShot = false, typing = false;
  if (layers.some((l) => !l.c)) { if (toggle) toggle.hidden = true; if (again) again.hidden = true; return; }
  function label() {
    if (!toggle) return;
    const word = paused ? 'Включить анимацию' : 'Остановить анимацию';
    toggle.title = word; toggle.setAttribute('aria-label', word); toggle.setAttribute('aria-pressed', String(paused));
  }
  function resizeAll() {
    if (controller.signal.aborted) return;
    for (const v of layers) {
      const { clientWidth: w, clientHeight: h } = v.el;
      const ratio = Math.min(devicePixelRatio || 1, v.el === flakes ? 1.4 : 2);
      v.w = w; v.h = h; v.el.width = Math.round(w * ratio); v.el.height = Math.round(h * ratio); v.c!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    draw();
  }
  function draw() {
    if (controller.signal.aborted) return;
    layers.forEach(({ el, c, w, h }, i) => {
      if (!w || !h || !c) return;
      if (i === 1 && !lightsOn) return;
      if (i === 2 && (!loaded || !heroOn)) return;
      c.clearRect(0, 0, w, h);
      if (i === 0) scene.snow(c, w, h, world);
      if (i === 1) scene.lights(c, w, h, world);
      if (i === 2 && img) { scene.actor(c, w, h, flight, img, 24); shell?.classList.add('ready'); }
      void el;
    });
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; prev = 0; }
  function active() { return !controller.signal.aborted && (!paused || oneShot) && !document.hidden && !typing && !document.querySelector('dialog[open]'); }
  function wake() { if (!active()) { stop(); return; } if (!raf) raf = requestAnimationFrame(tick); }
  function tick(now: number) {
    raf = 0;
    if (!active()) return;
    if (!prev) prev = now - 34;
    if (now - prev >= 32) {
      const dt = Math.min(0.08, (now - prev) / 1000); prev = now;
      if (!paused) world += dt;
      if (loaded && heroOn) { flight = flight >= 23.9 ? 4.4 : flight + dt; if (oneShot && flight >= 3.55) { oneShot = false; flight = 4.4; } }
      draw();
    }
    wake();
  }
  function pause(value: boolean) {
    paused = value; oneShot = false; flight = 4.4;
    label(); draw(); wake();
  }
  if (toggle) listen(toggle, 'click', () => pause(!paused));
  if (again) listen(again, 'click', () => { flight = 0; oneShot = paused; wake(); });
  listen(media, 'change', (e) => pause((e as MediaQueryListEvent).matches));
  function attention() { typing = !!document.activeElement?.matches('input,textarea,select,[contenteditable=true]'); wake(); }
  listen(document, 'focusin', attention);
  listen(document, 'focusout', () => queueMicrotask(attention));
  listen(document, 'visibilitychange', wake);
  listen(document, 'a7:modal-closed', wake);
  listen(window, 'resize', resizeAll);
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(resizeAll); observers.push(ro); for (const x of layers) ro.observe(x.el); }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { for (const e of es) { if (e.target === actor) heroOn = e.isIntersecting; else lightsOn = e.isIntersecting; } draw(); wake(); });
    observers.push(io); if (actor) io.observe(actor); io.observe(lightsEl);
  }
  function start() { loaded = true; flight = paused ? 4.4 : 2.55; resizeAll(); wake(); }
  attention();
  if (img) { if (img.complete && img.naturalWidth) start(); else listen(img, 'load', start, { once: true }); }
  label(); resizeAll(); wake();
  return () => { controller.abort(); stop(); observers.forEach((o) => o.disconnect()); };
}
