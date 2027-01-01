'use client';
/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready: обычные ссылки, как в макете и прежней шапке сайта */
import { IMenu, ISend, ISnow, IUser } from './icons';
import { openA7Modal } from './A7Modal';
import { useSeason } from './A7Season';
import { BY_APP, IS_BY } from '@/lib/by';

// Шапка A7 Ready (source/index.html → header). Пункты макета ведут на действующие страницы.
// Прежние ссылки шапки (тарифы, гарантии, о компании, блог, контакты) остались в подвале и меню.
const NAV: [string, string][] = IS_BY ? [
  ['/kak-zakazat', 'Как заказать'],
  ['/tarify', 'Тарифы'],
  ['/taobao', 'Taobao'],
  ['/pinduoduo', 'Pinduoduo'],
  ['/1688', '1688'],
  ['/poizon', 'Poizon'],
  ['/#calculator', 'Рассчитать'],
] : [
  ['/kak-zakazat-iz-kitaya', 'Первая покупка'],
  ['/poizon', 'Подборка Poizon'],
  ['/vykup-tovarov', 'Выкуп по ссылке'],
  ['/#calculator', 'Рассчитать'],
  ['/business', 'Для бизнеса'],
];

export default function A7Header({ localCalculator = false }: { localCalculator?: boolean }) {
  const { winter } = useSeason();
  return (
    <header className="wrap flex spread">
      <a href="/" aria-label="На главную" className="logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/a7/brand-a4a7ad61d7f0.svg" alt="TaoPost" />
      </a>
      <nav className="flex">
        {NAV.map(([href, label]) => <a key={href} href={localCalculator && href === '/#calculator' ? '#calculator' : href}>{label}</a>)}
      </nav>
      <div className="flex compact">
        <a className="track" href={IS_BY ? BY_APP : 'https://app.taopost.ru/?src=site'} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"header_track"}'>Отследить</a>
        {winter && (
          <button type="button" id="pauseSnow" aria-pressed="false" aria-label="Остановить анимацию" title="Остановить анимацию">
            <ISnow /><span className="state" aria-hidden="true" />
          </button>
        )}
        {/* Telegram в шапке возвращён 22.12.2026 решением владельца (в макете A7 его нет). */}
        <a
          className="tgHead"
          href="https://t.me/Taopostchat_official"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать нам в Telegram"
          title="Написать нам в Telegram"
          data-ym-goal="telegram_click"
          data-ym-params='{"place":"header"}'
        >
          <ISend size={19} /><span>Написать нам</span>
        </a>
        <button className="btn line login" type="button" onClick={() => openA7Modal('login', 'header')}>
          <IUser /> Войти
        </button>
        <button className="mobile icon" type="button" aria-label="Открыть меню" onClick={() => openA7Modal('menu', 'header_mobile')}>
          <IMenu />
        </button>
      </div>
      {winter && <canvas className="twinkles" id="lights" aria-hidden="true" />}
    </header>
  );
}
