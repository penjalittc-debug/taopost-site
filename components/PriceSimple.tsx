import { RETAIL_BASE_RUB, RETAIL_TIERS } from '@/lib/retailTariff';
import s from './HomeSimple.module.css';

// Сколько стоит (16.12.2026): из чего складывается цена и один пример. Точный расчёт — калькулятор ниже.
const rub = (n: number) => `${n.toLocaleString('ru-RU')}\u00a0₽`;
const GOODS = 6000;
const KG = 2;
const FEE = Math.max(500, GOODS * 0.1);
const SHIP = KG * RETAIL_BASE_RUB;

const PARTS = [
  { title: 'Наша комиссия', price: '10 %', text: 'от цены товара, минимум 500 ₽. От 15 000 ₽ — 7 %, от 35 000 ₽ — 5 %' },
  { title: 'Доставка из Китая', price: `${RETAIL_BASE_RUB} ₽ за кг`, text: `${RETAIL_TIERS.slice(1).map((t) => `от ${t.fromKg} кг — ${t.rateRub} ₽`).join(', ')}. Упаковка уже в цене` },
  { title: 'СДЭК по России', price: 'по тарифу СДЭК', text: 'оплачиваете при получении. Самовывоз в Москве — без СДЭК' },
];

export default function PriceSimple() {
  return (
    <section id="cost" className="tp-section tp-section--muted">
      <div className="tp-container">
        <div className="tp-section__head">
          <h2 className="tp-h2">Сколько <span className="tp-gradient-text">это стоит</span></h2>
          <p className="tp-lede">Цена товара в китайском магазине и три понятные суммы</p>
        </div>
        <div className={s.parts}>
          {PARTS.map((p) => (
            <div key={p.title} className={s.part}>
              <h3>{p.title}</h3>
              <b>{p.price}</b>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
        <p className={s.example}>
          Например, кроссовки за {rub(GOODS)} весом {KG}&nbsp;кг: {rub(GOODS)} + комиссия {rub(FEE)} + доставка {rub(SHIP)} ={' '}
          <b>{rub(GOODS + FEE + SHIP)}</b> и СДЭК до вашего города.
        </p>
      </div>
    </section>
  );
}
