'use client';
/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready: обычные ссылки, как в макете и прежней шапке сайта */
import { useState } from 'react';
import { AIR_DAYS_TEXT, AIR_EXPRESS_DAYS_TEXT, AIR_EXPRESS_FROM_RUB, AIR_EXPRESS_RATES_TEXT, AIR_FROM_RUB, AIR_STANDARD_ONLY_TEXT, RETAIL_BASE_RUB, RETAIL_TIERS } from '@/lib/retailTariff';
import { CARGO_DAYS_MAX, CARGO_DAYS_MIN } from '@/lib/priceCalc';
import { IBack, INext, IUp } from '../icons';

const cash = (n: number) => n.toLocaleString('ru-RU');
// Экран «Доставка из Китая» A7 Ready (#delivery) для /tarify. Ставки и сроки — из настроек проекта.
const METHODS: [string, string, string][] = [
  ['truck', 'Авто', `Для покупок от одной вещи. Минимальная оплата за посылку — ${RETAIL_BASE_RUB} ₽.`],
  ['plane', 'Авиа 10 дней', `${cash(AIR_FROM_RUB)} ₽/кг, минимум 1 кг: ${AIR_STANDARD_ONLY_TEXT}. Ориентир до Москвы — ${AIR_DAYS_TEXT} после отправки из Китая.`],
  ['jet', 'Авиа 1–3 дня', `Минимум 1 кг: ${AIR_EXPRESS_RATES_TEXT}. Косметику, парфюм, электронику и дорогие бренды считает менеджер. Ориентир до Москвы — ${AIR_EXPRESS_DAYS_TEXT} после отправки из Китая.`],
];

export default function A7Delivery() {
  const [way, setWay] = useState(0);
  const [pic, title, body] = METHODS[way];
  return (
    <main className="wrap sub public" id="screen-delivery">
      <div className="subnav">
        <a href="/" className="crumb"><IBack /> На главную</a>
        <div><a href="/tarify" aria-current="page">Тарифы</a><a href="/kak-zakazat-iz-kitaya">Как заказать</a><a href="/faq">Помощь</a><a href="/business">Для бизнеса</a></div>
      </div>
      <h1 tabIndex={-1}>Тарифы доставки из Китая в Россию</h1>
      <p className="lead">Выберите способ доставки до Москвы. Срок считаем с отправки со склада в Китае.</p>
      <div className="ways" role="group" aria-label="Способ доставки">
        {[
          ['truck', 'Авто', `${CARGO_DAYS_MIN}–${CARGO_DAYS_MAX} дней`, `${RETAIL_BASE_RUB} ₽/кг`],
          ['plane', 'Авиа 10 дней', 'без электроники', `${cash(AIR_FROM_RUB)} ₽/кг`],
          ['jet', 'Авиа 1–3 дня', 'одежда, обувь, текстиль', `${cash(AIR_EXPRESS_FROM_RUB)} ₽/кг`],
        ].map(([o, name, days, price], i) => (
          <button key={name} type="button" data-way={i} aria-pressed={way === i} onClick={() => setWay(i)}>
            <span aria-hidden="true" className={`object o-${o}`} /><span><b>{name}</b><small>{days}</small></span><strong>{price}</strong>
          </button>
        ))}
      </div>
      <div className="pubSplit">
        <div className="pubPanel" id="routePanel" aria-live="polite">
          <span aria-hidden="true" className={`object o-${pic}`} />
          <div className="pubKicker">Китай → Москва</div>
          <h2>{title}</h2>
          <p>{body}</p>
          {way === 0
            ? <a className="btn" href="#calculator">Рассчитать доставку <INext /></a>
            : <a className="btn" href="https://t.me/Taopostchat_official" target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"tarify_air"}'>Уточнить ставку <IUp /></a>}
        </div>
        <div id="conditions">
          <div id="roadTable" hidden={way !== 0}>
            <h2>Стоимость по весу</h2>
            <div className="tier"><span>До {RETAIL_TIERS[1].fromKg} кг</span><b>{RETAIL_TIERS[0].rateRub} ₽/кг</b></div>
            <div className="tier"><span>От {RETAIL_TIERS[1].fromKg} до {RETAIL_TIERS[2].fromKg} кг</span><b>{RETAIL_TIERS[1].rateRub} ₽/кг</b></div>
            <div className="tier"><span>От {RETAIL_TIERS[2].fromKg} кг</span><b>{RETAIL_TIERS[2].rateRub} ₽/кг</b></div>
            <p>Вес с упаковкой округляем вверх до 0,5 кг. Отправка 100 г и 1 кг стоит одинаково — {RETAIL_BASE_RUB} ₽ до Москвы.</p>
          </div>
          <div id="airTable" hidden={way === 0}>
            <h2>Как уточнить ставку</h2>
            <p>Пришлите в чат фото и описание товара, вес и количество. Укажите нужный способ доставки и город получения.</p>
            <p>Менеджер подтвердит возможность отправки и цену. Вес учитывается без округления.</p>
          </div>
        </div>
      </div>
      <div className="pubCards">
        <a className="pubCard" href="/faq"><span aria-hidden="true" className="object o-pin" /><div><strong>Дальше по России</strong><p>Самовывоз в Москве или СДЭК в ваш город.</p></div><INext /></a>
        <a className="pubCard" href="/vykup-tovarov"><span aria-hidden="true" className="object o-bag" /><div><strong>Нужен выкуп?</strong><p>От 300 ¥ с одной площадки.</p></div><INext /></a>
        <a className="pubCard" href="/business"><span aria-hidden="true" className="object o-pallet" /><div><strong>Оптовые партии</strong><p>Условия для бизнеса.</p></div><INext /></a>
      </div>
    </main>
  );
}
