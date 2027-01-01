/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7: обычные ссылки, как на taopost.ru */
import { ByFaq, ByPage, Examples, FaqJson, Shops, TierTable, byMeta } from '@/components/by/blocks';
import { BY_LADDER_TEXT, BY_MIN_KG, BY_REGISTER, BY_TIERS, MINSK_DAYS_TEXT, TELEGRAM } from '@/lib/by';
import { CARGO_DAYS_MAX, CARGO_DAYS_MIN, MIN_BUYOUT_CNY } from '@/lib/priceCalc';
import { getBynPer100 } from '@/lib/byRates';
import { IUp } from '@/components/a7/icons';

export const metadata = byMeta('/1688', '1688 в Беларусь — доставка товаров из Китая в Минск | TaoPost',
  `Доставка с 1688 в Беларусь от ${BY_TIERS[2].rateRub} ₽/кг до Минска. Выкупим партию по ссылке, примем товар от разных поставщиков и соберём в одну отправку.`);

const FAQ: [string, string][] = [
  ['Сколько стоит доставка с 1688 в Беларусь?', `${BY_LADDER_TEXT[0].toUpperCase()}${BY_LADDER_TEXT.slice(1)}. Минимум к оплате — ${BY_MIN_KG} кг. Ставка действует на весь вес посылки.`],
  ['Сколько стоит выкуп на 1688?', `От 3 % от суммы товаров, минимум 1 500 ₽. Заявка — от ${MIN_BUYOUT_CNY} ¥. Если покупаете сами, комиссии нет.`],
  ['Можно купить на 1688 одну штуку?', 'Зависит от продавца: минимальное количество указано в карточке товара. Если нужна одна вещь, проверьте её ещё и на Taobao.'],
  ['Можно собрать заказ у разных поставщиков?', 'Да. Примем товары на складе в Китае и бесплатно объединим в одну отправку.'],
  ['Сколько идёт груз?', `${CARGO_DAYS_MIN}–${CARGO_DAYS_MAX} дней от склада в Китае до Москвы и ещё ${MINSK_DAYS_TEXT} до Минска.`],
];

export default async function Page() {
  const byn = await getBynPer100();
  return (
    <ByPage path="/1688" crumb="1688" title="Доставка с 1688 в Беларусь" lede="Оптовые покупки для магазина, маркетплейса или большой компании друзей. Привезём в Минск одной отправкой.">
      <section className="wrap block byRoute">
        <TierTable bynPer100={byn} />
        <div>
          <h2>Как заказать</h2>
          <div className="byText"><ul>
            <li>Найдите товар и проверьте минимальную партию.</li>
            <li>Купите сами на адрес нашего склада или пришлите ссылку для выкупа.</li>
            <li>Посмотрите фото товара, когда он придёт на склад.</li>
            <li>Оформите отправку в Беларусь в личном кабинете.</li>
          </ul></div>
          <p><a className="btn" href={BY_REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"by_1688"}'>Получить адрес склада <IUp /></a></p>
        </div>
      </section>
      <Examples title="Примеры партий" bynPer100={byn} items={[['Пробная партия', 10], ['Одежда для магазина', 25], ['Товар на месяц продаж', 40], ['Крупная партия', 80]]} />
      <section className="wrap block byText">
        <h2>1688 на русском</h2>
        <p>Сайт 1688.com работает на китайском. На компьютере страницу переведёт браузер, а искать удобно по фото. Если нужно уточнить у поставщика размер, состав или срок отправки, пришлите ссылку в чат. Поможем с переводом бесплатно. Как читать карточку и считать партию, разобрали в статье <a href="/blog/1688-na-russkom">«1688 на русском»</a>.</p>
        <h2>Чем 1688 отличается от Таобао</h2>
        <p>1688 — оптовая площадка: цена за штуку обычно ниже, но у товара может быть минимальная партия, а цена зависит от количества. <a href="/taobao">Taobao</a> — розница, там покупают от одной штуки.</p>
        <h2>Если покупаете на продажу</h2>
        <p>Напишите нам до оплаты партии: обсудим товар, документы и доставку. От {BY_TIERS[1].fromKg} кг ставка снижается до {BY_TIERS[1].rateRub} ₽/кг, от {BY_TIERS[2].fromKg} кг — до {BY_TIERS[2].rateRub} ₽/кг.</p>
        <a className="btn line" href={TELEGRAM} target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"by_1688"}'>Обсудить партию <IUp /></a>
      </section>
      <FaqJson items={FAQ} />
      <ByFaq items={FAQ} />
      <Shops current="/1688" />
    </ByPage>
  );
}
