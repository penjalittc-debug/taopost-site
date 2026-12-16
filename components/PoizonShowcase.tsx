'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Send, ShoppingBag } from 'lucide-react';
import { ymReachGoal } from '@/lib/metrika';
import { ORDER_EVENT, type OrderPick, type Showcase, type ShowcaseCard } from '@/lib/showcase';
import s from './PoizonShowcase.module.css';

const SHOP = 'https://app.taopost.ru/shop';
const rub = (n: number) => `${Math.round(n).toLocaleString('ru-RU')} ₽`;
// Площадка сама сжимает фото под нужную ширину.
const thumb = (url: string) =>
  /\.(poizon|dewu)\.com\//.test(url) ? `${url.split('?')[0]}?x-oss-process=image/resize,w_500` : url;

function Pic({ card }: { card: ShowcaseCard }) {
  // Через наш сервер → не успел скачать у Poizon, берём напрямую → значок вместо фото.
  const [step, setStep] = useState(0);
  const direct = step > 0 || !card.image.startsWith('https://cdn.poizon.com/');
  return (
    <span className={s.pic}>
      {step > 1
        ? <ShoppingBag size={32} aria-hidden="true" />
        : <Image key={step} src={thumb(card.image)} alt={`${card.brand} ${card.title}`} width={500} height={500} sizes="(max-width: 720px) 45vw, (max-width: 1024px) 30vw, 330px" unoptimized={direct} onError={() => setStep(direct ? 2 : 1)} />}
    </span>
  );
}

/** Товары Poizon из магазина TaoPost (данные — lib/showcase.ts). */
export default function PoizonShowcase({ data }: { data: Showcase }) {
  const [tab, setTab] = useState(data.groups[0].key);
  const group = data.groups.find((g) => g.key === tab) ?? data.groups[0];

  const order = (e: React.MouseEvent, c: ShowcaseCard) => {
    ymReachGoal('showcase_item_click', { category: group.key, item: c.slug });
    if (data.open) return;
    e.preventDefault();
    const price = `${c.exact ? '' : 'от '}${rub(c.fromRub)}`;
    const name = `${c.brand} ${c.title}`;
    window.dispatchEvent(new CustomEvent<OrderPick>(ORDER_EVENT, { detail: { name, price, lead: `${name} — ${price} (Poizon, ${c.slug})` } }));
  };

  return (
    <section id="prices" className="tp-section tp-section--muted">
      <div className="tp-mesh tp-mesh--green tp-mesh--tl" />
      <div className="tp-mesh tp-mesh--coral tp-mesh--br" />

      <div className="tp-container">
        <div className="tp-section__head">
          <span className="tp-eyebrow tp-eyebrow--coral">
            <span className="tp-eyebrow__dot" />
            Каталог Poizon
          </span>
          <h2 className="tp-h2">
            Вещи с Poizon —<br />
            <span className="tp-gradient-text">сразу с ценой в рублях</span>
          </h2>
          <p className="tp-lede">
            В цене уже выкуп и доставка до Москвы. Дальше по России — СДЭК, оплата при получении.
          </p>
        </div>

        <div className={s.tabs} role="group" aria-label="Категория">
          {data.groups.map((g) => (
            <button key={g.key} type="button" aria-pressed={g.key === group.key} className={s.tab} onClick={() => setTab(g.key)}>
              {g.label}
            </button>
          ))}
        </div>

        <div className={s.grid}>
          {group.items.map((c) => (
            <a
              key={c.slug}
              href={data.open ? `${SHOP}/item/${encodeURIComponent(c.slug)}?src=site` : '#zayavka'}
              className={s.card}
              onClick={(e) => order(e, c)}
            >
              <Pic card={c} />
              <span className={s.brand}>{c.brand}</span>
              <span className={s.title}>{c.title}</span>
              <span className={s.price}>{!c.exact && <small>от </small>}{rub(c.fromRub)}</span>
              <span className={s.go}>Заказать <ArrowRight size={16} strokeWidth={2.5} /></span>
            </a>
          ))}
        </div>

        <p className={s.note}>Цена зависит от размера и меняется вместе с ценой на Poizon.</p>

        <div className={s.cta}>
          {data.open && <a href={`${SHOP}?src=site`} className="tp-btn tp-btn--primary">Весь каталог <ArrowRight size={18} strokeWidth={2.5} /></a>}
          <p>Не нашли нужную вещь? Пришлите ссылку или фото</p>
          <a
            href="https://t.me/Taopostchat_official"
            target="_blank"
            rel="noopener noreferrer"
            className="tp-btn tp-btn--ghost"
            data-ym-goal="telegram_click"
            data-ym-params='{"place":"poizon_showcase"}'
          >
            <Send size={18} strokeWidth={2.5} />
            Узнать стоимость
          </a>
        </div>
      </div>
    </section>
  );
}
