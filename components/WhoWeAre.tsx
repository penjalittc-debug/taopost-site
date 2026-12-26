'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Plane, Truck } from 'lucide-react';
import { AIR_EXPRESS_DAYS_TEXT, AIR_EXPRESS_FROM_RUB, AIR_FROM_RUB, RETAIL_BASE_RUB } from '@/lib/retailTariff';
import { ORDER_EVENT } from '@/lib/showcase';
import AppBadges from './AppBadges';
import s from './WhoWeAre.module.css';

// «Кто мы» (владелец 17.12.2026): сервис выкупа и доставки посылок с китайских маркетплейсов;
// выкупаем, если клиент не может купить сам; оплата в рублях по СБП; сроки авиа и авто.
// Договора два: выкуп (/oferta-vykup) и организация доставки (/oferta).
const REGISTER = 'https://app.taopost.ru/auth?mode=register&src=site';
const rub = (n: number) => `${n.toLocaleString('ru-RU')}\u00a0₽`;

// part — длина полосы относительно самого долгого срока (25 дней).
const ROUTES = [
  { Icon: Plane, name: 'Авиа, одежда и обувь', days: AIR_EXPRESS_DAYS_TEXT, price: `${rub(AIR_EXPRESS_FROM_RUB)} за кг`, part: 20, cls: s.air },
  { Icon: Plane, name: 'Авиа, без электроники', days: '10 дней', price: `от ${rub(AIR_FROM_RUB)} за кг`, part: 40, cls: s.air },
  { Icon: Truck, name: 'Авто', days: '20–25 дней', price: `${rub(RETAIL_BASE_RUB)} за кг`, part: 100, cls: s.auto },
];

export default function WhoWeAre() {
  return (
    <section id="who" className="tp-section">
      <div className="tp-container">
        <div className={s.apps}><AppBadges place="hero_mobile" theme="light" /></div>

        <div className={s.head}>
          <h2 className={`tp-h2 ${s.title}`}>Выкуп и&nbsp;доставка с&nbsp;китайских маркетплейсов</h2>
          <p>
            TaoPost привозит в&nbsp;Россию посылки с&nbsp;Taobao, Poizon, 1688 и&nbsp;других площадок.
            Если купить там самому не&nbsp;получается, выкупим товар за&nbsp;вас.
          </p>
        </div>

        <div className={s.grid}>
          <div className={`${s.card} ${s.ship}`}>
            <div className={s.body}>
              <h3>Купили сами?<br />Доставим</h3>
              <p>Укажите продавцу адрес нашего склада в&nbsp;Китае. Мы примем посылку и&nbsp;привезём её в&nbsp;ваш город.</p>
              <p className={s.price}><b>{rub(RETAIL_BASE_RUB)}</b> за&nbsp;кг, по&nbsp;России — тариф СДЭК</p>
              <a
                href={REGISTER}
                target="_blank"
                rel="noopener noreferrer"
                className={s.link}
                data-ym-goal="cabinet_click"
                data-ym-params='{"place":"who_address"}'
              >
                Получить адрес склада <ArrowRight size={18} strokeWidth={2.5} />
              </a>
            </div>
            <Image className={s.pic} src="/goods/bag.webp" alt="" width={609} height={640} sizes="220px" />
          </div>

          <div className={`${s.card} ${s.buy}`}>
            <div className={s.body}>
              <h3>Не можете купить?<br />Выкупим</h3>
              <p>Вставьте ссылку на&nbsp;товар в&nbsp;приложении и&nbsp;оплатите заказ рублями по&nbsp;СБП. Продавцу заплатим&nbsp;мы.</p>
              <p className={s.price}><b>10&nbsp;%</b> комиссия, минимум 500&nbsp;₽</p>
              <a
                href={REGISTER}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent(ORDER_EVENT)); }}
                className={s.link}
                data-ym-goal="order_open"
                data-ym-params='{"place":"who"}'
              >
                Заказать товар <ArrowRight size={18} strokeWidth={2.5} />
              </a>
            </div>
            <Image className={s.pic} src="/goods/tobi-explain.webp" alt="" width={343} height={556} sizes="180px" />
          </div>

          <div className={s.time}>
            <h3>Сколько ехать из&nbsp;Китая</h3>
            <ul>
              {ROUTES.map(({ Icon, name, days, price, part, cls }) => (
                <li key={name} className={cls}>
                  <div className={s.row}>
                    <span className={s.name}>{name}</span>
                    <b>{days}</b>
                    <span className={s.rate}>{price}</span>
                  </div>
                  <div className={s.track} aria-hidden="true">
                    <span style={{ width: `${part}%` }}><Icon size={20} strokeWidth={2.2} /></span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/o-kompanii" className={s.photo}>
            <Image src="/warehouse/photo-1.jpg" alt="Посылки клиентов на складе TaoPost в Китае" fill sizes="(max-width: 960px) 100vw, 560px" />
            <span className={s.caption}>
              <b>200 000+ посылок</b>
              <span>Наш склад в&nbsp;Китае. Подробнее о&nbsp;компании</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
