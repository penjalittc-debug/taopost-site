import Image from 'next/image';
import Link from 'next/link';
import s from './HomeSimple.module.css';

// Что и где можно купить (16.12.2026): коротко, карточка = площадка + какие там товары.
const SHOPS = [
  { name: 'Taobao', href: '/taobao', img: '/mp/taobao.svg', text: 'Одежда, аксессуары, всё для дома — самый большой выбор' },
  { name: 'Poizon', href: '/poizon', img: '/mp/poizon.png', text: 'Кроссовки и брендовая одежда, от одной пары' },
  { name: 'Pinduoduo', href: '/pinduoduo', img: '/mp/pinduoduo.jpg', text: 'Недорогие товары на каждый день' },
  { name: '1688', href: '/1688', img: '/mp/1688.png', text: 'Товары с фабрик по заводским ценам' },
  { name: 'Tmall', href: '/tmall', img: '/mp/tmall.jpg', text: 'Официальные магазины брендов' },
  { name: 'Goofish', href: null, img: '/mp/gofish.webp', text: 'Вещи с рук и редкие находки' },
];

export default function Marketplaces() {
  return (
    <section id="marketplaces" className="tp-section" style={{ scrollMarginTop: 40 }}>
      <div className="tp-container">
        <div className="tp-section__head">
          <h2 className="tp-h2">Что и где <span className="tp-gradient-text">можно купить</span></h2>
        </div>
        <div className={s.shops}>
          {SHOPS.map((m) => {
            const body = (
              <>
                <Image src={m.img} alt="" width={56} height={56} className={s.logo} />
                <span>
                  <b>{m.name}</b>
                  <span className={s.shopText}>{m.text}</span>
                </span>
              </>
            );
            return m.href
              ? <Link key={m.name} href={m.href} className={s.shop}>{body}</Link>
              : <div key={m.name} className={s.shop}>{body}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
