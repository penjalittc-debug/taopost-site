'use client';
import Image from 'next/image';
import { RETAIL_BASE_RUB } from '@/lib/retailTariff';
import { CARGO_DAYS_MAX, CARGO_DAYS_MIN, MIN_BUYOUT_CNY } from '@/lib/priceCalc';
import { ORDER_EVENT } from '@/lib/showcase';
import { IBox, INext, IReplay, IUp } from '../icons';
import { useSeason } from '../A7Season';

const REGISTER = 'https://app.taopost.ru/auth?mode=register&src=site';

// Первый экран A7 Ready (#screen-home → .heroField.a5). Тексты утверждены владельцем 19.12.2026.
// Цена, сроки и минимальный выкуп — из настроек проекта. «Выкуп по ссылке» открывает действующее окно заказа.
export default function A7Hero() {
  const { winter } = useSeason();
  return (
    <div className="heroField a5">
      <section className="heroBG">
        <div className="wrap hero halves">
          <div className="copy">
            <div className="solo"><IBox />Доставка от одной вещи</div>
            <h1>Покупки в Китае <br />с доставкой <br /><em>в Россию</em></h1>
            <p className="intro">Покупайте на Taobao, 1688 и Poizon. Бесплатно сделаем до 5 фото и объединим покупки в одну посылку.</p>
            <a className="priceTag offer5" href="#calculator" data-ym-goal="scroll_to_calculator" data-ym-params='{"place":"hero"}'>
              <span aria-hidden="true" className="object o-truck" />
              <span><b>{RETAIL_BASE_RUB} ₽ до 1 кг</b><span>Авто до Москвы · {CARGO_DAYS_MIN}–{CARGO_DAYS_MAX} дней</span></span>
              <strong>Рассчитать <INext /></strong>
            </a>
            <div className="mainbuttons choices6">
              <a className="btn" href={REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"hero_address"}'>
                <span>Получить адрес склада<small>Покупаю сам<i> · </i><br />Адрес и код после регистрации</small></span><IUp />
              </a>
              <a
                className="btn"
                href={REGISTER}
                target="_blank"
                rel="noopener noreferrer"
                data-ym-goal="order_open"
                data-ym-params='{"place":"hero"}'
                onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent(ORDER_EVENT)); }}
              >
                <span>Выкуп по ссылке за рубли<small>От {MIN_BUYOUT_CNY} ¥ с одной площадки<i> · </i><br />Комиссия от 500 ₽</small></span><INext />
              </a>
            </div>
            <a href="#calculator" className="cityLink" onClick={() => window.dispatchEvent(new Event('a7:calc-city'))}>До вашего города — отдельно по тарифу СДЭК&nbsp;→</a>
          </div>
          <div className="showcase">
            <div className="orbit" aria-hidden="true" />
            {winter ? (
              <div className="dragon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img id="sleigh" src="/a7/toby-winter-05d6c7eb7867.webp" alt="Тоби в праздничных санях TaoPost с тремя оленями" width={1254} height={1254} fetchPriority="high" />
                <canvas id="journey" aria-hidden="true" />
                <button id="flyAgain" type="button" aria-label="Повторить полёт Тоби" title="Повторить полёт Тоби"><IReplay />Повторить</button>
              </div>
            ) : (
              <Image className="dragon" width={1254} height={1254} src="/a7/toby-box-b7275781ba7e.webp" priority
                sizes="(max-width: 760px) 90vw, 50vw" alt="Тоби с кроссовком и наушниками в открытой посылке TaoPost" />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
