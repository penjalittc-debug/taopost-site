import Image from 'next/image';
import Link from 'next/link';
import type { City } from '@/lib/cities';
import { exampleDate, regionalRoute } from '@/lib/cityPilot';
import { rangeText, CARGO_DAYS_MIN, CARGO_DAYS_MAX, MIN_BUYOUT_CNY, computePriceCalc } from '@/lib/priceCalc';
import { RETAIL_BASE_RUB } from '@/lib/retailTariff';
import A7Calculator from '@/components/a7/home/A7Calculator';
import { HomeFlowProvider } from '@/components/a7/home/HomeFlow';
import { IBack, INext, IUp, ISend } from '@/components/a7/icons';
import OrderDialog from '@/components/OrderDialog';
import s from './delivery.module.css';

export const registerHref = 'https://app.taopost.ru/auth?mode=register&src=site&via=site';
export const telegramHref = 'https://t.me/Taopostchat_official';
const transit = `${CARGO_DAYS_MIN}–${CARGO_DAYS_MAX} дней`;

const examples = [
  { item: 'Худи', kg: 0.7 },
  { item: 'Кроссовки', kg: 1.5 },
  { item: 'Две покупки', kg: 2.3 },
].map(({ item, kg }) => ({
  item, kg,
  delivery: computePriceCalc({ buyout: false, lines: [{ priceCny: 0, weightKg: kg, qty: 1 }], rate: 0, lastMileRub: 0 }).delivery!,
}));

export function cityDescription(city: City) {
  const route = regionalRoute(city.slug);
  if (route) return `Доставка из Китая ${city.nameIn} через Москву. Первый килограмм до Москвы — ${RETAIL_BASE_RUB} ₽. ${route.example.item}, ${route.example.kg.toLocaleString('ru-RU')} кг — пример расчёта до ПВЗ и двери. Калькулятор СДЭК и выкупа.`;
  const end = city.slug === 'moskva' ? 'Самовывоз бесплатно или доставка СДЭК.' : 'Дальше СДЭК до пункта выдачи или двери.';
  return `Доставка из Китая ${city.nameIn}. Авто до Москвы за ${transit}, до 1 кг — ${RETAIL_BASE_RUB} ₽. ${end} Расчёт по весу и выкуп с Taobao, Poizon и 1688.`;
}

function RouteExample({ route, city }: { route: NonNullable<ReturnType<typeof regionalRoute>>; city: City }) {
  const { kg, item, pickup, courier } = route.example;
  const cargo = computePriceCalc({
    buyout: false, lines: [{ priceCny: 0, weightKg: kg, qty: 1 }], rate: 0, lastMileRub: 0,
  }).totalRub;
  return (
    <div className={s.examples}>
      <h3>{item} · {kg.toLocaleString('ru-RU')} кг</h3>
      <p>Пример доставки {city.nameIn} при самостоятельной покупке</p>
      <div><span>Гуанчжоу → Москва</span><b>{rangeText(cargo, cargo)}</b></div>
      <div><span>СДЭК до пункта выдачи</span><b>{rangeText(...pickup)}</b></div>
      <div className={s.total}><span>Итого до пункта</span><b>{rangeText(cargo + pickup[0], cargo + pickup[1])}</b></div>
      <div><span>Итого с курьером</span><b>{rangeText(cargo + courier[0], cargo + courier[1])}</b></div>
      <small>Расчёт на {exampleDate} года без цены товара. Срок СДЭК после передачи в Москве — {route.days} дн. Цена зависит от размера коробки.</small>
      <a href="#calculator">Проверить тариф на сегодня <INext size={17} /></a>
    </div>
  );
}

export function CityDelivery({ city }: { city: City }) {
  const moscow = city.slug === 'moskva';
  const route = regionalRoute(city.slug);
  const destination = { code: route?.code, slug: city.slug, name: city.name, pickupInMoscow: moscow };
  const params = (place: string) => JSON.stringify({ place: 'city_' + place, page: city.slug });
  return (
    <>
      <section className={`wrap ${s.hero}`}>
        <div className={s.copy}>
          <Link className={s.back} href="/kak-zakazat-iz-kitaya"><IBack size={17} /> Первая покупка</Link>
          <h1>Доставка из Китая<br /><em>{city.nameIn}</em></h1>
          <p>{route?.intro ?? 'Покупайте на Taobao, Poizon и 1688 сами или пришлите ссылку для выкупа. На складе в Гуанчжоу бесплатно сделаем до 5 фото и объединим покупки.'}</p>
          <div className={s.offer}>
            <span className="object o-truck" aria-hidden="true" />
            <div><b>{RETAIL_BASE_RUB} ₽ до 1 кг</b><span>Авто до Москвы · {transit}</span></div>
          </div>
          <p className={s.lastMile}>{moscow
            ? 'Самовывоз в Москве бесплатно. Пункт СДЭК или курьер — за отдельную плату.'
            : `Из Москвы ${city.nameIn} — отдельно по тарифу СДЭК. Выберите пункт выдачи или курьера.`}</p>
          <div className={s.actions}>
            <a href="#calculator" className="btn" data-ym-goal="scroll_to_calculator" data-ym-params={params('hero')}>Рассчитать доставку <INext /></a>
            <a href={registerHref} className="btn line" data-ym-goal="cabinet_click" data-ym-params={params('register')} target="_blank" rel="noopener noreferrer">Зарегистрироваться <IUp /></a>
          </div>
        </div>
        <div className={s.scene} aria-hidden="true">
          <svg viewBox="0 0 500 440" fill="none" className={s.route}>
            <path d="M75 80 C-52 211 169 413 379 390 S480 9 241 43 S73 224 182 178" stroke="currentColor" strokeWidth="2" strokeDasharray="5 8" strokeLinecap="round" />
          </svg>
          <Image src="/a7/toby-box-b7275781ba7e.webp" alt="" width={1254} height={1254} priority sizes="(max-width: 780px) 75vw, 43vw" />
          <span className={s.start}>Гуанчжоу</span><span className={s.finish}>{city.name}</span>
        </div>
      </section>

      <HomeFlowProvider key={city.slug}>
        <A7Calculator title="Рассчитать доставку" destination={destination} />
      </HomeFlowProvider>
      <OrderDialog />

      <section className={`wrap ${s.local}`}>
        <div>
          <h2>Как получить посылку <em>{city.nameLocative}</em></h2>
          <p>{route?.receipt ?? (moscow
            ? 'После регистрации в кабинете появятся адрес склада и ваш код. Укажите их в заказе. Когда посылка прибудет в Москву, откройте в кабинете адрес и график пункта самовывоза.'
            : 'Укажите адрес нашего склада в Китае и код клиента из кабинета. В Москве мы передадим посылку в СДЭК. Выберите пункт выдачи в Нижнем Новгороде или доставку до двери.')}</p>
          <p>{route?.tip ?? (moscow
            ? 'Если удобнее получить заказ рядом с домом, смените самовывоз на СДЭК в калькуляторе. Итог зависит от размера коробки.'
            : 'Срок до Нижнего Новгорода складывается из двух частей. К сроку до Москвы добавьте дни СДЭК. Оплатите российский участок при получении.')}</p>
          <a className={s.chat} href={telegramHref} target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params={params('delivery')}><ISend size={18} /> Спросить в Telegram</a>
        </div>
        {route ? <RouteExample route={route} city={city} /> : <div className={s.examples}>
          <h3>Примеры стоимости</h3>
          <p>Авто из Китая до Москвы, вес с упаковкой</p>
          {examples.map(({ item, kg, delivery }) => (
            <div key={item}><span>{item} · {kg.toLocaleString('ru-RU')} кг</span><b>{delivery.costRub.toLocaleString('ru-RU')} ₽</b></div>
          ))}
          <small>Вес округляем вверх до 0,5 кг, минимум к оплате — 1 кг. Цены без товара, выкупа, дополнительной защиты и СДЭК.</small>
          <Link href="/tarify">Тарифы и условия <INext size={17} /></Link>
        </div>}
      </section>
      <section className={`wrap ${s.paths}`}>
        <h2>Как заказать из Китая</h2>
        <div className={s.options}>
          <a href={registerHref} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params={params('address')}>
            <span className="object o-pin" aria-hidden="true" /><h3>Куплю сам <IUp /></h3>
            <p>Получите адрес склада после регистрации. Оплатите заказ в магазине и добавьте трек-номер в кабинете.</p>
          </a>
          <Link href="/vykup-tovarov">
            <span className="object o-link" aria-hidden="true" /><h3>Нужен выкуп <INext /></h3>
            <p>Пришлите ссылку на товар. Выкупаем от {MIN_BUYOUT_CNY} ¥ с одной площадки. Комиссия от 500 ₽.</p>
          </Link>
          <Link href="/kargo-dostavka">
            <span className="object o-pallet" aria-hidden="true" /><h3>Партия от 50 кг <INext /></h3>
            <p>Для оптовой поставки рассчитайте карго по весу, объёму и виду товара.</p>
          </Link>
        </div>
      </section>
    </>
  );
}
