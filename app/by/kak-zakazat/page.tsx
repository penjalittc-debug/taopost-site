import { ByPage, RouteRows, byMeta } from '@/components/by/blocks';
import ByHow from '@/components/by/ByHow';
import { BY_MIN_KG } from '@/lib/by';
import { MIN_BUYOUT_CNY } from '@/lib/priceCalc';

export const metadata = byMeta('/kak-zakazat', 'Как заказать из Китая в Беларусь — пошагово | TaoPost',
  'Первая покупка на Taobao, Poizon или 1688 с доставкой в Минск: регистрация по +375, адрес склада в Китае, выкуп по ссылке и получение.');

export default function Page() {
  return (
    <ByPage crumb="Как заказать" title="Как заказать из Китая в Беларусь" lede="Купите товар сами или поручите это нам. В обоих случаях посылка придёт в Минск.">
      <ByHow />
      <section className="wrap block byRoute">
        <div><h2>Что будет с посылкой</h2><p>Статус виден в личном кабинете. Там же придёт счёт за доставку.</p></div>
        <RouteRows />
      </section>
      <section className="wrap block byText">
        <h2>Перед первым заказом</h2>
        <ul>
          <li>При регистрации выберите страну «Беларусь», иначе способ доставки в Минск не появится.</li>
          <li>Не забудьте личный код в адресе склада: по нему мы находим владельца посылки.</li>
          <li>Добавьте трек-номер в кабинет сразу после того, как продавец отправит товар.</li>
          <li>Для выкупа соберите товары от {MIN_BUYOUT_CNY} ¥ с одной площадки.</li>
          <li>Собирайте посылку от {BY_MIN_KG} кг: за меньший вес оплата такая же.</li>
        </ul>
      </section>
    </ByPage>
  );
}
