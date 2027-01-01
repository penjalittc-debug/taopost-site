import { ByPage, Examples, byMeta } from '@/components/by/blocks';
import ByHow from '@/components/by/ByHow';
import { BY_LADDER_TEXT, BY_MIN_KG, BY_TIERS, TELEGRAM } from '@/lib/by';
import { getBynPer100 } from '@/lib/byRates';
import { IUp } from '@/components/a7/icons';

export const metadata = byMeta('/taobao-1688', 'Taobao и 1688 в Беларусь — доставка в Минск | TaoPost',
  `Покупки с Taobao и 1688 с доставкой в Минск: ${BY_LADDER_TEXT}. Минимум ${BY_MIN_KG} кг. Выкуп по ссылке и бесплатное объединение посылок.`);

export default async function Page() {
  const byn = await getBynPer100();
  return (
    <ByPage crumb="Taobao и 1688" title="Taobao и 1688 с доставкой в Минск" lede="Заказывайте у разных продавцов на один адрес в Китае. Соберём покупки и привезём в Минск одной посылкой.">
      <ByHow />
      <Examples title="Примеры посылок" bynPer100={byn} items={[['Пять футболок и худи', 2.2], ['Одежда и товары для дома', 7], ['Небольшая партия с 1688', 20], ['Крупная партия с 1688', 60]]} />
      <section className="wrap block byText">
        <h2>Что покупать на Taobao</h2>
        <p>Одежду, аксессуары, товары для дома и хобби в розницу, от одной штуки. Смотрите отзывы с фото покупателей и рейтинг продавца. Лёгкие вещи собирайте в одну посылку: до {BY_MIN_KG} кг доставка стоит одинаково.</p>
        <h2 id="opt">Когда выбрать 1688</h2>
        <p>1688 — оптовая площадка. Цена за штуку там обычно ниже, но у продавца может быть минимальная партия. Подходит, если берёте товар для магазина или большую покупку на несколько человек.</p>
        <p>Чем тяжелее посылка, тем ниже ставка: от {BY_TIERS[1].fromKg} кг — {BY_TIERS[1].rateRub} ₽/кг, от {BY_TIERS[2].fromKg} кг — {BY_TIERS[2].rateRub} ₽/кг. Перед покупкой партии на продажу напишите нам: обсудим товар, документы и доставку.</p>
        <a className="btn line" href={TELEGRAM} target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"by_1688"}'>Обсудить партию <IUp /></a>
      </section>
    </ByPage>
  );
}
