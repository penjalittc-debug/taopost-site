'use client';
import { usePathname } from 'next/navigation';
import { hasCityCalculator } from '@/lib/cityPilot';
import { Fragment, useEffect, useRef, useState } from 'react';
import { computePriceCalc } from '@/lib/priceCalc';
import { IClose, INext, IUp } from './icons';
import { BY_APP, BY_REGISTER, IS_BY } from '@/lib/by';

// Единое окно макета A7 Ready (dialog#modal → #panel): вход, регистрация, меню, видео склада.
// Открывается событием a7:modal из любого компонента — как popup() в source/service.js.
export type A7ModalKind = 'login' | 'register' | 'menu' | 'video' | 'example' | 'review';
export const openA7Modal = (kind: A7ModalKind, place?: string, text?: string) =>
  window.dispatchEvent(new CustomEvent('a7:modal', { detail: { kind, place, text } }));

const APP = IS_BY ? BY_APP : 'https://app.taopost.ru/?src=site';
const REGISTER = IS_BY ? BY_REGISTER : 'https://app.taopost.ru/auth?mode=register&src=site';

// Меню телефона: группы макета, ссылки — на действующие страницы сайта.
const MENU: [string, [string, string][]][] = IS_BY ? [
  ['Покупки', [['/kak-zakazat', 'Как заказать'], ['/#calculator', 'Рассчитать до Минска'], ['/tarify', 'Тарифы']]],
  ['Магазины', [['/taobao', 'Taobao'], ['/pinduoduo', 'Pinduoduo'], ['/1688', '1688'], ['/poizon', 'Poizon']]],
  ['TaoPost', [['/blog', 'Статьи'], ['/voprosy', 'Частые вопросы'], ['/kontakty', 'Контакты'], ['/dokumenty', 'Документы']]],
] : [
  ['Покупки', [['/kak-zakazat-iz-kitaya', 'Первая покупка'], ['/#calculator', 'Рассчитать доставку'], ['/vykup-tovarov', 'Выкуп по ссылке'], ['/tarify', 'Тарифы']]],
  ['Магазины', [['/poizon', 'Подборка Poizon'], ['/taobao', 'Маркетплейсы'], ['/blog', 'Блог и инструкции']]],
  ['TaoPost', [['/faq', 'Помощь'], ['/kontakty', 'Контакты'], ['/o-kompanii', 'О компании'], ['/garantii', 'Гарантии'], ['/business', 'Для бизнеса']]],
];

export default function A7Modal() {
  const pathname = usePathname();
  const localCalculator = pathname.startsWith('/kak-zakazat-iz-kitaya/') && hasCityCalculator(pathname.split('/')[2]);
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<{ kind: A7ModalKind; place?: string; text?: string } | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<{ kind: A7ModalKind; place?: string; text?: string }>).detail;
      setState(d);
      const dlg = ref.current;
      if (dlg && !dlg.open) dlg.showModal();
      if (dlg) dlg.scrollTop = 0;
    };
    window.addEventListener('a7:modal', onOpen);
    return () => window.removeEventListener('a7:modal', onOpen);
  }, []);

  const close = () => ref.current?.close();
  const place = state?.place ?? 'header';

  return (
    <dialog
      id="modal"
      ref={ref}
      onClose={() => { setState(null); document.dispatchEvent(new Event('a7:modal-closed')); }}
      onClick={(e) => { if (e.target === ref.current) close(); if ((e.target as HTMLElement).closest?.('#panel a[href^="/"], #panel .menu7 a[href="#calculator"]')) close(); }}
    >
      <button className="icon closer" aria-label="Закрыть" id="closer" type="button" onClick={close}><IClose /></button>
      <div id="panel">
        {state?.kind === 'login' && (
          <>
            <span className="object o-key" aria-hidden="true" />
            <h3>Личный кабинет</h3>
            <p>В кабинете можно добавить трек-номер, проверить статус посылки или оформить отправку.</p>
            <small>Вход и регистрация откроются в приложении TaoPost.</small>
            <a className="btn" target="_blank" rel="noopener noreferrer" href={APP} data-ym-goal="cabinet_click" data-ym-params={JSON.stringify({ place })}>
              Ко входу <IUp />
            </a>
            <button className="btn line" type="button" onClick={() => setState({ kind: 'register', place })}>Получить адрес склада</button>
          </>
        )}
        {state?.kind === 'register' && (
          <>
            <span className="object o-pin" aria-hidden="true" />
            <h3>Ваш адрес в Китае</h3>
            <p>После регистрации скопируйте адрес склада и свой код клиента. Укажите их при заказе на китайской площадке.</p>
            <small>Вход и регистрация откроются в приложении TaoPost.</small>
            <a className="btn" target="_blank" rel="noopener noreferrer" href={REGISTER} data-ym-goal="cabinet_click" data-ym-params={JSON.stringify({ place: `${place}_register` })}>
              К регистрации <IUp />
            </a>
            <button className="btn line" type="button" onClick={() => setState({ kind: 'login', place })}>У меня есть аккаунт</button>
          </>
        )}
        {state?.kind === 'menu' && (
          <div className="menu7">
            <h3>Меню</h3>
            <a className="follow7" href={APP} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"header_mobile"}'>
              <span className="object o-truck" />Отследить посылку<INext />
            </a>
            {MENU.map(([name, links]) => (
              <Fragment key={name}>
                <h4>{name}</h4>
                {links.map(([href, t]) => <a key={href} href={localCalculator && href === '/#calculator' ? '#calculator' : href}>{t}<INext /></a>)}
              </Fragment>
            ))}
            <h4>Связаться</h4>
            <a href="https://t.me/Taopostchat_official" target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"header_mobile"}'>
              Написать в Telegram<INext />
            </a>
          </div>
        )}
        {state?.kind === 'video' && <WarehouseMovie />}
        {state?.kind === 'example' && <Example onGo={close} />}
        {state?.kind === 'review' && <Review text={state.text ?? ''} onBack={close} />}
      </div>
    </dialog>
  );
}

function WarehouseMovie() {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState<'wait' | 'ok' | 'fail'>('wait');
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.play().catch(() => setReady(v.readyState >= 2 ? 'ok' : 'fail'));
    return () => v.pause();
  }, []);
  return (
    <>
      <h3>На конвейере</h3>
      <p>На складе TaoPost посылки по одной проходят через сканер.</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/a7/image-9c9691d32ad0.jpg" alt="Посылка на линии сканирования" className="poster" hidden={ready === 'ok'} />
      <video
        ref={video}
        aria-label="Посылки на конвейере TaoPost"
        muted playsInline controls preload="none"
        poster="/a7/image-9c9691d32ad0.jpg"
        src="/a7/warehouse-bf0cfc00d7e8.mp4"
        hidden={ready !== 'ok'}
        onLoadedData={() => setReady('ok')}
        onError={() => setReady('fail')}
      >
        Посылка проходит по конвейеру через сканер.
      </video>
      <a className="saveMovie" href="/a7/warehouse-bf0cfc00d7e8.mp4" download="TaoPost-warehouse.mp4">Скачать видео · MP4</a>
    </>
  );
}

// Пример «Кроссовки за 700 ¥» (examplePopup5 в макете): числа — тем же computePriceCalc, что и калькулятор.
const money = (n: number) => `${n.toLocaleString('ru-RU')} ₽`;
function Example({ onGo }: { onGo: () => void }) {
  const res = computePriceCalc({ buyout: true, lines: [{ priceCny: 700, weightKg: 1.2, qty: 1 }], rate: 13.5, lastMileRub: 0 });
  const q = res.quote!, d = res.delivery!;
  return (
    <div className="ex5">
      <span className="object o-shoe" aria-hidden="true" />
      <small>Пример расчёта</small>
      <h3>Кроссовки за 700 ¥</h3>
      <p>Для сравнения берём один условный курс 13,5 ₽ за юань. Ваша цена зависит от курса при оплате.</p>
      <div className="exRows">
        <div>Пара кроссовок <b>{money(q.goodsRub)}</b></div>
        <div>Авто до Москвы <b>{money(d.costRub)}</b></div>
        <small>Вес с коробкой 1,2 кг. К оплате {String(d.billableWeight).replace('.', ',')} кг × {d.rateRub} ₽.</small>
        <div>Если купить самому <b>{money(q.goodsRub + d.costRub)}</b></div>
        <div>Комиссия за выкуп <b>+ {money(q.commissionRub)}</b></div>
        <div>С выкупом TaoPost <b>{money(res.totalRub)}</b></div>
      </div>
      <small>Без доставки по Китаю, СДЭК и дополнительных услуг.</small>
      <a className="btn" href="#calculator" onClick={onGo}>Рассчитать свой заказ <INext /></a>
    </div>
  );
}

// «Список готов к копированию» — проверенный список покупок со страницы выкупа (form#draft в макете).
function Review({ text, onBack }: { text: string; onBack: () => void }) {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState(false);
  return (
    <>
      <h3>Список готов к копированию</h3>
      <pre id="review">{text}</pre>
      <small>Цену и наличие подтвердит специалист. Скопируйте список, затем оформите заявку в приложении и добавьте фото каждого товара.</small>
      <button className="btn line" type="button" id="quickCopy5" onClick={async () => {
        try { await navigator.clipboard.writeText(text); setStatus('Скопировано. Теперь откройте приложение.'); setCopied(true); }
        catch { setStatus('Выделили список. Выберите «Скопировать».'); setFallback(true); }
      }}>{copied ? 'Список скопирован ✓' : 'Скопировать список'}</button>
      <small id="status5" role="status">{status}{fallback && <textarea readOnly aria-label="Список для копирования" value={text} ref={(el) => { el?.focus(); el?.select(); }} />}</small>
      <button className="btn line" type="button" id="edit" onClick={onBack}>Вернуться к списку</button>
      <a className="btn" target="_blank" rel="noopener noreferrer" href="https://app.taopost.ru/services/buyout?src=site" data-ym-goal="order_open" data-ym-params='{"place":"vykup_list"}'>Оформить в приложении <IUp /></a>
    </>
  );
}
