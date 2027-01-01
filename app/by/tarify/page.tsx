import ByCalculator from '@/components/by/ByCalculator';
import { ByPage, RouteRows, TierTable, byMeta } from '@/components/by/blocks';
import { BY_BASE_RUB, BY_LADDER_TEXT, BY_MIN_KG, TELEGRAM } from '@/lib/by';
import { FEE_LADDER_TEXT, MIN_BUYOUT_CNY } from '@/lib/priceCalc';
import { getBynPer100, getCnyRate } from '@/lib/byRates';
import { IUp } from '@/components/a7/icons';

export const metadata = byMeta('/tarify', `Тарифы на доставку из Китая в Минск — ${BY_BASE_RUB} ₽/кг | TaoPost`,
  `Доставка из Китая в Беларусь: ${BY_LADDER_TEXT}. Минимум ${BY_MIN_KG} кг, считаем фактический вес. Калькулятор с пересчётом в BYN.`);

export default async function Page() {
  const [byn, cny] = await Promise.all([getBynPer100(), getCnyRate()]);
  return (
    <ByPage crumb="Тарифы" title="Тарифы до Минска" lede="Одна цена за весь путь из Китая. Отдельно платить перевозчику из Москвы не нужно.">
      <section className="wrap block byRoute">
        <TierTable bynPer100={byn} />
        <div>
          <h2>Услуги на складе</h2>
          <div className="tier"><span>До 5 фото товара</span><b>бесплатно</b></div>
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
    </ByPage>
  );
}
