'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RETAIL_BASE_RUB } from '@/lib/retailTariff';
import { ORDER_EVENT } from '@/lib/showcase';
import AppBadges from './AppBadges';
import s from './WhoWeAre.module.css';

// «Кто мы» (владелец 16.12.2026). По офертам услуг две и договора два: агент по выкупу
// (/oferta-vykup) и организация доставки (/oferta). Здесь то же самое простыми словами.
export default function WhoWeAre() {
  return (
    <section id="who" className="tp-section">
      <div className="tp-container">
        <div className={s.apps}><AppBadges place="hero_mobile" theme="light" /></div>

        <div className={s.head}>
          <h2 className="tp-h2">Ваш помощник в&nbsp;Китае</h2>
          <p>
            TaoPost покупает товары по&nbsp;вашему поручению и&nbsp;привозит их в&nbsp;Россию.
            Можно заказать всё сразу или только доставку.
          </p>
        </div>

        <div className={s.grid}>
          <div className={`${s.card} ${s.buy}`}>
            <h3>Купим за вас</h3>
            <p>Вы выбираете товар, мы платим продавцу в&nbsp;юанях и&nbsp;принимаем покупку на&nbsp;складе в&nbsp;Китае.</p>
            <p className={s.price}><b>10&nbsp;%</b> комиссия, минимум 500&nbsp;₽</p>
            <a
              href="https://app.taopost.ru/auth?mode=register&src=site"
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

          <div className={`${s.card} ${s.ship}`}>
            <h3>Доставим вашу покупку</h3>
            <p>Купили сами? Укажите продавцу адрес нашего склада, а&nbsp;мы привезём посылку в&nbsp;ваш город.</p>
            <p className={s.price}><b>{RETAIL_BASE_RUB}&nbsp;₽</b> за кг, по России — тариф СДЭК</p>
            <a
              href="https://app.taopost.ru/auth?mode=register&src=site"
              target="_blank"
              rel="noopener noreferrer"
              className={s.link}
              data-ym-goal="cabinet_click"
              data-ym-params='{"place":"who_address"}'
            >
              Получить адрес склада <ArrowRight size={18} strokeWidth={2.5} />
            </a>
          </div>

          <Link href="/o-kompanii" className={s.photo}>
            <Image src="/warehouse/photo-1.jpg" alt="Посылки клиентов на складе TaoPost в Китае" fill sizes="(max-width: 960px) 100vw, 440px" />
            <span className={s.caption}>
              <b>200 000+ посылок</b>
              <span>Наш склад в Китае. Подробнее о компании</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
