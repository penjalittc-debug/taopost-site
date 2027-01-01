import { ByFaq, ByPage, Examples, FaqJson, Shops, byMeta } from '@/components/by/blocks';
import ByHow from '@/components/by/ByHow';
import { BY_BASE_RUB, BY_MIN_KG, BY_MIN_SUM_RUB, MINSK_DAYS_TEXT } from '@/lib/by';
import { CARGO_DAYS_MAX, CARGO_DAYS_MIN, FEE_LADDER_TEXT, MIN_BUYOUT_CNY } from '@/lib/priceCalc';
import { getBynPer100 } from '@/lib/byRates';

export const metadata = byMeta('/poizon', 'Пойзон в Беларусь — как заказать с Poizon в Минск | TaoPost',
  `Кроссовки и одежда с Пойзон с доставкой в Минск: ${BY_BASE_RUB} ₽/кг, минимум ${BY_MIN_KG} кг. Выкупим по ссылке или примем вашу покупку на складе в Китае.`);

const FAQ: [string, string][] = [
  ['Сколько стоит доставка с Пойзон в Беларусь?', `${BY_BASE_RUB} ₽ за кг до Минска, минимум к оплате — ${BY_MIN_KG} кг, то есть ${BY_MIN_SUM_RUB.toLocaleString('ru-RU')} ₽. За эти деньги можно привезти три пары обуви.`],
  ['Можно заказать одну пару кроссовок?', `Да, но оплатить доставку нужно как за ${BY_MIN_KG} кг.`],
  ['Сколько ждать?', `${CARGO_DAYS_MIN}–${CARGO_DAYS_MAX} дней от нашего склада в Китае до Москвы и ещё ${MINSK_DAYS_TEXT} до Минска. До этого товар едет от Poizon на наш склад.`],
  ['Сколько стоит выкуп с Poizon?', `Комиссия: ${FEE_LADDER_TEXT}. Заявка — от ${MIN_BUYOUT_CNY} ¥.`],
];

export default async function Page() {
  const byn = await getBynPer100();
  return (
    <ByPage path="/poizon" crumb="Poizon" title="Как заказать с Poizon в Беларусь" lede="Китайское приложение Poizon (Dewu) отправляет покупки по Китаю. Мы примем их на своём складе и привезём в Минск.">
      <ByHow />
      <Examples title="Сколько стоит привезти обувь" bynPer100={byn} items={[['Одна пара', 1.5], ['Две пары', 3], ['Три пары', 4.5], ['Шесть пар', 9]]} />
      <section className="wrap block byText">
        <h2>Как заказать выгоднее</h2>
        <p>Пара кроссовок в коробке весит около 1,5 кг, а минимум к оплате — {BY_MIN_KG} кг. Поэтому доставка одной пары стоит столько же, сколько трёх. Закажите вместе с друзьями или добавьте вещи с <a href="/taobao">Taobao</a>: на складе соберём всё в одну посылку.</p>
        <h2>Как выбрать размер</h2>
        <p>Ориентируйтесь на длину стопы в сантиметрах: она указана на Poizon рядом с размером. Сравните её со своей обувью того же бренда. До отправки из Китая проверьте размер по фото со склада.</p>
        <h2>Почему меняется цена</h2>
        <p>На Poizon у каждого размера своя цена, и она меняется в течение дня. Точную стоимость назовём, когда проверим заявку на выкуп.</p>
      </section>
      <FaqJson items={FAQ} />
      <ByFaq items={FAQ} />
      <Shops current="/poizon" />
    </ByPage>
  );
}
