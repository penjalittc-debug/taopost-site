import { ByPage, Examples, byMeta } from '@/components/by/blocks';
import ByHow from '@/components/by/ByHow';
import { BY_BASE_RUB, BY_MIN_KG } from '@/lib/by';
import { getBynPer100 } from '@/lib/byRates';

export const metadata = byMeta('/poizon', 'Poizon в Беларусь — выкуп и доставка кроссовок в Минск | TaoPost',
  `Закажите кроссовки и одежду с Poizon с доставкой в Минск: ${BY_BASE_RUB} ₽/кг, минимум ${BY_MIN_KG} кг. Выкупим по ссылке или примем вашу покупку на складе в Китае.`);

export default async function Page() {
  const byn = await getBynPer100();
  return (
    <ByPage crumb="Poizon" title="Poizon с доставкой в Минск" lede="Poizon отправляет покупки только по Китаю. Мы примем их на своём складе и привезём в Минск.">
      <ByHow />
      <Examples title="Сколько стоит привезти обувь" bynPer100={byn} items={[['Одна пара', 1.5], ['Две пары', 3], ['Три пары', 4.5], ['Шесть пар', 9]]} />
      <section className="wrap block byText">
        <h2>Как заказать выгоднее</h2>
        <p>Пара кроссовок в коробке весит около 1,5 кг, а минимум к оплате — {BY_MIN_KG} кг. Поэтому доставка одной пары стоит столько же, сколько трёх. Закажите вместе с друзьями или добавьте вещи с Taobao: на складе соберём всё в одну посылку.</p>
        <h2>Как выбрать размер</h2>
        <p>Ориентируйтесь на длину стопы в сантиметрах: она указана на Poizon рядом с размером. Сравните её со своей обувью того же бренда. До отправки из Китая проверьте размер по фото со склада.</p>
        <h2>Почему меняется цена</h2>
        <p>На Poizon у каждого размера своя цена, и она меняется в течение дня. Точную стоимость назовём, когда проверим заявку на выкуп.</p>
      </section>
    </ByPage>
  );
}
