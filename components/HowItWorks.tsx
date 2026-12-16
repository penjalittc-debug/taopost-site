'use client';
import { Link2, CreditCard, Warehouse, PackageCheck, type LucideIcon } from 'lucide-react';

// 16.12.2026: было пять карточек с терминами кабинета; стало четыре шага по одной фразе.
const STEPS: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: Link2, title: 'Вставляете ссылку', text: 'Скопируйте ссылку на товар и вставьте её в приложении TaoPost, в разделе «Помощь с выкупом».' },
  { Icon: CreditCard, title: 'Платите в рублях', text: 'Проверим цену и выставим счёт: товар и комиссия. Продавцу заплатим сами.' },
  { Icon: Warehouse, title: 'Мы везём', text: 'Принимаем товар на своём складе в Китае и отправляем в Россию. Авто — 15–25 дней.' },
  { Icon: PackageCheck, title: 'Забираете у себя', text: 'В пункте СДЭК в вашем городе или самовывозом в Москве.' },
];

export default function HowItWorks() {
  return (
    <section id="how" className="tp-section">
      <div className="tp-mesh tp-mesh--coral tp-mesh--tr" />
      <div className="tp-mesh tp-mesh--green tp-mesh--bl" />

      <div className="tp-container">
        <div className="tp-section__head">
          <h2 className="tp-h2">
            Как сделать <span className="tp-gradient-text">заказ</span>
          </h2>
        </div>

        <ol className="hiw__list">
          {STEPS.map(({ Icon, title, text }, i) => (
            <li key={title} className="hiw__item">
              <span className="hiw__icon"><Icon size={26} strokeWidth={2.2} /></span>
              <h3>{i + 1}. {title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>

        <p className="hiw__self">
          Уже купили сами? Дайте продавцу адрес нашего склада — привезём ваш товар в Россию.
        </p>
      </div>

      <style jsx>{`
        .hiw__list {
          list-style: none; margin: 0; padding: 0;
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px;
        }
        .hiw__icon {
          display: flex; align-items: center; justify-content: center;
          width: 56px; height: 56px; border-radius: 17px; margin-bottom: 16px;
          background: #E3F1EC; color: #005C43;
        }
        .hiw__item h3 { font-size: 19px; font-weight: 700; letter-spacing: -0.3px; color: var(--ink); margin: 0 0 6px; }
        .hiw__item p { font-size: 15.5px; line-height: 1.5; color: #4B5563; margin: 0; }
        .hiw__self { margin: 44px auto 0; text-align: center; font-size: 16px; line-height: 1.5; color: #374151; }
        @media (max-width: 900px) {
          .hiw__list { grid-template-columns: 1fr; gap: 24px; max-width: 520px; margin: 0 auto; }
          .hiw__item { display: grid; grid-template-columns: 56px 1fr; column-gap: 16px; }
          .hiw__icon { grid-row: span 2; margin: 0; }
          .hiw__self { margin-top: 32px; }
        }
      `}</style>
    </section>
  );
}
