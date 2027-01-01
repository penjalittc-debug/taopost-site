'use client';
import Image from 'next/image';
import { CARGO_DAYS_MAX, CARGO_DAYS_MIN } from '@/lib/priceCalc';
import { BY_BASE_RUB, BY_MIN_KG, BY_REGISTER, MINSK_DAYS_TEXT, TELEGRAM } from '@/lib/by';
import { useSeason } from '../a7/A7Season';
import { IBox, INext, IReplay, ISend, IUp } from '../a7/icons';

// Первый экран taopost.by — вёрстка A7Hero, цена и тексты для Минска.
export default function ByHero({ byn }: { byn: string }) {
  const { winter } = useSeason();
  return (
    <div className="heroField a5">
      <section className="heroBG">
        <div className="wrap hero halves">
          <div className="copy">
            <div className="solo"><IBox />Одна цена до Минска</div>
            <h1>Доставка <br />из Китая <br /><em>в Беларусь</em></h1>
            <p className="intro">Покупайте на Taobao, Pinduoduo, 1688 и Poizon. Соберём покупки из разных магазинов в одну посылку и привезём в Минск через Москву.</p>
            <a className="priceTag offer5" href="#calculator" data-ym-goal="scroll_to_calculator" data-ym-params='{"place":"by_hero"}'>
              <span aria-hidden="true" className="object o-truck" />
              <span><b>{BY_BASE_RUB} ₽/кг</b><span>{byn ? `${byn} · ` : ''}от {BY_MIN_KG} кг</span></span>
              <strong>Рассчитать <INext /></strong>
            </a>
            <div className="mainbuttons choices6">
              <a className="btn" href={BY_REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"by_hero"}'>
                <span>Получить адрес склада<small>Регистрация по номеру +375</small></span><IUp />
              </a>
              <a className="btn" href={TELEGRAM} target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"by_hero"}'>
                <span>Задать вопрос<small>Чат в Telegram</small></span><ISend />
              </a>
            </div>
            <a href="/tarify" className="cityLink">{CARGO_DAYS_MIN}–{CARGO_DAYS_MAX} дней до Москвы и {MINSK_DAYS_TEXT} до Минска&nbsp;→</a>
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
