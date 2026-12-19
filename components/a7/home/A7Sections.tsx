'use client';
/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready: обычные ссылки, как в макете и прежней шапке сайта */
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ORDER_EVENT, type OrderPick, type Showcase, type ShowcaseCard } from '@/lib/showcase';
import { PRODUCTS } from '@/lib/products';
import { ymReachGoal } from '@/lib/metrika';
import { IBack, IHeart, INext, IPlay, IUp } from '../icons';
import { openA7Modal } from '../A7Modal';
import { useFlow, useOtherFlow } from './HomeFlow';

const REGISTER = 'https://app.taopost.ru/auth?mode=register&src=site';
const openOrder = (e: React.MouseEvent) => { e.preventDefault(); window.dispatchEvent(new CustomEvent(ORDER_EVENT)); };

// ── Полоса маркетплейсов (.afterHero) ──
export function A7Markets() {
  const shops: [string, string, string][] = [
    ['/poizon', '/a7/image-f638f12c4ba5.png', 'Poizon'],
    ['/taobao', '/a7/brand-fb852153f3f8.svg', 'Taobao'],
    ['/1688', '/a7/image-a5712b2ec6de.png', '1688'],
    ['/pinduoduo', '/a7/image-9f6835c7e221.jpg', 'Pinduoduo'],
    ['/tmall', '/a7/image-c417cc92a4f1.jpg', 'Tmall'],
  ];
  return (
    <div className="afterHero" id="marketplaces">
      <div className="wrap flex spread markets">
        <span>Маркетплейсы</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {shops.map(([href, img, name]) => <a key={href} href={href}><img src={img} alt="" />{name}</a>)}
      </div>
    </div>
  );
}

// ── Как заказать (#how): два сценария ──
const STEPS = {
  self: [['Получите адрес', 'Зарегистрируйтесь в TaoPost. В кабинете появятся адрес склада и ваш код клиента.'], ['Оформите покупку', 'На маркетплейсе укажите адрес склада. После отправки добавьте трек-номер в кабинет.'], ['Выберите доставку', 'Когда посылки поступят на склад, объедините их при необходимости и оформите отправку в Россию.']],
  help: [['Скопируйте ссылку', 'Выберите товар и сохраните фото с нужным вариантом и ценой.'], ['Заполните заявку', 'Укажите количество, цвет и размер. Минимальная сумма покупки с одной площадки — 300 ¥.'], ['Проверьте счёт', 'После согласования оплатите выкуп. Когда товары поступят на склад, выберите доставку.']],
};
export function A7How() {
  const { flow, setFlow } = useFlow();
  const hideSelf = useOtherFlow('self'), hideHelp = useOtherFlow('help');
  return (
    <section className="cream" id="how">
      <div className="wrap block halves">
        <div>
          <h2>Как заказать <br />из Китая</h2>
          <div className="switch" aria-label="Способ покупки">
            <button type="button" aria-pressed={flow === 'self'} onClick={() => setFlow('self')}>Куплю сам</button>
            <button type="button" aria-pressed={flow === 'help'} onClick={() => setFlow('help')}>Нужен выкуп</button>
          </div>
          <p id="flowNote">{flow === 'self'
            ? 'Оплатите товар в магазине и укажите адрес нашего склада в Китае. Мы примем заказ и доставим его в Россию.'
            : 'Пришлите ссылку и оплатите счёт в рублях. Заявка на выкуп — от 300 ¥ с одной площадки. Базовая комиссия — 10%, минимум 500 ₽. От 15 000 ₽ ставка снижается.'}</p>
          <div className="flowActions">
            <a className="btn" href={REGISTER} hidden={hideSelf} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"how"}'>Получить адрес склада <IUp /></a>
            <a className="btn" hidden={hideHelp} href={REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="order_open" data-ym-params='{"place":"how"}' onClick={openOrder}>Перейти к выкупу <INext /></a>
            <a id="flowLink" className="textlink" href="#calculator">{flow === 'self' ? 'Рассчитать доставку ' : 'Рассчитать с выкупом '}<INext /></a>
          </div>
        </div>
        <div className="steps7">
          <ol id="steps" aria-live="polite" data-mode={flow}>
            {STEPS[flow].map(([t, d]) => <li key={t}><div><b>{t}</b><p>{d}</p></div></li>)}
          </ol>
          <a className="jump7" href="/kak-zakazat-iz-kitaya">Первая покупка · выбрать площадку <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}

// ── Видео со склада и пример расчёта (.glance5) ──
export function A7Glance() {
  return (
    <div className="wrap glance5">
      <button id="video5" type="button" onClick={() => openA7Modal('video')}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <span className="film5"><img id="line5" alt="" src="/a7/image-84f7583df30a.webp" /><span aria-hidden="true">▶</span></span>
        <span><b>Как принимаем покупки</b><small>Видео со склада · 12 секунд</small></span>
      </button>
      <a href="#example" id="example5" onClick={(e) => { e.preventDefault(); openA7Modal('example'); }}>
        <span aria-hidden="true" className="object o-shoe" />
        <span><b>Сколько стоят кроссовки с доставкой?</b><small>Пример расчёта с выкупом и без</small></span>
        <INext />
      </a>
    </div>
  );
}

// ── Путь посылки на складе (#warehouse6) ──
const PHOTOS = [
  { src: '/a7/image-bfb02208f97d.webp', alt: 'Сортировка посылок', label: 'Сортировка по заказам', stage: 'Приёмка', caption: 'По трек-номеру и личному коду находим ваш заказ. До отправки в Россию вы сможете проверить товар по фото со склада. До 5 фото бесплатно.' },
  { src: '/a7/image-84f7583df30a.webp', alt: 'Контроль посылок на конвейере', label: 'Контроль веса на конвейере', stage: 'Взвешивание', caption: 'Сканируем трек-номер и взвешиваем посылку. После приёмки проверьте статус в кабинете и выберите покупки, которые хотите отправить вместе.' },
  { src: '/a7/image-4b1324973ed4.webp', alt: 'Линия обработки посылок перед загрузкой', label: 'Подготовка к отправке', stage: 'Отправка', caption: 'Покупки из разных магазинов бесплатно объединяем в одну посылку. Упаковываем заказ и готовим его к отправке в Россию.' },
];
export function A7Warehouse() {
  const [photo, setPhoto] = useState(0);
  const hideSelf = useOtherFlow('self'), hideHelp = useOtherFlow('help');
  const num = `0${photo + 1} / 03`;
  return (
    <section className="warehouse forest" id="warehouse6">
      <div className="wrap halves block">
        <div>
          <div className="eyebrow">Китай &nbsp; / &nbsp; Склад TaoPost</div>
          <h2>Путь посылки <br />на складе</h2>
          <div className="stages" role="group" aria-label="Этапы обработки">
            {PHOTOS.map((p, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <button key={p.stage} type="button" data-stage={i} aria-pressed={i === photo} onClick={() => setPhoto(i)}><img src={p.src} alt="" />{p.stage}</button>
            ))}
          </div>
          <p id="photoCaption" aria-live="polite">{PHOTOS[photo].caption}</p>
          <a className="onStock" href="/vozvrat">Что делать, если на фото брак? →</a>
          <div className="flex">
            <button type="button" aria-label="Предыдущее фото" className="icon line" onClick={() => setPhoto((photo + 2) % 3)}><IBack /></button>
            <span id="photono">{num}</span>
            <button type="button" aria-label="Следующее фото" className="icon line" onClick={() => setPhoto((photo + 1) % 3)}><INext /></button>
          </div>
          <div className="flowActions">
            <a className="btn" hidden={hideSelf} href={REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"warehouse"}'>Получить адрес склада <IUp /></a>
            <a className="btn" hidden={hideHelp} href={REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="order_open" data-ym-params='{"place":"warehouse"}' onClick={openOrder}>Перейти к выкупу <INext /></a>
          </div>
        </div>
        <div className="photobox">
          <button className="watch" id="watch" type="button" onClick={() => openA7Modal('video')}><IPlay />Видео со склада · 12 с</button>
          <div className="stageCaption"><span id="stageNum">{num}</span><strong id="stageLabel">{PHOTOS[photo].label}</strong></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {PHOTOS.map((p, i) => <img key={p.src} src={p.src} alt={p.alt} hidden={i !== photo} />)}
        </div>
      </div>
    </section>
  );
}

// ── Гарантия и вопрос по посылке (.promise) ──
export function A7Promise() {
  return (
    <div className="wrap promise" id="who">
      <div><strong>Гарантия сохранности</strong><p>Защиту от потери и повреждения можно добавить за отдельную плату при оформлении отправки.</p><a href="/garantii">Условия и стоимость <IUp /></a></div>
      <div><strong>Вопрос по посылке?</strong><p>Статус отправки можно проверить в кабинете. За помощью с заказом обратитесь в чат.</p>
        <a href="https://t.me/Taopostchat_official" target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"promise"}'>Чат TaoPost <IUp /></a></div>
    </div>
  );
}

// ── Кабинет (#account) ──
export function A7Account() {
  return (
    <section id="account" className="wrap halves block account">
      <div>
        <h2>Ваши покупки <br />в одном кабинете</h2>
        <p>Добавьте трек-номер продавца и следите за посылкой. После приёмки можно объединить покупки из разных магазинов и оплатить доставку одной посылки.</p>
        <div className="flex compact">
          <button type="button" className="btn" onClick={() => openA7Modal('login', 'account')}>Открыть кабинет <IUp /></button>
          <a href="/prilozhenie" className="textlink">Приложение <IUp /></a>
        </div>
      </div>
      <div className="apps">
        <div className="parcel">
          <div className="flex spread"><b>Как выглядит статус</b><span>Пример</span></div>
          <div className="shipment"><div>Трек-номер добавлен</div><div><strong>Принято на складе</strong><span id="demoWeight" /></div><div>Отправка в Россию</div></div>
          <a className="textlink" href="https://app.taopost.ru/?src=site" target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"account_track"}'>Проверить свою посылку <IUp /></a>
        </div>
        <div className="accountlinks">
          <a href="https://apps.apple.com/app/id6797526987" target="_blank" rel="noopener noreferrer" data-ym-goal="app_store_click" data-ym-params='{"place":"account"}'><strong>iPhone</strong><span>В App Store <IUp /></span></a>
          <a href="https://app.taopost.ru/android?src=site" target="_blank" rel="noopener noreferrer" data-ym-goal="android_click" data-ym-params='{"place":"account"}'><strong>Android</strong><span>Как установить <IUp /></span></a>
          <a href="https://app.taopost.ru/?src=site" target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"account"}'><strong>В браузере</strong><span>Открыть кабинет <IUp /></span></a>
        </div>
      </div>
    </section>
  );
}

// ── Витрина Poizon (.picks): реальные товары магазина приложения, без данных — прежнее сравнение цен ──
const rub = (n: number) => `${Math.round(n).toLocaleString('ru-RU')} ₽`;
type Card = { key: string; href: string; img: string; name: string; type: string; external: boolean; pick?: OrderPick };
function cardsFromShowcase(data: Showcase, groupKey: string): Card[] {
  const group = data.groups.find((g) => g.key === groupKey) ?? data.groups[0];
  return group.items.slice(0, 4).map((c: ShowcaseCard) => {
    const price = `${c.exact ? '' : 'от '}${rub(c.fromRub)}`;
    const name = `${c.brand} ${c.title}`;
    return {
      key: c.slug, img: c.image, name, type: price, external: data.open,
      href: data.open ? `https://app.taopost.ru/shop/item/${encodeURIComponent(c.slug)}?src=site` : '#',
      pick: { name, price, lead: `${name} — ${price} (Poizon, ${c.slug})` },
    };
  });
}
// Резерв без данных магазина: фильтры макета (Все, Обувь, Одежда, Аксессуары) по категориям примеров сайта.
const FALLBACK_KIND: Record<string, string> = { 'Кроссовки': 'shoes', 'Одежда': 'wear', 'Электроника': 'bag' };
const FALLBACK_TABS: [string, string][] = [['all', 'Все'], ['shoes', 'Обувь'], ['wear', 'Одежда'], ['bag', 'Аксессуары']];
const fallbackCards = (tab: string): Card[] => PRODUCTS.filter((p) => tab === 'all' || FALLBACK_KIND[p.category] === tab).slice(0, 4).map((p) => ({
  key: p.name, href: '/poizon', img: p.img, name: p.name, type: p.category, external: false,
}));
// «Избранное» — как в макете: отметка хранится в этом браузере (ключ tp.catalog.favorites).
const FAV_KEY = 'tp.catalog.favorites';
export function A7Picks({ data }: { data: Showcase | null }) {
  const [tab, setTab] = useState(data?.groups[0]?.key ?? 'all');
  const [fav, setFav] = useState<string[]>([]);
  useEffect(() => { try { setFav(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')); } catch { /* пусто */ } }, []);
  const toggle = (k: string) => setFav((prev) => {
    const next = prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k];
    try { localStorage.setItem(FAV_KEY, JSON.stringify(next)); } catch { /* приватный режим */ }
    return next;
  });
  const cards = data ? cardsFromShowcase(data, tab) : fallbackCards(tab);
  const tabs: [string, string][] = data ? data.groups.map((g) => [g.key, g.label]) : FALLBACK_TABS;
  return (
    <section className="wrap block picks" id="prices">
      <div className="cap"><h2>Витрина Poizon</h2>
        <a href={data?.open ? 'https://app.taopost.ru/shop?src=site' : '/poizon'} {...(data?.open ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>Все модели <INext /></a></div>
      {tabs.length > 1 && (
        <div className="feedOpt"><div className="chips" id="browse">
          {tabs.map(([k, label]) => <button key={k} type="button" data-browse={k} aria-pressed={k === tab} onClick={() => setTab(k)}>{label}</button>)}
        </div></div>
      )}
      <div className="grid" id="featured">
        {cards.map((c) => (
          <article className="product" key={c.key}>
            <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              onClick={(e) => {
                if (data) ymReachGoal('showcase_item_click', { category: tab, item: c.key });
                if (c.pick && !c.external) { e.preventDefault(); window.dispatchEvent(new CustomEvent<OrderPick>(ORDER_EVENT, { detail: c.pick })); }
              }}>
              <div className="tile"><Image src={c.img} alt="" width={500} height={500} sizes="(max-width: 760px) 45vw, 300px" unoptimized={!c.img.startsWith('https://cdn.poizon.com/') && c.img.startsWith('http')} /></div>
              <b>{c.name}</b><span>{c.type}</span>
            </a>
            <button type="button" className="icon" data-like={c.key} aria-pressed={fav.includes(c.key)} aria-label={`В избранное — ${c.name}`} onClick={() => toggle(c.key)}><IHeart /></button>
          </article>
        ))}
      </div>
      <small>{data ? 'Цена зависит от размера и меняется вместе с ценой на Poizon.' : 'Примеры моделей. Цены и доступные размеры уточняйте в Poizon.'}</small>
    </section>
  );
}

// ── Гиды для первой покупки ──
export function A7Guides() {
  const guides: [string, string, string][] = [
    ['/blog/kak-zakazat-s-taobao-v-rossiyu', 'o-book', 'Как заказать с Taobao'],
    ['/blog/kak-vybrat-razmer-na-poizon', 'o-shoe', 'Как выбрать размер на Poizon'],
    ['/blog/kak-schitaetsya-ves-posylki', 'o-scale', 'Как считают вес посылки'],
  ];
  return (
    <section className="wrap block guides">
      <div className="cap"><h2>Гиды для первой покупки</h2><a href="/blog">Все инструкции <IUp /></a></div>
      <div className="guidesgrid">
        {guides.map(([href, icon, t]) => <a key={href} href={href}><span className={`object ${icon}`} aria-hidden="true" /><span>{t}</span><IUp /></a>)}
      </div>
    </section>
  );
}

// ── Частые вопросы ──
const FAQ7: [string, string][] = [
  ['Можно ли заказать одну вещь?', 'Да, доставить можно даже одну вещь. Для выкупа по ссылке минимальная сумма заявки — 300 ¥. При самостоятельной покупке вы оплачиваете товар продавцу напрямую.'],
  ['Где найти адрес склада?', 'После регистрации откройте личный кабинет TaoPost. Скопируйте адрес и свой код клиента в данные доставки на маркетплейсе.'],
  ['Сколько стоит услуга выкупа?', 'Базовая комиссия — 10% от стоимости товара, минимум 500 ₽. От 15 000 ₽ применяется 7%, от 35 000 ₽ — 5%. У оптовых заказов отдельные условия.'],
  ['Можно объединить несколько покупок?', 'Да. Добавьте трек-номера в личный кабинет. После поступления покупок на склад выберите посылки для совместной отправки.'],
  ['Когда я получу заказ?', 'Доставка из Китая считается с момента отправления со склада. До этого продавец должен доставить покупку на склад, а после прибытия в Москву нужно учесть путь до вашего города.'],
];
export function A7Faq() {
  return (
    <section className="wrap halves block faq" id="faq">
      <div className="faqHead">
        <h2>Частые вопросы</h2>
        <p>Нужна помощь с первым заказом?</p>
        <a href="https://t.me/Taopostchat_official" target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"faq"}'>Чат TaoPost <IUp /></a>
      </div>
      <div>
        {FAQ7.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
        <a className="textlink" href="/faq" data-ym-goal="faq_open_full" data-ym-params='{"place":"home_teaser"}'>Больше ответов <IUp /></a>
      </div>
    </section>
  );
}

// ── Для бизнеса и финальное действие ──
export function A7Business() {
  return (
    <section className="wrap business flex spread" id="business">
      <span className="object o-pallet" aria-hidden="true" />
      <div><h3>Покупаете для бизнеса?</h3><p>Оптовый выкуп с 1688 и доставка партий из Китая.</p></div>
      <a className="btn line" href="/business">Услуги для бизнеса <IUp /></a>
    </section>
  );
}
export function A7End() {
  const hideSelf = useOtherFlow('self'), hideHelp = useOtherFlow('help');
  return (
    <section className="forest">
      <div className="wrap end flex spread">
        <span className="object o-box" aria-hidden="true" />
        <div hidden={hideSelf}><h2>Начните с адреса в&nbsp;Китае</h2><p>Зарегистрируйтесь в TaoPost и укажите свой адрес склада при покупке.</p></div>
        <div hidden={hideHelp}><h2>Уже выбрали товар?</h2><p>Пришлите ссылку, чтобы оформить выкуп в рублях.</p></div>
        <a className="btn white" hidden={hideSelf} href={REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"home_end"}'>Получить адрес склада <INext /></a>
        <a className="btn white" hidden={hideHelp} href={REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="order_open" data-ym-params='{"place":"home_end"}' onClick={openOrder}>Перейти к выкупу <INext /></a>
      </div>
    </section>
  );
}
