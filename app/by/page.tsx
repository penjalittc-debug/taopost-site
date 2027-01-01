import A7End from '@/components/PageCta';
import ByHero from '@/components/by/ByHero';
import ByHow from '@/components/by/ByHow';
import ByCalculator from '@/components/by/ByCalculator';
import ByVideo from '@/components/by/ByVideo';
import { ByFaq, Examples, Json, RouteRows, byMeta } from '@/components/by/blocks';
import { BY_BASE_RUB, BY_MIN_KG, BY_MIN_RUB, BY_ORIGIN, BY_REGISTER, bynText } from '@/lib/by';
import { BY_FAQ } from '@/lib/byFaq';
import { getBynPer100, getCnyRate } from '@/lib/byRates';

export const metadata = byMeta('/', `Доставка из Китая в Беларусь — от ${BY_MIN_RUB} ₽/кг до Минска | TaoPost`,
  `Доставка товаров из Китая в Минск: ${BY_BASE_RUB} ₽/кг, минимум ${BY_MIN_KG} кг, вес фактический. Taobao, Pinduoduo, 1688 и Poizon. Свой склад в Китае и выкуп по ссылке.`);

const SHOPS: [string, string, string][] = [
  ['/poizon', '/a7/image-f638f12c4ba5.png', 'Poizon'],
  ['/taobao', '/a7/brand-fb852153f3f8.svg', 'Taobao'],
  ['/pinduoduo', '/a7/image-9f6835c7e221.jpg', 'Pinduoduo'],
  ['/1688', '/a7/image-a5712b2ec6de.png', '1688'],
];
const serviceLd = {
  '@context': 'https://schema.org', '@type': 'Service', '@id': `${BY_ORIGIN}/#service`,
  name: 'Доставка из Китая в Беларусь', serviceType: 'Доставка и выкуп товаров из Китая', url: BY_ORIGIN,
  areaServed: { '@type': 'Country', name: 'Беларусь' },
  provider: { '@type': 'Organization', name: 'TaoPost', legalName: 'Guangzhou Yashiming Import & Export Co., Ltd. (广州亚世名进出口有限公司)', url: BY_ORIGIN, logo: `${BY_ORIGIN}/logo.png`, email: 'support@taopost.ru' },
  offers: { '@type': 'Offer', priceCurrency: 'RUB', price: String(BY_BASE_RUB), priceSpecification: { '@type': 'UnitPriceSpecification', price: String(BY_BASE_RUB), priceCurrency: 'RUB', unitCode: 'KGM' } },
};

export default async function Page() {
  const [byn, cny] = await Promise.all([getBynPer100(), getCnyRate()]);
  return (
    <main id="screen-home">
      <Json data={serviceLd} />
      <ByHero byn={bynText(BY_BASE_RUB, byn)} />
      <div className="afterHero" id="marketplaces">
        <div className="wrap flex spread markets">
          <span>Маркетплейсы</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {SHOPS.map(([href, img, name]) => <a key={href} href={href}><img src={img} alt="" />{name}</a>)}
        </div>
      </div>
      <ByHow />
      <ByCalculator cnyRate={cny} bynPer100={byn} />
      <Examples title="Примеры до Минска" bynPer100={byn} items={[['Пара кроссовок и куртка', 2.7], ['Три пары обуви', 4.5], ['Одежда на семью', 8], ['Партия для перепродажи', 40]]} />
      <section className="wrap block byRoute" id="route">
        <div><h2>Путь до Минска</h2><p>Посылка едет в Москву, там её забирает партнёр и привозит в Минск. Договариваться с перевозчиком самим не нужно.</p><ByVideo /></div>
        <RouteRows />
      </section>
      <ByFaq items={BY_FAQ.slice(0, 5)} />
      <A7End title="Начните с адреса в Китае" lede="Зарегистрируйтесь по номеру +375 и укажите адрес нашего склада при покупке."
        actions={[{ label: 'Получить адрес склада', href: BY_REGISTER, external: true, ymGoal: 'cabinet_click', ymParams: '{"place":"by_home_end"}' }]} />
    </main>
  );
}
