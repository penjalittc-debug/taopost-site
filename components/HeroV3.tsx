'use client';
import Image from 'next/image';
import { RETAIL_BASE_RUB } from '@/lib/retailTariff';
import { Calculator as CalcIcon, ShoppingBag } from 'lucide-react';
import { ORDER_EVENT } from '@/lib/showcase';
import AppBadges from './AppBadges';
import Snow from './winter/Snow';
import { SnowDrift, SnowForest } from './winter/Decor';
import s from './Hero.module.css';

// Первый экран (16.12.2026, вторая версия). Владелец: «смотря на эту страницу, клиент что понимает?»
// За три секунды: что делаем (купим и доставим), что можно заказать (вещи на картинке),
// сколько и когда. Кто мы и чем отличаются две услуги — следующий блок, WhoWeAre.
const FACTS = [
  { value: `${RETAIL_BASE_RUB} ₽`, label: 'за кг доставки' },
  { value: '15–25 дней', label: 'в пути из Китая' },
  { value: 'с 2019 года', label: 'возим из Китая' },
];

export default function HeroV3() {
  return (
    <section className={`hero3 ${s.hero}`}>
      <SnowForest />
      <SnowDrift />
      <Snow density={0.7} />

      <div className={s.inner}>
        <div className={s.copy}>
          <h1 className={s.title}>Купим и&nbsp;доставим товары из&nbsp;Китая</h1>
          <p className={s.lede}>
            Брендовые вещи, электроника и&nbsp;другие товары с&nbsp;Taobao, Poizon и&nbsp;1688. Оплата в&nbsp;рублях.
          </p>

          <div className={s.ctas}>
            <a
              href="https://app.taopost.ru/auth?mode=register&src=site"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent(ORDER_EVENT)); }}
              className={`${s.btn} ${s.primary}`}
              data-ym-goal="order_open"
              data-ym-params='{"place":"hero"}'
            >
              <ShoppingBag size={20} strokeWidth={2.4} />
              Заказать товар
            </a>
            <a
              href="#calculator"
              className={`${s.btn} ${s.ghost}`}
              data-ym-goal="scroll_to_calculator"
              data-ym-params='{"place":"hero2"}'
            >
              <CalcIcon size={20} strokeWidth={2.4} />
              Рассчитать стоимость
            </a>
          </div>

          <ul className={s.facts}>
            {FACTS.map((f) => (
              <li key={f.value}><b>{f.value}</b><span>{f.label}</span></li>
            ))}
          </ul>

          <div className={s.apps}><AppBadges place="hero" theme="light" /></div>
        </div>

        <div className={s.visual}>
          <Image
            src="/hero-goods.webp"
            alt="Дракончик Тоби и товары, которые заказывают из Китая: кроссовки, худи, рюкзак и умный браслет"
            width={1148}
            height={871}
            sizes="(max-width: 960px) 440px, 640px"
            priority
          />
        </div>
      </div>
    </section>
  );
}
