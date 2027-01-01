/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7: обычные ссылки, как на taopost.ru */
import ByCalculator from '@/components/by/ByCalculator';
import { ByPage, RouteRows, TierTable, byMeta } from '@/components/by/blocks';
import { BY_LADDER_TEXT, BY_MIN_KG, TELEGRAM } from '@/lib/by';
import { FEE_LADDER_TEXT, MIN_BUYOUT_CNY } from '@/lib/priceCalc';
import { getBynPer100, getCnyRate } from '@/lib/byRates';
import { IUp } from '@/components/a7/icons';

export const metadata = byMeta('/tarify', `Карго из Китая в Беларусь — цена за кг до Минска | TaoPost`,
  `Карго-доставка из Китая в Минск: ${BY_LADDER_TEXT}. Минимум ${BY_MIN_KG} кг, считаем фактический вес. Калькулятор с пересчётом в BYN.`);

export default async function Page() {
  const [byn, cny] = await Promise.all([getBynPer100(), getCnyRate()]);
  return (
    <ByPage path="/tarify" crumb="Тарифы" title="Карго из Китая в Беларусь: тарифы" lede="Одна цена за весь путь из Китая. Отдельно платить перевозчику из Москвы не нужно.">
      <section className="wrap block byRoute">
        <TierTable bynPer100={byn} />
        <div>
          <h2>Услуги на складе</h2>
          <div className="tier"><span>Фото 5 товаров в посылке</span><b>бесплатно</b></div>
          <div className="tier"><span>Фото каждого следующего товара</span><b>100 ₽</b></div>
          <div className="tier"><span>Объединение покупок в одну посылку</span><b>бесплатно</b></div>
          <div className="tier"><span>Хранение в Китае</span><b>20 дней бесплатно</b></div>
          <div className="tier"><span>Хранение с 21-го дня</span><b>100 ₽ в день</b></div>
          <p>Выкуп по ссылке: {FEE_LADDER_TEXT}. Заявка от {MIN_BUYOUT_CNY} ¥ с одной площадки.</p>
        </div>
      </section>
      <ByCalculator cnyRate={cny} bynPer100={byn} />
      <section className="wrap block byRoute">
        <div><h2>Сроки и путь</h2><p>Нужно быстрее? Авиадоставку до Москвы считаем отдельно, цена зависит от товара.</p>
          <a className="btn line" href={TELEGRAM} target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"by_tarify_air"}'>Спросить про авиа <IUp /></a></div>
        <RouteRows />
      </section>
      <section className="wrap block byText">
        <h2>Что входит в карго-доставку</h2>
        <p>Карго — это сборный груз: ваши покупки едут в одной машине с посылками других клиентов, поэтому доставка дешевле. Вы платите за килограммы, а не за всю машину.</p>
        <ul>
          <li>Приёмка покупок на нашем складе в Китае.</li>
          <li>Объединение заказов из разных магазинов.</li>
          <li>Перевозка до Москвы и дальше до Минска.</li>
          <li>Накладная с описью: что внутри и в каком количестве.</li>
        </ul>
        <h2>Как посчитать стоимость доставки</h2>
        <p>Взвешиваем упакованную коробку и округляем вес вверх до 0,5 кг. Объёмный вес не считаем: лёгкая, но большая коробка стоит столько же, сколько маленькая того же веса. Если вышло меньше {BY_MIN_KG} кг, к оплате будет {BY_MIN_KG} кг.</p>
        <p>Цена не зависит от магазина: покупки с <a href="/taobao">Taobao</a>, <a href="/pinduoduo">Pinduoduo</a>, <a href="/1688">1688</a> и <a href="/poizon">Poizon</a> едут по одной ставке. Расчёты на 5, 10 и 40 кг — в статье <a href="/blog/skolko-stoit-posylka-iz-kitaya-v-minsk">«Сколько стоит посылка из Китая в Минск»</a>.</p>
      </section>
    </ByPage>
  );
}
