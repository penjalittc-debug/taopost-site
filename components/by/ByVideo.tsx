'use client';
import { openA7Modal } from '../a7/A7Modal';

/** Кнопка «Видео со склада» — то же окно, что на taopost.ru. */
export default function ByVideo() {
  return <button type="button" className="btn line" onClick={() => openA7Modal('video')}>▶ Видео со склада · 12 секунд</button>;
}
